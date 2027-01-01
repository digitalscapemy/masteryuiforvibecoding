import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Telefon tersusun bulatan berputar seperti karusel. Teknik: 3D unjuran. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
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

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, 0, H, '#0d1020', '#1a1c3a', '#0a0b18'); c.fillRect(0, 0, W, H); GL(c, 960, 420, 900, '#5a4ae0', 0.42); GL(c, 960, 860, 700, '#2fb8d0', 0.16); const N = 10, RR = 640, D = 1750, CY = 430, K = [['#ff7a6a', '#ffb04a'], ['#6a5cff', '#b06aff'], ['#1fc9a0', '#5fe0d0'], ['#ff5f9a', '#ff9ac0'], ['#3f8cff', '#6fd0ff'], ['#ffc23a', '#ff8a3c'], ['#8a5cf0', '#ff6fb0'], ['#2fb56f', '#b0e05a'], ['#e0507a', '#7a4fe0'], ['#20a8c8', '#4f6ff0']], IL = ['play', 'heart', 'leaf', 'photo', 'cloud', 'sun', 'note', 'bars', 'star', 'chat'], pj = (x: number, y: number, z: number): [number, number, number] => { const s = D / (D + z + 300); return [960 + x * s, CY + (y + 190) * s, s]; }; A(4, (i) => { const pt = A(61, (q) => { const a = (q / 60) * TAU, v = pj(Math.cos(a) * (RR + 110 - i * 90), 250, Math.sin(a) * (RR + 110 - i * 90)); return [v[0], v[1]]; }); P(c, pt, al(['#272b5a', '#1c1f45', '#242858', '#191c3e'][i], 0.95)); L(c, pt, al('#8f9bff', 0.35 - i * 0.07), 3); });
  const ph = A(N, (i) => { const a = (i / N) * TAU + TAU * t; return {i, a, z: Math.sin(a) * RR}; }).sort((a, b) => b.z - a.z); const S1 = 130, S2 = 265, one = (o: {i: number; a: number; z: number}, rf: boolean) => { const ca = Math.cos(o.a), sa = Math.sin(o.a), n = 15, tx = -sa, tz = ca, q = (u: number, v: number) => pj(ca * RR + tx * u, rf ? 250 + (235 - v) + 20 : v, sa * RR + tz * u), fr0 = sa < 0, dir = fr0 ? 1 : -1, sh = fr0 ? cl(0.4 + 0.6 * -sa) : 0.28, quad = (u0: number, v0: number, u1: number, v1: number, r: number, k: Paint) => { const pt: Pt[] = []; [[u1 - r, v1 - r, 0], [u0 + r, v1 - r, 1], [u0 + r, v0 + r, 2], [u1 - r, v0 + r, 3]].forEach(([cx, cy, w]) => A(6, (e) => { const g = (w + e / 5) * 1.5708, m = q(dir * (cx + Math.cos(g) * r), cy + Math.sin(g) * r); pt.push([m[0], m[1]]); })); P(c, pt, k); }; const e0 = q(-S1, 0), e1 = q(S1, 0); if (Math.abs(e0[0] - e1[0]) < 5) return; const k = K[o.i], m = q(0, 0); void n; c.save(); if (rf) c.globalAlpha *= 0.2; const off = 9 * -ca; c.save(); c.translate(off, 0); quad(-S1, -S2, S1, 235, 34, '#8f9bc0'); c.restore(); quad(-S1, -S2, S1, 235, 34, fr0 ? '#0c0e1c' : mx('#3a3f6a', k[0], 0.25)); if (fr0) { const top = q(0, -S2), bt = q(0, 235); quad(-S1 + 10, -S2 + 10, S1 - 10, 225, 26, LG(c, e0[0], top[1], e1[0], bt[1], mx(k[0], '#05060f', 1 - sh), mx(k[1], '#05060f', 1 - sh))); const wt = (al0: number) => al('#ffffff', al0 * sh); quad(-28, -S2 + 20, 28, -S2 + 28, 4, al('#000000', 0.4)); quad(-S1 + 28, -S2 + 50, 30, -S2 + 66, 8, wt(0.95)); quad(-S1 + 28, -S2 + 78, 0, -S2 + 88, 5, wt(0.5)); quad(-S1 + 26, -150, S1 - 26, 30, 20, wt(0.25)); const ic = q(0, -60), wx = Math.abs(e1[0] - e0[0]) / (2 * S1 * m[2]); c.save(); c.translate(ic[0], ic[1]); c.transform(wx, 0, 0, 1, 0, 0); IC(c, IL[o.i], 0, 0, 46 * m[2] * (1 + 0.06 * sn(t, 3, o.i * 0.1)), al('#ffffff', 0.4 + 0.6 * sh)); c.restore(); quad(-S1 + 26, 52, -6, 116, 14, wt(0.25)); quad(6, 52, S1 - 26, 116, 14, wt(0.25)); quad(-S1 + 40, 150, S1 - 40, 192, 21, wt(0.95)); const gx = (-sa - 0.3) * 1.2; void gx; P(c, [q(dir * (-S1 + 12), -S2 + 30), q(dir * (-20), -S2 + 12), q(dir * (-90), 220), q(dir * (-S1 + 12), 220)].map((z) => [z[0], z[1]]), al('#ffffff', 0.09)); } else { quad(-S1 + 20, -S2 + 20, -S1 + 88, -S2 + 88, 20, al('#10122a', 0.8)); const l1 = q(dir * (-S1 + 54), -S2 + 54); C(c, l1[0], l1[1], 13 * m[2] * Math.abs(e1[0] - e0[0]) / (2 * S1 * m[2]), '#5a6aa0'); } c.restore(); }; ph.forEach((o) => one(o, true)); ph.forEach((o) => { const b = pj(Math.cos(o.a) * RR, 250, o.z); EL(c, b[0], b[1], 120 * b[2] * Math.max(0.25, Math.abs(Math.sin(o.a))), 15, al('#000000', 0.4)); one(o, false); }); A(26, (i) => { const u = fr(t + i * 0.137); C(c, (i * 211) % 1920, 1000 - u * 900, 2.5 + (i % 3), al('#b8c0ff', 0.4 * Math.sin(Math.PI * u))); }); GR(c, 0.05);
};

export const U0196PhoneCarouselRing: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
