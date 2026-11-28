// Farm animals. Buy them from Rachel at her ranch in Ephraim Woods. Chickens live in the coop, everyone else in
// the barn (4 each). They wander outside by day, eat 1 hay a night from the trough (or graze on your grass when
// it isn't winter), like being petted every day, and give eggs, milk, wool and truffles. Happier animals give
// large products more often.
'use strict';

const ANIMALS = {
  chicken: { n: 'Chicken', home: 'coop', price: 800, prod: 'egg', big: 'egg_l', every: 1, spr: 'an_chicken', d: 'Lays an egg by the coop every morning.' },
  cow: { n: 'Cow', home: 'barn', price: 1500, prod: 'milk', big: 'milk_l', every: 1, tool: 'pail', spr: 'an_cow', d: 'Gives milk every day. You’ll need a milk pail.' },
  goat: { n: 'Goat', home: 'barn', price: 2500, prod: 'gmilk', big: 'gmilk_l', every: 2, tool: 'pail', spr: 'an_goat', d: 'Gives rich goat milk every other day. You’ll need a milk pail.' },
  sheep: { n: 'Sheep', home: 'barn', price: 4000, prod: 'wool', every: 3, tool: 'shears', spr: 'an_sheep', d: 'Grows wool to shear every 3 days. Your loom turns it into woolen cloth.' },
  pig: { n: 'Pig', home: 'barn', price: 8000, prod: 'truffle', every: 1, spr: 'an_pig', un: ['heart', 'rachel', 2], d: 'Digs up truffles near the barn when it isn’t winter. No tool needed.' },
};
const HOME_CAP = 4, HAY_PRICE = 40, TOOLS_R = { pail: 800, shears: 800 };
const NAMES = { chicken: ['Pip', 'Clucky', 'Hen-ny', 'Dottie', 'Ginger', 'Pepper', 'Nugget', 'Sunny'], cow: ['Bessie', 'Daisy', 'Clover', 'Buttercup', 'Moo-ses', 'Bramble'], goat: ['Billy', 'Nanny', 'Gideon', 'Pebble', 'Thistle', 'Hazel'], sheep: ['Woolly', 'Snowball', 'Cotton', 'Lamb-chop', 'Fleecy', 'Abel'], pig: ['Truffles', 'Hamlet', 'Penny', 'Rosie', 'Oinkus', 'Barnaby'] };

function animalItems() {
  const P = (n, icon, price, d, x) => Object.assign({ n, icon, price, d }, x || {});
  return {
    egg: P('Egg', 'fi_egg', 50, 'A fresh egg from your hen.'), egg_l: P('Large Egg', 'fi_egg_l', 95, 'A big brown egg from a very happy hen.'),
    milk: P('Milk', 'fi_milk', 125, 'Fresh cow’s milk. A cheese press turns it into cheese.'), milk_l: P('Large Milk', 'fi_milk_l', 190, 'Creamy milk from a happy cow.'),
    gmilk: P('Goat Milk', 'fi_gmilk', 225, 'Rich goat milk. A cheese press turns it into goat cheese.'), gmilk_l: P('Large Goat Milk', 'fi_gmilk_l', 345, 'Extra-rich milk from a happy goat.'),
    wool: P('Wool', 'fi_wool', 340, 'Soft wool from your sheep. Your loom spins it into cloth.'), truffle: P('Truffle', 'fi_truffle', 625, 'A rare, earthy delicacy your pig dug up.'),
    cheese: P('Cheese', 'fi_cheese', 230, 'A wheel of good cheese.'), gcheese: P('Goat Cheese', 'fi_gcheese', 400, 'Tangy white goat cheese.'), woolcloth: P('Woolen Cloth', 'fi_woolcloth', 470, 'Warm cloth woven from your own wool.'),
    hay: P('Hay', 'fi_hay', 0, 'Animal feed. Put it in the trough by your coop or barn: one per animal each night. Cutting grass with the scythe sometimes gives hay once you have a coop or barn.'),
    pail: P('Milk Pail', 'fi_pail', 0, 'Select it and tap a cow or goat that’s ready to milk.', { atool: 'pail' }),
    shears: P('Shears', 'fi_shears', 0, 'Select them and tap a sheep with a full coat.', { atool: 'shears' }),
  };
}

// ---------- the cheese press, and wool on the loom ----------
MACH.cheese = { n: 'Cheese Press', d: 'Put in milk or goat milk. Cheese is ready in a few hours.', hint: 'Put in milk or goat milk.',
  proc: id => ({ milk: 'cheese', milk_l: 'cheese', gmilk: 'gcheese', gmilk_l: 'gcheese' })[id] && { out: ({ milk: 'cheese', milk_l: 'cheese', gmilk: 'gcheese', gmilk_l: 'gcheese' })[id], n: id.endsWith('_l') ? 2 : 1, min: 200 } };
{ const lp = MACH.loom.proc; MACH.loom.proc = id => id === 'wool' ? { out: 'woolcloth', n: 1, min: 240 } : lp(id); if (MACH.loom.hint) MACH.loom.hint = MACH.loom.hint.replace(/\.$/, '') + ' or wool.' }
{ let at = -1; RECIPES.forEach((q, i) => { if (q.cat === 'mach') at = i }); RECIPES.splice(at + 1, 0, { id: 'm_cheese', cat: 'mach', n: 1, need: { wood: 45, stone: 45, bar_copper: 1 }, un: ['heart', 'rachel', 1] }) }

// ---------- where things are ----------
const farmMap = () => World.maps.farm || World;
function homeBld(home) { const F = farmMap(); for (let i = 0; i < W * H; i++) { const o = F.objs[i]; if (o && o.t === 'bld' && o.k === home) return { x: i % W, y: (i / W) | 0 } } return null }
function homeDoor(home) { const b = homeBld(home); return b && (home === 'coop' ? [b.x + 1, b.y + 1.5] : [b.x + 2.5, b.y + 1.6]) }
const herd = home => (state.animals || []).filter(a => ANIMALS[a.k].home === home);
const hasAnimalHome = () => !!(homeBld('coop') || homeBld('barn'));
// a trough beside each coop and barn
function ensureTroughs() {
  const F = farmMap();
  for (const home of ['coop', 'barn']) {
    const b = homeBld(home); if (!b) continue; if (F.objs.some(o => o && o.t === 'trough' && o.home === home)) continue;
    const pref = home === 'coop' ? [[-1, 1], [-1, 0], [2, 1], [-2, 1]] : [[5, 1], [5, 0], [-1, 1], [6, 1]];
    for (const [dx, dy] of pref) { const x = b.x + dx, y = b.y + dy, i = idx(x, y); if (!inb(x, y) || F.ground[i] === WATER) continue; const q = F.objs[i]; if (q && !['grass', 'weed', 'deco', 'twig'].includes(q.t)) continue; F.objs[i] = { t: 'trough', home }; break }
  }
}
const hayIn = home => ((state.hay = state.hay || {})[home] || 0);

// ---------- live animals walking around ----------
let liveAnimals = [], liveKey = '';
const outside = () => state.time >= 6 * 60 + 30 && state.time < 19 * 60;
function syncAnimals() {
  const want = World.cur === 'farm' && outside() ? (state.animals || []).filter(a => homeDoor(ANIMALS[a.k].home)) : [];
  const key = want.map(a => a.id).join(',');
  if (key === liveKey) return; liveKey = key; const old = new Map(liveAnimals.map(l => [l.a.id, l]));
  liveAnimals = want.map((a, i) => old.get(a.id) || (() => { const [hx, hy] = homeDoor(ANIMALS[a.k].home); return { a, x: hx + rnd(-1.5, 1.5), y: hy + rnd(.5, 2), tx: hx, ty: hy + 1, wait: rnd(0, 2), dir: 1, at: Math.random() * 4 } })());
}
// the ranch's own animals, in Rachel's pen
let ranchAnimals = [];
function initRanchAnimals() {
  const [x0, y0, x1, y1] = FOREST.ranch.pen;
  ranchAnimals = ['cow', 'sheep', 'goat', 'pig', 'chicken', 'chicken', 'sheep'].map((k, i) => ({ a: { k, id: 'r' + i }, x: rnd(x0 + 1.5, x1 - 1), y: rnd(y0 + 1.5, y1 - .5), tx: 0, ty: 0, wait: rnd(0, 3), dir: 1, at: Math.random() * 4, box: [x0 + 1.2, y0 + 1.4, x1 - .2, y1 - .2] }));
}
function moveAnimal(l, dt) {
  if (l.heart > 0) l.heart -= dt;
  if (l.wait > 0) { l.wait -= dt; l.moving = false; return }
  let hx, hy, r;
  if (l.box) { hx = (l.box[0] + l.box[2]) / 2; hy = (l.box[1] + l.box[3]) / 2; r = 0 } else { [hx, hy] = homeDoor(ANIMALS[l.a.k].home); r = state.season === 3 ? 2.5 : 6 }
  const dx = l.tx - l.x, dy = l.ty - l.y, d = Math.hypot(dx, dy);
  if (!l.tx || d < .15) {
    l.wait = rnd(1.5, 5);
    if (l.box) { l.tx = rnd(l.box[0], l.box[2]); l.ty = rnd(l.box[1], l.box[3]) } else { const a = Math.random() * 6.28, rr = Math.random() * r; l.tx = hx + Math.cos(a) * rr; l.ty = hy + 1 + Math.abs(Math.sin(a)) * rr * .8 }
    return;
  }
  const sp = (l.a.k === 'chicken' ? 1.1 : .75) * dt, nx = l.x + dx / d * Math.min(sp, d), ny = l.y + dy / d * Math.min(sp, d);
  if (World.solid(Math.floor(nx), Math.floor(ny)) || Math.hypot(nx - player.x, ny - player.y) < .6) { l.tx = 0; l.wait = rnd(.5, 1.5); l.moving = false; return }
  l.x = nx; l.y = ny; l.moving = true; l.at += dt; if (Math.abs(dx) > .05) l.dir = dx > 0 ? 1 : -1;
}
function updateAnimals(dt) {
  if (!state) return;
  if (World.cur === 'farm') { syncAnimals(); for (const l of liveAnimals) moveAnimal(l, dt) }
  else if (World.cur === 'forest') { if (!ranchAnimals.length) initRanchAnimals(); for (const l of ranchAnimals) moveAnimal(l, dt) }
}
const shownAnimals = () => World.cur === 'farm' ? liveAnimals : World.cur === 'forest' ? ranchAnimals : [];
function drawAnimal(g, l) {
  const A = ANIMALS[l.a.k], fr = AT[A.spr], f = fr[Math.floor(l.moving ? l.at * 7 : GT * 3 + l.x * 2) % fr.length], x = Math.round(l.x * 16), y = Math.round(l.y * 16);
  g.save(); g.translate(x, y + 3); if (l.dir > 0) g.scale(-1, 1); g.drawImage(f, -Math.round(f.width / 2), -f.height); g.restore();
  const a = l.a, top = y - (l.a.k === 'chicken' ? 14 : 22);
  if (l.heart > 0) { drawHeart(g, x, top - 4 - (1.5 - l.heart) * 6) }
  else if (a.prod && ANIMALS[a.k].tool) { g.fillStyle = '#fff'; g.fillRect(x - 5, top - 9, 10, 9); g.fillStyle = '#3a2414'; g.fillRect(x - 6, top - 9, 1, 9); g.fillRect(x + 5, top - 9, 1, 9); g.fillRect(x - 5, top - 10, 10, 1); g.fillRect(x - 5, top, 10, 1); const ic = AT[ITEMS[a.prod].icon][0]; g.drawImage(ic, x - 4, top - 9, 8, 8) }
}
function drawHeart(g, x, y) { const P = (c, a, b, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(Math.round(x + a), Math.round(y + b), w, h) }; P('#3a1420', -4, -3, 3, 1); P('#3a1420', 1, -3, 3, 1); P('#3a1420', -5, -2, 11, 3); P('#3a1420', -4, 1, 9, 1); P('#3a1420', -3, 2, 7, 1); P('#3a1420', -2, 3, 5, 1); P('#3a1420', -1, 4, 3, 1); P('#e83a5a', -4, -2, 3, 3); P('#e83a5a', 1, -2, 3, 3); P('#e83a5a', -1, -1, 2, 2); P('#e83a5a', -3, 1, 7, 1); P('#e83a5a', -2, 2, 5, 1); P('#e83a5a', -1, 3, 3, 1); P('#ffb0c0', -3, -2, 1, 1) }

// ---------- tapping an animal: pet it, or milk / shear it with the right tool ----------
function animalNear() {
  let best = null, bd = 1.6; const [fx, fy] = faceVec();
  for (const l of shownAnimals()) { const vx = l.x - player.x, vy = l.y - .3 - player.y, d = Math.hypot(vx, vy), s = d - (vx * fx + vy * fy) / (d || 1) * .5; if (d < 1.6 && s < bd) { bd = s; best = l } }
  return best;
}
const hearts5 = a => Math.min(5, Math.floor((a.fr || 0) / 200));
async function animalAction() {
  const l = animalNear(); if (!l) return false;
  if (l.a.id[0] === 'r') { const A = ANIMALS[l.a.k]; l.heart = 1.5; sfx.pop(); toast(`One of Rachel’s ${A.n.toLowerCase()}s. It seems friendly!`); return true }
  const a = l.a, A = ANIMALS[a.k], s = selItem(), tool = s && ITEMS[s.id].atool;
  l.dir = player.x > l.x ? 1 : -1; l.wait = 2;
  if (A.tool && tool === A.tool && a.prod) { collectFrom(a); return true }
  if (A.tool && tool && tool !== A.tool) { toast(`That’s the wrong tool for a ${A.n.toLowerCase()}.`); sfx.no(); return true }
  if (A.tool && tool === A.tool && !a.prod) { toast(`${a.name} has nothing for you yet. ${A.every > 1 ? `Every ${A.every} days.` : 'Try tomorrow.'}`); return true }
  if (a.pet !== state.totalDay) { petAnimal(a); l.heart = 1.5; return true }
  await say(animalLine(a)); return true;
}
function petAnimal(a) {
  const before = hearts5(a); a.pet = state.totalDay; a.fr = Math.min(1000, (a.fr || 0) + 15); gainXP('farm', 5); sfx.pop(); tone(660, .08, 'triangle', .04, .05);
  toast(`You pet ${a.name}. ♥`); if (hearts5(a) > before) setTimeout(() => toast(`${a.name} loves you more! ${'♥'.repeat(hearts5(a))}`), 700); save();
}
function collectFrom(a) {
  const got = a.prod; if (!canTake(got)) { bagFullToast(); return }
  addItem(got, 1); note(got, 1); a.prod = null; gainXP('farm', 5); sfx.pick(); updateHUD(); save();
}
function animalLine(a) {
  const A = ANIMALS[a.k], h = hearts5(a), mood = a.hungry ? 'is hungry. Make sure there’s hay in the trough' : a.pet === state.totalDay ? (h >= 4 ? 'adores you' : h >= 2 ? 'is happy' : 'is content') : 'would love to be petted';
  return `${a.name} the ${A.n.toLowerCase()} ${mood}. ${h ? '♥'.repeat(h) : 'No hearts yet.'}`;
}

// ---------- the coop and barn: a panel with everyone ----------
let panelHome = null;
function openAnimalPanel(home) { panelHome = home; openShopModal(home === 'coop' ? 'Your Coop' : 'Your Barn', renderAnimalPanel) }
function renderAnimalPanel() {
  const home = panelHome, b = $('#binM .mbody'), list = herd(home), hay = hayIn(home), have = count('hay');
  let h = `<div class="shoprow"><img src="${iconURL('fi_hay')}"><div class="si"><b>Trough: ${hay} hay</b><div class="muted">Each animal eats 1 a night${state.season !== 3 ? ', unless it can graze on plenty of grass near the ' + home : ''}. You have ${have}.</div></div><div class="sb"><button class="btn alt" data-hay="1" ${have ? '' : 'disabled'}>+1</button><button class="btn" data-hay="${Math.min(have, 99)}" ${have ? '' : 'disabled'}>All</button></div></div>`;
  h += `<div class="h3 csub">${list.length} / ${HOME_CAP} animals</div>`;
  if (!list.length) h += `<p class="muted">No animals yet. Rachel sells ${home === 'coop' ? 'chickens' : 'cows, goats, sheep and pigs'} at her ranch in Ephraim Woods, south of your farm.</p>`;
  for (const a of list) {
    const A = ANIMALS[a.k], h5 = hearts5(a), petted = a.pet === state.totalDay, canGet = a.prod && A.tool && count(A.tool);
    h += `<div class="shoprow"><img class="bimg" src="${iconURL(A.spr)}"><div class="si"><b>${esc(a.name)}</b> <span class="muted">${A.n}</span><div class="hearts">${'♥'.repeat(h5)}<span>${'♥'.repeat(5 - h5)}</span></div><div class="muted">${a.hungry ? 'Hungry last night. ' : ''}${petted ? 'Petted today.' : 'Wants petting.'}${a.prod && A.tool ? ` ${ITEMS[a.prod].n} ready${count(A.tool) ? '' : ` (you need ${ITEMS[A.tool].n.toLowerCase()})`}.` : ''}</div></div>
      <div class="sb">${petted ? '' : `<button class="btn alt" data-pet="${a.id}">Pet</button>`}${canGet ? `<button class="btn" data-get="${a.id}">${A.tool === 'pail' ? 'Milk' : 'Shear'}</button>` : ''}</div></div>`;
  }
  b.innerHTML = h;
  b.querySelectorAll('[data-hay]').forEach(el => el.onclick = () => { const n = Math.min(+el.dataset.hay, count('hay')); if (!n) return; takeItem('hay', n); state.hay[home] = hayIn(home) + n; sfx.dig(); updateHUD(); save(); renderAnimalPanel() });
  b.querySelectorAll('[data-pet]').forEach(el => el.onclick = () => { const a = list.find(q => q.id === el.dataset.pet); petAnimal(a); const l = liveAnimals.find(q => q.a === a); if (l) l.heart = 1.5; renderAnimalPanel() });
  b.querySelectorAll('[data-get]').forEach(el => el.onclick = () => { collectFrom(list.find(q => q.id === el.dataset.get)); renderAnimalPanel() });
}
async function troughAction(r) {
  const home = r.o.home, s = selItem();
  if (s && s.id === 'hay') { const n = s.n; takeItem('hay', n); state.hay[home] = hayIn(home) + n; sfx.dig(); toast(`You put ${n} hay in the trough. It now holds ${hayIn(home)}.`); updateHUD(); save(); return }
  const v = await say(`The ${home}’s trough holds ${hayIn(home)} hay. Each animal eats 1 a night. Select hay and tap the trough to fill it.`, [['Check on the animals', 1], ['OK', 0]]); if (v) openAnimalPanel(home);
}
function drawTrough(g, o, x, y) {
  const cx = x * 16 + 8, by = y * 16 + 15, P = (c, a, b, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(cx + a, by + b, w, h) }, n = hayIn(o.home);
  g.fillStyle = 'rgba(30,20,10,.22)'; g.beginPath(); g.ellipse(cx, by - 1, 8, 2.5, 0, 0, 7); g.fill();
  P(INK, -8, -9, 16, 8); P(WD[1], -7, -8, 14, 6); P(WD[2], -7, -8, 14, 1); P(WD[0], -7, -3, 14, 1); P(INK, -7, -1, 2, 2); P(INK, 5, -1, 2, 2);
  if (n) { const lv = Math.min(4, 1 + Math.floor(n / 4)); P('#e8c050', -6, -8 - lv + 1, 12, lv); P('#fff0a0', -5, -8 - lv + 1, 3, 1); P('#c89a30', 1, -8 - lv + 2, 1, 1); P('#c89a30', -3, -8 - lv + 2, 1, 1) }
  else P('#6a4a2a', -6, -8, 12, 1);
}

// ---------- Rachel's ranch shop ----------
let ranchTab = 'animals', ranchBuy = null;
function openRanch() { ranchBuy = null; openShopModal('Rachel’s Ranch', renderRanch) }
function renderRanch() {
  const b = $('#binM .mbody');
  if (ranchBuy) {
    const A = ANIMALS[ranchBuy.k];
    b.innerHTML = `<div class="buyani"><img class="bimg" src="${iconURL(A.spr)}"><p>What will you name your new ${A.n.toLowerCase()}?</p><input id="aniName" maxlength="14" value="${esc(ranchBuy.name)}"><div class="sb" style="justify-content:center;gap:8px;margin-top:10px"><button class="btn alt" data-back="1">Back</button><button class="btn" data-confirm="1">Buy for ₪ ${A.price.toLocaleString()}</button></div></div>`;
    b.querySelector('[data-back]').onclick = () => { ranchBuy = null; renderRanch() };
    b.querySelector('[data-confirm]').onclick = () => buyAnimal(ranchBuy.k, (b.querySelector('#aniName').value || '').trim() || ranchBuy.name);
    return;
  }
  let h = `<div class="binhead"><span>Rachel’s pens and stores</span>${money()}</div>` + tabsHTML(ranchTab, [['animals', 'Animals'], ['supplies', 'Supplies']]);
  if (ranchTab === 'animals') {
    for (const k in ANIMALS) {
      const A = ANIMALS[k], hb = homeBld(A.home), full = herd(A.home).length >= HOME_CAP, hn = A.home === 'coop' ? 'coop' : 'barn';
      if (!unl(A.un)) { h += lockRow(A.spr, A.n, A.un); continue }
      if (!hb) { h += `<div class="shoprow slock"><img class="bimg" src="${iconURL(A.spr)}"><div class="si"><b>${A.n}</b><div class="muted">Needs a ${hn}. Joseph the carpenter in Bethlehem builds them.</div></div><div class="sb"><span class="lk"></span></div></div>`; continue }
      h += `<div class="shoprow"><img class="bimg" src="${iconURL(A.spr)}"><div class="si"><b>${A.n}</b><div class="muted">${A.d}</div>${full ? `<div class="req no">Your ${hn} is full (${HOME_CAP}/${HOME_CAP}).</div>` : `<div class="req">Lives in your ${hn} · ${herd(A.home).length}/${HOME_CAP}</div>`}</div><div class="sb"><span class="pr">₪ ${A.price.toLocaleString()}</span><button class="btn" data-ani="${k}" ${!full && state.money >= A.price ? '' : 'disabled'}>Buy</button></div></div>`;
    }
  } else {
    h += `<div class="shoprow"><img src="${iconURL('fi_hay')}"><div class="si"><b>Hay</b><div class="muted">One per animal each night. You have ${count('hay')}, plus ${hayIn('coop') + hayIn('barn')} in your troughs.</div></div><div class="sb"><span class="pr">₪ ${HAY_PRICE}</span><button class="btn alt" data-hay="1" ${state.money >= HAY_PRICE ? '' : 'disabled'}>+1</button><button class="btn" data-hay="10" ${state.money >= HAY_PRICE * 10 ? '' : 'disabled'}>+10</button></div></div>`;
    for (const t in TOOLS_R) {
      const have = count(t) > 0 || (state.chest || []).some(s => s && s.id === t);
      h += `<div class="shoprow"><img src="${iconURL(ITEMS[t].icon)}"><div class="si"><b>${ITEMS[t].n}</b><div class="muted">${ITEMS[t].d}</div>${have ? '<div class="req ok">You have this ✓</div>' : ''}</div><div class="sb">${have ? '' : `<span class="pr">₪ ${TOOLS_R[t]}</span><button class="btn" data-tool="${t}" ${state.money >= TOOLS_R[t] ? '' : 'disabled'}>Buy</button>`}</div></div>`;
    }
    h += `<p class="muted soon">Rachel can also teach you to build a cheese press once you’re friends.</p>`;
  }
  b.innerHTML = h;
  b.querySelectorAll('.stab').forEach(el => el.onclick = () => { ranchTab = el.dataset.tab; sfx.tap(); renderRanch() });
  b.querySelectorAll('[data-ani]').forEach(el => el.onclick = () => { const k = el.dataset.ani, used = new Set((state.animals || []).map(a => a.name)); ranchBuy = { k, name: NAMES[k].find(n => !used.has(n)) || NAMES[k][0] + ' ' + ri(2, 9) }; sfx.tap(); renderRanch() });
  b.querySelectorAll('[data-hay]').forEach(el => el.onclick = () => { const n = +el.dataset.hay, c = n * HAY_PRICE; if (state.money < c) return; if (addItem('hay', n)) { toast('Your bag is full.'); sfx.no(); return } state.money -= c; sfx.pick(); updateHUD(); save(); renderRanch() });
  b.querySelectorAll('[data-tool]').forEach(el => el.onclick = () => { const t = el.dataset.tool; if (state.money < TOOLS_R[t]) return; if (addItem(t, 1)) { toast('Your bag is full.'); sfx.no(); return } state.money -= TOOLS_R[t]; sfx.pick(); toast(`You bought a ${ITEMS[t].n.toLowerCase()}!`); updateHUD(); save(); renderRanch() });
}
function buyAnimal(k, name) {
  const A = ANIMALS[k]; if (state.money < A.price || herd(A.home).length >= HOME_CAP || !homeBld(A.home)) return;
  state.money -= A.price; (state.animals = state.animals || []).push({ id: 'a' + Date.now().toString(36) + ri(0, 999), k, name: name.slice(0, 14), fr: 0, pet: -1, prod: null, cnt: 0, born: state.totalDay });
  ensureTroughs(); ranchBuy = null; sfx.pick(); tone(523, .1, 'triangle', .05); tone(784, .14, 'triangle', .05, .12);
  toast(`${name} the ${A.n.toLowerCase()} is on the way to your ${A.home}!`); updateHUD(); save(); renderRanch();
  if (!(state.animalTip)) { state.animalTip = 1; setTimeout(() => say(`Rachel: “Put hay in the trough beside your ${A.home}, one for each animal every night. Pet ${name} every day, and you’ll be friends in no time.”`), 600) }
}

// ---------- overnight ----------
function animalsNight() {
  if (!state.animals || !state.animals.length) return;
  const F = farmMap(); state.hay = state.hay || {};
  for (const home of ['coop', 'barn']) {
    const list = herd(home), door = homeDoor(home); if (!list.length || !door) continue;
    let grass = 0; if (state.season !== 3) for (let y = Math.floor(door[1]) - 10; y <= door[1] + 10; y++) for (let x = Math.floor(door[0]) - 10; x <= door[0] + 10; x++) { const o = inb(x, y) && F.objs[idx(x, y)]; if (o && o.t === 'grass') grass++ }
    const grazing = grass >= list.length * 6;
    for (const a of list) {
      const A = ANIMALS[a.k]; let fed = grazing; if (!fed && hayIn(home) > 0) { state.hay[home]--; fed = true }
      a.hungry = !fed; if (a.pet !== state.totalDay - 1) a.fr = Math.max(0, (a.fr || 0) - 10); if (!fed) a.fr = Math.max(0, a.fr - 20);
      if (!fed) continue;
      a.cnt = (a.cnt || 0) + 1; if (a.cnt < A.every) continue; a.cnt = 0;
      const big = A.big && a.fr >= 400 && Math.random() < a.fr / 1400, item = big ? A.big : A.prod;
      if (a.k === 'chicken') layNear(door, item);
      else if (a.k === 'pig') { if (state.season !== 3) { layNear(door, 'truffle', 7); if (a.fr >= 600 && Math.random() < .4) layNear(door, 'truffle', 7) } }
      else if (!a.prod) a.prod = item;
    }
  }
}
function layNear(door, k, r = 2.5) {
  const F = farmMap();
  for (let t = 0; t < 60; t++) {
    const x = Math.round(door[0] + rnd(-r, r)), y = Math.round(door[1] + rnd(0, r)), i = idx(x, y);
    if (!inb(x, y) || F.ground[i] === WATER || (F.soil && F.soil[i])) continue; const q = F.objs[i]; if (q && !['grass', 'deco'].includes(q.t)) continue;
    F.objs[i] = { t: 'forage', k }; return;
  }
}
