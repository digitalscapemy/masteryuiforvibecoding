import {BITS, C, N, PI, TAU, W, H, circ, fill, grain, mk, ss, R, lazy} from './kit58';
/** Jubin bulat berputar; bila sejajar mendedahkan 2028. Op art. */
const S = 64, NX = 30, NY = 17, on = new Map(BITS.map(([x, y, k]) => [`${x + 3},${y + 5}`, k])), rnd = lazy(() => { const r = R(5); return N(NX * NY, () => r()); });
export const N0223RotorTileYear = mk((c: C, t) => {
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const b = on.has(`${i},${j}`), x = i * S + S / 2, y = j * S + S / 2 - 4, d = Math.hypot(x - W / 2, y - H / 2) / 1100, r = rnd()[j * NX + i], n = 1 + Math.floor(r * 3), a = (PI / 2) * (b ? 1 : (i + j) % 2 ? 0 : 2) + TAU * ((r > 0.5 ? 1 : -1) * ss(0.16 + d * 0.16, 0.5 + d * 0.3, t) * n - (r > 0.5 ? 1 : -1) * 0), R0 = S * 0.46;
    const e = (b ? PI * 0.5 : 0) ; void e; c.save(); c.translate(x, y); circ(c, 0, 0, R0, b ? '#e5202b' : '#f7f4ec'); c.rotate(a); c.fillStyle = b ? '#8f0c16' : '#111111'; c.beginPath(); c.arc(0, 0, R0, b ? -0.5 : 0, b ? 0.5 : PI); c.closePath(); c.fill(); if (!b) { c.fillStyle = '#f7f4ec'; c.beginPath(); c.arc(0, 0, R0 * 0.5, 0, PI); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(0, 0, R0 * 0.5, PI, TAU); c.fill(); } else circ(c, 0, 0, R0 * 0.34, '#f7f4ec'); c.restore();
  }
}, (c) => { for (let j = 0; j < NY + 1; j++) for (let i = 0; i < NX; i++) { c.fillStyle = (i + j) % 2 ? '#111111' : '#f7f4ec'; c.fillRect(i * S, j * S - 4, S, S); } void fill; }, (c) => grain(c, 0.05));
