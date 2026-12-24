// Derive the index from the translated headings so links cannot get out of sync.
const directory = document.querySelector("#project-list");
const directoryToggle = document.querySelector(".directory-toggle");
const studies = [...document.querySelectorAll(".projects-page article")];
const translatedPage = document.querySelector(".language-switch a:not(.active-lang)");
const nepaliProjects = document.documentElement.lang === "ne";
let lastProject;

for (const study of studies) {
  const heading = study.querySelector("h2, h3").cloneNode(true);
  heading.querySelector("span")?.remove(); // Earlier projects include the year.
  const link = document.createElement("a");
  link.href = "#" + study.id;
  link.textContent = heading.textContent;
  directory.appendChild(link);
}

function showDirectory(open) {
  directory.hidden = !open;
  directoryToggle.setAttribute("aria-expanded", String(open));
}

const count = nepaliProjects ? nepaliDigits(studies.length) : studies.length;
directoryToggle.textContent = nepaliProjects ? `सूची (${count})` : `Index (${count})`;
directoryToggle.hidden = false;
directoryToggle.addEventListener("click", (event) => {
  showDirectory(directory.hidden);
  if (!directory.hidden && event.detail === 0) directory.firstElementChild.focus();
});
document.querySelector(".projects-intro").addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  showDirectory(false);
  const study = document.getElementById(link.hash.slice(1));
  if (directory.contains(link)) {
    study.tabIndex = -1;
    study.focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !directory.hidden && !document.querySelector("dialog[open]")) {
    showDirectory(false);
    directoryToggle.focus();
  }
});

// In a row of projects, prefer the one the visitor interacted with.
document.querySelector(".projects-page").addEventListener("click", (event) => {
  lastProject = event.target.closest("article");
});

function syncProjectLink() {
  const top = document.querySelector(".site-header").getBoundingClientRect().bottom;
  const line = top + Math.min(150, (innerHeight - top) * .3);
  const atReadingLine = (study) => {
    const rect = study.getBoundingClientRect();
    return rect.top <= line && rect.bottom > line;
  };
  const anchor = document.getElementById(location.hash.slice(1));
  const anchorTop = anchor?.getBoundingClientRect().top;
  // Short projects near the footer cannot scroll all the way up to the header.
  const headingInView = anchorTop >= top - 40 && anchorTop < innerHeight - 24;
  const lastRect = lastProject?.getBoundingClientRect();
  const lastVisible = lastRect && Math.min(lastRect.bottom, innerHeight) - Math.max(lastRect.top, top);
  if (lastRect && lastVisible > Math.min(120, lastRect.height * .6) && scrollY > 60) {
    translatedPage.hash = lastProject.id;
  } else if (headingInView || (anchor?.matches("article") && atReadingLine(anchor))) {
    translatedPage.hash = location.hash;
  } else if (scrollY < 60) {
    translatedPage.hash = "";
  } else {
    translatedPage.hash = studies.find(atReadingLine)?.id || "";
  }
}

// Keep normal link navigation, including keyboard activation and opening a new tab.
translatedPage.addEventListener("click", syncProjectLink);
translatedPage.addEventListener("contextmenu", syncProjectLink);

// Both stages of a scene come from the same timestamp in the published comparison.
const example = document.querySelector(".alarm-example");
const controls = example.querySelector(".frame-controls");
const frames = example.querySelectorAll(".frame-set > div");
const buttons = controls.querySelectorAll("button");

function showFrame() {
  const { scene } = controls.querySelector('[data-scene][aria-pressed="true"]').dataset;
  const { stage } = controls.querySelector('[data-stage][aria-pressed="true"]').dataset;
  for (const frame of frames) {
    frame.hidden = frame.dataset.scene !== scene || frame.dataset.stage !== stage;
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const choice of button.parentElement.querySelectorAll("button")) {
      choice.setAttribute("aria-pressed", String(choice === button));
    }
    showFrame();
  });
}

showFrame();
controls.hidden = false;

// The HTML includes a default view so each example works without JavaScript.
for (const comparison of document.querySelectorAll(".case-views")) {
  const choices = comparison.querySelector(".view-switch");
  const panels = comparison.querySelectorAll(".view-panel");
  const options = choices.querySelectorAll("button");
  options.forEach((option, index) => {
    option.addEventListener("click", () => {
      options.forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
        panels[i].hidden = i !== index;
      });
    });
  });
  choices.hidden = false;
}

// Keep the full-resolution image pannable on phones, with controls outside the image.
const viewer = document.querySelector(".image-lightbox");
const picture = viewer.querySelector("img");
const viewport = document.createElement("div");
viewport.className = "project-image-viewport";
picture.replaceWith(viewport);
viewport.appendChild(picture);

const zoom = document.createElement("button");
zoom.className = "project-zoom";
zoom.type = "button";
viewport.after(zoom);
function setZoom(expanded) {
  viewport.classList.toggle("is-zoomed", expanded);
  zoom.textContent = expanded ? "−" : "+";
  zoom.setAttribute("aria-label", expanded
    ? (nepaliProjects ? "पूरै चित्र हेर्नुहोस्" : "Fit image to screen")
    : (nepaliProjects ? "चित्र ठूलो पार्नुहोस्" : "Zoom in"));
  viewport.tabIndex = expanded ? 0 : -1;
  viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
  viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
}
function toggleZoom() {
  const expanded = !viewport.classList.contains("is-zoomed");
  setZoom(expanded);
  if (expanded) viewport.focus({ preventScroll: true });
}
zoom.addEventListener("click", toggleZoom);
picture.addEventListener("click", toggleZoom);
viewer.addEventListener("close", () => setZoom(false));
setZoom(false);
