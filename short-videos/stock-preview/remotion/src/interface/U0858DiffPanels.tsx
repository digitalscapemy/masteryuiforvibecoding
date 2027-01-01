import {wave} from '../lib';
import {al, Cv, gate, lp, P, rng, ss} from './U0801LoadSeesaw';
const r = rng(858), BASE = Array.from({length: 13}, (_, i) => ({ind: [0, 1, 1, 2, 2, 1, 1, 2, 2, 2, 1, 0, 0][i], w: Array.from({length: 1 + Math.floor(r() * 3)}, () => 40 + r() * 110)})), ADD = [3, 7, 8], DEL = [5, 10];
const draw = (p: P, t: number) => {
  p.bg('#fafbfd', '#eceff5'); const X = [150, 1010], W = 760, T0 = 176, rh = 46;
  const es = ADD.map((_, k) => gate(t, 0.06 + k * 0.1, 0.16 + k * 0.1, 0.72 + k * 0.05, 0.8 + k * 0.05)), ds = DEL.map((_, k) => gate(t, 0.36 + k * 0.1, 0.46 + k * 0.1, 0.84 + k * 0.05, 0.92 + k * 0.05));
  X.forEach((x) => { for (let k = 4; k > 0; k--) p.rect(x - k * 4, 90 - k * 2 + 12, W + k * 8, 780 + k * 6, 30, al('#3b4a78', 0.025)); p.rect(x, 90, W, 780, 26, '#ffffff', '#dfe4ee', 2.5); p.rect(x, 90, W, 60, [26, 26, 0, 0], '#f3f5fa'); p.rect(x + 30, 112, 150, 16, 8, '#c5cddd'); }); p.circ(X[0] + 700, 120, 11, '#f08a94'); p.circ(X[1] + 700, 120, 11, '#56c48b');
  const row = (x: number, y: number, h: number, l: any, c: string | null, k: number, seed: number) => { if (h < 1) return; if (c) p.rect(x + 2, y, W - 4, h, 0, al(c, 0.16 * k)); if (c) p.rect(x + 2, y, 9, h, 0, al(c, k)); const a = Math.min(1, h / rh); p.a(a, () => { p.rect(x + 34, y + h / 2 - 5, 22, 10, 5, '#d5dbe7'); let X0 = x + 90 + l.ind * 42; l.w.forEach((w: number, j: number) => { p.rect(X0, y + h / 2 - 8 * a, w, 16 * a, 8, c ? al(c, 0.55 + 0.35 * k) : ['#7b8bd9', '#aeb8d0', '#e3a86b', '#7cc3c9'][(j + seed) % 4]); X0 += w + 14; }); }); };
  const YL: number[] = [], YR: number[] = [], HR: number[] = []; let yl = T0, yr = T0;
  BASE.forEach((l, i) => { const ai = ADD.indexOf(i), di = DEL.indexOf(i), hl = ai >= 0 ? lp(0, 0, 1) : rh, hr = ai >= 0 ? rh * es[ai] : di >= 0 ? rh * (1 - ds[di]) : rh; YL.push(yl); YR.push(yr); HR.push(hr); row(X[0], yl, hl, l, di >= 0 ? '#e5566a' : null, di >= 0 ? ds[di] : 0, i); row(X[1], yr, hr, l, ai >= 0 ? '#26a96c' : di >= 0 ? '#e5566a' : null, ai >= 0 ? 1 : di >= 0 ? 0.25 + ds[di] : 0, i); yl += hl; yr += hr; });
  const con = (y0: number, h0: number, y1: number, h1: number, c: string, k: number) => { const a = X[0] + W, b = X[1], m = (a + b) / 2, q = p.c; q.beginPath(); q.moveTo(a, y0); q.bezierCurveTo(m, y0, m, y1, b, y1); q.lineTo(b, y1 + h1); q.bezierCurveTo(m, y1 + h1, m, y0 + h0, a, y0 + h0); q.closePath(); p.pen(al(c, 0.28 * k), al(c, 0.8 * k), 3); };
  ADD.forEach((i, k) => { const e = es[k]; if (e > 0.01 && !(i === 8)) con(YL[i], 0, YR[i], HR[i] + (i === 7 ? HR[8] : 0), '#26a96c', e); }); DEL.forEach((i, k) => { if (ds[k] > 0.01) con(YL[i], rh, YR[i], HR[i], '#e5566a', ds[k]); });
  // ringkasan blok
  const n = es.reduce((a, b) => a + b, 0), m = ds.reduce((a, b) => a + b, 0); for (let i = 0; i < 5; i++) { const c = i < 3 ? '#26a96c' : '#e5566a', e = i < 3 ? es[i] : ds[i - 3]; p.rect(860 + i * 44, 920, 34, 34, 8, '#dfe4ee'); p.at(877 + i * 44, 937, 0, e, () => p.rect(-17, -17, 34, 34, 8, c)); } void n; void m; void ss; void wave;
};
export const U0858DiffPanels = () => <Cv draw={draw} />;
