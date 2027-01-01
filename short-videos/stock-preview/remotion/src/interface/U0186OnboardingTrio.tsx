import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Tiga skrin pengenalan berilustrasi, telefon bergilir maju. Teknik: flat gradien. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });
const ICD: Record<string, string> = {
  home: 'M-9 0L0-9L9 0V9H3V3H-3V9H-9Z', heart: 'M0 9C-14-1-9-9-4.500-9C-2-9 0-7 0-5C0-7 2-9 4.500-9C9-9 14-1 0 9Z', star: 'M0-10L3-3.500L10-3L4.500 1.500L6.500 9L0 5L-6.500 9L-4.500 1.500L-10-3L-3-3.500Z',
  bell: 'M-7 5C-5 3-6-2-5-5C-4-8 4-8 5-5C6-2 5 3 7 5ZM-2 7H2C2 9-2 9-2 7Z', play: 'M-6-9L9 0L-6 9Z', pause: 'M-7-8H-2V8H-7ZM2-8H7V8H2Z', chat: 'M-9-8H9V4H-1L-6 9V4H-9Z', pin: 'M0 10C-7 1-7-1-7-3A7 7 0 0 1 7-3C7-1 7 1 0 10ZM0-6A3 3 0 1 0 0 0A3 3 0 1 0 0-6Z',
  cloud: 'M-6 6A5 5 0 0 1-6-3A6 6 0 0 1 5-4A5 5 0 0 1 6 6Z', bolt: 'M2-10L-6 2H-1L-3 10L6-2H1Z', leaf: 'M-8 8C-9-4-2-9 9-9C9 2 4 9-5 6Z', bag: 'M-8-4H8L9 9H-9ZM-4-4C-4-11 4-11 4-4H2C2-8-2-8-2-4Z', drop: 'M0-10C5-3 7 0 7 3A7 7 0 0 1-7 3C-7 0-5-3 0-10Z',
  photo: 'M-10-8H10V8H-10ZM-7 5H7L2-3L-1 1L-3-1Z', note: 'M-3-9L8-9V5A3.500 3 0 1 1 5 2V-5H0V7A3.500 3 0 1 1-3 4Z', moon: 'M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z', flag: 'M-7-10H-5V-8L8-5L-5 0V10H-7Z', cup: 'M-8-5H5V-3H8C10-3 10 4 5 3C4 7 2 8-1 8H-3C-7 8-8 4-8-5Z',
  sq: 'M-8-8H8V8H-8Z', dot: 'M0-7A7 7 0 1 0 0 7A7 7 0 1 0 0-7Z', tri: 'M0-9L9 8H-9Z', plane: 'M-10 1L10-9L3 10L-1 3Z', bars: 'M-9 9V1H-5V9ZM-2 9V-9H2V9ZM5 9V-4H9V9Z', gift: 'M-9-4H9V0H-9ZM-8 1H8V9H-8ZM-1-4C-9-12-9-4-1-4C9-12 9-4 1-4Z',
};
const ICS: Record<string, string> = {check: 'M-8 0L-2.500 6L8-6', plus: 'M0-8V8M-8 0H8', minus: 'M-8 0H8', x: 'M-6-6L6 6M6-6L-6 6', search: 'M8 8L3.500 3.500M-1.500-7A5.500 5.500 0 1 0-1.500 4A5.500 5.500 0 1 0-1.500-7', right: 'M-3-7L4 0L-3 7', left: 'M3-7L-4 0L3 7', down: 'M-7-3L0 4L7-3', up: 'M-7 3L0-4L7 3', menu: 'M-8-6H8M-8 0H8M-8 6H8', arrow: 'M-8 0H8M2-6L8 0L2 6', sun: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-7M0 9V7M-9 0H-7M9 0H7M-6-6L-5-5M6 6L5 5M6-6L5-5M-6 6L-5 5', mic: 'M0-9A3 3 0 0 0-3-6V-1A3 3 0 0 0 3-1V-6A3 3 0 0 0 0-9M-6-2C-6 7 6 7 6-2M0 5V9M-4 9H4', gear: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-6M0 9V6M-9 0H-6M9 0H6M-6.400-6.400L-4.200-4.200M6.400 6.400L4.200 4.200M6.400-6.400L4.200-4.200M-6.400 6.400L-4.200 4.200'};
const IC = (c: Ctx, n: string, x: number, y: number, s: number, k: Paint, w = 2.4, rot = 0) => T(c, x, y, rot, s / 10, () => (ICD[n] ? PA(c, ICD[n], k) : PA(c, ICS[n], null, k, w)));
const PH = (c: Ctx, x: number, y: number, w: number, h: number, k: string, scr: Paint, f: () => void, b = 14, r = 46) => { R(c, x - b, y - b, w + b * 2, h + b * 2, r + b, LG(c, x - b, y, x + w + b, y + h, mx(k, '#ffffff', 0.35), k, mx(k, '#000000', 0.35))); R(c, x - b + 4, y - b + 4, w + b * 2 - 8, h + b * 2 - 8, r + b - 4, mx(k, '#000000', 0.55)); c.save(); c.translate(x, y); c.beginPath(); c.roundRect(0, 0, w, h, r); c.clip(); c.fillStyle = scr; c.fillRect(0, 0, w, h); f(); c.restore(); R(c, x + w / 2 - 26, y + 15, 52, 9, 5, 'rgba(0,0,0,.35)'); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#efe3ff', '#ffe3ec', '#fff3d9'); c.fillRect(0, 0, W, H); C(c, 240, 180, 320, al('#c9a8ff', 0.3)); C(c, 1730, 900, 380, al('#ffc98a', 0.32)); C(c, 1640, 150, 170, al('#ff9fb8', 0.25)); const n = 3, K = [['#8f6bff', '#5f3fe0'], ['#ff8a7a', '#f0507a'], ['#ffc94f', '#ff9a3c']], ac = A(n, (i) => { const d = Math.abs(fr(t - i / n + 0.5) - 0.5); return sm(1 - d * 4.6, 0, 0.62); }); const ord = [0, 1, 2].sort((a, b) => ac[a] - ac[b]);
  ord.forEach((i) => { const a = ac[i], x = 960 + (i - 1) * 440, y = 480 - a * 20, s = 0.82 + a * 0.2, k = K[i], ph = TAU * (t * 2 + i * 0.3); SE(c, x + 20, 900 + 30 * a, 240 * s, 30, 0.2 + 0.14 * a, '#4a2a6a'); T(c, x, y, (i - 1) * 0.05 * (1 - a), s, () => PH(c, -185, -390, 370, 780, mx('#8a7fa8', '#2f2350', a), '#ffffff', () => { c.fillStyle = LG(c, 0, 0, 370, 470, k[0], k[1]); c.beginPath(); c.moveTo(0, 0); c.lineTo(370, 0); c.lineTo(370, 430); c.quadraticCurveTo(185, 520, 0, 430); c.closePath(); c.fill(); C(c, 60, 120, 70, al('#ffffff', 0.12)); C(c, 320, 330, 96, al('#ffffff', 0.12)); const fy = 250 + 12 * Math.sin(ph); if (i === 0) { A(3, (q) => { const u = fr(t * 6 + q / 3); C(c, 185 - 30 + q * 30, fy + 118 + u * 60, 20 * (1 - u), al('#ffe08a', 0.9)); }); T(c, 185, fy, 0.03 * Math.sin(ph * 2), 1, () => { PA(c, 'M0-120C46-76 52-10 42 62H-42C-52-10-46-76 0-120Z', '#ffffff'); PA(c, 'M0-120C26-96 38-66 43-34H-43C-38-66-26-96 0-120Z', '#ff7a8f'); C(c, 0, -2, 19, '#5f3fe0', '#dcd0ff', 8); PA(c, 'M-42 16L-82 66V92L-40 66Z', '#ff7a8f'); PA(c, 'M42 16L82 66V92L40 66Z', '#ff7a8f'); R(c, -24, 62, 48, 20, 6, '#3f2aa0'); PA(c, `M-20 84Q0 ${128 + 12 * Math.sin(ph * 6)} 20 84Z`, '#ffc94f'); }); } else if (i === 1) { A(3, (q) => C(c, 185, fy, 80 + q * 34 + 8 * Math.sin(ph), null, al('#ffffff', 0.35 - q * 0.1), 5)); T(c, 185, fy, 0, 7.4 + 0.5 * Math.sin(ph * 2), () => PA(c, ICD.heart, '#ffffff')); EL(c, 150, fy - 34, 15, 9, al('#ff8a7a', 0.5), null, 0, -0.6); A(4, (q) => { const u = fr(t * 2 + q / 4); IC(c, 'heart', 90 + q * 64, 380 - u * 240, 13 * Math.sin(Math.PI * u), '#ffffff'); }); } else { T(c, 185, fy, 0.16 * Math.sin(ph), 1, () => { P(c, ST(0, 0, 108, 5, 0.52), '#ffffff', '#ffffff', 22); P(c, ST(0, 0, 66, 5, 0.52), '#ffb03c', '#ffb03c', 12); }); A(6, (q) => { const an = (q / 6) * TAU + t * TAU; P(c, ST(185 + Math.cos(an) * 142, fy + Math.sin(an) * 142, 15, 4, 0.3), '#ffffff'); }); } R(c, 75, 530, 220, 26, 13, '#2f2350'); R(c, 55, 576, 260, 13, 6, '#dcd6e8'); R(c, 85, 604, 200, 13, 6, '#dcd6e8'); A(n, (q) => R(c, 185 - 45 + q * 32 - (q === i ? 0 : 0), 646, q === i ? 26 : 14, 12, 6, q === i ? k[1] : '#dcd6e8')); R(c, 60, 682, 250, 58, 29, LG(c, 60, 0, 310, 0, k[0], k[1])); R(c, 135, 705, 100, 12, 6, '#ffffff'); }, 13, 50)); });
  A(n, (i) => R(c, 960 - 92 + i * 62 - ac[i] * 14, 1000, 32 + ac[i] * 30, 20, 10, mx('#cdbfe0', K[i][1], ac[i]))); GR(c, 0.03);
};

export const U0186OnboardingTrio: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
