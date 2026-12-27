const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const isNepali = document.documentElement.lang === "ne";
const nepaliDigits = (value) => String(value).replace(/[0-9]/g, (digit) => "०१२३४५६७८९"[Number(digit)]);

// Keep the same section or filters when changing language, including on local previews.
const otherLanguage = document.querySelector(".language-switch a:not(.active-lang)");
const shareFilters = (fields) => {
  if (!otherLanguage) return;
  const url = new URL(location.href);
  const translated = new URL(otherLanguage.href);
  Object.entries(fields).forEach(([key, value]) => {
    for (const target of [url, translated]) {
      if (value) target.searchParams.set(key, value);
      else target.searchParams.delete(key);
    }
  });
  otherLanguage.href = translated.href;
  if (location.protocol !== "file:" && url.href !== location.href) {
    // Some browsers throttle rapid history updates while typing.
    try {
      history.replaceState(history.state, "", url);
    } catch {
      // Filtering and the language switch still work if history is restricted.
    }
  }
};

const header = document.querySelector(".site-header");
if (header && "ResizeObserver" in window) {
  const updateHeaderHeight = () => {
    document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
  };
  updateHeaderHeight();
  new ResizeObserver(updateHeaderHeight).observe(header);
}

const syncLanguageHash = otherLanguage && document.querySelector(".page-sections, .writing-page, .projects-page");
if (syncLanguageHash) {
  const syncSection = () => { otherLanguage.hash = location.hash; };
  window.addEventListener("hashchange", syncSection);
  syncSection();
}

if (navToggle && siteNav) {
  const setMenuExpanded = (expanded) => {
    navToggle.setAttribute("aria-expanded", String(expanded));
    navToggle.setAttribute("aria-label", isNepali
      ? (expanded ? "मेनु बन्द गर्नुहोस्" : "मेनु खोल्नुहोस्")
      : (expanded ? "Close menu" : "Open menu"));
    siteNav.classList.toggle("open", expanded);
  };

  window.addEventListener("pageshow", () => setMenuExpanded(false));
  siteNav.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !siteNav.contains(event.relatedTarget) && event.relatedTarget !== navToggle) {
      setMenuExpanded(false);
    }
  });
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    setMenuExpanded(!expanded);
  });
  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuExpanded(false);
  });
  document.addEventListener("click", (event) => {
    if (!siteNav.contains(event.target) && !navToggle.contains(event.target)) setMenuExpanded(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("open")) {
      setMenuExpanded(false);
      navToggle.focus();
    }
  });
}

// Keep the CV picker open while it is in use, and dismiss it outside the menu.
const cvMenus = document.querySelectorAll(".cv-download-menu");
if (cvMenus.length) {
  const positionCVMenu = (menu) => {
    if (!menu.open) return;
    const options = menu.querySelector(".cv-download-options");
    if (!options) return;
    options.style.removeProperty("left");
    options.style.removeProperty("right");
    const bounds = options.getBoundingClientRect();
    const shift = Math.min(innerWidth - 12 - bounds.right, Math.max(0, 12 - bounds.left));
    if (shift) options.style.right = -shift + "px";
  };
  cvMenus.forEach((menu) => {
    menu.addEventListener("toggle", () => positionCVMenu(menu));
    menu.addEventListener("focusout", (event) => {
      if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
    });
  });
  window.addEventListener("resize", () => cvMenus.forEach(positionCVMenu));
  document.addEventListener("click", (event) => {
    cvMenus.forEach((menu) => {
      if (!menu.contains(event.target)) menu.open = false;
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    cvMenus.forEach((menu) => {
      if (!menu.open) return;
      menu.open = false;
      menu.querySelector("summary")?.focus();
    });
  });
}

// Reuse each page's navigation so nested pages retain their language and paths.
if (siteNav) {
  const quickMenu = document.createElement("nav");
  quickMenu.className = "quick-menu";
  const onHomepage = Boolean(document.querySelector(".page-sections"));
  const menuLabel = isNepali ? (onHomepage ? "छोटो मेनु" : "मेनु") : "Quick menu";
  quickMenu.setAttribute("aria-label", menuLabel);
  quickMenu.hidden = true;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "quick-menu-toggle";
  toggle.textContent = menuLabel;
  toggle.title = toggle.textContent;
  toggle.setAttribute("aria-label", toggle.textContent);
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "quick-menu-links");
  quickMenu.appendChild(toggle);

  const links = document.createElement("div");
  links.id = "quick-menu-links";
  links.className = "quick-menu-links";
  links.hidden = true;
  quickMenu.appendChild(links);

  const setQuickMenuExpanded = (expanded) => {
    toggle.setAttribute("aria-expanded", String(expanded));
    links.hidden = !expanded;
    quickMenu.classList.toggle("is-expanded", expanded);
    if (expanded) restoreQuickMenuPosition();
  };
  toggle.addEventListener("click", () => setQuickMenuExpanded(links.hidden));
  document.addEventListener("click", (event) => {
    if (!links.hidden && !quickMenu.contains(event.target)) setQuickMenuExpanded(false);
  });
  quickMenu.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !quickMenu.contains(event.relatedTarget)) setQuickMenuExpanded(false);
  });
  quickMenu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !links.hidden) {
      setQuickMenuExpanded(false);
      toggle.focus();
    }
  });

  const heading = document.createElement("button");
  heading.type = "button";
  heading.className = "quick-menu-heading";
  heading.textContent = isNepali ? "मेनु सार्नुहोस्" : "Move menu";
  heading.title = isNepali
    ? (onHomepage
      ? "मेनु सार्न तान्नुहोस् वा किबोर्डका तीर भएका बटन थिच्नुहोस्"
      : "मेनु सार्न यसलाई तान्नुहोस् वा किबोर्डका तीर थिच्नुहोस्")
    : "Drag to move; arrow keys also move the menu";
  heading.setAttribute("aria-label", heading.title);
  links.appendChild(heading);

  siteNav.querySelectorAll(":scope > a").forEach((link) => {
    const quickLink = link.cloneNode(true);
    if (quickLink.classList.contains("active")) {
      quickLink.setAttribute("aria-current", "page");
    }
    links.appendChild(quickLink);
  });

  const homeLink = document.querySelector(".site-header .brand");
  const backToTop = document.createElement("button");
  backToTop.type = "button";
  backToTop.className = "quick-menu-top";
  backToTop.textContent = isNepali
    ? (onHomepage ? "↑ माथि जानुहोस्" : "↑ माथि फर्कनुहोस्")
    : "↑ Back to top";
  backToTop.addEventListener("click", () => {
    setQuickMenuExpanded(false);
    homeLink?.focus({ preventScroll: true });
    if (location.hash && location.protocol !== "file:") {
      history.replaceState(history.state, "", location.pathname + location.search);
      if (syncLanguageHash) otherLanguage.hash = "";
    }
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  });
  links.appendChild(backToTop);
  links.addEventListener("click", (event) => {
    if (event.target.closest("a")) setQuickMenuExpanded(false);
  });
  document.body.appendChild(quickMenu);
  document.body.classList.add("has-quick-menu");

  const desktopQuery = window.matchMedia("(min-width: 901px)");
  const quickMenuPositionKey = "deepak-quick-menu-position-v1";
  const quickMenuMargin = 12;

  const readQuickMenuPosition = () => {
    try {
      return JSON.parse(localStorage.getItem(quickMenuPositionKey) || "null");
    } catch {
      return null;
    }
  };

  const saveQuickMenuPosition = (left, top) => {
    try {
      localStorage.setItem(quickMenuPositionKey, JSON.stringify({ left, top }));
    } catch {
      // The menu remains draggable when browser storage is unavailable.
    }
  };

  const positionQuickMenu = (left, top, persist = false) => {
    if (quickMenu.hidden) return;
    const rect = quickMenu.getBoundingClientRect();
    const maxLeft = Math.max(quickMenuMargin, window.innerWidth - rect.width - quickMenuMargin);
    const maxTop = Math.max(quickMenuMargin, window.innerHeight - rect.height - quickMenuMargin);
    const nextLeft = Math.min(Math.max(quickMenuMargin, left), maxLeft);
    const nextTop = Math.min(Math.max(quickMenuMargin, top), maxTop);

    quickMenu.style.setProperty("--quick-menu-x", `${nextLeft}px`);
    quickMenu.style.setProperty("--quick-menu-y", `${nextTop}px`);
    quickMenu.classList.add("is-positioned");
    if (persist) saveQuickMenuPosition(nextLeft, nextTop);
  };

  const resetQuickMenuPosition = () => {
    quickMenu.classList.remove("is-positioned");
    quickMenu.style.removeProperty("--quick-menu-x");
    quickMenu.style.removeProperty("--quick-menu-y");
    try {
      localStorage.removeItem(quickMenuPositionKey);
    } catch {
      // Ignore unavailable browser storage.
    }
  };

  const restoreQuickMenuPosition = () => {
    const storedPosition = readQuickMenuPosition();
    if (Number.isFinite(storedPosition?.left) && Number.isFinite(storedPosition?.top)) {
      positionQuickMenu(storedPosition.left, storedPosition.top);
    }
  };

  let dragState = null;
  heading.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    const rect = quickMenu.getBoundingClientRect();
    dragState = {
      pointerId: event.pointerId,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    };
    heading.setPointerCapture(event.pointerId);
    quickMenu.classList.add("is-dragging");
    event.preventDefault();
  });

  heading.addEventListener("pointermove", (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    positionQuickMenu(event.clientX - dragState.offsetX, event.clientY - dragState.offsetY);
  });

  const finishQuickMenuDrag = (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    const rect = quickMenu.getBoundingClientRect();
    positionQuickMenu(rect.left, rect.top, true);
    quickMenu.classList.remove("is-dragging");
    dragState = null;
  };
  heading.addEventListener("pointerup", finishQuickMenuDrag);
  heading.addEventListener("pointercancel", finishQuickMenuDrag);
  heading.addEventListener("dblclick", resetQuickMenuPosition);
  heading.addEventListener("keydown", (event) => {
    if (event.key === "Home") {
      resetQuickMenuPosition();
      event.preventDefault();
      return;
    }
    const movement = event.shiftKey ? 24 : 10;
    const offsets = {
      ArrowLeft: [-movement, 0],
      ArrowRight: [movement, 0],
      ArrowUp: [0, -movement],
      ArrowDown: [0, movement],
    };
    const offset = offsets[event.key];
    if (!offset) return;
    const rect = quickMenu.getBoundingClientRect();
    positionQuickMenu(rect.left + offset[0], rect.top + offset[1], true);
    event.preventDefault();
  });

  const updateQuickMenu = () => {
    const shouldShow = desktopQuery.matches && window.scrollY >= 240;
    quickMenu.hidden = !shouldShow;
    if (!shouldShow && !links.hidden) setQuickMenuExpanded(false);
  };
  let scrollQueued = false;
  window.addEventListener("scroll", () => {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(() => {
      updateQuickMenu();
      scrollQueued = false;
    });
  }, { passive: true });
  desktopQuery.addEventListener("change", () => {
    updateQuickMenu();
    if (navToggle && desktopQuery.matches) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", isNepali ? "मेनु खोल्नुहोस्" : "Open menu");
      siteNav.classList.remove("open");
    }
  });
  let resizeQueued = false;
  window.addEventListener("resize", () => {
    if (resizeQueued || quickMenu.hidden || links.hidden || !quickMenu.classList.contains("is-positioned")) return;
    resizeQueued = true;
    window.requestAnimationFrame(() => {
      const rect = quickMenu.getBoundingClientRect();
      positionQuickMenu(rect.left, rect.top, true);
      resizeQueued = false;
    });
  }, { passive: true });
  window.addEventListener("pageshow", () => {
    setQuickMenuExpanded(false);
    updateQuickMenu();
  });
  updateQuickMenu();
}

const filterButtons = document.querySelectorAll(".filter-button");
const publicationList = document.querySelector("[data-publication-list]");
const newsToggle = document.querySelector("[data-news-toggle]");
const newsList = document.querySelector("[data-news-list]");
const experienceToggle = document.querySelector("[data-experience-toggle]");
const experienceExtraItems = document.querySelectorAll(".timeline-extra");

document.querySelectorAll(".writing-section").forEach((section) => {
  const toggle = section.querySelector(".explore-more");
  const olderEntries = [...section.querySelectorAll(".writing-entry")].slice(20);
  if (!toggle || !olderEntries.length) return;
  olderEntries.forEach((entry) => { entry.hidden = true; });
  const moreLabel = toggle.textContent;
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    olderEntries.forEach((entry) => { entry.hidden = expanded; });
    if (expanded) keepToggleVisible(toggle);
    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.textContent = expanded ? moreLabel : (isNepali ? "पहिले जति मात्र देखाउनुहोस्" : "Show fewer entries");
  });
  const revealTarget = () => {
    const target = olderEntries.find((entry) => entry.id && "#" + entry.id === location.hash);
    if (!target?.hidden) return;
    toggle.click();
    target.scrollIntoView();
  };
  revealTarget();
  window.addEventListener("hashchange", revealTarget);
});

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const actionIconClass = {
  paper: "link-icon",
  pdf: "pdf-icon",
  arxiv: "arxiv-icon",
  github: "github-icon",
  media: "link-icon",
};

const thumbnailSrc = (imagePath) => {
  const slash = imagePath.lastIndexOf("/");
  const dir = imagePath.slice(0, slash);
  const file = imagePath.slice(slash + 1).replace(/\.[^.]+$/, ".webp");
  return `${dir}/thumbs/${file}`;
};

const nepaliVenue = (venue) => nepaliDigits(venue)
  .replace("Accepted for publication", "प्रकाशनका लागि स्वीकृत")
  .replace("Submitted", "पेस गरिएको")
  .replace("DOI pending", "DOI आउन बाँकी")
  .replace("Published online", "अनलाइन प्रकाशित")
  .replace("Open Access", "निःशुल्क पढ्न मिल्छ")
  .replace(/\bJournal(?=\s*\/|$)/, "जर्नल")
  .replace(/\bConference(?=\s*\/|$)/, "सम्मेलन");

const renderPublicationCard = (publication) => {
  const imagePrefix = isNepali ? "../" : "";
  const localizedTitle = isNepali
    ? window.PUBLICATION_TITLES_NE?.[publication.title] || publication.title
    : publication.title;
  const fullImage = publication.image ? escapeHtml(imagePrefix + publication.image) : "";
  const thumbImage = publication.image ? escapeHtml(imagePrefix + thumbnailSrc(publication.image)) : "";
  const imageAlt = escapeHtml(isNepali ? localizedTitle : publication.imageAlt || publication.title);
  const imageTitle = escapeHtml(localizedTitle);
  const summary = isNepali
    ? window.PUBLICATION_SUMMARIES_NE?.[publication.title] || publication.summary
    : publication.summary;
  const visual = publication.image
    ? `<button class="pub-image-button" type="button" data-full-image="${fullImage}" data-image-title="${imageTitle}" aria-label="${isNepali ? `चित्र ठूलो बनाएर हेर्नुहोस् — ${imageTitle}` : `Expand graphical abstract for ${imageTitle}`}">
        <picture>
          <img class="pub-abstract" src="${thumbImage}" loading="${publication === window.PUBLICATIONS[0] ? "eager" : "lazy"}" decoding="async" alt="${imageAlt}">
        </picture>
      </button>`
    : `<span class="pub-icon ${escapeHtml(publication.icon || "chip")}"></span>`;

  const links = (publication.links || [])
    .map((link) => {
      const iconClass = actionIconClass[link.type] || "link-icon";
      const nepaliActionLabels = { Paper: "शोधपत्र हेर्नुहोस्", PDF: "पीडीएफ", Code: "कोड हेर्नुहोस्", GitHub: "GitHub", "Media Coverage": "समाचारमा", "Project details": "परियोजनाको विवरण" };
      const label = isNepali ? (nepaliActionLabels[link.label] || link.label) : link.label;
      if (link.type === "project") {
        return `<a href="${escapeHtml(link.url)}"><span class="action-icon ${iconClass}"></span>${escapeHtml(label)}</a>`;
      }
      return `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener"><span class="action-icon ${iconClass}"></span>${escapeHtml(label)}</a>`;
    })
    .join("");

  const details = publication.detailsHtml
    ? `<details class="pub-details">
        <summary>${isNepali ? "थप जानकारी (अंग्रेजीमा)" : "Paper details"}</summary>
        <div class="pub-details-body" lang="en">${isNepali ? '<p class="source-language-note" lang="ne">तलको विवरण मूल शोधपत्रकै भाषामा छ।</p>' : ""}${publication.detailsHtml}</div>
      </details>`
    : "";

  return `
    <article class="publication-card" data-topic="${escapeHtml(publication.topic)}" data-type="${escapeHtml(publication.type)}">
      <div class="pub-visual">
        <span class="pub-meta">${escapeHtml(isNepali ? nepaliVenue(publication.venue) : publication.venue)}</span>
        ${visual}
      </div>
      <div class="pub-body">
        <h2>${escapeHtml(localizedTitle)}</h2>
        ${isNepali && localizedTitle !== publication.title ? `<p class="pub-original-title" lang="en">${escapeHtml(publication.title)}</p>` : ""}
        <div class="pub-summary-row">
          <p>${escapeHtml(summary)}</p>
        </div>
        <div class="pub-actions">${links}${details}</div>
      </div>
    </article>`;
};

if (publicationList && Array.isArray(window.PUBLICATIONS)) {
  publicationList.innerHTML = window.PUBLICATIONS.map(renderPublicationCard).join("");
  publicationList.querySelectorAll(".publication-card").forEach((card) => {
    // Keep the full affiliation markers in the details, with a short byline above.
    const authors = card.querySelector(".author-list");
    if (!authors) return;
    const byline = document.createElement("p");
    byline.className = "pub-authors";
    byline.lang = "en";
    byline.append(...authors.cloneNode(true).childNodes);
    byline.querySelectorAll("sup, .corresponding-note").forEach((node) => node.remove());
    card.querySelector(".pub-summary-row").before(byline);
  });
}

const NEWS_VISIBLE_COUNT = 4;
const newsMonthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const nepaliNewsMonthLabels = ["जनवरी", "फेब्रुअरी", "मार्च", "अप्रिल", "मे", "जुन", "जुलाई", "अगस्ट", "सेप्टेम्बर", "अक्टोबर", "नोभेम्बर", "डिसेम्बर"];

const formatNewsDate = (date) => {
  const [year, month] = date.split("-").map(Number);
  return isNepali
    ? `${nepaliNewsMonthLabels[month - 1]} ${nepaliDigits(year)}`
    : `${newsMonthLabels[month - 1]} ${year}`;
};

const isNewsRecent = (date) => {
  const [year] = date.split("-").map(Number);
  return year === 2026;
};

const newsHighlights = [
  "Elsevier Journal of Systems Architecture",
  "Discover Artificial Intelligence",
  "Springer Nature",
  "IEEE Access",
  "ICLR 2027",
  "WACV 2026",
  "MDPI Sustainability",
  "MDPI Sensors",
  "MDPI Agriculture",
  "MDPI Electronics",
  "MDPI Mathematics",
  "Scientific Reports",
  "Clickmandu",
  "क्लिकमान्डु",
  "Diagnostics",
  "ICCAS 2024",
];

const highlightNewsText = (text) => {
  let html = escapeHtml(text);
  newsHighlights.forEach((term) => {
    const safeTerm = escapeHtml(term);
    html = html.split(safeTerm).join(`<span class="news-highlight">${safeTerm}</span>`);
  });
  return html;
};

const renderNewsItem = (item, index) => {
  const itemClass = index >= NEWS_VISIBLE_COUNT ? "news-item news-extra" : "news-item";
  const hiddenAttr = index >= NEWS_VISIBLE_COUNT ? " hidden" : "";
  const newBadgeHidden = isNewsRecent(item.date) ? "" : " hidden";
  const sourceLink = item.url
    ? ` <a class="news-source-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.linkLabel || (isNepali ? "स्रोत पढ्नुहोस्" : "Read source"))}<span aria-hidden="true"> ↗</span></a>`
    : "";

  return `
    <article class="${itemClass}"${hiddenAttr}>
      <time datetime="${escapeHtml(item.date)}">${escapeHtml(formatNewsDate(item.date))}</time>
      <span class="news-tags"><span class="news-tag news-tag--${escapeHtml(item.tag)}">${escapeHtml(item.tagLabel)}</span><span class="news-new"${newBadgeHidden}>${isNepali ? "नयाँ" : "New"}</span></span>
      <p>${highlightNewsText(item.text)}${sourceLink}</p>
    </article>`;
};

if (newsList && Array.isArray(window.NEWS)) {
  newsList.innerHTML = window.NEWS.map(renderNewsItem).join("");
}

// Collapsing a long section can move its toggle far above the viewport.
const keepToggleVisible = (toggle) => {
  const rect = toggle.getBoundingClientRect();
  if (rect.top < (header?.offsetHeight || 0) || rect.bottom > innerHeight) {
    toggle.scrollIntoView({ block: "center", behavior: "instant" });
  }
};

const newsExtraItems = document.querySelectorAll(".news-extra");

if (newsToggle) {
  if (newsExtraItems.length) {
    newsToggle.addEventListener("click", () => {
      const expanded = newsToggle.getAttribute("aria-expanded") === "true";
      newsToggle.setAttribute("aria-expanded", String(!expanded));
      newsExtraItems.forEach((item) => {
        item.hidden = expanded;
      });
      if (expanded) keepToggleVisible(newsToggle);
      newsToggle.textContent = isNepali
        ? (expanded ? "थप हेर्नुहोस्" : "कम देखाउनुहोस्")
        : (expanded ? "See more" : "Less");
    });
  } else {
    newsToggle.hidden = true;
  }
}

if (experienceToggle) {
  if (experienceExtraItems.length) {
    experienceToggle.addEventListener("click", () => {
      const expanded = experienceToggle.getAttribute("aria-expanded") === "true";
      experienceToggle.setAttribute("aria-expanded", String(!expanded));
      experienceExtraItems.forEach((item) => {
        item.hidden = expanded;
      });
      if (expanded) keepToggleVisible(experienceToggle);
      experienceToggle.textContent = expanded
        ? experienceToggle.dataset.moreLabel
        : experienceToggle.dataset.lessLabel;
    });
  } else {
    experienceToggle.hidden = true;
  }
}

const lightboxTriggers = document.querySelectorAll("button[data-full-image]");

if (lightboxTriggers.length) {
  const lightbox = document.createElement("dialog");
  lightbox.className = "image-lightbox";
  lightbox.setAttribute("aria-labelledby", "expanded-image-title");
  lightbox.innerHTML = `
    <div class="image-lightbox-panel">
      <button class="image-lightbox-close" type="button" autofocus aria-label="${isNepali ? "चित्र बन्द गर्नुहोस्" : "Close expanded image"}">&times;</button>
      <img class="image-lightbox-img" alt="">
      <p class="image-lightbox-title" id="expanded-image-title"></p>
    </div>`;
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector(".image-lightbox-img");
  const lightboxTitle = lightbox.querySelector(".image-lightbox-title");
  const lightboxClose = lightbox.querySelector(".image-lightbox-close");

  let opener;
  lightbox.addEventListener("close", () => {
    opener?.focus({ preventScroll: true });
    document.body.classList.remove("lightbox-open");
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-full-image]");
    if (!button) return;
    opener = button;
    lightboxImage.src = button.dataset.fullImage;
    lightboxImage.alt = button.querySelector("img")?.alt || "";
    lightboxTitle.textContent = button.dataset.imageTitle || "";
    lightbox.showModal();
    document.body.classList.add("lightbox-open");
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target === lightboxClose) {
      lightbox.close();
    }
  });
}

const search = document.querySelector("[data-publication-search]");
const typeFilter = document.querySelector("[data-publication-type]");
const additionalPapers = document.querySelector("#additional-papers");
if (search && publicationList && additionalPapers) {
  const cards = [...publicationList.querySelectorAll(".publication-card")];
  const archive = [...additionalPapers.querySelectorAll(".other-pub-list > li")];
  const count = document.querySelector("[data-publication-count]");
  const empty = document.querySelector("[data-publication-empty]");
  const normalizeSearch = (text) =>
    text.normalize("NFC").toLocaleLowerCase()
      .replace(/[०-९]/g, (digit) => "०१२३४५६७८९".indexOf(digit));
  const entries = [...cards, ...archive].map((element, index) => {
    const paper = window.PUBLICATIONS[index];
    const translated = paper
      ? [window.PUBLICATION_TITLES_NE?.[paper.title], window.PUBLICATION_SUMMARIES_NE?.[paper.title], paper.summary, paper.venue]
      : [element.querySelector("[data-title-ne]")?.dataset.titleNe];
    return {
      element,
      type: element.dataset.type || (element.querySelector(".other-pub-type.conf") ? "conference" : "journal"),
      searchText: normalizeSearch([element.textContent, ...translated].join(" "))
        .replace(/deepak ghimire|दीपक घिमिरे/g, "deepak ghimire दीपक घिमिरे"),
    };
  });
  // Number the full list once, so filtering preserves each paper's original position.
  entries.forEach(({ element }, index) => {
    const number = document.createElement("span");
    const label = String(index + 1).padStart(2, "0");
    number.className = "publication-number";
    number.textContent = isNepali ? nepaliDigits(label) : label;
    element.querySelector(".pub-body h2, .other-pub-head").prepend(number);
  });
  const clear = document.querySelector("[data-clear-filters]");
  const topicNames = Array.from(filterButtons, (button) => button.dataset.filter);
  let topic;
  const readFilters = () => {
    const params = new URLSearchParams(location.search);
    topic = topicNames.includes(params.get("topic")) ? params.get("topic") : "all";
    search.value = params.get("q") || "";
    typeFilter.value = ["journal", "conference"].includes(params.get("type")) ? params.get("type") : "all";
    updatePublications();
  };

  const updatePublications = () => {
    const words = normalizeSearch(search.value.trim()).split(/\s+/).filter(Boolean);
    const selectedType = typeFilter?.value || "all";
    entries.forEach(({ element, type, searchText }) => {
      element.hidden = (topic !== "all" && element.dataset.topic !== topic) ||
        (selectedType !== "all" && type !== selectedType) ||
        !words.every((word) => searchText.includes(word));
    });
    const visibleCards = cards.filter((card) => !card.hidden).length;
    const visibleArchive = archive.filter((paper) => !paper.hidden).length;
    const visibleCount = visibleCards + visibleArchive;
    publicationList.hidden = visibleCards === 0;
    additionalPapers.hidden = visibleArchive === 0;
    const allVisible = visibleCount === entries.length;
    count.textContent = isNepali
      ? (allVisible
        ? `${nepaliDigits(entries.length)} शोधपत्र`
        : `${nepaliDigits(entries.length)} मध्ये ${nepaliDigits(visibleCount)} शोधपत्र`)
      : (allVisible ? `${entries.length} papers` : `${visibleCount} of ${entries.length} papers`);
    empty.hidden = visibleCount > 0;
    clear.hidden = !search.value && topic === "all" && selectedType === "all";
    filterButtons.forEach((item) => {
      const active = item.dataset.filter === topic;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    shareFilters({
      topic: topic === "all" ? "" : topic,
      type: selectedType === "all" ? "" : selectedType,
      q: search.value.trim(),
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      topic = button.dataset.filter;
      updatePublications();
    });
  });
  clear.addEventListener("click", () => {
    topic = "all";
    typeFilter.value = "all";
    search.value = "";
    updatePublications();
    search.focus({ preventScroll: true });
  });
  search.addEventListener("input", updatePublications);
  typeFilter?.addEventListener("change", updatePublications);
  readFilters();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted && location.protocol !== "file:") readFilters();
  });
}
