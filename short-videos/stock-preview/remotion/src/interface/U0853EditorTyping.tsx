import {TAU, wave} from '../lib';
import {al, Cv, fr, P, rng} from './U0801LoadSeesaw';
const CO = ['#c9a2ff', '#7fd1ff', '#ffcf8a', '#9be8b0', '#ff9fb2', '#d7dcf2'], r = rng(853);
const LN = Array.from({length: 22}, (_, i) => { const ind = [0, 1, 1, 2, 2, 2, 1, 1, 0, -1, 0, 1, 2, 3, 3, 2, 1, 0, -1, 0, 1, 0][i], tk: [number, number, string][] = []; let x = 0; if (ind >= 0) { const n = 2 + Math.floor(r() * 4); for (let k = 0; k < n; k++) { const w = 40 + r() * 130; tk.push([x, w, CO[Math.floor(r() * 6)]]); x += w + 18; } } return {ind: Math.max(0, ind), tk, L: x}; }), TOT = LN.reduce((s, l) => s + l.L + 130, 0);
const draw = (p: P, t: number) => {
  p.bg('#0d1026', '#141a3a'); p.glow(500, 300, 800, '#5a3fd0', 0.35); p.glow(1500, 900, 800, '#1d7fb8', 0.28);
  p.rect(150, 100, 1180, 900, 26, al('#000', 0.35)); p.rect(130, 80, 1180, 900, 26, '#171c3d', al('#8d9bff', 0.25), 2); p.rect(130, 80, 1180, 64, [26, 26, 0, 0], '#1f2550'); ['#ff7b8a', '#ffcf6b', '#6fe0a0'].forEach((c, i) => p.circ(172 + i * 36, 112, 10, c)); p.rect(320, 92, 200, 52, [12, 12, 0, 0], '#171c3d'); p.rect(346, 112, 120, 12, 6, al('#ffffff', 0.5)); p.rect(560, 112, 100, 12, 6, al('#ffffff', 0.18));
  const H0 = 54, scroll = fr(t) * LN.length * H0, done = t * TOT; // dokumen berulang setiap 22 baris
  p.clip(() => { p.c.beginPath(); p.c.rect(132, 146, 1176, 832); }, () => {
    let acc = 0; const cum = LN.map((l) => { const a = acc; acc += l.L + 130; return a; }); const cur = (() => { for (let i = LN.length - 1; i >= 0; i--) if (done >= cum[i]) return i; return 0; })(), px = done - cum[cur], frac = px <= LN[cur].L ? 0 : 1, yCur = 800, top = yCur - (cur + Math.min(1, Math.max(0, (px - LN[cur].L) / 85))) * H0; void scroll;
    p.rect(132, yCur - 24 , 1176, 48, 0, al('#8d9bff', 0.08));
    for (let g = -1; g <= 0; g++) LN.forEach((l, i) => { const gi = i + g * LN.length, y = top + gi * H0; if (y < 120 || y > 1010) return; p.rect(160, y - 5, 22, 10, 5, al('#ffffff', gi === cur ? 0.6 : 0.16)); for (let k = 0; k < l.ind; k++) p.rect(222 + k * 52, y - 27, 2, 54, 0, al('#ffffff', 0.07)); if (gi > cur) return; const lim = gi === cur ? Math.min(l.L, px) : 1e9; l.tk.forEach(([x, w, c]) => { const ww = Math.min(w, lim - x); if (ww > 3) p.rect(222 + l.ind * 52 + x, y - 10, ww, 20, 10, al(c, 0.92)); }); if (gi === cur) { const nl = px > l.L + 50, x = nl ? 228 + LN[(i + 1) % LN.length].ind * 52 : 222 + l.ind * 52 + Math.min(lim, l.L) + 6, yy = nl ? y + H0 : y; void frac; p.rect(x, yy - 19, 5, 38, 2, '#ffffff'); p.glow(x, yy, 60, '#a9b6ff', 0.5); } });
  });
  // peta mini
  for (let i = 0; i < 60; i++) { const l = LN[(i * 7) % 22]; l.tk.slice(0, 3).forEach(([x, w, c]) => p.rect(1226 + l.ind * 6 + x * 0.14, 160 + i * 13, w * 0.14, 5, 2, al(c, 0.45))); } p.rect(1218, 160 + t * 0 + 560 + 0 * wave(t, 1), 86, 150, 6, al('#ffffff', 0.08)); void TAU;
};
export const U0853EditorTyping = () => <Cv draw={draw} />;
