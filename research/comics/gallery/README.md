# Portland Desk comic review gallery

This is **source-only**. It has not been published or copied into the existing
private prototype. It provides a browser page for reviewing all thirteen comic
plates as they are produced, with five selectable, screen-reader-readable story
beats per episode, matching the planned five-panel art briefs.

## Local review

From the repository root, start any ordinary static file server. For example:

```sh
python3 -m http.server 8000
```

Open:

`http://localhost:8000/research/comics/gallery/`

Use the episode rail, the mobile selector, Previous/Next, or left/right arrows
when not focused in a control. Deep links such as `#ep05` select a chapter.
The full-size-art link opens the PNG in a new browser tab. Missing plates get
an explicit placeholder instead of a broken-image icon.

The complete-chapter link opens the existing Docsify reader at
`docs/portland-desk/index.html#/narrative/<chapter-slug>`, which is easiest to
use through the same static server. The lettering and image descriptions are
real HTML, not generated pixels.

## Path contract / eventual integration

- Source gallery: `research/comics/gallery/{index.html,gallery.css,gallery.js}`.
- Image plates: `docs/portland-desk/assets/comics/ep00-page.png` through
  `ep12-page.png`.
- Character references: `docs/portland-desk/assets/comics/characters-*.png`.
- The gallery detects the source checkout path or a copied location **beneath**
  `docs/portland-desk/` and resolves the comic assets, Docsify reader, theme
  tokens, and fonts at the appropriate relative depth. Do not copy or deploy
  it until the owner has evaluated the pages and approved integration.
- If the gallery is eventually copied into a different site layout, check the
  `portlandRoot()` helper in `gallery.js` and revalidate URLs.

## Editorial and QA notes

- Beat copy comes from the current shipped narrative chapters and active
  timeline/bible. No character dialogue has been invented. The art briefs in
  `research/comics/episode-00.md` through `episode-12.md` describe the intended
  visual order. The planned alt text must be checked against **actual** PNGs
  after image-generation QA; illustrations may differ from a brief.
- All art must be wordless under the active zero-text visual rule. Captions are
  deliberately separate so they remain editable, searchable, and accessible.
- JavaScript syntax, thirteen records × five beats, source links, portability
  paths, theme standards, and static HTTP delivery were checked. A real
  desktop/mobile browser rendering inspection should still follow once the
  plates arrive.
