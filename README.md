# Deepak Ghimire Personal Website

Static bilingual personal and academic website for Deepak Ghimire.

- Live site: [https://ghimiredeepak.com.np/](https://ghimiredeepak.com.np/)
- GitHub repository: [ghimiredhikura/ghimiredhikura.github.io](https://github.com/ghimiredhikura/ghimiredhikura.github.io)
- English pages are in the project root.
- Nepali pages are under `ne/`.
- GitHub Pages publishes the `main` branch and uses the custom domain stored in `CNAME`.

## Main Files

| Content | English | Nepali or shared data |
| --- | --- | --- |
| Homepage | `index.html` | `ne/index.html` |
| Selected projects | `projects.html` | `ne/projects.html` |
| Selected publications | `assets/js/publications-data.js` | `assets/js/publications-ne.js` |
| Additional publication archive | `publications.html` | `ne/publications.html` |
| Recent News | `assets/js/news-data.js` | `assets/js/news-ne.js` |
| Writing listings | `writing.html` | `ne/writing.html` |
| Full articles and notes | `writing/` | `ne/writing/` when a separate Nepali version exists |
| Gallery | `gallery.html` | `ne/gallery.html` |
| Photo collections | `gallery/*.html` | `ne/gallery/*.html` |
| Contact | `contact.html` | `ne/contact.html` |
| Shared behavior | `assets/js/main.js` | Used by both languages |
| Navigation and research search | `assets/css/header.css` | `assets/js/research-index.js` |
| Base styles | `assets/css/styles.css` | Used by both languages |
| Current visual overrides | `assets/css/redesign.css` | Used by both languages |
| Publication, writing, gallery and contact styles | `assets/css/pages.css` | Used by both languages |
| Images and publisher logos | `assets/images/` | Used by both languages |

## General Editing Rules

1. Save HTML, JavaScript, CSS, and Markdown files as UTF-8.
2. Keep the English and Nepali versions synchronized.
3. Put the newest publication, news item, or writing entry first. The website displays entries in file order; it does not sort them automatically.
4. Use natural Nepali based on the technical context. Do not translate technical terms word for word when that makes them unclear.
5. Keep published Nepali news articles in their original wording. Their titles and full article bodies should not be rewritten as translations.
6. Use lowercase, hyphenated filenames such as `new-paper-title.webp` and `new-article-title.html`.
7. Check relative paths carefully. Files under `ne/` normally need `../`; files under `ne/writing/` normally need `../../` to reach `assets/`.

## Preview Locally

Run a local web server instead of opening the HTML files directly:

```powershell
cd D:\deepak-website
python -m http.server 8000
```

Open these pages:

- `http://localhost:8000/`
- `http://localhost:8000/ne/`
- `http://localhost:8000/projects.html`
- `http://localhost:8000/ne/projects.html`
- `http://localhost:8000/publications.html`
- `http://localhost:8000/ne/publications.html`
- `http://localhost:8000/writing.html`
- `http://localhost:8000/ne/writing.html`

Use another port if `8000` is already occupied:

```powershell
python -m http.server 8080
```

## Refresh research search

After editing projects, publications or their translations, run `node tools/build-research-index.cjs` from the repository root. Include the updated `assets/js/research-index.js` with the page changes. The header loads it when visitors first open search. The generator reads project titles and links from both project pages, paper records from the publication scripts and additional papers from the bilingual metadata in `publications.html`.

To check the search, press `/` on a nested page and look up `LAVIC` or `LASPI`. Check that the project and paper links both open in the current language.

## Update Selected Projects

Use the Projects page to show a problem, Deepak’s contribution, and a working example or measured outcome. Keep citations and publication abstracts on Publications. Link to demos, code, or supporting results when available. For benchmarks, name the hardware and identify exactly what was timed.

Keep the article IDs identical in both languages so the language switch preserves links to a project. Store web-sized images in `assets/images/projects/`. The two pages share `assets/css/projects.css`, the comparison controls in `assets/js/projects.js`, and the image viewer in `assets/js/main.js`.

For a comparison, put the `.view-panel` elements in the same order as their `.view-switch` buttons. Leave just the default panel visible and give its button `aria-pressed="true"`. The switch appears when JavaScript loads. Keep the labels, captions, and source credits in both languages. The LiDAR height profiles use the same 10 cm grid as the map. In the replay, each cell represents 40 cm and the box follows an annotation in the recording.

## Add a Selected Publication

Selected publication cards are generated from `window.PUBLICATIONS` in `assets/js/publications-data.js`. They appear in the same order as the array.

### 1. Prepare the graphical abstract

When a publication has an image, add both versions with the same base filename:

```text
assets/images/new-paper.webp
assets/images/thumbs/new-paper.webp
```

Use thumbnails in the list at all screen widths. The full image loads when a reader opens the figure.

If no image is available, leave `image` empty and use one of the existing fallback icons:

```text
chip | face | traffic | color | driver | interaction
```

### 2. Add the English publication record

Add the new object near the top of `window.PUBLICATIONS` in `assets/js/publications-data.js`:

```js
{
  topic: "vision",
  type: "journal",
  venue: "Journal Name, 2026 · Q1 Journal",
  title: "Exact English Paper Title",
  summary: "A short two or three sentence explanation for a general technical reader.",
  image: "assets/images/new-paper.webp",
  imageAlt: "Graphical abstract for Exact English Paper Title",
  icon: "",
  links: [
    { label: "Paper", url: "https://doi.org/...", type: "paper" },
    { label: "PDF", url: "https://example.com/paper.pdf", type: "pdf" },
    { label: "GitHub", url: "https://github.com/...", type: "github" },
    { label: "Media Coverage", url: "https://news.example.com/...", type: "media" }
  ],
  detailsHtml: ""
},
```

Allowed `topic` values correspond to the existing filters:

```text
edge-ai | vision | agri | health | systems
```

Set `type` to `journal` or `conference` so the paper appears under the corresponding publication type in both languages.

Common link types are:

```text
paper | pdf | arxiv | github | media
```

To show the author byline, keep the authors in `<dd class="author-list">` inside the details and wrap affiliation numbers in `<sup>`. For expanded authors, affiliations, abstract, DOI, and keywords, copy the `detailsHtml` structure from an existing complete publication record. Escape double quotes inside the JavaScript string as `\"`.

### 3. Add the Nepali title and summary

Use the publication's exact English title as the key in both maps in `assets/js/publications-ne.js`:

```js
window.PUBLICATION_TITLES_NE = {
  "Exact English Paper Title": "सन्दर्भअनुसार स्वाभाविक नेपाली शीर्षक",
  // existing entries
};

window.PUBLICATION_SUMMARIES_NE = {
  "Exact English Paper Title": "प्राविधिक विषयलाई सामान्य पाठकले बुझ्ने गरी लेखिएको स्वाभाविक नेपाली सारांश।",
  // existing entries
};
```

The key must match `title` in `publications-data.js` character for character. The official English title and expanded publication details remain available on the Nepali page.

### 4. Validate the publication update

```powershell
node --check assets/js/publications-data.js
node --check assets/js/publications-ne.js
```

The publication URLs accept `topic`, `type` and `q`. For example, `publications.html?topic=edge-ai&type=journal` shows journal papers in efficient AI. The language switch carries the search and filters to the corresponding page. Load `publications-ne.js` in both languages to support bilingual searches.

Check the new card and every filter on both publication pages. Confirm that the graphical abstract opens at full size and all external links work.

## Add an Additional Publication to the Full Archive

The compact **Additional Papers / थप शोधपत्रहरू** archive is written directly in HTML.

1. Copy one complete `<li>...</li>` entry in `publications.html`.
2. Insert it at the correct date position inside `.other-pub-list`.
3. Update the type, venue, year, title, authors, and link.
4. Copy the matching entry into `ne/publications.html`.
5. In Nepali, keep the official title in `<small class="other-pub-original" lang="en">` and provide a natural Nepali heading in `<strong>`.

Example English entry:

```html
<li>
  <a href="https://doi.org/..." target="_blank" rel="noopener">
    <div class="other-pub-head">
      <span class="other-pub-type journal">Journal</span>
      <span class="other-pub-meta">Journal Name · 2026</span>
    </div>
    <strong>Official publication title</strong>
    <span class="other-pub-authors"><b>Deepak Ghimire</b>, Coauthor Name</span>
  </a>
</li>
```

Add the matching Nepali title to the English `<strong data-title-ne="…">` for bilingual search. Give both list items the same `data-topic`. Use `journal` or `conf` on `.other-pub-type` to set the publication type and its badge style.

## Add a Recent News Item

Recent News is generated from two parallel arrays:

- English: `assets/js/news-data.js`
- Nepali: `assets/js/news-ne.js`

On both homepages, Recent News appears before Research Identity. Keep English updates concise while retaining the research topic, a useful method or application detail, and the venue. Aim for a single line on desktop without dropping essential context; allow natural wrapping on narrower screens. Use an optional source link for further details.

Add the newest item at the top of both `window.NEWS` arrays:

```js
{
  date: "2026-09",
  tag: "journal",
  tagLabel: "Journal",
  text: "Paper title or concise update published in Journal Name.",
  url: "https://example.com/source", // optional
  linkLabel: "Read source"           // include when url is present
},
```

Nepali counterpart:

```js
{
  date: "2026-09",
  tag: "journal",
  tagLabel: "जर्नल",
  text: "उही समाचारको स्वाभाविक र सन्दर्भअनुसार स्पष्ट नेपाली विवरण।"
},
```

Available tag styles are:

```text
review | conference | journal | health | service | media
```

Important behavior:

- `date` must use `YYYY-MM`.
- Items are displayed in array order, so place the newest item first.
- The first four items are visible initially.
- Older items appear behind the **See more / थप हेर्नुहोस्** control.
- Items dated in 2026 receive the automatic **New / नयाँ** badge; older items do not.
- Venue names listed in `newsHighlights` in `assets/js/main.js` are emphasized. Add a new venue there only when it should receive the same emphasis.

Validate both files:

```powershell
node --check assets/js/news-data.js
node --check assets/js/news-ne.js
```

## Add a Published Article to Writing

Published article listings are maintained directly in:

- `writing.html`
- `ne/writing.html`

Use the same unique article slug as the `id` of each English and Nepali listing entry. Link each heading to its local article. For original Nepali articles, point the English switch to `../writing.html#article-slug` and date the byline using the listing’s `<time>` element. The shared `main.js` handles the button for entries after the twentieth.

### 1. Add or reuse the publisher logo

Store publisher logos in `assets/images/`, for example:

```text
assets/images/publisher_logo.png
```

Use the root path in `writing.html`:

```html
<img class="source-logo" src="assets/images/publisher_logo.png" alt="Publisher Name">
```

Use `../` in `ne/writing.html`:

```html
<img class="source-logo" src="../assets/images/publisher_logo.png" alt="Publisher Name">
```

### 2. Add the listing entry

Copy a complete `<article class="writing-entry">...</article>` block and place it first under the **Published Articles** section.

```html
<article class="writing-entry">
  <div class="writing-entry-meta">
    <span>Opinion</span>
    <img class="source-logo" src="assets/images/publisher_logo.png" alt="Publisher Name">
    <time datetime="2026-09-22T12:00:00+05:45">Displayed publication date</time>
  </div>
  <div class="writing-entry-copy">
    <h3 lang="ne">प्रकाशित लेखको मूल नेपाली शीर्षक</h3>
    <p><span class="writing-language-note">Published in Nepali · English summary</span>A natural two- or three-sentence English summary of the article’s main argument.</p>
    <div class="writing-entry-actions" aria-label="Read the full article in Nepali">
      <a class="read-local" href="writing/article-slug.html" hreflang="ne">Read full article here (Nepali)</a>
      <span class="read-separator">|</span>
      <a class="read-source" href="https://publisher.example/article" hreflang="ne" target="_blank" rel="noopener">Read on Publisher (Nepali)</a>
    </div>
  </div>
</article>
```

Use an ISO Gregorian value in the `datetime` attribute even when the visible date is written in Nepali or Bikram Sambat.

Then add the corresponding entry to `ne/writing.html`. Paths from that page normally use:

```text
../assets/images/...
../writing/...
```

For an article originally published in Nepali, keep its published Nepali title in both listings. In `writing.html`, add `lang="ne"` to the title and display the Gregorian publication date in English. Keep dates compact, for example `Nov 3, 2026 · 07:25 NPT`, preserving the original Nepal publication time when available. Write a natural two- or three-sentence English summary under the visible label `Published in Nepali · English summary`. Mark both full-article links with `(Nepali)` and `hreflang="ne"` so readers know the language before opening them. Keep the label inside the summary paragraph, as shown above, so it shares the same row in the mobile layout.

In `ne/writing.html`, keep the Nepali publication date, Nepali introduction, and Nepali reading links. Do not translate or rewrite the full published article body; the English listing offers a summary of the Nepali original, not a separate English publication. For an article originally published in English, use its English title and introduction without the Nepali-language label.

### 3. Add a local full-article page when needed

For an original Nepali portal article:

1. Copy an existing page under `writing/`.
2. Rename it to a descriptive slug such as `writing/article-slug.html`.
3. Update `<title>`, metadata, publication information, source link, heading, and article body.
4. Keep the published article wording unchanged.
5. Link both writing listings to that page when the same original article is shown in both languages.

For a site-authored bilingual research note:

```text
writing/note-slug.html
ne/writing/note-slug.html
```

Translate the explanation naturally for the Nepali page and preserve technical meaning. Check navigation, stylesheet, image, and back-link paths after copying a page between directories.

## Add a Research Note, Vlog, or Field Note

Use the second `.writing-section` in `writing.html` and `ne/writing.html`.

Copy an existing `.writing-entry`, place the newest entry first, and update:

- Content type
- Machine-readable and visible date
- Title
- Short description
- Local page, video, or external link
- Natural Nepali counterpart

## Update Homepage Content

Most profile content is written directly in `index.html` and `ne/index.html`, including:

- Hero text and metrics
- Research areas
- Independent projects
- Experience
- Education
- Academic service
- Public profiles
- Contact introduction
- Origin

When changing one of these areas, update both files in the same edit. Keep dates, organization names, links, and claims consistent while allowing the Nepali wording to read naturally.

### Independent projects

The `.projects-section` appears between Research Identity and Experience on both homepages. Each `.project-feature` contains an illustration, project name, development status, role, concise description, and public website link. Wrap its image in `.project-visual` so the illustration panel matches the text panel's height on larger screens. The ruled `.project-features` grid has two compact columns on larger screens and stacks with horizontal dividers on phones. SajiloDesk remains labelled "In active development" in both languages. Verify features against the live public website before updating them. SajiloDesk uses `assets/images/sajilodesk-project.svg`, based on its public logo and coral/purple palette. Keep project colors scoped to the feature in `redesign.css`.

Link only to the public SajiloDesk website, using `/en/` on the English homepage and `/ne/` on the Nepali homepage. Do not add its source repository or internal project details to the public portfolio.

The SajiloDesk illustration contains a real QR code for `https://sajilodesk.com/`; the standalone vector is `assets/images/sajilodesk-qr.svg`. Preserve its white quiet zone and verify it scans after any visual change. The illustration can be enlarged using the site's shared image viewer.

### Research metrics

Google Scholar numbers live in the homepage `.metrics-band` in both languages. Use the latest verified CV or profile when updating the article count, citation threshold, or h-index. The homepage currently shows 58 articles, more than 2,100 citations, and an h-index of 20.

### Replace the CV files

Keep the public filenames unchanged so the English and Nepali homepage links continue to work:

```text
assets/docs/deepak-ghimire-short-cv.pdf
assets/docs/deepak-ghimire-full-cv.pdf
```

Replace the first file with the one-page CV and the second with the complete CV. Confirm their displayed page counts remain accurate in `index.html` and `ne/index.html`.

Update the `?v=...` value on all four homepage CV links whenever replacing the PDFs (for example, `?v=20261209`). Use a fresh date or revision for each replacement so browsers request the updated files instead of reusing cached copies. Preserve `target="_blank"` so visitors can view each PDF before downloading it. The picker closes on an outside click or Escape; keep this behavior when changing its markup.

## Maintain the contact pages

The Contact tab links to `contact.html` or `ne/contact.html`. The original homepage forms remain available at `#contact`. Keep all four form actions and field names in sync when changing the Formspree integration.

## Add a Gallery Album or Photo

Each gallery homepage links to five collections. For example, `gallery/conferences.html` and `ne/gallery/conferences.html` show the same conference albums. Bookmarks such as `gallery.html?category=conferences` open the corresponding collection. Add each event once in `assets/js/gallery-data.js` with English and Nepali titles, dates, places and captions.

1. Save optimized WebP images in `assets/images/gallery/` (up to 1600 pixels on the longer side). Generate three smaller versions with the same filenames in `viewer/` (900 pixels), `thumbs/` (560 pixels) and `thumbs/small/` (320 pixels), using the longer side and preserving aspect ratio. Use WebP quality around 77, 75 and 72 respectively. Remove unnecessary photo metadata before publishing. The gallery loads the small previews first and requests larger images when visitors open an album.
2. Add an album to `galleryAlbums`, choosing `conferences`, `work`, `personal`, `travel`, or `nepal` as its category. Keep albums in reverse chronological order, with the latest events first. The order in the file determines the order of albums in both languages. Use the optional bilingual `shortDate` field for a compact month/year label on the card. The full `date` is displayed in the photo viewer.
3. Add each photo with a filename and a short caption in both languages. The first photo is the main image, and up to three appear in the card. Clicking an image opens the complete album.
4. To add photos to an existing event, append entries to its `photos` array. Optionally set `position` to control the thumbnail crop (for example, `"50% 30%"`) and `tone` to adjust the display of darker (`"dark"`), slightly underexposed (`"muted"`), or oversaturated (`"vivid"`) photos. The viewer shows the entire image.
5. Increment the gallery data script's version in `tools/build-gallery.cjs` when updating albums. That script also sets the five collection covers and their framing. Run `node tools/build-gallery.cjs` to refresh both gallery indexes, counts, fallback links and the ten collection pages. Include the generated HTML in the update. Run it again after changing the gallery headers or footer.

```js
{
  category: "work",
  title: { en: "Field testing", ne: "कार्यस्थलमा परीक्षण" },
  date: { en: "June 2026", ne: "जुन २०२६" },
  place: { en: "Nepal", ne: "नेपाल" },
  photos: [
    { file: "field-test.webp", en: "Testing a monitoring system.", ne: "निगरानी प्रणाली परीक्षण गर्दै।" },
    { file: "field-site.webp", en: "The test site.", ne: "परीक्षण गरिएको ठाउँ।" },
  ],
},
```

## Cache Versioning

Browsers may continue using an older CSS or JavaScript file after deployment. When changing a shared asset, increment its query-string version in every page that loads it.

Example:

```html
<link rel="stylesheet" href="assets/css/redesign.css?v=18">
<script src="assets/js/main.js?v=3"></script>
<script src="assets/js/news-data.js?v=2"></script>
```

Use the correct relative prefix on Nepali and nested article pages. Search all references before changing versions:

```powershell
rg -n "redesign.css|main.js|news-data.js|publications-data.js" -g "*.html"
```

## Pre-deployment Checklist

1. Preview the English and Nepali versions locally.
2. Test desktop and mobile widths.
3. Confirm newest-first ordering.
4. Check that images and publisher logos load without 404 errors.
5. Test publication search and filters, expansion panels, Recent News, and image lightboxes.
6. Open every new internal and external link.
7. Confirm English and Nepali content agree on dates and facts.
8. Check JavaScript syntax:

   ```powershell
   node --check assets/js/main.js
   node --check assets/js/news-data.js
   node --check assets/js/news-ne.js
   node --check assets/js/publications-data.js
   node --check assets/js/publications-ne.js
   ```

9. Review the files that will be published:

   ```powershell
   git status
   git diff --check
   git diff
   ```

## Publish Updates

After reviewing the changes:

```powershell
git add .
git commit -m "Update website content"
git push origin main
```

GitHub Pages will publish the `main` branch to [https://ghimiredeepak.com.np/](https://ghimiredeepak.com.np/). Keep the `CNAME` file in the repository root; deleting it can disconnect the custom domain.
