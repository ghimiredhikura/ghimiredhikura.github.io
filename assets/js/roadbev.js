(() => {
  const data = window.roadProfiles;
  const viewer = document.querySelector('[data-road-viewer]');
  if (!viewer || !data || !window.roadSurfaces) return;
  const ne = document.documentElement.lang === 'ne';
  const format = (value, digits) => value.toLocaleString(ne ? 'ne-NP' : 'en-US', {
    numberingSystem: ne ? 'deva' : 'latn', minimumFractionDigits: digits, maximumFractionDigits: digits
  });
  const range = viewer.querySelector('input');
  const photo = viewer.querySelector('.road-photo img');
  const photoLine = viewer.querySelector('.road-line');
  const photoPanel = photo.closest('.road-photo');
  const chart = viewer.querySelector('.road-chart');
  const cameraLabel = viewer.querySelector('[data-frame]');
  const stripHeights = viewer.querySelector('[data-strip-heights]');
  const stripCount = viewer.querySelector('[data-strip-count]');
  const stripError = viewer.querySelector('[data-strip-error]');
  const ns = 'http://www.w3.org/2000/svg';
  const create = (tag, attrs, content = '') => {
    const elem = document.createElementNS(ns,tag);
    for (const [name,val] of Object.entries(attrs)) elem.setAttribute(name, val);
    elem.textContent = content;
    chart.append(elem);
  };
  let scene = 0;
  let mode = 'surface';
  const render = viewer.querySelector('[data-render]');
  const scale = viewer.querySelector('[data-scale]');
  function showSurface() {
    const frame = data[scene];
    const result = window.roadSurfaces.find(row => row.stamp === frame.stamp);
    const error = mode === 'error';
    viewer.querySelectorAll('[data-mode]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    });
    render.src = viewer.dataset.base + frame.stamp + '-' + mode + (error ? '.png' : '.webp');
    const label = viewer.querySelector('[data-mode="'+mode+'"]').textContent;
    render.alt = photo.alt + ' · ' + label;
    render.parentElement.classList.toggle('road-residual',error);
    scale.classList.toggle('road-error-key',error);
    const unit = ne ? ' सेमि' : ' cm';
    viewer.querySelector('[data-scale-min]').textContent = format(error ? 0 : -6,0) + unit;
    viewer.querySelector('[data-scale-max]').textContent = format(error ? 2 : 16,0) + '+' + unit;
    const notes = {
      surface: ne ? 'उचाइ ६ गुणा ठूलो देखाइएको छ।' : 'Vertical relief exaggerated 6×.',
      lidar: ne ? 'सोही कोण र मापनमा लाइडारले मापन गरेका कोषहरू।' : 'LiDAR-measured cells, at the same angle and scale.',
      error: ne ? 'बायाँबाट दायाँ दूरी २.१६–७.०८ मि। खरानी रङमा मापन उपलब्ध छैन।' : 'Near to far, left to right (2.16–7.08 m). Grey cells have no reference.'
    };
    const mean = ne ? 'औसत निरपेक्ष त्रुटि ' : 'Frame MAE ';
    viewer.querySelector('[data-render-note]').textContent = notes[mode] + ' ' + mean + format(result.mae,2) + unit + (ne ? '।' : '.');
    const scaleLabel = error ? (ne ? 'निरपेक्ष त्रुटि' : 'Absolute error') : (ne ? 'उचाइ' : 'Height');
    scale.setAttribute('aria-label',scaleLabel + ' ' + scale.textContent);
  }
  function showStripMeasurements(track) {
    const cm = ne ? ' सेमि' : ' cm';
    const heights = track.pred.filter(Number.isFinite);
    const errors = [];
    track.lidar.forEach((measured, index) => {
      if (Number.isFinite(measured) && Number.isFinite(track.pred[index])) {
        errors.push(Math.abs(track.pred[index] - measured));
      }
    });
    const low = format(Math.min(...heights),1);
    const high = format(Math.max(...heights),1);
    stripHeights.textContent = heights.length ? low + (ne ? ' देखि ' : ' to ') + high + cm : '—';
    const measured = format(track.lidar.filter(Number.isFinite).length,0);
    const total = format(track.pred.length,0);
    stripCount.textContent = ne ? total + ' मध्ये ' + measured : measured + ' of ' + total;
    const sum = errors.reduce((total,error) => total + error,0);
    stripError.textContent = errors.length ? format(sum/errors.length,2) + cm : '—';
  }
  function draw() {
    const frame = data[scene];
    const track = frame.tracks[+range.value];
    const unit = ne ? ' मि.' : ' m';
    const offset = format(track.lateral,2) + unit;
    range.setAttribute('aria-valuetext',offset);
    viewer.querySelector('output').textContent = offset;
    photoLine.setAttribute('points',track.pixels.map(p => p.join(',')).join(' '));
    cameraLabel.textContent = frame.stamp;
    showStripMeasurements(track);
    chart.replaceChildren();
    const heights = frame.tracks.flatMap(t => [...t.pred, ...t.lidar.filter(Number.isFinite)]);
    const bottom = Math.floor(Math.min(...heights)/5)*5;
    const top = Math.max(bottom+5, Math.ceil(Math.max(...heights)/5)*5);
    const width = chart.clientWidth;
    const height = chart.clientHeight;
    chart.setAttribute('viewBox', `0 0 ${width} ${height}`);
    const left = 28;
    const right = width - 20;
    const x = i => left + (right-left)*i/(track.pred.length-1);
    const y = h => 9 + (height-34)*(top-h)/(top-bottom);
    for (let h=bottom; h<=top; h+=5) {
      create('line',{x1:left,y1:y(h),x2:right,y2:y(h),stroke:'#d9e3e3'});
      create('text',{x:left-7,y:y(h)+4,'text-anchor':'end'},format(h,0));
    }
    for (const i of [0,61,128,163]) create('text',{x:x(i),y:height-5,'text-anchor':'middle'},format(2.175+0.03*i,1));
    create('polyline',{points:track.pred.map((h,i)=>x(i)+','+y(h)).join(' '),fill:'none',stroke:'#08736c','stroke-width':2.6});
    track.lidar.forEach((h,i) => { if (h!==null) create('circle',{cx:x(i),cy:y(h),r:1.9,fill:'#b14c1f'}); });
  }
  function selectTrackAt(event) {
    // All strips are projected into the camera SVG's coordinate system.
    const svg = photoLine.ownerSVGElement;
    const point = new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
    let closest = 0;
    let best = Infinity;
    data[scene].tracks.forEach((track, index) => {
      for (const [x,y] of track.pixels) {
        const distance = (point.x-x)**2 + (point.y-y)**2;
        if (distance < best) {
          best = distance;
          closest = index;
        }
      }
    });
    if (closest !== range.valueAsNumber) {
      range.value = closest;
      draw();
    }
  }
  let drag = null;
  photoPanel.dataset.draggable = '';
  photo.draggable = false;
  photoPanel.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = {id:event.pointerId, startX:event.clientX, startY:event.clientY, active:event.pointerType !== 'touch'};
    photoPanel.setPointerCapture(event.pointerId);
    if (drag.active) selectTrackAt(event);
  });
  photoPanel.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    if (!drag.active) {
      const dx = Math.abs(event.clientX-drag.startX);
      if (dx < 5 || dx < Math.abs(event.clientY-drag.startY)) return;
      drag.active = true;
    }
    selectTrackAt(event);
  });
  photoPanel.addEventListener('pointerup', event => {
    if (drag?.id === event.pointerId) selectTrackAt(event);
  });
  photoPanel.addEventListener('lostpointercapture', event => {
    if (drag?.id === event.pointerId) drag = null;
  });
  function select(i) {
    scene=i;
    const btn = viewer.querySelectorAll('[data-scene]')[i];
    viewer.querySelectorAll('[data-scene]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    photo.src=viewer.dataset.base+data[i].stamp+'.webp';
    photo.alt=btn.textContent.trim();
    viewer.querySelector('.road-area').setAttribute('points',data[i].outline.map(p=>p.join(',')).join(' '));
    showSurface();
    draw();
  }
  viewer.querySelectorAll('[data-scene]').forEach((btn,i)=>btn.addEventListener('click',()=>select(i)));
  viewer.querySelectorAll('[data-mode]').forEach(btn=>btn.addEventListener('click',()=>{
    mode=btn.dataset.mode;
    showSurface();
  }));
  range.addEventListener('input',draw);
  viewer.querySelectorAll('[data-controls]').forEach(el=>el.hidden=false);
  select(0);
  new ResizeObserver(draw).observe(chart);
})();
