// All your fish share one bag slot. The slot shows the kind of fish you're holding (for the smoker, a gift or
// selling); every kind you have is counted in state.fish. Tap the fish slot again to pick another kind.
'use strict';

const isFishId = id => typeof id === 'string' && id.startsWith('fish_');
let fishRef = null;   // the slot object currently standing in for your fish
const fishSlotIdx = () => state.inv.findIndex(s => s && s.fish);
const fishKinds = () => Object.keys(state.fish || {}).filter(k => state.fish[k] > 0);
const fishTotal = () => fishKinds().reduce((a, k) => a + state.fish[k], 0);

// keep state.fish and the slot in step after anything touched the bag
function syncFish() {
  if (!state) return; const F = state.fish = state.fish || {};
  let i = fishSlotIdx();
  if (i >= 0) { const s = state.inv[i]; if (s.n > 0) F[s.id] = s.n; else { delete F[s.id]; state.inv[i] = null; i = -1 } }
  else if (fishRef) { delete F[fishRef.id]; if (fishRef.n > 0) delete fishRef.fish }   // used up, or moved into a chest as a normal stack
  // loose fish stacks (older saves, chests) join the fish slot
  state.inv.forEach((s, j) => { if (s && isFishId(s.id) && !s.fish) { F[s.id] = (F[s.id] || 0) + s.n; state.inv[j] = null } });
  for (const k in F) if (!(F[k] > 0)) delete F[k];
  const kinds = fishKinds();
  if (i < 0 && kinds.length) {
    let at = state.fishIdx != null && !state.inv[state.fishIdx] ? state.fishIdx : state.inv.indexOf(null);
    if (at >= 0) { const id = kinds.includes(state.fishCur) ? state.fishCur : kinds.sort((a, b) => F[b] - F[a])[0]; state.inv[at] = { id, n: F[id], fish: 1 }; i = at }
  }
  if (i >= 0 && !kinds.length) { state.inv[i] = null; i = -1 }
  fishRef = i >= 0 ? state.inv[i] : null; if (i >= 0) { state.fishIdx = i; state.fishCur = fishRef.id }
}
function addFish(id, n, keep) {
  syncFish(); const F = state.fish;
  if (!fishRef && !state.inv.includes(null)) { if (keep) return n; for (let k = 0; k < Math.min(n, 20); k++) drop(id, 1, player.x, player.y + .4); bagFullToast(); return 0 }
  F[id] = (F[id] || 0) + n; if (fishRef && fishRef.id === id) fishRef.n = F[id];
  syncFish(); return 0;
}
const fishRoom = () => { syncFish(); return !!fishRef || state.inv.includes(null) };
function fishCount(id) { syncFish(); return state.fish[id] || 0 }
function takeFish(id, n) {
  syncFish(); const F = state.fish, k = Math.min(n, F[id] || 0); F[id] = (F[id] || 0) - k;
  if (fishRef && fishRef.id === id) { if (F[id] > 0) fishRef.n = F[id]; else { const nx = fishKinds()[0]; if (nx) { fishRef.id = nx; fishRef.n = F[nx] } else fishRef.n = 0 } }
  syncFish(); return n - k;
}
function holdFish(id) { syncFish(); if (!fishRef || !(state.fish[id] > 0)) return; fishRef.id = id; fishRef.n = state.fish[id]; state.fishCur = id; renderHotbar(); save() }

// a list of every kind of fish, with buttons
function fishListHTML(btn) {
  const F = state.fish, ks = fishKinds().sort((a, b) => ITEMS[b].price - ITEMS[a].price);
  return `<div class="fishlist">${ks.map(k => `<div class="shoprow ${fishRef && fishRef.id === k ? 'held' : ''}"><img src="${iconURL(ITEMS[k].icon)}"><div class="si"><b>${ITEMS[k].n} ×${F[k]}</b><div class="muted">₪ ${ITEMS[k].price} each</div></div><div class="sb">${btn(k)}</div></div>`).join('')}</div>`;
}
function openFishPicker() {
  syncFish(); if (!fishRef) return;
  openShopModal('Your Fish', () => {
    const b = $('#binM .mbody');
    b.innerHTML = `<p class="muted" style="margin:2px 0 8px">All your fish share one slot in your bag (${fishTotal()} fish). Pick which kind to hold, for the smoker or to give as a gift.</p>` +
      fishListHTML(k => fishRef && fishRef.id === k ? '<span class="pr">Holding</span>' : `<button class="btn" data-hold="${k}">Hold</button>`);
    b.querySelectorAll('[data-hold]').forEach(el => el.onclick = () => { holdFish(el.dataset.hold); sfx.tap(); closeBin() });
  });
}
// selling every kind at the shipping bin or the market
function shipFish(k, n) { n = Math.min(n, state.fish[k] || 0); if (!n) return; const b = state.bin.find(q => q.id === k); if (b) b.n += n; else state.bin.push({ id: k, n }); takeFish(k, n); sfx.pick() }
function sellFishNow(k, n) { n = Math.min(n, state.fish[k] || 0); if (!n) return 0; const p = n * ITEMS[k].price; state.money += p; state.stats.earned = (state.stats.earned || 0) + p; takeFish(k, n); return p }
