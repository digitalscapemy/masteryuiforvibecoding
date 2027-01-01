import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Dua lengan mesin memasang skrin dan kad app pada telefon. Teknik: 3D plastik lembut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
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

const CD = [[-120, -230, 210, 150, '#ff7f66', 'photo'], [110, -230, 210, 150, '#5b8cff', 'bars'], [-5, -40, 440, 180, '#ffc542', 'play'], [-120, 150, 210, 150, '#35c48f', 'heart'], [110, 150, 210, 150, '#9a6bff', 'chat']] as [number, number, number, number, string, string][];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#f6f8fb', '#e6ebf2', '#d2dae6'); c.fillRect(0, 0, W, H); A(5, (i) => R(c, 120 + i * 370, 90, 300, 40, 20, al('#ffffff', 0.9))); R(c, 0, 900, W, 180, 0, LG(c, 0, 900, 0, H, '#c3ccd9', '#e3e8f0')); SE(c, 960, 985, 520, 50, 0.35, '#3a4a66'); const X = 960, Y = 560, n = 5, f = fr(t) * (n + 1), i0 = Math.min(n, Math.floor(f)), u = f - i0; R(c, X - 360, 930, 720, 60, 26, LG(c, 0, 930, 0, 990, '#5f6b80', '#39435a')); R(c, X - 360, 930, 720, 16, 8, '#8fa0b8');
  SE(c, X + 26, Y + 30, 320, 420, 0.4, '#3a4a66'); R(c, X - 275, Y - 390, 550, 770, 84, LG(c, X - 275, Y - 390, X + 275, Y + 380, '#6b7790', '#3a445c', '#232b3f')); R(c, X - 250, Y - 366, 500, 722, 62, '#f4f7fc'); R(c, X - 40, Y - 350, 80, 13, 6, '#232b3f'); R(c, X - 226, Y - 326 + 0, 150, 12, 6, '#c9d3e2'); CD.forEach((d, i) => R(c, X + d[0] - d[2] / 2, Y + d[1] - d[3] / 2, d[2], d[3], 26, '#e3e9f3')); R(c, X - 220, Y + 262, 440, 62, 31, '#e3e9f3'); const clr = i0 === n ? sm(u, 0.3, 0.85) : 0; const card = (i: number, x: number, y: number, r: number, l: number, o = 1) => { const d = CD[i]; OP(c, o, () => { SH(c, x - d[2] / 2 + 4 + l * 22, y - d[3] / 2 + 8 + l * 40, d[2], d[3], 26, 10 + l * 24, 0.3, '#3a4a66'); T(c, x, y, r, 1 + l * 0.06, () => { R(c, -d[2] / 2, -d[3] / 2, d[2], d[3], 26, LG(c, -d[2] / 2, -d[3] / 2, d[2] / 2, d[3] / 2, mx(d[4], '#ffffff', 0.35), d[4], mx(d[4], '#1a1040', 0.14))); IC(c, d[5], -d[2] / 2 + 52, -12, 26, '#ffffff'); R(c, -d[2] / 2 + 28, d[3] / 2 - 36, d[2] * 0.5, 12, 6, al('#ffffff', 0.85)); EL(c, -d[2] * 0.2, -d[3] / 2 + 14, d[2] * 0.24, 5, al('#ffffff', 0.5)); }); }); };
  const SRC = [[330, 850], [1590, 850]], pk = (i: number) => SRC[i % 2]; CD.forEach((d, i) => { if (i < i0 || (i === i0 && u > 0.72)) card(i, X + d[0], Y + d[1] + clr * 0, 0, 0, 1 - clr); }); [0, 1].forEach((s) => { const [x, y] = SRC[s]; R(c, x - 150, 916, 300, 66, 22, LG(c, 0, 916, 0, 982, '#ffffff', '#b9c4d4')); const nx = [0, 1, 2, 3, 4].find((i) => i % 2 === s && (i > i0 || (i === i0 && u < 0.28))); if (nx !== undefined) card(nx, x, y, 0, 0); else if (i0 === n || i0 > 2) card(s, x, y + (1 - sm(i0 === n ? u : 0, 0.35, 0.9)) * 200, 0, 0, sm(i0 === n ? u : 0, 0.35, 0.9)); });
  const arm = (s: number) => { const d = s ? 1 : -1, act = i0 < n && i0 % 2 === s, rest: Pt = [X + d * 430, 470], src: Pt = [SRC[s][0], SRC[s][1]], dst: Pt = act ? [X + CD[i0][0], Y + CD[i0][1]] : rest; let h: Pt = rest, l = 0; const mv = (a: Pt, b: Pt, v: number): Pt => [lp(a[0], b[0], v), lp(a[1], b[1], v) - Math.sin(Math.PI * v) * 110]; if (act) { if (u < 0.28) h = mv(rest, src, sm(u, 0, 0.24)); else if (u < 0.72) { const v = sm(u, 0.3, 0.68); h = mv(src, dst, v); l = Math.sin(Math.PI * v); } else h = mv(dst, rest, sm(u, 0.74, 1)); } h = [h[0], h[1] + (act ? 0 : 6 * sn(t, 3, s * 0.3))]; const B: Pt = [X + d * 790, 830], hd: Pt = [h[0], h[1] - 92], L1 = 470, L2 = 500, dx = hd[0] - B[0], dy = hd[1] - B[1], D = Math.min(L1 + L2 - 6, Math.hypot(dx, dy)), a0 = Math.atan2(dy, dx), a1 = Math.acos(cl((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1)), el: Pt = [B[0] + Math.cos(a0 + d * a1 * 1) * L1, B[1] + Math.sin(a0 + d * a1 * 1) * L1]; if (act && u >= 0.28 && u <= 0.72) card(i0, h[0], h[1], 0.06 * d * l, l); const sg = (a: Pt, b: Pt, w0: number, w1: number, k: string) => { const an = Math.atan2(b[1] - a[1], b[0] - a[0]), ln = Math.hypot(b[0] - a[0], b[1] - a[1]); T(c, a[0] + 16, a[1] + 26, an, 1, () => P(c, [[0, -w0], [ln, -w1], [ln, w1], [0, w0]], al('#3a4a66', 0.16))); T(c, a[0], a[1], an, 1, () => { P(c, [[0, -w0], [ln, -w1], [ln, w1], [0, w0]], LG(c, 0, -w0, 0, w0, mx(k, '#ffffff', 0.45), k, mx(k, '#7a4a00', 0.28))); R(c, ln * 0.2, -5, ln * 0.55, 10, 5, al('#ffffff', 0.4)); }); }, jt = (p: Pt, r: number) => { C(c, p[0], p[1], r, LG(c, p[0] - r, p[1] - r, p[0] + r, p[1] + r, '#ffffff', '#c3ccda', '#8f9bb0')); C(c, p[0], p[1], r * 0.5, '#39435a'); C(c, p[0] - r * 0.14, p[1] - r * 0.14, r * 0.17, '#8fa0b8'); }; R(c, B[0] - 92, B[1] + 10, 184, 120, 30, LG(c, B[0] - 92, 0, B[0] + 92, 0, '#8fa0b8', '#4a556b', '#2f384c')); sg(B, el, 50, 38, '#ffc02e'); sg(el, hd, 36, 25, '#ffc02e'); jt(B, 68); jt(el, 52); jt(hd, 36); R(c, h[0] - 15, h[1] - 78, 30, 52, 8, '#8f9bb0'); R(c, h[0] - 54, h[1] - 32, 108, 26, 13, '#39435a'); for (const q of [-1, 1]) EL(c, h[0] + q * 32, h[1] - 3, 19, 9, '#ff7f66'); }; arm(0); arm(1);
  const pf = i0 === n ? (1 - clr) : (i0 + sm(u, 0.7, 0.9)) / n; R(c, X - 220, Y + 262, 440 * cl(i0 === n ? 1 : pf), 62, 31, al('#35c48f', i0 === n ? 1 - clr : 1)); R(c, X - 50, Y + 287, 100, 12, 6, '#ffffff'); void pk; GR(c, 0.025);
};

export const U0187PhoneAssemblyArms: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
