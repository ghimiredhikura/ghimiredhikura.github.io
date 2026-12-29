(() => {
  const language = document.documentElement.lang === "ne" ? "ne" : "en";
  const ne = language === "ne";
  const base = new URL("../images/gallery/", document.currentScript.src).href;
  const local = (value) => value[language];
  const number = (value) => ne
    ? String(value).replace(/\d/g, (digit) => "०१२३४५६७८९"[Number(digit)])
    : String(value);
  const photoCount = (count) => ne ? `${number(count)} फोटो` : `${count} ${count === 1 ? "photo" : "photos"}`;
  const grid = document.querySelector(".gallery-albums");
  const previewImages = new Map();
  const pendingImages = new Map();
  const imageRevision = "?v=2";
  const previewUrl = (photo, small = false) => `${base}thumbs/${small ? "small/" : ""}${photo.file}${imageRevision}`;
  const detailUrl = (photo) => `${base}${window.innerWidth <= 900 ? "viewer/" : ""}${photo.file}${imageRevision}`;

  // Fetch card images only when they are near the viewport. Give the first visible cover priority.
  function loadPreview(img, highPriority = false) {
    if (img.hasAttribute("src")) return;
    img.fetchPriority = highPriority ? "high" : "auto";
    if (img.dataset.large) {
      img.srcset = img.offsetWidth > 320
        ? `${img.dataset.large} 1x, ${img.dataset.viewer} 2x`
        : `${img.dataset.src} 1x, ${img.dataset.large} 2x`;
    }
    img.src = img.dataset.src;
  }

  const previewObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      previewObserver.unobserve(target);
      loadPreview(target);
    });
  }, { rootMargin: "200px 0px" }) : null;

  // Share requests when a visitor opens a photo while it is being prefetched.
  function loadDetail(url, priority) {
    const pending = pendingImages.get(url);
    if (pending) {
      if (priority === "high") pending.img.fetchPriority = "high";
      return pending.ready;
    }
    const img = new Image();
    img.fetchPriority = priority;
    img.src = url;
    const ready = img.decode().finally(() => pendingImages.delete(url));
    pendingImages.set(url, { img, ready });
    return ready;
  }

  const dialog = document.createElement("dialog");
  dialog.className = "image-lightbox gallery-lightbox";
  dialog.setAttribute("aria-labelledby", "gallery-dialog-title");
  dialog.innerHTML = `
    <div class="gallery-viewer">
      <header class="gallery-viewer-header">
        <div><h2 id="gallery-dialog-title"></h2><p class="gallery-viewer-meta"></p></div>
        <button class="gallery-close" type="button" autofocus aria-label="${ne ? "फोटो बन्द गर्नुहोस्" : "Close photos"}">×</button>
      </header>
      <div class="gallery-viewer-stage">
        <button class="gallery-prev" type="button" aria-label="${ne ? "अघिल्लो फोटो" : "Previous photo"}">‹</button>
        <img class="gallery-viewer-image" alt="">
        <button class="gallery-next" type="button" aria-label="${ne ? "अर्को फोटो" : "Next photo"}">›</button>
      </div>
      <div class="gallery-viewer-caption">
        <p class="gallery-caption" aria-live="polite"></p>
        <span class="gallery-viewer-count" aria-live="polite"></span>
      </div>
      <div class="gallery-viewer-thumbs" aria-label="${ne ? "यस एल्बमका फोटो" : "Album photos"}"></div>
    </div>`;
  document.body.appendChild(dialog);

  const title = dialog.querySelector("h2");
  const meta = dialog.querySelector(".gallery-viewer-meta");
  const image = dialog.querySelector(".gallery-viewer-image");
  const caption = dialog.querySelector(".gallery-caption");
  const viewerCount = dialog.querySelector(".gallery-viewer-count");
  const thumbnails = dialog.querySelector(".gallery-viewer-thumbs");
  const previous = dialog.querySelector(".gallery-prev");
  const next = dialog.querySelector(".gallery-next");
  let currentAlbum;
  let currentIndex = 0;
  let opener;
  let imageRequest = 0;

  function showPhoto(index) {
    const direction = index < currentIndex ? -1 : 1;
    currentIndex = index;
    const photo = currentAlbum.photos[index];
    const request = ++imageRequest;
    const preview = previewImages.get(photo.file);
    const thumb = thumbnails.children[index]?.querySelector("img");
    image.src = preview?.naturalWidth ? preview.currentSrc : thumb?.naturalWidth ? thumb.currentSrc : previewUrl(photo, true);
    image.alt = photo[language];
    image.dataset.tone = photo.tone || "";
    caption.textContent = photo[language];
    viewerCount.textContent = `${number(index + 1)} / ${number(currentAlbum.photos.length)}`;
    previous.disabled = index === 0;
    next.disabled = index === currentAlbum.photos.length - 1;
    Array.from(thumbnails.children).forEach((button, i) => {
      button.setAttribute("aria-current", String(i === index));
    });
    if (thumb && thumbnails.scrollWidth > thumbnails.clientWidth) {
      const active = thumbnails.children[index];
      const center = active.getBoundingClientRect().left + active.offsetWidth / 2;
      thumbnails.scrollLeft += center - thumbnails.getBoundingClientRect().left - thumbnails.clientWidth / 2;
    }

    const url = detailUrl(photo);
    loadDetail(url, "high").then(() => {
      if (request !== imageRequest || !dialog.open) return;
      image.src = url;
      const connection = navigator.connection;
      if (connection?.saveData || /2g/.test(connection?.effectiveType || "")) return;
      const adjacent = currentAlbum.photos[index + direction] || currentAlbum.photos[index - direction];
      if (adjacent) loadDetail(detailUrl(adjacent), "low").catch(() => {});
    }).catch(() => {
      // Retain the available preview if the higher-resolution request fails.
    });
  }

  function openAlbum(album, index, button) {
    currentAlbum = album;
    opener = button;
    title.textContent = local(album.title);
    meta.textContent = `${local(album.place)} · ${local(album.date)}`;
    previous.hidden = next.hidden = album.photos.length < 2;
    thumbnails.hidden = album.photos.length < 2;
    thumbnails.replaceChildren(...album.photos.map((photo, i) => {
      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.setAttribute("aria-label", photo[language]);
      const img = document.createElement("img");
      img.src = previewUrl(photo, true);
      img.alt = "";
      img.decoding = "async";
      img.fetchPriority = "low";
      img.dataset.tone = photo.tone || "";
      thumb.append(img);
      thumb.addEventListener("click", () => showPhoto(i));
      return thumb;
    }));
    dialog.showModal();
    showPhoto(index);
    document.body.classList.add("lightbox-open");
  }

  // Horizontal swipes change the image. Leave vertical scrolling and pinch zoom to the browser.
  let swipeStart;
  image.addEventListener("pointerdown", (event) => {
    swipeStart = event.pointerType === "touch" && event.isPrimary ? event : null;
    if (swipeStart) image.setPointerCapture(event.pointerId);
  });
  // A horizontal flick can otherwise consume the next tap on the close button.
  image.addEventListener("touchmove", (event) => {
    if (!swipeStart || !event.cancelable || event.touches.length !== 1) return;
    const dx = Math.abs(event.touches[0].clientX - swipeStart.clientX);
    const dy = Math.abs(event.touches[0].clientY - swipeStart.clientY);
    if (dx > 10 && dx > dy * 1.5) event.preventDefault();
  }, { passive: false });
  image.addEventListener("pointercancel", () => { swipeStart = null; });
  image.addEventListener("pointerup", (event) => {
    if (!swipeStart || event.pointerId !== swipeStart.pointerId) return;
    const dx = event.clientX - swipeStart.clientX;
    const dy = event.clientY - swipeStart.clientY;
    swipeStart = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0 && !next.disabled) showPhoto(currentIndex + 1);
    if (dx > 0 && !previous.disabled) showPhoto(currentIndex - 1);
  });
  previous.addEventListener("click", () => showPhoto(currentIndex - 1));
  next.addEventListener("click", () => showPhoto(currentIndex + 1));
  dialog.querySelector(".gallery-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    imageRequest++;
    document.body.classList.remove("lightbox-open");
    opener?.focus({ preventScroll: true });
  });
  document.addEventListener("keydown", (event) => {
    if (!dialog.open) return;
    if (event.key === "ArrowLeft" && !previous.disabled) {
      event.preventDefault();
      showPhoto(currentIndex - 1);
    } else if (event.key === "ArrowRight" && !next.disabled) {
      event.preventDefault();
      showPhoto(currentIndex + 1);
    }
  });

  // Two or three images are visible together; every photo opens at its own position in the album.
  for (const album of galleryAlbums) {
    if (album.category !== grid.dataset.category) continue;
    const event = document.createElement("article");
    event.className = "gallery-event";
    event.dataset.category = album.category;
    const pictures = document.createElement("div");
    pictures.className = "gallery-event-photos";
    if (album.layout === "documents") pictures.classList.add("gallery-document-photos");
    const visibleCount = Math.min(album.photos.length, 3);
    pictures.dataset.count = String(visibleCount);
    album.photos.slice(0, visibleCount).forEach((photo, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "gallery-photo";
      button.setAttribute("aria-label", `${photo[language]} ${ne ? "फोटो ठूलो बनाएर हेर्नुहोस्" : "View photo"}`);
      const img = document.createElement("img");
      img.dataset.src = previewUrl(photo, true);
      // The larger cover uses a sharper thumbnail on high-density screens.
      if (i === 0) {
        img.dataset.large = previewUrl(photo);
        img.dataset.viewer = `${base}viewer/${photo.file}${imageRevision}`;
      }
      img.alt = photo[language];
      img.dataset.tone = photo.tone || "";
      img.decoding = "async";
      if (photo.position) img.style.objectPosition = photo.position;
      button.append(img);
      previewImages.set(photo.file, img);
      if (i === visibleCount - 1 && album.photos.length > visibleCount) {
        const more = document.createElement("span");
        more.className = "gallery-more-photos";
        more.textContent = `+${number(album.photos.length - visibleCount)}`;
        button.append(more);
      }
      button.addEventListener("click", () => openAlbum(album, i, button));
      pictures.append(button);
    });

    const info = document.createElement("div");
    info.className = "gallery-event-info";
    const heading = document.createElement("h2");
    const headingButton = document.createElement("button");
    headingButton.type = "button";
    headingButton.className = "gallery-event-title";
    headingButton.textContent = local(album.title);
    headingButton.setAttribute("aria-label", `${local(album.title)} · ${photoCount(album.photos.length)}`);
    headingButton.addEventListener("click", () => openAlbum(album, 0, headingButton));
    heading.append(headingButton);
    const place = document.createElement("p");
    place.className = "gallery-event-place";
    place.textContent = local(album.place);
    const details = document.createElement("div");
    details.className = "gallery-event-details";
    const date = document.createElement("span");
    date.textContent = local(album.shortDate || album.date);
    date.title = local(album.date);
    const total = document.createElement("span");
    total.className = "gallery-mobile-count";
    total.textContent = photoCount(album.photos.length);
    details.append(date, total);
    info.append(heading, place, details);
    event.append(pictures, info);
    grid.append(event);
  }

  let firstCover = true;
  previewImages.forEach((img) => {
    const rect = img.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      loadPreview(img, firstCover);
      firstCover = false;
    } else if (previewObserver) {
      previewObserver.observe(img);
    } else {
      img.loading = "lazy";
      loadPreview(img);
    }
  });
})();
