import {TAU, wave} from '../lib';
import {al, Cv, P, rng, sh, ss, gate, lp} from './U0801LoadSeesaw';
// Lapisan: setiap lapisan bertepi koyak dengan corak tersendiri, mengelupas ke kanan bergilir
const r = rng(877), EG = Array.from({length: 4}, () => Array.from({length: 60}, () => (r() - 0.5) * 34));
const PT: [string, (p: P) => void][] = [
  ['#d9a441', (p) => { for (let y = 0; y < 10; y++) for (let x = 0; x < 17; x++) p.at(x * 120 + (y % 2) * 60, y * 112, 0, 1, () => { for (let k = 0; k < 4; k++) p.at(0, 0, (k * TAU) / 4, 1, () => p.ell(0, -24, 11, 22, 0, '#a8591f')); p.circ(0, 0, 8, '#f8e6b6'); }); }],
  ['#1f6f6b', (p) => { for (let y = 0; y < 15; y++) for (let x = 0; x < 20; x++) { const X = x * 100 + (y % 2) * 50, Y = y * 76; for (let k = 3; k > 0; k--) p.arc(X, Y, k * 15, Math.PI, TAU, k % 2 ? '#f0d9a0' : '#7fc2b2', 6, 'butt'); } }],
  ['#7d1f33', (p) => { for (let x = 0; x < 28; x++) { p.rect(x * 72, 0, 16, 1080, 0, '#a93a4a'); p.rect(x * 72 + 34, 0, 5, 1080, 0, '#f0c9a0'); } for (let y = 0; y < 9; y++) for (let x = 0; x < 28; x++) p.at(x * 72 + 36, y * 130 + (x % 2) * 65, 0.785, 1, () => p.rect(-11, -11, 22, 22, 2, '#f0c9a0')); }],
  ['#efe3c8', (p) => { for (let y = 0; y < 12; y++) for (let x = 0; x < 15; x++) p.at(x * 136 + (y % 2) * 68, y * 96 + 20, 0, 1, () => { p.rect(-40, -26, 80, 52, 10, null, '#c0623a', 5); p.rect(-24, -12, 34, 7, 3, '#c0623a'); p.rect(-24, 4, 22, 7, 3, '#2f7f78'); p.circ(24, 0, 7, '#d9a441'); }); }]];
const draw = (p: P, t: number) => {
  p.bg('#b9ab97'); for (let i = 0; i < 200; i++) p.circ((i * 379) % 1920, (i * 523) % 1080, 2 + (i % 5), al(i % 2 ? '#8f816d' : '#d6cab8', 0.5)); for (let y = 0; y < 15; y++) p.line([[0, y * 78], [1920, y * 78 + 4]], al('#8f816d', 0.3), 4);
  // tepi lapisan i: kiri kekal, mengelupas ke kiri
  [3, 2, 1, 0].forEach((z, n) => { const i = n; void z; const base = 1560 - i * 330, pe = gate(t, 0.06 + (3 - i) * 0.1, 0.24 + (3 - i) * 0.1, 0.6 + i * 0.07, 0.78 + i * 0.07), ed = base - pe * 190 + wave(t, 2, i * 0.3) * 4 * pe, E = EG[i].map((e, k) => [ed + e + Math.sin(k * 0.35 + i * 2) * 46, k * 19 - 20] as [number, number]);
    const shp = [[-20, -20], ...E, [-20, 1110]] as any; p.at(12, 10, 0, 1, () => p.poly(shp, al('#1c120a', 0.35))); p.poly(shp, '#f7efdf'); const inn = [[-20, -20], ...E.map(([x, y], k) => [x - 10 - Math.abs(EG[(i + 1) % 4][k]) * 0.7, y]), [-20, 1110]] as any; p.clip(() => { p.c.beginPath(); inn.forEach((q: any, k: number) => (k ? p.c.lineTo(q[0], q[1]) : p.c.moveTo(q[0], q[1]))); p.c.closePath(); }, () => { p.rect(0, 0, 1920, 1080, 0, PT[i][0]); PT[i][1](p); p.rect(ed - 160, 0, 240, 1080, 0, p.lin(ed - 160, 0, ed + 60, 0, al('#000', 0), al('#000', 0.2))); });
    // gulungan kertas
    if (pe > 0.02) { const w = 30 + pe * 84, cu = E.filter((_, k) => k % 3 === 0).map(([x, y], k) => [x + lp(0, 8, Math.sin(k)), y] as [number, number]); const q = [...cu.map(([x, y]) => [x - 12, y]), ...cu.slice().reverse().map(([x, y], k) => [x - w - Math.sin(k * 0.9) * 10, y])] as any; p.at(-10, 14, 0, 1, () => p.poly(q, al('#1c120a', 0.3 * pe))); p.poly(q, p.lin(ed - w, 0, ed, 0, sh('#efe4d0', -0.12), '#fffaf0', sh('#efe4d0', -0.2))); } });
  p.grain(0.1, 320, 77); void ss;
};
export const U0877WallpaperLayers = () => <Cv draw={draw} />;
