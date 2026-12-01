// 04-screen-phone-shop-product.js — LA EDEL design system · run with the Figma MCP use_figma tool (file aDJrBaW043WFd3dCPOn778, page 3:3).
// Idempotent: removes Phone / Shop, Phone / Product before rebuilding. Returns the ids of everything it created.
// ─────────────────────────────────────────────────────────────────────────────
// LA EDEL design system · shared preamble (identical in every script)
// Figma Plugin API, run through the Figma MCP `use_figma` tool. File aDJrBaW043WFd3dCPOn778.
// Pages: Foundations 0:1 · Components 3:2 · Screens 3:3. IDs come from figma-ds-state.json.
// ─────────────────────────────────────────────────────────────────────────────
await figma.setCurrentPageAsync(await figma.getNodeByIdAsync('3:3'));
const page = figma.currentPage;
if (!page || page.id !== '3:3') throw new Error('Page 3:3 is not the current page');
const ROOTS = ["Phone / Shop","Phone / Product"]; // top-level nodes this script owns: removed first, so a re-run rebuilds cleanly
for (const n of [...page.children]) if (ROOTS.includes(n.name)) n.remove();
const made = {}; // node ids returned at the end

// Fonts (every face the library uses; all must be loaded before any text is written)
const F = {
  body: { family: 'Jost', style: 'Regular' }, light: { family: 'Jost', style: 'Light' }, medium: { family: 'Jost', style: 'Medium' },
  display: { family: 'Castoro Titling', style: 'Regular' }, serif: { family: 'Castoro', style: 'Regular' }, italic: { family: 'Castoro', style: 'Italic' },
  arabic: { family: 'Amiri', style: 'Regular' },
};
await Promise.all(Object.values(F).map((f) => figma.loadFontAsync(f)));

// Semantic colour variables (collection "Colour") and one primitive
const VID = {
  canvas: 'VariableID:3:26', raised: 'VariableID:3:27', alt: 'VariableID:3:28', green: 'VariableID:3:29', greenDeep: 'VariableID:3:30', bordeauxSurface: 'VariableID:3:31',
  text: 'VariableID:3:32', text2: 'VariableID:3:33', brand: 'VariableID:3:34', accent: 'VariableID:3:35', onGreen: 'VariableID:3:36', onGreenMuted: 'VariableID:3:37', danger: 'VariableID:3:38',
  hairline: 'VariableID:3:39', strong: 'VariableID:3:40', borderGold: 'VariableID:3:41', borderOnGreen: 'VariableID:3:42', primary: 'VariableID:3:43', white: 'VariableID:3:22', ink: 'VariableID:3:19',
};
const V = {};
for (const [k, id] of Object.entries(VID)) { V[k] = await figma.variables.getVariableByIdAsync(id); if (!V[k]) throw new Error('Variable not found: ' + k + ' (' + id + ')'); }
const paint = (k, opacity) => { const p = figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', V[k]); return opacity == null ? p : { ...p, opacity }; };
const rgb = (hex) => ({ r: parseInt(hex.slice(1, 3), 16) / 255, g: parseInt(hex.slice(3, 5), 16) / 255, b: parseInt(hex.slice(5, 7), 16) / 255 });
const GREEN_DEEP = rgb('#16302a');
const gradientBand = () => ({ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [{ position: 0, color: { ...GREEN_DEEP, a: 0 } }, { position: 1, color: { ...GREEN_DEEP, a: 0.8 } }] });

// Text styles (ledger ids; applied with setTextStyleIdAsync, trying the id as stored and without its trailing comma)
const TS = {
  displayXL: 'S:7d59b4da471f1c0eead45e7275892b74383ccfb6,', displayLG: 'S:57f60161c8da7db904b41b6576c1aa2d2d527773,', displayMD: 'S:accdbeb0fa2f69183b82344dd0ada0b76ca19534,', displaySM: 'S:9a7031609fb14a17e090efb02b85772e7c479cf9,',
  pDisplayXL: 'S:b976e434ff38c82a94a6991a7cbee54f2eeacf3d,', pDisplayLG: 'S:f03f62c232dee154060a94d7b00dd01da99d0b24,', pDisplayMD: 'S:5b9b1db9bff03376042a0dada33f9efa0013c1c7,',
  lede: 'S:001e2e17ecc1af24185b0d9b62921739b871767d,', pLede: 'S:b971e697c5987873e84c77fbbac0319306b23083,', serifBody: 'S:751af5394ceb55bff32353080857f39f84a80c89,', italic: 'S:c6b187133ee9e8ec864c852f09235943516194d6,',
  body: 'S:029615829cd7c8c4ca7113733c78618874c8047f,', small: 'S:361d487670cc6e9f9402edc046854ccc4a6d430e,', light: 'S:1bf92f774a4d29d762632d315cf16cb3d4c2e30f,',
  caps: 'S:045a9266f988268916a8fc8180dcae73a23bd9af,', nav: 'S:ed1da75a66e602cfa03014e5e57f8021078b02bb,', button: 'S:56ec03745eccacb1ddd481846c2572beea06361e,',
};
// Text roles: [text style key or null, font key, size, line-height %, letter-spacing %, text case]. The manual values are the
// fallback when a style cannot be applied, and the definition for roles the library has no style for (phone body 15, meta 13…).
const ROLE = {
  displayXL: ['displayXL', 'display', 56, 110, 2, 'UPPER'], displayLG: ['displayLG', 'display', 40, 115, 2, 'UPPER'], displayMD: ['displayMD', 'display', 30, 120, 2, 'UPPER'], displaySM: ['displaySM', 'display', 20, 125, 2, 'UPPER'],
  pDisplayXL: ['pDisplayXL', 'display', 28, 110, 2, 'UPPER'], pDisplayLG: ['pDisplayLG', 'display', 24, 115, 2, 'UPPER'], pDisplayMD: ['pDisplayMD', 'display', 20, 120, 2, 'UPPER'], pDisplaySM: [null, 'display', 16, 125, 2, 'UPPER'],
  lede: ['lede', 'serif', 19, 160, 0, 'ORIGINAL'], pLede: ['pLede', 'serif', 17, 160, 0, 'ORIGINAL'], serifBody: ['serifBody', 'serif', 17, 170, 0, 'ORIGINAL'], italic: ['italic', 'italic', 17, 160, 0, 'ORIGINAL'],
  body: ['body', 'body', 14, 160, 0, 'ORIGINAL'], pBody: [null, 'body', 15, 160, 0, 'ORIGINAL'], small: ['small', 'body', 13, 150, 0, 'ORIGINAL'], xs: [null, 'body', 12, 150, 0, 'ORIGINAL'], light: ['light', 'light', 14, 160, 0, 'ORIGINAL'],
  caps: ['caps', 'body', 11, 140, 12, 'UPPER'], capsXs: [null, 'body', 10, 140, 12, 'UPPER'], nav: ['nav', 'body', 12, 140, 14, 'UPPER'], button: ['button', 'body', 12, 100, 12, 'UPPER'],
  price: [null, 'body', 17, 140, 0, 'ORIGINAL'], priceLG: [null, 'body', 24, 130, 0, 'ORIGINAL'], name: [null, 'body', 13, 140, 0, 'ORIGINAL'], base16: [null, 'body', 16, 150, 0, 'ORIGINAL'],
  wordmark: [null, 'display', 16, 100, 30, 'UPPER'], arabic: [null, 'arabic', 15, 140, 0, 'ORIGINAL'], glyph: [null, 'light', 22, 100, 0, 'ORIGINAL'],
};
async function text(parent, chars, role, o = {}) {
  const [sk, fk, size, lh, ls, tc] = ROLE[role] || ROLE.body;
  const t = figma.createText(); t.name = o.name || chars.slice(0, 40);
  t.fontName = F[fk]; t.characters = chars;
  let styled = false; const id = sk && TS[sk];
  if (id) for (const c of [id, id.replace(/,$/, '')]) { try { await t.setTextStyleIdAsync(c); if (t.textStyleId) { styled = true; break; } } catch (e) { /* try the other spelling */ } }
  if (!styled) { t.fontSize = size; t.lineHeight = { unit: 'PERCENT', value: lh }; t.letterSpacing = { unit: 'PERCENT', value: ls }; t.textCase = tc; }
  if (o.size) t.fontSize = o.size; // explicit override (detaches the style on purpose)
  if (o.ls != null) t.letterSpacing = { unit: 'PERCENT', value: o.ls };
  if (o.strike) t.textDecoration = 'STRIKETHROUGH'; if (o.underline) t.textDecoration = 'UNDERLINE';
  t.fills = [paint(o.color || 'text')];
  if (o.align) t.textAlignHorizontal = o.align; if (o.opacity != null) t.opacity = o.opacity; if (o.rotate) t.rotation = o.rotate;
  parent.appendChild(t);
  if (o.w) { t.textAutoResize = 'HEIGHT'; t.resize(o.w, t.height); } else if (o.fillW) { t.textAutoResize = 'HEIGHT'; t.layoutSizingHorizontal = 'FILL'; }
  return t;
}
// Frames. o: dir ('VERTICAL'|'HORIZONTAL'|none), w, h, pad (n | [v,h] | [t,r,b,l]), gap, fill (colour key), align (counter axis), justify (primary axis), clip, parent, fillW, fillH
function frame(name, o = {}) {
  let f = null;
  if (o.dir && typeof figma.createAutoLayout === 'function') { try { f = figma.createAutoLayout(o.dir, { name }); } catch (e) { f = null; } }
  if (!f || f.type !== 'FRAME') f = figma.createFrame();
  f.name = name; if (o.dir && f.layoutMode !== o.dir) f.layoutMode = o.dir;
  f.fills = o.fill ? [paint(o.fill)] : []; f.clipsContent = !!o.clip;
  if (o.w != null || o.h != null) f.resize(o.w != null ? o.w : f.width, o.h != null ? o.h : f.height);
  if (o.dir) {
    const p = Array.isArray(o.pad) ? (o.pad.length === 2 ? [o.pad[0], o.pad[1], o.pad[0], o.pad[1]] : o.pad) : [o.pad || 0, o.pad || 0, o.pad || 0, o.pad || 0];
    f.paddingTop = p[0]; f.paddingRight = p[1]; f.paddingBottom = p[2]; f.paddingLeft = p[3]; f.itemSpacing = o.gap || 0;
    const h = o.dir === 'HORIZONTAL';
    f.primaryAxisSizingMode = (h ? o.w : o.h) != null ? 'FIXED' : 'AUTO'; f.counterAxisSizingMode = (h ? o.h : o.w) != null ? 'FIXED' : 'AUTO';
    if (o.align) f.counterAxisAlignItems = o.align; if (o.justify) f.primaryAxisAlignItems = o.justify;
  } else if (o.w == null && o.h == null) f.resize(100, 100);
  if (o.parent) { o.parent.appendChild(f); if (o.fillW) f.layoutSizingHorizontal = 'FILL'; if (o.fillH) f.layoutSizingVertical = 'FILL'; }
  return f;
}
const col = (parent, name, o = {}) => frame(name, { dir: 'VERTICAL', parent, fillW: true, ...o });
const row = (parent, name, o = {}) => frame(name, { dir: 'HORIZONTAL', parent, fillW: true, align: 'CENTER', ...o });
const hr = (parent, color = 'hairline', o = {}) => frame(o.name || 'hairline', { h: 1, w: o.w, fill: color, parent, fillW: o.w == null });
const spacer = (parent, h) => frame('spacer', { h, w: 1, parent, fillW: true });
function stroke(n, color, weight = 1, sides) { n.strokes = [paint(color)]; n.strokeWeight = weight; n.strokeAlign = 'INSIDE'; if (sides) { n.strokeTopWeight = sides[0]; n.strokeRightWeight = sides[1]; n.strokeBottomWeight = sides[2]; n.strokeLeftWeight = sides[3]; } return n; }
const ratioOf = (w, h) => { const r = w / h; const known = [['3:4', 0.75], ['4:5', 0.8], ['5:6', 0.8333], ['4:3', 1.3333], ['16:10', 1.6], ['16:9', 1.7778], ['1:1', 1]]; const k = known.find(([, v]) => Math.abs(v - r) < 0.02); return k ? k[0] : (Math.round(r * 100) / 100) + ':1'; };
// Image placeholder: a rectangle in surface/alt (or a dark surface for campaign frames) with a small Body/Small caption
async function photo(parent, w, h, o = {}) {
  const f = frame(o.name || ('photo ' + ratioOf(w, h)), { w, h, fill: o.fill || 'alt', clip: true, parent, fillW: o.fillW });
  if (o.label === '') return f;
  const t = await text(f, o.label || ('photo ' + ratioOf(w, h)), 'small', { color: o.fill && o.fill !== 'alt' ? 'onGreenMuted' : 'text2', name: 'caption' });
  t.x = Math.round((f.width - t.width) / 2); t.y = Math.round((h - t.height) / 2); t.constraints = { horizontal: 'CENTER', vertical: 'CENTER' };
  return f;
}
// Existing library components (ledger ids and TEXT property keys)
const LIB = {
  button: { 'Primary': '9:2', 'Outline': '9:8', 'Outline light': '9:14', 'Ghost': '9:20', 'Primary disabled': '9:6', key: 'Label#9:0' },
  field: { Default: '10:2', Focus: '10:7', Error: '10:12', Disabled: '10:17', keys: { label: 'Label#10:0', value: 'Value#10:5', hint: 'Hint#10:10' } },
  card: { Default: '11:2', 'Sold out': '11:10', New: '11:18', keys: { name: 'Name#11:0', price: 'Price#11:4', colours: 'Colours#11:8' } },
};
// Sets built by 01/02 are found by name on the Components page (their ids are only known once those scripts have run)
let componentsPage = null;
async function libComponent(setName, variantName) {
  if (!componentsPage) { componentsPage = await figma.getNodeByIdAsync('3:2'); if (componentsPage && typeof componentsPage.loadAsync === 'function') await componentsPage.loadAsync(); }
  const set = componentsPage && componentsPage.children.find((n) => n.type === 'COMPONENT_SET' && n.name === setName);
  const v = set && set.children.find((n) => n.name === variantName);
  if (!v) throw new Error('Component "' + setName + ' / ' + variantName + '" is not on the Components page: run 01-header.js and 02-sheet-sticky-rows.js first');
  return v;
}
// Instance helper. props: { 'Label#9:0': 'Add to bag' } or plain names { Title: '…' } (matched against the instance's property keys)
function setProps(i, props) {
  const keys = Object.keys(i.componentProperties || {}); const out = {};
  for (const [n, v] of Object.entries(props || {})) { if (v == null) continue; const k = keys.find((x) => x === n || x.split('#')[0] === n); if (k) out[k] = v; }
  if (Object.keys(out).length) i.setProperties(out);
}
// Text overrides by layer name inside an instance (for sets whose variants carry different copy, so no shared TEXT property)
function setText(i, layerName, chars) { const t = i.findOne((n) => n.type === 'TEXT' && n.name === layerName); if (t && chars != null) t.characters = chars; return t; }
async function inst(parent, node, props, o = {}) {
  const c = typeof node === 'string' ? await figma.getNodeByIdAsync(node) : node;
  if (!c || c.type !== 'COMPONENT') throw new Error('Component not found: ' + node);
  const i = c.createInstance(); if (o.name) i.name = o.name; parent.appendChild(i); setProps(i, props);
  if (o.text) for (const [layer, chars] of Object.entries(o.text)) setText(i, layer, chars);
  if (o.fillW) i.layoutSizingHorizontal = 'FILL'; else if (o.w) i.resize(o.w, i.height);
  if (o.center) { try { i.primaryAxisAlignItems = 'CENTER'; } catch (e) { /* not an auto-layout instance */ } }
  return i;
}
const button = (parent, label, style = 'Primary', o = {}) => inst(parent, LIB.button[style], { [LIB.button.key]: label }, { name: 'Button / ' + style, center: true, ...o });
const field = (parent, label, o = {}) => inst(parent, LIB.field[o.state || 'Default'], { [LIB.field.keys.label]: label, [LIB.field.keys.value]: o.value || '', [LIB.field.keys.hint]: o.hint || '' }, { name: 'Field / ' + label, fillW: o.fillW !== false, w: o.w });
const card = (parent, name, price, colours, o = {}) => inst(parent, LIB.card[o.variant || 'Default'], { [LIB.card.keys.name]: name, [LIB.card.keys.price]: price, [LIB.card.keys.colours]: colours }, { name: 'Product card / ' + name, w: o.w, fillW: o.fillW });
// Section opener: label, display title, optional aside / link (the home-page `Opener`)
async function opener(parent, o) {
  const wrap = row(parent, 'opener', { gap: 24, align: o.phone ? 'MIN' : 'MAX', justify: 'SPACE_BETWEEN', dir: o.phone ? 'VERTICAL' : 'HORIZONTAL' });
  if (o.phone) { wrap.counterAxisAlignItems = 'MIN'; wrap.itemSpacing = 16; }
  const head = col(wrap, 'heading', { gap: 12, fillW: false }); head.layoutSizingHorizontal = o.phone ? 'FILL' : 'HUG';
  if (o.label) await text(head, o.label, 'caps', { color: o.dark ? 'onGreenMuted' : 'text2' });
  await text(head, o.title, o.titleRole || (o.phone ? 'pDisplayLG' : 'displayLG'), { color: o.dark ? 'onGreen' : 'brand', w: o.titleW });
  if (o.aside) await text(wrap, o.aside, o.phone ? 'small' : 'serifBody', { color: o.dark ? 'onGreen' : 'text2', w: o.phone ? 350 : 448 });
  if (o.link) await text(wrap, o.link, 'caps', { color: o.dark ? 'onGreen' : 'brand' });
  return wrap;
}
// Footer (green, four groups, gold on the wordmark only). Phone: groups collapsed to hairline rows. Desktop: 4 + 2 + 2 + 2 + 2 columns.
const FOOTER = {
  statement: 'Evening, occasion and day dresses in Edel Green, Bordeaux and gold. A dress house in Doha.',
  groups: [['Shop', ['New arrivals', 'Shop all', 'Evening dresses', 'Occasion dresses', 'Day dresses']], ['Customer care', ['Contact', 'Size guide', 'Shipping and delivery', 'Returns and exchanges', 'FAQs']], ['The house', ['Our story', 'The packaging', 'Instagram', 'TikTok']], ['Legal', ['Privacy policy', 'Terms and conditions']]],
  copyright: 'Copyright © 2026 LA EDEL. All rights reserved.', demo: 'Demonstration storefront — sample products and test prices.',
};
async function footer(parent, device) {
  const phone = device === 'phone';
  const f = col(parent, 'Footer', { fill: 'green', pad: phone ? [56, 20, 40, 20] : [80, 48, 48, 48], gap: phone ? 40 : 48 });
  if (phone) {
    const brand = col(f, 'brand', { gap: 20 });
    await text(brand, 'LA EDEL', 'wordmark', { color: 'accent', name: 'wordmark' });
    await text(brand, FOOTER.statement, 'small', { color: 'onGreen', opacity: 0.75, w: 300 });
    const groups = col(f, 'groups', {}); hr(groups, 'borderOnGreen');
    for (const [title] of FOOTER.groups) { const r = row(groups, title, { h: 52, justify: 'SPACE_BETWEEN' }); await text(r, title, 'caps', { color: 'onGreen', opacity: 0.8 }); await text(r, '+', 'glyph', { color: 'onGreen', opacity: 0.8 }); hr(groups, 'borderOnGreen'); }
    const legal = col(f, 'legal', { gap: 8 });
    await text(legal, FOOTER.copyright, 'xs', { color: 'onGreen', opacity: 0.75 }); await text(legal, FOOTER.demo, 'xs', { color: 'onGreen', opacity: 0.75 });
  } else {
    const grid = row(f, 'grid', { gap: 24, align: 'MIN' });
    const brand = col(grid, 'brand', { gap: 20, fillW: false, w: 432 });
    await text(brand, 'LA EDEL', 'wordmark', { color: 'accent', size: 18, name: 'wordmark' });
    await text(brand, FOOTER.statement, 'small', { color: 'onGreen', opacity: 0.75, w: 320 });
    for (const [title, links] of FOOTER.groups) {
      const g = col(grid, title, { gap: 16, fillW: false, w: 204 });
      await text(g, title, 'caps', { color: 'onGreen', opacity: 0.7 });
      const ul = col(g, 'links', { gap: 10 }); for (const l of links) await text(ul, l, 'small', { color: 'onGreen', opacity: 0.8 });
    }
    const legal = col(f, 'legal', { gap: 24 }); hr(legal, 'borderOnGreen');
    const r = row(legal, 'line', { justify: 'SPACE_BETWEEN' }); await text(r, FOOTER.copyright, 'xs', { color: 'onGreen', opacity: 0.75 }); await text(r, FOOTER.demo, 'xs', { color: 'onGreen', opacity: 0.75 });
  }
  return f;
}
// Component-set framing: tint the set, lay variants out, place it on the page
function finishSet(cs, name, x, y, description) {
  cs.name = name; if (description) cs.description = description;
  cs.fills = [{ type: 'SOLID', color: rgb('#f4efe6') }]; cs.strokes = [{ type: 'SOLID', color: rgb('#ddd5c6') }]; cs.strokeWeight = 1;
  cs.x = x; cs.y = y; made[name] = cs.id; for (const c of cs.children) made[name + ' / ' + c.name] = c.id; return cs;
}
function layoutVariants(cs, cols, gap = 40) { let x = gap, y = gap, rowH = 0, maxW = 0, i = 0; for (const c of cs.children) { if (i > 0 && i % cols === 0) { x = gap; y += rowH + gap; rowH = 0; } c.x = x; c.y = y; x += c.width + gap; rowH = Math.max(rowH, c.height); maxW = Math.max(maxW, x); i++; } cs.resizeWithoutConstraints(Math.max(maxW, gap * 2), y + rowH + gap); }
// Breadcrumb trail ("Home › Shop › …", current item in green)
async function crumbs(parent, items, o = {}) { const r = row(parent, 'breadcrumb', { gap: 8, fillW: false }); for (let i = 0; i < items.length; i++) { if (i > 0) await text(r, '›', 'caps', { color: o.light ? 'onGreenMuted' : 'text2', opacity: 0.6 }); await text(r, items[i], 'caps', { color: i === items.length - 1 && items.length > 1 ? (o.light ? 'onGreen' : 'brand') : (o.light ? 'onGreenMuted' : 'text2') }); } return r; }
// ───────────────────────────── end of shared preamble ─────────────────────────────

// ═══════════ Phone / Shop (x = 500) and Phone / Product (x = 1000), 390 wide, Screens page ═══════════
const GUT = 20, CW = 350, COL2 = 167; // two columns at 1 rem gap
const header = await libComponent('Header', 'Device=Phone');

// ───────────────────────────── Shop: All dresses ─────────────────────────────
const shop = frame('Phone / Shop', { dir: 'VERTICAL', w: 390, fill: 'canvas' }); shop.x = 500; shop.y = 0; made['Phone / Shop'] = shop.id;
await inst(shop, header, { 'Bag count': 'Bag 1' }, { name: 'Header', fillW: true });
const sHead = col(shop, 'Page header', { pad: [16, GUT, 8, GUT], gap: 8 });
await crumbs(sHead, ['‹ Home']); spacer(sHead, 4);
await text(sHead, 'The collection', 'caps', { color: 'text2' }); await text(sHead, 'All dresses', 'pDisplayMD', { color: 'brand' });
await text(sHead, 'Every LA EDEL dress: evening gowns, occasion dresses and midi day dresses, in S, M and L, with delivery across Qatar.', 'small', { color: 'text2', fillW: true });
const bar = row(shop, 'Toolbar', { pad: [12, GUT, 12, GUT], justify: 'SPACE_BETWEEN' }); stroke(bar, 'hairline', 1, [0, 0, 1, 0]);
await text(bar, '12 dresses', 'caps', { color: 'text2', ls: 18 });
const tools = frame('tools', { dir: 'HORIZONTAL', gap: 24, align: 'CENTER', parent: bar });
await text(tools, 'Filters', 'caps', { color: 'brand' }); const sort = frame('sort', { dir: 'HORIZONTAL', gap: 8, align: 'CENTER', parent: tools }); stroke(sort, 'hairline', 1, [0, 0, 1, 0]); sort.paddingBottom = 4; await text(sort, 'Featured', 'caps', { color: 'brand' }); await text(sort, '⌄', 'caps', { color: 'brand' });
const grid = col(shop, 'Grid', { pad: [32, GUT, 0, GUT], gap: 40 });
const CARDS = [['The Élodie Dress', 'QAR 1,250', '3 colours', 'New'], ['The Amélie Dress', 'QAR 1,150', 'Champagne', 'Default'], ['The Victoria Dress', 'QAR 1,450', 'Black', 'Default'], ['The Rosalie Dress', 'QAR 1,150', 'Dusty Rose', 'Sold out'], ['The Celeste Dress', 'QAR 1,350', '3 colours', 'Default'], ['The Isabelle Dress', 'QAR 950', 'Ivory', 'Default']];
for (let i = 0; i < CARDS.length; i += 2) { const r = row(grid, 'row', { gap: 16, align: 'MIN' }); for (const [n, p, c, v] of CARDS.slice(i, i + 2)) await card(r, n, p, c, { variant: v, w: COL2 }); }
const more = frame('Load more', { dir: 'HORIZONTAL', pad: [48, GUT, 64, GUT], justify: 'CENTER', parent: shop, fillW: true }); await text(more, 'Load more', 'caps', { color: 'brand' });
await footer(shop, 'phone');

// ───────────────────────────── Product: The Élodie Dress ─────────────────────────────
const pdp = frame('Phone / Product', { dir: 'VERTICAL', w: 390, fill: 'canvas' }); pdp.x = 1000; pdp.y = 0; made['Phone / Product'] = pdp.id;
await inst(pdp, header, { 'Bag count': 'Bag 1' }, { name: 'Header', fillW: true });
// Gallery: a swipe carousel with a "1 / 3" counter, no dots
const gal = frame('Gallery', { w: 390, h: 520, clip: true, parent: pdp, fillW: true });
await photo(gal, 390, 520, { label: 'photo 3:4 · front', name: 'photo' });
const counter = frame('counter', { dir: 'HORIZONTAL', pad: [2, 8, 2, 8], parent: gal }); counter.fills = [paint('canvas', 0.85)]; await text(counter, '1 / 3', 'caps', { color: 'text2', ls: 0 });
counter.x = 390 - GUT - counter.width; counter.y = 520 - 12 - counter.height; counter.constraints = { horizontal: 'MAX', vertical: 'MAX' };
// Purchase panel
const panel = col(pdp, 'Purchase panel', { pad: [24, GUT, 0, GUT], gap: 0 });
await crumbs(panel, ['‹ Evening dresses']); spacer(panel, 20);
await text(panel, 'Evening dresses', 'caps', { color: 'text2' }); spacer(panel, 8);
await text(panel, 'The Élodie Dress', 'pDisplayMD', { color: 'brand', fillW: true }); spacer(panel, 12);
await text(panel, 'QAR 1,250', 'price'); spacer(panel, 32); hr(panel); spacer(panel, 24);
const colourLabel = row(panel, 'colour label', { gap: 8, fillW: false }); await text(colourLabel, 'Colour', 'caps', { color: 'brand' }); await text(colourLabel, '— Emerald Green', 'small', { color: 'text2' });
spacer(panel, 12);
const swatches = row(panel, 'swatches', { gap: 12, fillW: false });
const sw = { Selected: await libComponent('Chip', 'Type=Swatch, State=Selected'), Default: await libComponent('Chip', 'Type=Swatch, State=Default') };
for (const [state, hex, name] of [['Selected', '#1E5A44', 'Emerald Green'], ['Default', '#1E2A4A', 'Midnight Blue'], ['Default', '#6B2131', 'Bordeaux']]) { const i = await inst(swatches, sw[state], null, { name: 'Swatch / ' + name }); const dot = i.findOne((n) => n.name === 'swatch'); if (dot) dot.fills = [{ type: 'SOLID', color: rgb(hex) }]; }
spacer(panel, 24);
const sizeHead = row(panel, 'size label', { justify: 'SPACE_BETWEEN' }); await text(sizeHead, 'Size', 'caps', { color: 'brand' }); await text(sizeHead, 'Size guide', 'xs', { color: 'text2', underline: true });
spacer(panel, 8);
const sizes = row(panel, 'sizes', { gap: 8, fillW: false });
const sz = { Default: await libComponent('Chip', 'Type=Size, State=Default'), Selected: await libComponent('Chip', 'Type=Size, State=Selected') };
for (const [s, state] of [['S', 'Default'], ['M', 'Selected'], ['L', 'Default']]) await inst(sizes, sz[state], { Size: s }, { name: 'Size / ' + s });
spacer(panel, 32);
await button(panel, 'Add to bag', 'Primary', { fillW: true }); spacer(panel, 16);
await text(panel, 'Add to wishlist', 'capsXs', { color: 'text2' });
spacer(panel, 32); hr(panel); spacer(panel, 20);
await text(panel, 'Delivery times, fees and the returns policy will be confirmed before launch. See Shipping and delivery and Returns and exchanges for the current templates.', 'xs', { color: 'text2', fillW: true });
// Accordion: Description open, the rest closed
const acc = col(pdp, 'Accordion', { pad: [32, GUT, 0, GUT] }); hr(acc);
const accOpen = await libComponent('Row', 'Type=Accordion, State=Open'), accClosed = await libComponent('Row', 'Type=Accordion, State=Closed');
await inst(acc, accOpen, null, { name: 'Row / Accordion open', fillW: true, text: { title: 'Description', body: 'An elegant statement in deep emerald, featuring a flowing silhouette and a refined feminine aesthetic. A beautiful choice for memorable evenings and special celebrations.' } });
for (const t of ['Product details', 'Care', 'Delivery and returns']) await inst(acc, accClosed, null, { name: 'Row / Accordion', fillW: true, text: { title: t } });
// What arrives
const arrives = row(pdp, 'What arrives', { pad: [48, GUT, 0, GUT], gap: 20, align: 'MIN' });
await photo(arrives, 120, 160, { label: 'box' });
const at = col(arrives, 'text', { gap: 8 }); await text(at, 'What arrives', 'caps', { color: 'text2' }); await text(at, 'Every dress arrives as a gift.', 'pDisplaySM', { color: 'brand', fillW: true });
for (const l of ['Edel Green box with a gold frame', 'Bordeaux velvet band and wax seal', 'Monogram tissue and a thank-you card', 'Garment bag on a silk cord']) await text(at, l, 'small', { color: 'text2', fillW: true });
spacer(at, 4); await text(at, 'See the packaging', 'capsXs', { color: 'brand' });
// You may also like
const also = col(pdp, 'You may also like', { pad: [64, GUT, 64, GUT], gap: 24 });
await text(also, 'You may also like', 'pDisplayLG', { color: 'brand' });
const alsoRow = row(also, 'row', { gap: 16, align: 'MIN' }); await card(alsoRow, 'The Celeste Dress', 'QAR 1,350', '3 colours', { w: COL2 }); await card(alsoRow, 'The Valentina Dress', 'QAR 1,550', '3 colours', { w: COL2 });
await footer(pdp, 'phone');
// Sticky action bar, pinned to the bottom of the first viewport (844 px) as it appears once the in-flow button has passed
const bar2 = await inst(pdp, await libComponent('Sticky action bar', 'Type=Product'), null, { name: 'Sticky action bar', text: { title: 'The Élodie Dress', meta: 'QAR 1,250 · M' } });
bar2.layoutPositioning = 'ABSOLUTE'; bar2.x = 0; bar2.y = 844 - bar2.height; bar2.constraints = { horizontal: 'STRETCH', vertical: 'MIN' };
made.stickyBar = bar2.id;
return made;
