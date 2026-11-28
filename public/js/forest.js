// Ephraim Woods: a forest south of your farm and west of Bethlehem. Lots of trees to chop (they grow back
// overnight), seasonal things to forage that appear every morning, a pond, and Rachel's ranch, where you buy
// animals and everything they need.
'use strict';

const FOREST = { name: 'Ephraim Woods', north: [17, 19], east: [29, 31], ranch: { house: [7, 26], barn: [13, 26], pen: [22, 18, 31, 25], gate: [22, 22] }, rachel: [18.5, 28.6], pond: [46, 43] };

// ---------- forageables ----------
// s: seasons it grows in (0 spring … 3 winter), w: how common, food: energy when eaten
const FORAGE = {
  morel: { n: 'Morel', s: [0], price: 150, food: 20, w: 2, d: 'A honeycomb-capped mushroom that pops up in spring woods. Prized by cooks.' },
  mint: { n: 'Wild Mint', s: [0], price: 40, food: 10, w: 4, d: 'Fresh, sharp and sweet. The Pharisees tithed their mint (Matthew 23:23).' },
  mulberry: { n: 'Mulberries', s: [0, 1], price: 30, food: 15, w: 4, d: 'Dark, sweet berries from the mulberry trees.' },
  wildgrape: { n: 'Wild Grapes', s: [1], price: 80, food: 18, w: 3, d: 'Small, tart grapes from vines climbing the trees.' },
  caper: { n: 'Caper Berries', s: [1], price: 60, food: 8, w: 3, d: 'The green buds of the caper bush (Ecclesiastes 12:5).' },
  hyssop: { n: 'Hyssop', s: [0, 1], price: 50, food: 0, w: 3, d: 'A small, fragrant herb. “Purge me with hyssop” (Psalm 51:7).' },
  chanterelle: { n: 'Chanterelle', s: [2], price: 160, food: 25, w: 2, d: 'A golden, apricot-scented mushroom of autumn.' },
  blackberry: { n: 'Blackberries', s: [2], price: 25, food: 15, w: 5, d: 'Ripe from the bramble. Mind the thorns!' },
  almond: { n: 'Almonds', s: [2], price: 70, food: 12, w: 3, d: 'Jacob sent almonds as a gift to Egypt (Genesis 43:11).' },
  bitterherb: { n: 'Bitter Herbs', s: [3], price: 45, food: 8, w: 4, d: 'Wild chicory and endive, eaten at the Passover meal.' },
  holly: { n: 'Holly Berries', s: [3], price: 80, food: 0, w: 3, d: 'Bright red berries on spiky green leaves. Not for eating.' },
  snowcap: { n: 'Snowcap', s: [3], price: 90, food: 15, w: 3, d: 'A pale mushroom that grows even in the cold.' },
  honeycomb: { n: 'Wild Honeycomb', s: [0, 1, 2], price: 200, food: 40, w: .6, d: 'Wild honey, like John the Baptist ate in the wilderness (Mark 1:6).' },
};
function forestItems() {
  const o = {};
  for (const k in FORAGE) { const f = FORAGE[k]; o[k] = { n: f.n, icon: 'fi_' + k, price: f.price, d: f.d + (f.food ? ` Eat it for +${f.food} energy.` : ''), forage: 1 }; if (f.food) o[k].food = f.food }
  return o;
}

// ---------- the map ----------
function genForest() {
  const g = World.ground = new Uint8Array(W * H).fill(GRASS), o = World.objs = new Array(W * H).fill(null); World.soil = {}; World.pave = null;
  const R = mulberry(909), seed = 909;
  const noise = (x, y, s) => { const fx = x / s, fy = y / s, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0, sm = t => t * t * (3 - 2 * t), h = (a, b) => hash(a * 13 + seed, b * 7 - seed); return lerp(lerp(h(x0, y0), h(x0 + 1, y0), sm(tx)), lerp(h(x0, y0 + 1), h(x0 + 1, y0 + 1), sm(tx)), sm(ty)) };
  const dirt = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inb(x, y)) g[idx(x, y)] = DIRT };
  const F = FOREST, rb = F.ranch;
  // paths: down from your farm, and east to Bethlehem
  let px = F.north[0], py = 0; const path = [];
  while (py < 24) { path.push([px, py]); py++; if (py > 3 && py < 20 && R() < .18) px = clamp(px + (R() < .5 ? -1 : 1), 15, 20) }
  while (px !== 18) { path.push([px, py]); px += px < 18 ? 1 : -1 }
  px = 18; py = 29; while (px < W) { path.push([px, py]); px++; if (px > 32 && px < 58 && R() < .15) py = clamp(py + (R() < .5 ? -1 : 1), 27, 33); if (px >= 58) py += py < 30 ? 1 : py > 30 ? -1 : 0 }
  for (const [x, y] of path) dirt(x, y, x + 1, y + 1);
  dirt(16, 22, 19, 30);
  // the ranch yard
  for (let y = 23; y <= 33; y++) for (let x = 4; x <= 33; x++) if (Math.hypot((x - 18) / 15, (y - 28.5) / 6.2) < 1 && R() < .85) g[idx(x, y)] = g[idx(x, y)] === DIRT ? DIRT : (y > 26 && y < 30 && x < 21 ? DIRT : GRASS);
  dirt(7, 27, 20, 28);
  // pond
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const d = Math.hypot((x - F.pond[0]) / 1.3, y - F.pond[1]) + noise(x, y, 3) * 2; if (d < 4.6) g[idx(x, y)] = WATER }
  const clearing = (x, y) => Math.hypot((x - 18) / 16.5, (y - 28) / 7.5) < 1 || Math.hypot((x - F.pond[0]) / 8.5, (y - F.pond[1]) / 6.5) < 1 || Math.hypot((x - 46) / 6, (y - 13) / 4.5) < 1;
  // the ranch: Rachel's house, her barn and a fenced pen
  placeBld(rb.house[0], rb.house[1], 'houseE'); placeBld(rb.barn[0], rb.barn[1], 'barn', { shop: 'ranch' });
  const [x0, y0, x1, y1] = rb.pen;
  for (let x = x0; x <= x1; x++) { o[idx(x, y0)] = { t: 'fence' }; o[idx(x, y1)] = { t: 'fence' } }
  for (let y = y0; y <= y1; y++) { o[idx(x0, y)] = { t: 'fence' }; o[idx(x1, y)] = { t: 'fence' } }
  o[idx(rb.gate[0], rb.gate[1])] = { t: 'gate', fixed: 1 };
  o[idx(19, 25)] = { t: 'sign', text: 'Rachel’s Ranch. Chickens, cows, goats, sheep and pigs, and everything they need. Open 9am to 5pm. Closed on the Sabbath.' };
  o[idx(F.north[0] + 2, 2)] = { t: 'sign', text: 'North: back to your farm.' };
  o[idx(W - 4, 28)] = { t: 'sign', text: 'East: the road to Bethlehem.' };
  for (const [x, y, k] of [[11, 27, 'barrel'], [12, 24, 'crate'], [20, 26, 'barrel'], [6, 24, 'crate']]) if (!o[idx(x, y)]) o[idx(x, y)] = { t: k };
  // the woods
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = idx(x, y); if (o[i] || g[i] !== GRASS) continue;
    if (x >= x0 - 1 && x <= x1 + 1 && y >= y0 - 1 && y <= y1 + 1) { if (R() < .12) o[i] = { t: 'grass', hp: 1, v: ri(0, 3) }; continue }   // keep Rachel's pen clear
    const edge = Math.min(x, y, W - 1 - x, H - 1 - y) + noise(x, y, 2) * 1.6;
    let nearPath = false; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (g[idx(clamp(x + dx, 0, W - 1), clamp(y + dy, 0, H - 1))] === DIRT) nearPath = true;
    if (edge < 2.4) { o[i] = { t: 'wild', k: pick(['oak', 'pine', 'tree2', 'pine']), v: ri(0, 3) }; continue }
    if (nearPath || clearing(x, y)) { const r = R(); if (r < .1) o[i] = { t: 'grass', hp: 1, v: ri(0, 3) }; else if (r < .13) o[i] = { t: 'deco', v: ri(0, 7) }; continue }
    const dense = noise(x + 31, y + 17, 5), r = R();
    if (dense > .62 && r < .3) o[i] = { t: 'wild', k: pick(['pine', 'oak', 'tree2']), v: ri(0, 3) };
    else if (r < .26) o[i] = { t: R() < .6 ? 'oak' : 'olive', hp: 6, v: ri(0, 3) };
    else if (r < .31) o[i] = { t: 'stump', hp: 3 };
    else if (r < .36) o[i] = { t: 'twig', hp: 1 };
    else if (r < .45) o[i] = { t: 'weed', hp: 1, v: ri(0, 3) };
    else if (r < .47) o[i] = { t: 'rock', v: ri(0, 1) };
    else if (r < .5) o[i] = { t: 'bush', v: 0 };
    else if (r < .66) o[i] = { t: 'grass', hp: 1, v: ri(0, 3) };
    else if (r < .7) o[i] = { t: 'deco', v: ri(0, 7) };
  }
  fillBorder(R);
  for (let x = F.north[0] - 1; x <= F.north[1] + 1; x++) for (let y = 0; y < 3; y++) if (o[idx(x, y)] && ['wild', 'bush'].includes(o[idx(x, y)].t)) o[idx(x, y)] = null;
  for (let y = F.east[0] - 1; y <= F.east[1] + 1; y++) for (let x = W - 3; x < W; x++) if (o[idx(x, y)] && ['wild', 'bush'].includes(o[idx(x, y)].t)) o[idx(x, y)] = null;
}
// a path south off your farm into the woods
function openForestPath() {
  const F = World, [a, b] = FOREST.north;   // called while the farm being built is the current map
  for (let y = Math.floor(H / 2) + 1; y < H; y++) for (let x = a - 1; x <= b + 1; x++) {
    if (y < H - 8 && (x < a + 1 || x > b)) continue;   // a 2-wide trail from your road down to the woods
    const i = idx(x, y), q = F.objs[i];
    if (q && !['wild', 'bush', 'deco', 'grass', 'weed', 'twig', 'stump', 'rock', 'oak', 'olive', 'boulder'].includes(q.t)) continue;
    if (q && q.t === 'part') continue;
    if (x >= a && x <= b) { if (F.soil && F.soil[i]) { if (q) F.objs[i] = null; continue } F.objs[i] = null; F.ground[i] = DIRT } else if (y > H - 4 && q && (q.t === 'wild' || q.t === 'bush')) continue;
  }
  const si = idx(b + 1, H - 6); if (!F.objs[si] || ['wild', 'bush', 'grass', 'weed', 'deco'].includes(F.objs[si].t)) F.objs[si] = { t: 'sign', text: 'South: Ephraim Woods and Rachel’s ranch.' };
}
// the woods grow back every night (whatever you chopped is there again), and new things to forage appear
function refreshForest() {
  const prev = World.cur; genForest(); storeMap('forest');
  const M = World.maps.forest, f = state.forage = { d: state.totalDay, cells: [] };
  const pool = Object.keys(FORAGE).filter(k => FORAGE[k].s.includes(state.season)), tot = pool.reduce((a, k) => a + FORAGE[k].w, 0);
  // only where you can actually walk up to it
  useMap('forest'); const seen = new Uint8Array(W * H), q = [[FOREST.north[0], 1]]; seen[idx(FOREST.north[0], 1)] = 1;
  while (q.length) { const [x, y] = q.pop(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, j = idx(nx, ny); if (!inb(nx, ny) || seen[j] || World.solid(nx, ny)) continue; seen[j] = 1; q.push([nx, ny]) } }
  const reach = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => seen[idx(x + dx, y + dy)]);
  const n = ri(9, 13); let tries = 0;
  while (f.cells.length < n && tries++ < 800) {
    const x = ri(3, W - 4), y = ri(3, H - 4), i = idx(x, y), q = M.objs[i];
    if (M.ground[i] !== GRASS || (q && !['grass', 'deco', 'weed'].includes(q.t))) continue;
    if (!reach(x, y)) continue;
    const rb = FOREST.ranch.pen; if (x >= rb[0] - 1 && x <= rb[2] + 1 && y >= rb[1] - 1 && y <= rb[3] + 1) continue;
    let r = Math.random() * tot, k = pool[0]; for (const p of pool) { r -= FORAGE[p].w; if (r <= 0) { k = p; break } }
    f.cells.push([i, k]);
  }
  applyForage(); useMap(prev);
}
function applyForage() { const M = World.maps.forest; if (!M || !state.forage) return; for (const [i, k] of state.forage.cells) M.objs[i] = { t: 'forage', k } }
function pickForage(r) {
  const k = r.o.k; if (!canTake(k)) { bagFullToast(); return }
  addItem(k, 1); note(k, 1); World.place(r.x, r.y, null); sfx.pick(); leaves(r.x + .5, r.y + .4, 3);
  if (World.cur === 'forest' && state.forage) state.forage.cells = state.forage.cells.filter(([i]) => i !== idx(r.x, r.y));
  if (k === 'egg' || k === 'egg_l') gainXP('farm', 4); else gainXP('forage', k === 'truffle' ? 4 : 7);
  state.stats.foraged = (state.stats.foraged || 0) + 1; updateHUD(); save();
}
function drawForage(g, o, x, y, t) {
  const s = AT[(ITEMS[o.k] || {}).icon || 'fi_' + o.k]; if (!s) return; const c = s[0], cx = x * 16 + 8, by = y * 16 + 15;
  g.fillStyle = 'rgba(30,20,10,.22)'; g.beginPath(); g.ellipse(cx, by - 1, 5, 2, 0, 0, 7); g.fill();
  g.drawImage(c, Math.round(cx - c.width / 2), Math.round(by - c.height + 1));
  const tw = Math.sin(t * 2.3 + x * 1.7 + y); if (tw > .93) { g.fillStyle = '#fff'; g.fillRect(cx + 4, by - 13, 1, 3); g.fillRect(cx + 3, by - 12, 3, 1) }
}

// ---------- Rachel the shepherdess ----------
VILLAGERS.push({ id: 'rachel', name: 'Rachel', role: 'Shepherdess', shop: 'ranch', spot: FOREST.rachel, roam: 1.4, look: { hair: 'long', hairCol: 2, skin: 2, shirt: 2, pants: 1 },
  lines: ['I kept my father’s sheep before I could read. Animals are easier to understand than people, I think.', 'A happy animal gives the best milk and the biggest eggs. Pet them every day!', 'Hay goes in the trough by the coop or barn. One a night for each animal.', 'In the warm months your animals can graze if you leave plenty of grass on your farm. In winter they need hay.', 'Jacob worked seven years to marry me. He says it felt like only a few days. I tease him about it.', 'Pigs find truffles all by themselves. Just let them out to root around!', 'Shears for the sheep, a pail for the cows and goats. Chickens leave their eggs by the coop.'],
  warm: ['Your animals are lucky to have you.', 'You have a shepherd’s heart. I can always tell.'] });
HOURS.ranch = [9, 17, 'Ranch'];
const _villagerHome = villagerHome;
villagerHome = function (n, k) {
  if (n.v.id !== 'rachel' || inService()) return _villagerHome(n, k);
  return villagersOut() ? ['forest', n.v.spot[0], n.v.spot[1], n.v.roam] : ['away', 0, 0, 0];
};
