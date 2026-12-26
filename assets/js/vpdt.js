(() => {
  const player = document.querySelector("#result");
  const picker = document.querySelector(".scene-picker");
  const stages = [...document.querySelectorAll("[data-stage]")];
  const scenes = [...picker.querySelectorAll("button")];
  const directory = new URL(".", player.src);
  const note = document.querySelector("#observation");
  const legend = document.querySelector("#legend");
  const link = document.querySelector("#video-link");
  let scene = scenes[0];
  let stage = stages[3];
  let pendingTime = null;

  function select(nextScene, nextStage) {
    if (nextScene === scene && nextStage === stage) return;
    const playing = !player.paused && !player.ended;
    const sameScene = nextScene === scene;
    const time = pendingTime ?? player.currentTime;
    const seek = sameScene && !player.ended && time > 0;
    player.pause();
    scene = nextScene;
    stage = nextStage;
    for (const button of scenes) button.setAttribute("aria-pressed", String(button === scene));
    for (const item of stages) {
      const file = scene.dataset.scene + "-" + item.dataset.stage;
      item.href = new URL(file + ".mp4", directory);
      item.querySelector("img").src = new URL(file + ".webp", directory);
      item.setAttribute("aria-pressed", String(item === stage));
    }
    const name = stage.querySelector("strong").lastChild.textContent.trim();
    document.querySelector("#stage-name").textContent = name;
    player.setAttribute("aria-label", scene.textContent.trim() + " · " + name);
    legend.hidden = stage.dataset.stage !== "view";
    note.textContent = legend.hidden ? stage.querySelector(".stage-detail").textContent : scene.dataset.note;
    link.href = stage.href;
    player.poster = stage.querySelector("img").src;
    player.onloadedmetadata = null;
    pendingTime = seek ? time : null;
    player.preload = seek ? "auto" : "none";
    player.src = stage.href;
    if (seek) player.onloadedmetadata = () => {
      player.currentTime = Math.min(time, player.duration);
      pendingTime = null;
    };
    if (playing) player.play().catch(() => {});
  }

  for (const button of scenes) button.addEventListener("click", () => select(button, stage));
  for (const item of stages) {
    item.setAttribute("role", "button");
    item.setAttribute("aria-pressed", String(item === stage));
    item.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(scene, item);
      if (player.getBoundingClientRect().top < 0) {
        picker.scrollIntoView({block: "start"});
      }
    });
    item.addEventListener("keydown", event => {
      if (event.key === " ") {
        event.preventDefault();
        item.click();
      }
    });
  }
  picker.hidden = false;
  document.querySelector(".pipeline-hint").hidden = false;
  const demo = document.querySelector(".desktop-view video");
  const openReplay = document.querySelector(".desktop-view figcaption a");
  const replays = document.querySelectorAll(".replay-picker a");
  for (const choice of replays) {
    choice.setAttribute("role", "button");
    choice.setAttribute("aria-pressed", String(choice.href === demo.src));
    choice.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (demo.src === choice.href) return;
      const playing = !demo.paused && !demo.ended;
      demo.pause();
      demo.poster = choice.dataset.poster;
      demo.src = openReplay.href = choice.href;
      demo.setAttribute("aria-label", choice.dataset.label);
      for (const item of replays) item.setAttribute("aria-pressed", String(item === choice));
      if (playing) demo.play().catch(() => {});
    });
    choice.addEventListener("keydown", event => {
      if (event.key === " ") {
        event.preventDefault();
        choice.click();
      }
    });
  }
  player.addEventListener("play", () => demo.pause());
  demo.addEventListener("play", () => player.pause());
})();
