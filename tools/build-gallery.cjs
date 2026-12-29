// Run node tools/build-gallery.cjs after updating the shared albums or the gallery headers.
const fs = require("node:fs");
const path = require("node:path");
const albums = require("../assets/js/gallery-data.js");
const root = path.join(__dirname, "..");
const groups = [
  ["work", "Research & work", "काम र अनुसन्धान", "phd-2014-academic", "50% 8%"],
  ["conferences", "Conferences", "सम्मेलन", "iwpr-2016-talk", "50% 46%"],
  ["personal", "Family & personal life", "घरपरिवार", "family-flowers", "50% 30%"],
  ["travel", "Personal travel", "घुमफिर", "seattle-2014-space-needle", "50% 30%"],
  ["nepal", "Nepal visits", "नेपाल जाँदा", "arghakhanchi-2020-fields-enhanced", "50% 56%"],
].map(([id, en, ne, file, position]) => {
  const items = albums.filter(album => album.category === id);
  const cover = items.flatMap(album => album.photos).find(photo => photo.file === `${file}.webp`);
  if (!cover) throw Error(`Unknown cover for ${id}: ${file}`);
  return { id, en, ne, items, cover, position };
});
if (groups.reduce((sum, group) => sum + group.items.length, 0) !== albums.length) throw Error("Check gallery groups");

const html = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const lang of ["en", "ne"]) {
  const ne = lang === "ne";
  const dir = path.join(root, ne ? "ne" : "");
  const prefix = ne ? "../" : "";
  const gallery = path.join(dir, "gallery.html");
  const number = value => ne ? String(value).replace(/\d/g, d => "०१२३४५६७८९"[d]) : String(value);
  const count = list => {
    const n = list.length;
    const p = list.reduce((sum, album) => sum + album.photos.length, 0);
    return ne ? `${number(n)} एल्बम · ${number(p)} फोटो` : `${n} album${n === 1 ? "" : "s"} · ${p} photo${p === 1 ? "" : "s"}`;
  };
  const cards = groups.map(({ id, items, cover, position, [lang]: name }, index) => {
    const base = `${prefix}assets/images/gallery/`;
    return `      <a class="gallery-group" data-category="${id}" href="gallery/${id}.html">
        <span class="gallery-cover"><img src="${base}thumbs/${cover.file}" srcset="${base}thumbs/small/${cover.file} 320w, ${base}thumbs/${cover.file} 560w, ${base}viewer/${cover.file} 900w" sizes="(max-width: 620px) 40vw, (max-width: 850px) 48vw, ${index < 2 ? "min(48vw, 600px)" : "min(32vw, 390px)"}" alt="" style="object-position: ${position}"${cover.tone ? ` data-tone="${cover.tone}"` : ""}${index === 0 ? ' fetchpriority="high"' : ""}></span>
        <span class="gallery-group-label"><strong>${html(name)}</strong><span>${count(items)}</span></span>
        <span class="gallery-arrow" aria-hidden="true">→</span>
      </a>`;
  }).join("\n");
  // Use the two existing gallery pages as templates for the shared masthead and footer.
  const index = fs.readFileSync(gallery, "utf8").replace(/\r\n/g, "\n")
    .replace(/<p class="gallery-count">.*?<\/p>/, `<p class="gallery-count">${count(albums)}</p>`)
    .replace(/(<nav class="gallery-groups"[^>]*>)[\s\S]*?<\/nav>/, `$1\n${cards}\n    </nav>`);
  fs.writeFileSync(gallery, index);
  fs.mkdirSync(path.join(dir, "gallery"), { recursive: true });

  for (const group of groups) {
    const { id, items, cover } = group;
    const name = html(group[lang]);
    const title = name + (ne ? " | फोटो ग्यालरी | दीपक घिमिरे" : " | Photo Gallery | Deepak Ghimire");
    const description = `${name} · ${count(items)}. ${items.map(a => html(a.title[lang])).join(" · ")}`;
    const others = groups.filter(g => g !== group).map(g =>
      `        <a href="${g.id}.html">${html(g[lang])} <span aria-hidden="true">→</span></a>`).join("\n");
    const main = `  <main id="main-content" class="gallery-page" tabindex="-1">
    <div class="page-hero gallery-hero">
      <div class="gallery-hero-heading">
        <h1>${name}</h1>
        <p class="gallery-count">${count(items)}</p>
      </div>
      <a class="gallery-back" href="../gallery.html"><span aria-hidden="true">←</span> ${ne ? "सबै समूह" : "All collections"}</a>
    </div>
    <section class="gallery-collection" aria-label="${ne ? "फोटोका एल्बम" : "Photo albums"}">
      <div class="gallery-albums" id="gallery-albums" data-category="${id}"></div>
      <noscript>
${items.map(album => `        <h2>${html(album.title[lang])} · ${html(album.date[lang])}</h2>
        <ul>${album.photos.map(photo => `<li><a href="../${prefix}assets/images/gallery/${photo.file}">${html(photo[lang])}</a></li>`).join("")}</ul>`).join("\n")}
      </noscript>
    </section>
    <nav class="gallery-more" aria-labelledby="other-groups">
      <h2 id="other-groups">${ne ? "अन्य समूह" : "More collections"}</h2>
      <div>
${others}
      </div>
    </nav>
  </main>`;
    const page = index.replace(/  <main [\s\S]*?<\/main>/, "<!-- collection -->")
      .replace(/(href|src)="(?!https:|#)/g, '$1="../')
      .replace(/gallery\.html/g, `gallery/${id}.html`)
      .replace(`aria-current="page" href="../gallery/${id}.html"`, 'aria-current="location" href="../gallery.html"')
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(/(property="og:title" content=")[^"]*/, `$1${title}`)
      .replace(/((?:name="description"|property="og:description") content=")[^"]*/g, `$1${description}`)
      .replace("assets/images/deepak-portrait.jpg", `assets/images/gallery/viewer/${cover.file}`)
      .replace("<!-- collection -->", main)
      .replace(/  <script>[\s\S]*?<\/script>/, `  <script src="../${prefix}assets/js/gallery-data.js?v=16"></script>
  <script src="../${prefix}assets/js/gallery.js?v=11"></script>`);
    fs.writeFileSync(path.join(dir, "gallery", `${id}.html`), page);
  }
}
