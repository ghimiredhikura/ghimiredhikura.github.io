(() => {
  const explorer = document.querySelector(".stereo-explorer");
  const scenes = [...explorer.querySelectorAll("[data-scene]")];
  const views = [...explorer.querySelectorAll("[data-view]")];
  const images = [...explorer.querySelectorAll(".stereo-image img")];
  const slider = explorer.querySelector("input");
  const frame = explorer.querySelector(".stereo-image");
  const labels = [...explorer.querySelectorAll(".stereo-labels span")];
  const status = explorer.querySelector("[role=status]");
  const detail = explorer.querySelector(".support-detail");
  const crops = [...detail.querySelectorAll("img")];
  const folder = new URL(".", images[0].src);
  let scene = scenes[0];
  let view = views[0];
  let request = 0;

  function move() {
    frame.style.setProperty("--split", slider.value + "%");
  }

  async function select(nextScene, nextView) {
    const id = ++request;
    const layers = nextView.dataset.view.split(" ");
    const showMatches = nextView.dataset.view === "matches";
    const files = showMatches ? [...layers, "detail-left", "detail-right"] : layers;
    const loaded = files.map(layer => {
      const image = new Image();
      image.src = new URL(nextScene.dataset.scene + "-" + layer + ".webp", folder);
      return image;
    });
    status.textContent = "";
    explorer.setAttribute("aria-busy", "true");
    try {
      await Promise.all(loaded.map(image => image.decode()));
    } catch {
      if (id === request) {
        status.textContent = status.dataset.error;
        explorer.removeAttribute("aria-busy");
      }
      return;
    }
    if (id !== request) return;
    scene = nextScene;
    view = nextView;
    for (const button of [...scenes, ...views]) {
      button.setAttribute("aria-pressed", String(button === scene || button === view));
    }
    const names = view.dataset.labels.split("|");
    images.forEach((image, index) => {
      image.hidden = index >= layers.length;
      labels[index].textContent = names[index] || "";
      if (!image.hidden) {
        image.src = loaded[index].src;
        image.alt = names[index] + " · " + scene.textContent.trim();
      }
    });
    frame.style.aspectRatio = loaded[0].naturalWidth + "/" + loaded[0].naturalHeight;
    frame.classList.toggle("single", layers.length === 1);
    slider.disabled = layers.length === 1;
    detail.hidden = !showMatches;
    if (showMatches) {
      crops.forEach((crop, index) => { crop.src = loaded[index + 1].src; });
      detail.querySelector("strong").textContent = scene.dataset.shift + " px";
    }
    explorer.querySelectorAll("[data-scale]").forEach(scale => {
      scale.hidden = scale.dataset.scale !== view.dataset.scaleType;
    });
    explorer.querySelectorAll("[data-result]").forEach(row => {
      row.hidden = row.dataset.result !== scene.dataset.scene;
    });
    explorer.removeAttribute("aria-busy");
  }

  scenes.forEach(button => button.addEventListener("click", () => select(button, view)));
  views.forEach(button => button.addEventListener("click", () => select(scene, button)));
  slider.addEventListener("input", move);
  move();
  explorer.querySelectorAll("[data-controls]").forEach(group => { group.hidden = false; });
})();
