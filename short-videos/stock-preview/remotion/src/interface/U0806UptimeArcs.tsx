import {TAU, wave} from '../lib';
import {al, Cv, fr, P, rng, sh, ss} from './U0801LoadSeesaw';
const r0 = rng(806), SEG = [48, 36, 28, 20].map((n) => Array.from({length: n}, () => r0()));
const draw = (p: P, t: number) => {
  p.bg('#071226', '#0b2030');
  p.glow(420 + wave(t, 1) * 60, 300, 620, '#1fae7a', 0.55); p.glow(900, 860 + wave(t, 1, 0.25) * 50, 640, '#2b5bd7', 0.5); p.glow(1650, 200, 520, '#0f8b8d', 0.35);
  const cx = 660, cy = 540;
  p.rect(200, 90, 920, 900, 56, p.lin(200, 90, 1120, 990, al('#ffffff', 0.17), al('#ffffff', 0.05)), al('#ffffff', 0.34), 2.5);
  p.rect(214, 104, 892, 120, 44, p.lin(0, 104, 0, 224, al('#ffffff', 0.12), al('#ffffff', 0)));
  SEG.forEach((s, j) => { const R = 370 - j * 74, n = s.length, da = TAU / n, head = fr(t * (j % 2 ? -1 : 1) + j * 0.27); s.forEach((v, i) => {
    const d = fr((j % 2 ? -1 : 1) * (head - i / n)), lit = Math.exp(-d * 5), warn = v > 0.94, c = warn ? '#ffb454' : ['#3df0a2', '#35d8c6', '#54b6ff', '#8f9bff'][j];
    p.arc(cx, cy, R, i * da - Math.PI / 2 + 0.12 / (4 - j) , (i + 1) * da - Math.PI / 2 - 0.12 / (4 - j), al(c, 0.42 + 0.58 * lit), 40, 'butt'); }); const a = head * TAU - Math.PI / 2; p.glow(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 70, '#eafff6', 0.8); });
  const b = 1 + 0.06 * Math.sin(TAU * 4 * t); p.circ(cx, cy, 84 * b, p.rad(cx - 20, cy - 24, 110, '#dffff0', '#3df0a2', '#0c7f58')); p.poly([[cx - 34, cy + 2], [cx - 10, cy + 28], [cx + 38, cy - 26]], null, '#04301f', 15, true);
  [0, 1, 2].forEach((k) => { const y = 250 + k * 210; p.rect(1210, y, 500, 168, 34, p.lin(1210, y, 1710, y + 168, al('#ffffff', 0.13), al('#ffffff', 0.04)), al('#ffffff', 0.26), 2); p.circ(1284, y + 84, 34, al(['#3df0a2', '#54b6ff', '#8f9bff'][k], 0.25)); p.circ(1284, y + 84, 13 + 4 * wave(t, 3, k / 3), ['#3df0a2', '#54b6ff', '#8f9bff'][k]); for (let i = 0; i < 24; i++) { const h = 16 + 44 * (0.5 + 0.5 * wave(t, 2, -i / 12 + k * 0.3)) * (0.6 + 0.4 * SEG[0][i]); p.rect(1352 + i * 13.6, y + 120 - h, 8, h, 4, al(['#3df0a2', '#54b6ff', '#8f9bff'][k], 0.85)); } });
  p.vig(0.35); void sh; void ss;
};
export const U0806UptimeArcs = () => <Cv draw={draw} />;
