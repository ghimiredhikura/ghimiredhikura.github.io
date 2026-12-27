(() => {
  const study = document.querySelector(".emotiric");
  const controls = study.querySelector(".fer-stage-buttons");
  const scenes = study.querySelector(".fer-scene-buttons");
  const buttons = [...controls.querySelectorAll("button")];
  const resultButton = controls.querySelector('[aria-controls="fer-classify"]');
  const stages = [...study.querySelectorAll(".fer-stage")];
  const predictions = [...study.querySelectorAll("[data-prediction]")];
  const pictures = [...study.querySelectorAll("img[data-panel]")];
  const root = study.dataset.media;
  let scene = "surprise";

  function press(button, others) {
    for (const item of others) item.setAttribute("aria-pressed", String(item === button));
  }

  function fillVisibleStage() {
    for (const prediction of predictions) prediction.hidden = prediction.dataset.prediction !== scene;
    for (const image of pictures) {
      if (image.closest("[hidden], [data-prediction]")) continue;
      const source = new URL(`${root}${scene}-${image.dataset.panel}.webp`, location.href).href;
      if (image.src !== source) image.src = source;
    }
  }

  function showStage(button) {
    if (button.disabled) return;
    press(button, buttons);
    for (const stage of stages) stage.hidden = stage.id !== button.getAttribute("aria-controls");
    fillVisibleStage();
  }

  for (const button of buttons) {
    button.addEventListener("click", () => showStage(button));
  }

  const sceneButtons = [...scenes.querySelectorAll("button")];
  function chooseScene(button) {
    scene = button.dataset.scene;
    press(button, sceneButtons);
    const scoresOnly = button.hasAttribute("data-scores-only");
    for (const stage of buttons) stage.disabled = scoresOnly && stage !== resultButton;
    if (scoresOnly) showStage(resultButton);
    else fillVisibleStage();
  }
  for (const button of sceneButtons) {
    button.addEventListener("click", () => chooseScene(button));
  }

  controls.hidden = false;
  scenes.hidden = false;
  function restoreStage() {
    const button = buttons.find(item => "#" + item.getAttribute("aria-controls") === location.hash);
    if (button) showStage(button);
  }
  showStage(buttons[0]);
  restoreStage();
  window.addEventListener("hashchange", restoreStage);
  study.querySelector("[data-show-prediction]").addEventListener("click", () => {
    showStage(resultButton);
    study.querySelector("#fer-classify").focus({preventScroll: true});
  });

  const demo = study.querySelector("#emotiric-demo");
  const chapters = study.querySelector(".fer-demo-chapters");
  for (const button of chapters.querySelectorAll("[data-seek]")) {
    button.addEventListener("click", () => {
      chooseScene(sceneButtons.find(item => item.dataset.scene === button.dataset.clip));
      demo.currentTime = Number(button.dataset.seek);
      demo.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
    });
  }
  chapters.hidden = false;

  const split = study.querySelector(".fer-results-controls");
  const options = [...split.querySelectorAll("button")];
  const notes = [...study.querySelectorAll("[data-split-note]")];
  const values = [...study.querySelectorAll("[data-legacy][data-subject]")];
  for (const button of options) {
    button.addEventListener("click", () => {
      press(button, options);
      for (const cell of values) cell.textContent = cell.dataset[button.dataset.split];
      for (const note of notes) note.hidden = note.dataset.splitNote !== button.dataset.split;
    });
  }
  split.hidden = false;
})();
