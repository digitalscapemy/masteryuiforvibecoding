import {TAU} from '../lib';
import {al, Cv, fr, mix, P, rng} from './U0801LoadSeesaw';
const r = rng(848), WB = Array.from({length: 6}, () => [r() * TAU, 0.012 + r() * 0.03]), WD = Array.from({length: 40}, () => 0.5 + r()), CX = 760, CY = 540;
const rad = (a: number, R: number) => R * (1 + WB.reduce((s, [ph, k], i) => s + k * Math.sin(a * (i + 2) + ph), 0) * (0.35 + R / 900));
const ring = (R: number, n = 90) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = rad(a, R); return [CX + Math.cos(a) * q, CY + Math.sin(a) * q] as [number, number]; });
const draw = (p: P, t: number) => {
  p.bg('#efe2c8', '#e3d0ab'); for (let i = 0; i < 60; i++) p.line([[0, i * 18 + 6], [1920, i * 18 + 6 + Math.sin(i) * 8]], al('#8a6a3c', 0.12), 2);
  p.at(18, 24, 0, 1, () => p.curve(ring(486), al('#2d1a0a', 0.28), null, 0, true)); p.curve(ring(484), '#4c2f17', null, 0, true); const bk = ring(484, 130); bk.forEach(([x, y], i) => { const a = (i / 130) * TAU, c = Math.cos(a), s = Math.sin(a); p.line([[x - c * 34, y - s * 34], [x - c * (4 + (i % 3) * 6), y - s * (4 + (i % 3) * 6)]], i % 2 ? '#2d1a0a' : '#7c5330', 6); }); p.curve(ring(446), '#dcb27a', '#2d1a0a', 5, true);
  p.clip(() => { const q = ring(443); p.c.beginPath(); q.forEach((v, i) => (i ? p.c.lineTo(...v) : p.c.moveTo(...v))); p.c.closePath(); }, () => {
    p.circ(CX, CY, 470, p.rad(CX, CY, 450, '#a8683a', '#cf9a5f', '#ecca94'));
    const N = 20, sh = t * 4; for (let i = N + 1; i >= 0; i--) { const k = i + fr(sh), id = (((i - Math.floor(sh)) % 4) + 4) % 4, R = (k / N) ** 0.92 * 452, w = [3, 7, 4, 11][id]; if (R < 2) continue; p.curve(ring(R), null, al(mix('#4c2710', '#7a4a22', k / N), Math.min(1, k * 1.4)), w, true); if (id === 3) p.curve(ring(R + 9), null, al('#fff0cf', 0.5), 3, true); if (id === 1) { const q = ring(R, 150); for (let j = 0; j < 150; j += 3) { const a = (j / 150) * TAU; p.line([q[j], [q[j][0] + Math.cos(a) * 14, q[j][1] + Math.sin(a) * 14]], al('#4c2710', 0.45), 2.5); } } }
    for (let i = 0; i < 7; i++) { const a = WD[i] * 4 + i * 0.9, q = (d: number): any => [CX + Math.cos(a + Math.sin(d * 0.03) * 0.02) * d, CY + Math.sin(a + Math.sin(d * 0.03) * 0.02) * d]; p.line([q(60 + i * 16), q(200 + WD[i + 8] * 90), q(430)], '#4c2710', 3); }
  });
  p.circ(CX, CY, 9, '#4c2710'); // penanda kapasiti kanan
  for (let i = 0; i < 6; i++) { const on = fr(t * 4 - i / 6); p.circ(1440 + i * 62, 540, 20, null, '#4c2f17', 5); p.circ(1440 + i * 62, 540, 20 * (1 - on), '#8d4a22'); } p.line([[1230, 540], [1390, 540]], '#4c2f17', 4); p.grain(0.1, 300, 48);
};
export const U0848GrowthRings = () => <Cv draw={draw} />;
