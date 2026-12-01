# LA EDEL · Figma library scripts

Seven ready-to-run Figma Plugin API scripts that finish the **LA EDEL Design System** file
(`aDJrBaW043WFd3dCPOn778`): the Header set, the Sheet / Sticky action bar / Row / Chip sets, and the
six screens. They continue the library whose state is recorded in the session ledger
(`figma-ds-state.json`: variables, text styles, Button / Field / Product card sets) and follow
`docs/DESIGN_SYSTEM.md` §2 (type), §4 (layout), §5 (components) and §6 (phone rules). All copy is
`src/messages/en.ts` verbatim; names and colours come from `src/services/data/seed/products.ts`.

## How to run

Each file is one `use_figma` call on the Figma MCP server (load the `figma-use` skill first, then
`create_session` on the file key). Paste the whole file as the script: it is plain JavaScript with
top-level `await` and a final `return`, as `use_figma` executes it.

| Order | File | Page | Builds | Placement |
|---|---|---|---|---|
| 1 | `01-header.js` | Components `3:2` | `Header` set: Device=Desktop (1440 × 72), Device=Phone (390 × 56); TEXT property `Bag count` | y = 1360 |
| 2 | `02-sheet-sticky-rows.js` | Components `3:2` | `Sheet` (Side=Bottom, Side=End), `Sticky action bar` (Type=Product, Type=Checkout), `Row` (List, Service, Accordion closed/open, Choice default/selected, Line item), `Chip` (New, Sold out, Low stock, Filter, Count, Size ×4 states, Swatch ×3 states) | y = 1700 / 2000 / 2200 / 2500 |
| 3 | `03-screen-phone-home.js` | Screens `3:3` | `Phone / Home` | x = 0, y = 0 |
| 4 | `04-screen-phone-shop-product.js` | Screens `3:3` | `Phone / Shop`, `Phone / Product` | x = 500 and 1000 |
| 5 | `05-screen-phone-bag-checkout.js` | Screens `3:3` | `Phone / Bag` (sheet over a dimmed page, 390 × 844), `Phone / Checkout` | x = 1500 and 2000 |
| 6 | `06-screen-desktop-home.js` | Screens `3:3` | `Desktop / Home` | x = 0, y = 3200 |
| 7 | `07-screen-desktop-product.js` | Screens `3:3` | `Desktop / Product` | x = 1600, y = 3200 |

Run them **in order**: the screens find the Header, Sheet, Sticky action bar, Row and Chip sets by
name on the Components page and throw a clear error if 01 or 02 has not run. Scripts 3 to 7 are
independent of each other.

Every script

- starts with `await figma.setCurrentPageAsync(await figma.getNodeByIdAsync('<page id>'))`;
- is idempotent: it removes any top-level node of the same name on its page before rebuilding;
- loads every font it uses (Castoro Titling, Castoro Regular/Italic, Jost Light/Regular/Medium, Amiri
  Regular) before writing text;
- binds colours to the `Colour` collection variables by id and applies the library text styles by id
  (trying the id as stored, then without its trailing comma; if a style cannot be applied the role
  falls back to the same face, size, line height and tracking set directly);
- returns an object of created node ids (set, variant and screen ids, property keys, section ids);
- stays under 45 KB (the first ~20 KB of each file is the same shared preamble of helpers).

## What the scripts assume

- **Ledger ids** are used literally: semantic colour variables `VariableID:3:26` to `3:48`, the
  `ink/900` primitive `3:19` and `white` `3:22`, the twenty text style ids, Button variants `9:2` /
  `9:8` / `9:14` / `9:20` with key `Label#9:0`, Field `10:2` (keys `Label#10:0`, `Value#10:5`,
  `Hint#10:10`), Product card `11:2` / `11:10` / `11:18` (keys `Name#11:0`, `Price#11:4`,
  `Colours#11:8`). Component properties are matched by key or by the name before `#`, so a renamed
  key still resolves.
- `figma.createAutoLayout(direction, { name })` is used when the `use_figma` sandbox provides it and
  falls back to `createFrame()` + `layoutMode` otherwise.
- Product card and Button instances are resized to their column width (240 on phone rails, 167 in
  the phone grid, 318 on desktop) or set to fill; the card's 3:4 image is expected to fill its width.
- The desktop header is 72 px (the live `Header.tsx`), not the 88 px of the earlier draft script.
- `Body/Base` is treated as the desktop 14 px style; phone body copy (15 px) and meta (13 px / 12 px)
  are set directly where the library has no style.
- Sticky action bars on the phone product and checkout screens are absolutely positioned at the
  bottom of the first viewport (y = 844 − height) so they read as fixed.
- Image placeholders are frames filled with `surface/alt` and a small Body/Small caption; hero and
  campaign placeholders use `surface/green-deep` so the ivory text over them stays legible.
- Prices are illustrative (`QAR 1,250` and so on); the seed catalogue carries a single sample price.

## After running

Take a screenshot of each page (`get_screenshot`) and record the returned ids in
`figma-ds-state.json` under `components.Header`, `components.Sheet`, `components["Sticky action bar"]`,
`components.Row`, `components.Chip` and a new `screens` key, then update `docs/DESIGN_SYSTEM.md` §10.
