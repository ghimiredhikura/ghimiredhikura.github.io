(() => {
  const viewer = document.querySelector("[data-paddy]");
  if (!viewer) return;

  const select = selector => viewer.querySelector(selector);
  const nepali = document.documentElement.lang === "ne";
  const numbers = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
  const format = value => {
    const label = numbers.format(value);
    return nepali ? label.replace(/\d/g, digit => "०१२३४५६७८९"[Number(digit)]) : label;
  };
  const metre = nepali ? "मि." : "m";
  const distanceLabel = value => `${format(value)} ${metre}`;
  const map = select("[data-map]");
  const mapImage = select("[data-map-image]");
  const marker = select("[data-line]");
  const mapBank = select("[data-map-bank]");
  const mapEdge = select("[data-map-edge]");
  const cut = select("#paddy-cut");
  const yaw = select("#paddy-yaw");
  const cloud = select("[data-cloud]");
  const canvas = cloud.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const chart = select("[data-profile] svg");
  const chartLabel = chart.getAttribute("aria-label");
  const choices = [...viewer.querySelectorAll("[data-scene]")];
  const status = select("[data-status]");
  const surveyData = window.paddySurveyData = {};
  const cache = new Map();
  let current;
  let requested;
  let pitch = 37;
  let redraw = 0;

  function loadScene(key) {
    if (!cache.has(key)) {
      // Classic scripts work under file://, where browsers block fetch() for adjacent files.
      const payload = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = `${viewer.dataset.source}${key}.js?v=2`;
        script.onload = () => {
          script.remove();
          if (surveyData[key]) {
            resolve(surveyData[key]);
            delete surveyData[key];
          } else {
            reject(new Error(`Missing survey data for ${key}`));
          }
        };
        script.onerror = () => {
          script.remove();
          reject(new Error(`Could not load survey ${key}`));
        };
        document.head.append(script);
      });
      cache.set(key, payload.then(({ cloud: encoded, ...data }) => {
        const points = [];
        if (ctx) {
          const binary = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
          if (binary.length !== data.cloudSize * 6) throw new Error(`Unexpected point count for ${key}`);
          const bytes = new DataView(binary.buffer);
          for (let i = 0; i < bytes.byteLength; i += 6) {
            const x = bytes.getInt16(i, true) / 100;
            const y = bytes.getInt16(i + 2, true) / 100;
            const z = bytes.getInt16(i + 4, true) / 100;
            points.push({ x, y, z, color: pointColor(z) });
          }
        }
        return { ...data, points };
      }).catch(error => {
        cache.delete(key);
        throw error;
      }));
    }
    return cache.get(key);
  }

  function pointColor(z) {
    const stops = [-1.5, -.7, -.15, .25, .7, 1.35, 2.1];
    const colors = [[24, 46, 65], [33, 86, 113], [39, 129, 146], [81, 169, 158], [157, 191, 136], [219, 196, 128], [254, 230, 171]];
    const first = Math.max(0, Math.min(colors.length - 2, stops.findLastIndex(value => value <= z)));
    const ratio = Math.max(0, Math.min(1, (z - stops[first]) / (stops[first + 1] - stops[first])));
    const rgb = colors[first].map((value, i) => Math.round(value + ratio * (colors[first + 1][i] - value)));
    return `rgb(${rgb.join(",")})`;
  }

  function drawCloud() {
    redraw = 0;
    if (!ctx || !current) return;
    const density = Math.min(2, window.devicePixelRatio || 1);
    const width = Math.round(cloud.clientWidth * density);
    const height = Math.round(cloud.clientHeight * density);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.fillStyle = "#10252d";
    ctx.fillRect(0, 0, width, height);
    const a = yaw.valueAsNumber * Math.PI / 180;
    const b = pitch * Math.PI / 180;
    const cosA = Math.cos(a), sinA = Math.sin(a);
    const cosB = Math.cos(b), sinB = Math.sin(b);
    const shapeWidth = Math.abs(cosA) * current.length + Math.abs(sinA) * current.width;
    const shapeHeight = sinB * (Math.abs(sinA) * current.length + Math.abs(cosA) * current.width) + 11 * cosB;
    const scale = Math.min(width * .87 / shapeWidth, height * .80 / shapeHeight);
    const size = Math.max(1, width * .00195);
    const slice = cut.valueAsNumber;
    const project = (alongField, acrossField, elevation) => {
      const x = alongField - current.length / 2;
      const y = acrossField - current.width / 2;
      const along = sinA * x + cosA * y;
      return {
        x: width / 2 + scale * (cosA * x - sinA * y),
        y: height / 2 + scale * (sinB * along - 3 * cosB * elevation),
        depth: cosB * along + 3 * sinB * elevation,
      };
    };
    const projected = current.points.map(p => ({
      ...project(p.x, p.y, p.z), color: p.color, selected: Math.abs(p.x - slice) <= .30,
    }));
    projected.sort((left, right) => right.depth - left.depth);
    for (const p of projected) {
      ctx.fillStyle = p.selected ? "#fff1ac" : p.color;
      ctx.fillRect(p.x, p.y, p.selected ? size + 1 : size, p.selected ? size + 1 : size);
    }
    ctx.beginPath();
    for (const segment of current.edges) {
      segment.forEach((vertex, i) => {
        const p = project(...vertex);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
    }
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.lineWidth = 6 * density;
    ctx.strokeStyle = "#132a32";
    ctx.stroke();
    ctx.lineWidth = 3.5 * density;
    ctx.strokeStyle = "#ff9056";
    ctx.stroke();

    const row = current.profiles[slice - 1];
    if (row.bank) {
      const index = row.bank.index;
      const point = project(slice, current.across[index], row.height[index]);
      ctx.beginPath();
      ctx.arc(point.x, point.y, 4 * density, 0, 2 * Math.PI);
      ctx.fillStyle = "#ff9056";
      ctx.fill();
      ctx.lineWidth = 1.5 * density;
      ctx.strokeStyle = "white";
      ctx.stroke();
    }
  }

  function scheduleCloud() {
    if (!redraw && ctx) redraw = requestAnimationFrame(drawCloud);
  }

  function mapBounds() {
    const [pixelsWide, pixelsHigh] = current.mapSize;
    const area = map.getBoundingClientRect();
    const scale = Math.min(area.width / pixelsWide, area.height / pixelsHigh);
    const width = pixelsWide * scale;
    const height = pixelsHigh * scale;
    return { area, width, height, left: (area.width - width) / 2, top: (area.height - height) / 2 };
  }

  function positionMarker() {
    if (!current) return;
    const bounds = mapBounds();
    const position = bounds.left + bounds.width * cut.valueAsNumber / (current.mapSize[0] / 10);
    marker.style.left = `${position}px`;
    marker.style.top = `${bounds.top}px`;
    marker.style.height = `${bounds.height}px`;
    const bank = current.profiles[cut.valueAsNumber - 1].bank;
    mapBank.hidden = !bank;
    if (bank) {
      mapBank.style.left = `${position + 1}px`;
      mapBank.style.top = `${bounds.top + bounds.height * (1 - current.across[bank.index] / (current.mapSize[1] / 10))}px`;
    }
  }

  function drawEdge() {
    if (!current) return;
    const [mapWidth, mapHeight] = current.mapSize;
    const bounds = mapBounds();
    mapEdge.setAttribute("viewBox", `0 0 ${mapWidth} ${mapHeight}`);
    mapEdge.style.left = `${bounds.left}px`;
    mapEdge.style.top = `${bounds.top}px`;
    mapEdge.style.width = `${bounds.width}px`;
    mapEdge.style.height = `${bounds.height}px`;
    const path = current.edges.map(segment => segment.map(([along, across], index) =>
      `${index ? "L" : "M"}${along * 10} ${(mapHeight - across * 10).toFixed(2)}`).join("")).join("");
    for (const line of mapEdge.querySelectorAll("path")) line.setAttribute("d", path);
    mapEdge.toggleAttribute("hidden", !path);
  }

  function drawProfile() {
    const cutAt = cut.valueAsNumber;
    const row = current.profiles[cutAt - 1];
    const width = current.mapSize[1] / 10;
    const left = 53, right = 492, top = 35, bottom = 163;
    const x = value => left + (right - left) * value / width;
    const y = value => bottom - (bottom - top) * (value + 2.5) / 5;
    const labels = [];
    for (const value of [-2, -1, 0, 1, 2]) {
      labels.push(`<path class="paddy-plot-grid" d="M${left} ${y(value)}H${right}"/><text x="${left - 8}" y="${y(value) + 4}" text-anchor="end">${format(value)}</text>`);
    }
    for (let value = 0; value <= width; value += 10) {
      labels.push(`<path class="paddy-plot-axis" d="M${x(value)} ${bottom}v4"/><text x="${x(value)}" y="${bottom + 20}" text-anchor="middle">${format(value)}</text>`);
    }
    let start = true;
    let path = "";
    row.height.forEach((value, index) => {
      if (value === null) {
        start = true;
        return;
      }
      path += `${start ? "M" : "L"}${x(current.across[index]).toFixed(2)} ${y(value).toFixed(2)}`;
      start = false;
    });
    const returns = row.returns.map(([index, value]) =>
      `<circle class="paddy-profile-point" cx="${x(current.across[index]).toFixed(2)}" cy="${y(value).toFixed(2)}" r="1.85"/>`);
    const bankNote = select("[data-bank]");
    let bankMark = "";
    if (row.bank) {
      const across = current.across[row.bank.index];
      const bankX = x(across).toFixed(2);
      const bankY = y(row.height[row.bank.index]).toFixed(2);
      bankMark = `<path class="paddy-bank-line" d="M${bankX} ${top}V${bottom}"/><circle class="paddy-bank-dot" cx="${bankX}" cy="${bankY}" r="4"/>`;
      bankNote.textContent = nepali
        ? `यो काटरेखामा चौडाइतर्फ ${distanceLabel(across)} मा आली भेटियो। त्यहाँ जमिन ${distanceLabel(row.bank.rise)} उचालिन्छ।`
        : `Edge detected ${distanceLabel(across)} across this cut. The ground rises ${distanceLabel(row.bank.rise)} here.`;
    } else {
      bankNote.textContent = nepali ? "यो रेखामा मापनले पुष्टि गर्ने उकालो भेटिएन।" : "No bank rise met the measurement rule on this cut.";
    }
    bankNote.hidden = false;
    chart.innerHTML = `<path class="paddy-plot-axis" d="M${left} ${top}V${bottom}H${right}"/>
      <text x="${left}" y="21">${chart.dataset.heightLabel}</text>${labels.join("")}
      <text x="${(left + right) / 2}" y="205" text-anchor="middle">${chart.dataset.acrossLabel}</text>
      <path class="paddy-profile-line" d="${path}"/>${returns.join("")}${bankMark}`;
    chart.setAttribute("aria-label", `${chartLabel} · ${distanceLabel(cutAt)}`);
    select("[data-distance]").value = distanceLabel(cutAt);
    cut.setAttribute("aria-valuetext", distanceLabel(cutAt));
    positionMarker();
    scheduleCloud();
  }

  async function showScene(button) {
    const key = button.dataset.scene;
    requested = key;
    select("[data-surveys]").hidden = false;
    status.classList.remove("paddy-load-error");
    status.textContent = nepali ? "सर्वेक्षण खुल्दैछ।" : "Loading survey.";
    try {
      const scene = await loadScene(key);
      if (requested !== key) return;
      current = scene;
      for (const choice of choices) choice.setAttribute("aria-pressed", String(choice === button));
      if (mapImage.getAttribute("src") !== `${viewer.dataset.images}${key}-map.webp`) {
        mapImage.src = `${viewer.dataset.images}${key}-map.webp`;
      }
      mapImage.alt = button.textContent.trim() + (nepali ? " को उचाइ नक्सामा सुन्तला रेखाले आली देखाउँछ।" : " elevation map with the detected bank marked in orange.");
      select("[data-dimensions]").textContent = `${format(scene.length)} × ${distanceLabel(scene.width)}`;
      select("[data-count]").textContent = `${format(scene.cloudSize)} ${nepali ? "बिन्दुको नमुना" : "sampled points"}`;
      cut.max = scene.profiles.length;
      cut.value = scene.defaultCut;
      yaw.value = 17;
      pitch = 37;
      select("[data-static-edge]").hidden = true;
      select("[data-slice-controls]").hidden = false;
      select("[data-profile]").hidden = false;
      marker.hidden = false;
      map.classList.add("is-interactive");
      if (ctx) {
        canvas.hidden = false;
        select("[data-cloud-image]").hidden = true;
        select("[data-rotation-controls]").hidden = false;
        select("[data-rotation-help]").hidden = false;
        cloud.classList.add("is-interactive");
      }
      select("[data-edge-info]").hidden = false;
      const span = scene.edges.reduce((total, segment) => total + segment[segment.length - 1][0] - segment[0][0], 0);
      select("[data-edge-result]").textContent = nepali ? `${distanceLabel(span)} लम्बाइमा` : `${distanceLabel(span)} along the field`;
      drawEdge();
      drawProfile();
      status.textContent = button.textContent.trim();
    } catch (error) {
      if (requested !== key) return;
      status.classList.add("paddy-load-error");
      status.textContent = nepali ? "सर्वेक्षण खुल्न सकेन। फेरि छान्नुहोस्।" : "The survey could not load. Select it to try again.";
      console.warn(error.message);
    }
  }

  for (const button of choices) button.addEventListener("click", () => showScene(button));
  cut.addEventListener("input", drawProfile);
  yaw.addEventListener("input", scheduleCloud);
  select("[data-reset]").addEventListener("click", () => {
    yaw.value = 17;
    pitch = 37;
    scheduleCloud();
  });

  function moveCut(event) {
    const bounds = mapBounds();
    const along = (event.clientX - bounds.area.left - bounds.left) / bounds.width;
    const value = Math.round(along * current.mapSize[0] / 10);
    cut.value = Math.max(1, Math.min(current.profiles.length, value));
    drawProfile();
  }
  map.addEventListener("pointerdown", event => {
    if (!current || !event.isPrimary || event.button !== 0) return;
    map.setPointerCapture(event.pointerId);
    moveCut(event);
  });
  map.addEventListener("pointermove", event => {
    if (map.hasPointerCapture(event.pointerId)) moveCut(event);
  });

  let previous;
  cloud.addEventListener("pointerdown", event => {
    if (canvas.hidden || !event.isPrimary || event.button !== 0) return;
    previous = { x: event.clientX, y: event.clientY };
    cloud.setPointerCapture(event.pointerId);
  });
  cloud.addEventListener("pointermove", event => {
    if (!cloud.hasPointerCapture(event.pointerId)) return;
    const heading = yaw.valueAsNumber + (event.clientX - previous.x) * .63;
    yaw.value = ((heading + 540) % 360) - 180;
    pitch = Math.max(20, Math.min(80, pitch + (event.clientY - previous.y) * .25));
    previous = { x: event.clientX, y: event.clientY };
    scheduleCloud();
  });

  new ResizeObserver(() => {
    positionMarker();
    drawEdge();
    scheduleCloud();
  }).observe(viewer);
  showScene(choices[0]);
})();
