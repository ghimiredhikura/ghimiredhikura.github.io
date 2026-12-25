// The native C++ program renders each pair and the four pipeline views.
(() => {
  const picker = document.querySelector(".scene-picker");
  const buttons = [...picker.querySelectorAll("button")];
  const compare = document.querySelector(".compare");
  const original = document.getElementById("original");
  const processed = document.getElementById("processed");
  const slider = compare.querySelector("input");
  const maps = [...document.querySelectorAll("[data-map]")];
  const folder = new URL(".", processed.src);
  const params = new URLSearchParams(location.search);
  const note = document.getElementById("observation");
  const before = compare.querySelector(".before-tag");
  const after = compare.querySelector(".after-tag");
  let current = buttons[0];
  let request = 0;

  function updatePosition() {
    const percent = slider.valueAsNumber;
    compare.style.setProperty("--position", percent + "%");
    before.hidden = percent < 27;
    after.hidden = percent > 73;
    slider.setAttribute("aria-valuetext", isNepali
      ? "पहिले " + nepaliDigits(percent) + " प्रतिशत, पछि " + nepaliDigits(100 - percent) + " प्रतिशत"
      : percent + "% before, " + (100 - percent) + "% after");
  }

  function remember() {
    shareFilters({
      scene: current === buttons[0] ? "" : current.dataset.key,
      split: slider.value === "42" ? "" : slider.value
    });
  }

  async function select(button) {
    // Keep the displayed pair intact until both new images are ready.
    const id = ++request;
    if (button === current) return;
    const { key, alt, note: text } = button.dataset;
    const targets = [original, processed, ...maps];
    const next = ["input", "output", ...maps.map(el => el.dataset.map)].map(type => {
      const img = new Image();
      img.src = new URL(key + "-" + type + ".webp", folder);
      return img;
    });
    try {
      await Promise.all(next.map(img => img.decode()));
    } catch {
      if (id === request) note.textContent = isNepali
        ? "तस्बिर खुलेन। फेरि प्रयास गर्नुहोस्।" : "This scene could not load. Try again.";
      return;
    }
    if (id !== request) return;
    targets.forEach((el, i) => { el.src = next[i].src; });
    processed.alt = alt;
    compare.style.aspectRatio = next[0].naturalWidth + " / " + next[0].naturalHeight;
    maps.forEach(el => { el.style.aspectRatio = compare.style.aspectRatio; });
    note.textContent = text;
    current = button;
    buttons.forEach(el => el.setAttribute("aria-pressed", String(el === button)));
    remember();
  }

  picker.hidden = false;
  buttons.forEach(button => button.addEventListener("click", () => select(button)));
  slider.addEventListener("input", updatePosition);
  slider.addEventListener("change", remember);
  if (/^\d{1,3}$/.test(params.get("split"))) slider.value = params.get("split");
  updatePosition();
  const chosen = buttons.find(button => button.dataset.key === params.get("scene"));
  if (chosen) select(chosen);
})();
