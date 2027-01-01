import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bentuk diseret, garis panduan pintar menyala bila tersnap. Teknik: UI gelap. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ICD: Record<string, string> = {
  home: 'M-9 0L0-9L9 0V9H3V3H-3V9H-9Z', heart: 'M0 9C-14-1-9-9-4.500-9C-2-9 0-7 0-5C0-7 2-9 4.500-9C9-9 14-1 0 9Z', star: 'M0-10L3-3.500L10-3L4.500 1.500L6.500 9L0 5L-6.500 9L-4.500 1.500L-10-3L-3-3.500Z',
  bell: 'M-7 5C-5 3-6-2-5-5C-4-8 4-8 5-5C6-2 5 3 7 5ZM-2 7H2C2 9-2 9-2 7Z', play: 'M-6-9L9 0L-6 9Z', pause: 'M-7-8H-2V8H-7ZM2-8H7V8H2Z', chat: 'M-9-8H9V4H-1L-6 9V4H-9Z', pin: 'M0 10C-7 1-7-1-7-3A7 7 0 0 1 7-3C7-1 7 1 0 10ZM0-6A3 3 0 1 0 0 0A3 3 0 1 0 0-6Z',
  cloud: 'M-6 6A5 5 0 0 1-6-3A6 6 0 0 1 5-4A5 5 0 0 1 6 6Z', bolt: 'M2-10L-6 2H-1L-3 10L6-2H1Z', leaf: 'M-8 8C-9-4-2-9 9-9C9 2 4 9-5 6Z', bag: 'M-8-4H8L9 9H-9ZM-4-4C-4-11 4-11 4-4H2C2-8-2-8-2-4Z', drop: 'M0-10C5-3 7 0 7 3A7 7 0 0 1-7 3C-7 0-5-3 0-10Z',
  photo: 'M-10-8H10V8H-10ZM-7 5H7L2-3L-1 1L-3-1Z', note: 'M-3-9L8-9V5A3.500 3 0 1 1 5 2V-5H0V7A3.500 3 0 1 1-3 4Z', moon: 'M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z', flag: 'M-7-10H-5V-8L8-5L-5 0V10H-7Z', cup: 'M-8-5H5V-3H8C10-3 10 4 5 3C4 7 2 8-1 8H-3C-7 8-8 4-8-5Z',
  sq: 'M-8-8H8V8H-8Z', dot: 'M0-7A7 7 0 1 0 0 7A7 7 0 1 0 0-7Z', tri: 'M0-9L9 8H-9Z', plane: 'M-10 1L10-9L3 10L-1 3Z', bars: 'M-9 9V1H-5V9ZM-2 9V-9H2V9ZM5 9V-4H9V9Z', gift: 'M-9-4H9V0H-9ZM-8 1H8V9H-8ZM-1-4C-9-12-9-4-1-4C9-12 9-4 1-4Z',
};
const ICS: Record<string, string> = {check: 'M-8 0L-2.500 6L8-6', plus: 'M0-8V8M-8 0H8', minus: 'M-8 0H8', x: 'M-6-6L6 6M6-6L-6 6', search: 'M8 8L3.500 3.500M-1.500-7A5.500 5.500 0 1 0-1.500 4A5.500 5.500 0 1 0-1.500-7', right: 'M-3-7L4 0L-3 7', left: 'M3-7L-4 0L3 7', down: 'M-7-3L0 4L7-3', up: 'M-7 3L0-4L7 3', menu: 'M-8-6H8M-8 0H8M-8 6H8', arrow: 'M-8 0H8M2-6L8 0L2 6', sun: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-7M0 9V7M-9 0H-7M9 0H7M-6-6L-5-5M6 6L5 5M6-6L5-5M-6 6L-5 5', mic: 'M0-9A3 3 0 0 0-3-6V-1A3 3 0 0 0 3-1V-6A3 3 0 0 0 0-9M-6-2C-6 7 6 7 6-2M0 5V9M-4 9H4', gear: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-6M0 9V6M-9 0H-6M9 0H6M-6.400-6.400L-4.200-4.200M6.400 6.400L4.200 4.200M6.400-6.400L4.200-4.200M-6.400 6.400L-4.200 4.200'};
const IC = (c: Ctx, n: string, x: number, y: number, s: number, k: Paint, w = 2.4, rot = 0) => T(c, x, y, rot, s / 10, () => (ICD[n] ? PA(c, ICD[n], k) : PA(c, ICS[n], null, k, w)));

const PO0 = [[[620, 400], [960, 620], [1330, 420]], [[620, 620], [960, 620], [1300, 620]], [[960, 400], [620, 730], [1300, 730]]];
const draw = (c: Ctx, t: number) => {
  BG(c, '#1c1e24', '#15161b'); for (let j = 0; j < 34; j++) for (let i = 0; i < 52; i++) { c.fillStyle = al('#ffffff', 0.055); c.fillRect(300 + i * 32, 90 + j * 32, 3, 3); } const n = 3, f = fr(t) * n, i0 = Math.floor(f), u = f - i0, A1 = PO0[i0], B1 = PO0[(i0 + 1) % n], ps = [0, 1, 2].map((k) => { const s = 0.06 + k * 0.28, v = cl((u - s) / 0.24), e = v < 0.82 ? sm(v / 0.82) * 0.955 : lp(0.955, 1, sm((v - 0.82) / 0.06)), a = A1[k], b = B1[k], mv = a[0] !== b[0] || a[1] !== b[1]; return {x: lp(a[0], b[0], e), y: lp(a[1], b[1], e) - Math.sin(Math.PI * cl(v)) * 26 * (mv && v < 0.82 ? 1 : 0), d: mv && v > 0 && v < 1, sn: mv ? sm(v, 0.84, 0.88) * (1 - sm(u, s + 0.27, s + 0.34)) : 0, b}; });
  const SZ = [[260, 180], [210, 210], [230, 160]], K = ['#5b8cff', '#ffb648', '#35d6a8'];
  ps.forEach((p, i) => { const [w, h] = SZ[i]; SH(c, p.x - w / 2 + 4, p.y - h / 2 + 14 + (p.d ? 16 : 0), w, h, 26, 26 + (p.d ? 14 : 0), 0.4); const g = LG(c, p.x - w / 2, p.y - h / 2, p.x + w / 2, p.y + h / 2, mx(K[i], '#ffffff', 0.3), K[i]); if (i === 1) C(c, p.x, p.y, 105, g); else R(c, p.x - w / 2, p.y - h / 2, w, h, 26, g); if (i === 0) { R(c, p.x - 90, p.y - 40, 120, 20, 10, '#ffffff'); R(c, p.x - 90, p.y, 180, 12, 6, al('#ffffff', 0.55)); R(c, p.x - 90, p.y + 26, 140, 12, 6, al('#ffffff', 0.55)); } else if (i === 1) IC(c, 'play', p.x + 6, p.y, 38, '#ffffff'); else IC(c, 'bars', p.x, p.y, 36, '#ffffff'); });
  const sel = ps.findIndex((p) => p.d); ps.forEach((p, i) => { if (p.sn > 0) { const [w, h] = SZ[i], o = p.sn, M = '#ff3fa4'; ps.forEach((q, k) => { if (k === i) return; const mg = (x0: number, y0: number, x1: number, y1: number) => { L(c, [[x0, y0], [x1, y1]], al(M, o * 0.25), 12); L(c, [[x0, y0], [x1, y1]], al(M, o), 3); }; if (Math.abs(q.y - p.y) < 3) mg(Math.min(q.x, p.x) - 180, p.y, Math.max(q.x, p.x) + 180, p.y); if (Math.abs(q.x - p.x) < 3) mg(p.x, Math.min(q.y, p.y) - 150, p.x, Math.max(q.y, p.y) + 150); }); L(c, [[p.x, p.y - h / 2 - 90], [p.x, p.y + h / 2 + 90]], al(M, o * 0.8), 3); L(c, [[p.x - w / 2 - 90, p.y], [p.x + w / 2 + 90, p.y]], al(M, o * 0.8), 3); IC(c, 'x', p.x, p.y, 9, al(M, o), 3); } });
  const cur = (() => { if (sel >= 0) return [ps[sel].x + 60, ps[sel].y + 40]; const k = u < 0.06 ? 0 : u < 0.34 ? 1 : u < 0.62 ? 2 : 0; const s = [0, 0.3, 0.58, 0.86][u < 0.06 ? 0 : u < 0.34 ? 1 : u < 0.62 ? 2 : 3], pv = ps[(k + 2) % 3], nx = k === 0 && u > 0.5 ? {x: B1[0][0], y: B1[0][1]} : ps[k], v = u < 0.06 ? 1 : sm(u, s, u > 0.8 ? 1 : s + 0.05); return [lp(pv.x, nx.x, v) + 60, lp(pv.y, nx.y, v) + 40]; })();
  if (sel >= 0) { const p = ps[sel], [w, h] = SZ[sel], x = p.x - w / 2 - 6, y = p.y - h / 2 - 6, ww = w + 12, hh = h + 12; R(c, x, y, ww, hh, 0, null, '#6fa0ff', 3.5); [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0], [0.5, 1], [0, 0.5], [1, 0.5]].forEach((q) => R(c, x + q[0] * ww - 8, y + q[1] * hh - 8, 16, 16, 3, '#ffffff', '#6fa0ff', 3)); }
  P(c, [[0, 0], [0, 44], [11, 34], [19, 52], [29, 48], [21, 30], [36, 29]].map((q) => [cur[0] + q[0], cur[1] + q[1]]), '#ffffff', '#15161b', 4);
  R(c, 0, 0, W, 66, 0, '#24262e'); A(3, (i) => R(c, 40 + i * 110, 26, 80 - i * 14, 14, 7, al('#ffffff', 0.25))); R(c, 1740, 16, 130, 34, 17, '#5b8cff'); R(c, 0, 66, 90, H, 0, '#202229'); ['sq', 'dot', 'tri', 'star', 'note', 'photo', 'search'].forEach((k, i) => { if (i === 0) R(c, 17, 110, 56, 56, 14, '#5b8cff'); IC(c, k, 45, 138 + i * 84, 14, i ? '#8b90a0' : '#ffffff', 3); }); R(c, 1600, 66, 320, H, 0, '#202229'); A(7, (i) => { R(c, 1630, 120 + i * 120, 90 + (i % 3) * 30, 13, 6, '#8b90a0'); R(c, 1630, 148 + i * 120, 120, 42, 10, '#2c2f38'); R(c, 1766, 148 + i * 120, 120, 42, 10, '#2c2f38'); R(c, 1646, 164 + i * 120, 50, 10, 5, al('#ffffff', 0.35)); R(c, 1782, 164 + i * 120, 40 + 30 * os(t, 2, i * 0.15), 10, 5, al('#ffffff', 0.35)); }); GR(c, 0.03);
};

export const U0080SnapGuides: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
