# chez[gen]

An Obsidian theme built from chezmoi templates.

## Build

`./build.sh` writes `theme.css`. `./build.sh --deploy` also copies it into `$NOTE_DIR`.
The build needs the `resolve` and `convert` templates and the design data from the dotfiles repository.

## Settings

All options are in one Style Settings / Style Manager section, **chez[gen]**, defined in `modules/settings.css`.

## Rainbow colouring

Headings, folders and tags share one scale: 12 steps interpolated between the theme's red, orange, yellow, green, cyan, blue and purple. Lightness and chroma are limited so coloured text stays readable.

Known limits, which come from CSS alone:

- “Colour per H1 section” and “Top level only” count the H1s Obsidian has rendered, so colours can shift while scrolling a long note.
- Long folder lists, in the file explorer or Notebook Navigator, can shift colour while scrolling for the same reason. Notebook Navigator’s own rainbow colours don’t have this limit and take priority over the theme.

## Short heading times

For Advanced Metadata Cache. `scripts/short-heading-times.js` turns the “observed: created … ago” line into icons with short values. Copy it into your vault, add it to a QuickAdd macro as a user script, and set that macro to run on startup. It expects English time strings; anything else is shown unchanged. A plugin update that changes the line’s markup would leave the original text in place or need the script updated.

## Accessibility

The defaults aim at WCAG 2.1 AA for text: limited lightness for coloured, muted and faint text, line height of at least 1.5, a 66-character line, and underlined links (dashed when unresolved). Backgrounds or colours you pick yourself are not checked.

## Sources

| Source | Used for | Licence |
| --- | --- | --- |
| [Minimal](https://github.com/kepano/obsidian-minimal) by Steph Ango. Option guide: <https://minimal.guide> | Tabs, focus mode, media, window frame, ribbon, callouts, tables, cards, image grids, PDFs and many settings (`modules/layout.css`, `modules/settings.css`) | MIT, © 2020–2024 Steph Ango |
| Extended Typography Styles by Avyrra | `snippets/typography.css`, revised | MIT, © 2025 Avyrra |
| [Lucide](https://lucide.dev) | Heading, callout and capsule icons | ISC, © Lucide Contributors (some icons derive from Feather, MIT, © Cole Bemis) |
| [Notebook Navigator](https://github.com/johansan/notebook-navigator) by Johan Sanneblad | Model for the rainbow scale; class and attribute names. No code copied | GPL-3.0 |
| [Fountain Editor](https://obsidian-fountain-editor.chuangcaleb.com/references/css-tokens/) | CSS tokens used by `snippets/screenplay.css` | — |
| [Obsidian CSS variables](https://docs.obsidian.md/Reference/CSS+variables/CSS+variables) | Variable names and defaults | — |
| Callouts, capsules and screenplay snippets | By Emmanuel Menon | MIT |
