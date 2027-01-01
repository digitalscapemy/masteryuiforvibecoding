import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Kiub cahaya dalam kotak pengeram kaca: kiub bernafas, lampu pemanas berayun hangat. Teknik: isometrik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 1060, OY = 560;

const draw = (c: Ctx, t: number) => {
  BG(c, '#fbe0cf', '#f6cdb8'); for (let i = -14; i < 15; i++) { L(c, [I(i * 110, -1700), I(i * 110, 1700)], '#ffffff44', 2); L(c, [I(-1700, i * 110), I(1700, i * 110)], '#ffffff44', 2); }
  P(c, [I(-330, -210, -90), I(420, -210, -90), I(420, 370, -90), I(-330, 370, -90)].map((p) => [p[0] * 0.78 + 270, p[1] * 0.78 + 240]), '#b8705033');
  c.save(); c.translate(250, 205); c.scale(0.78, 0.78);
  B(c, -320, -230, -90, 640, 560, 110, ['#4fb3ac', '#2e8883', '#1f6a68']); B(c, -296, -206, 20, 592, 512, 16, ['#fff6ec', '#e8cdb9', '#d6b49d']);
  for (let i = 0; i < 5; i++) { const q = I(-250 + i * 62, 330, -32); C(c, q[0], q[1], 15, M('#1f6a68', ['#ffd24a', '#ff7f5c', '#a8f0c8', '#ffffff', '#ffd24a'][i], os(t, 4, i / 5)), '#174f4e', 3); }
  const dl = I(190, 330, -34); E(c, dl[0], dl[1], 46, 46, 0, '#fff6ec', '#174f4e', 5); const da = -2.3 + 1.6 * os(t); L(c, [dl, [dl[0] + Math.cos(da) * 33, dl[1] + Math.sin(da) * 33]], '#ff5b3c', 6);
  for (let i = 0; i < 9; i++) P(c, [I(-250 + i * 58, -120, 37), I(-226 + i * 58, -120, 37), I(-226 + i * 58, 220, 37), I(-250 + i * 58, 220, 37)], '#f0b795');
  const b = os(t, 1, 0.1), q = 84 + 16 * b, z = 60 + 90 * b, g = I(0, 40, z + 60); const sh = I(0, 40, 37); E(c, sh[0], sh[1], 150 - 20 * b, 78 - 10 * b, 0, '#ff9a4a55'); G(c, sh[0], sh[1], 330, '#ffb648', 0.55); G(c, g[0], g[1], 360, '#ffd25a', 0.45 + 0.4 * b);
  B(c, -q, 40 - q, z, q * 2, q * 2, q * 2, ['#fffce0', M('#ffc23d', '#ffe07a', b), M('#ff9d2e', '#ffc44d', b)]);
  for (let k = 0; k < 4; k++) { const e = q * (0.82 - k * 0.2), l = Math.pow(os(t, 3, -k * 0.16), 2), m = (x: number, h: number) => I(x, 40 + q, z + q + h), n = (x: number, h: number) => I(q, 40 + x, z + q + h); for (const f of [m, n]) P(c, [f(-e, -e), f(e, -e), f(e, e), f(-e, e)], undefined, `rgba(255,255,255,${0.2 + 0.75 * l})`, 5); }
  for (const x of [-130, 130]) { const a = I(x, 40, 560), e = I(x, 40, 470); L(c, [a, e], '#1f6a68', 8); P(c, [[e[0] - 62, e[1] + 46], [e[0] - 24, e[1] - 8], [e[0] + 24, e[1] - 8], [e[0] + 62, e[1] + 46]], '#ff7f5c', '#c9523a', 4); E(c, e[0], e[1] + 46, 62, 20, 0, '#fff0b0'); G(c, e[0], e[1] + 60, 210 + 20 * b, '#ffc45a', 0.55); }
  const h = 440, f = [[-280, -190], [280, -190], [280, 290], [-280, 290]]; P(c, [I(-280, 290, 36), I(280, 290, 36), I(280, 290, h + 36), I(-280, 290, h + 36)], '#ffffff22', '#ffffffcc', 5); P(c, [I(280, -190, 36), I(280, 290, 36), I(280, 290, h + 36), I(280, -190, h + 36)], '#bff0ee2e', '#ffffffcc', 5); P(c, f.map((p) => I(p[0], p[1], h + 36)), '#ffffff30', '#ffffff', 6);
  P(c, [I(-230, 290, 80), I(-160, 290, 80), I(40, 290, 440), I(-30, 290, 440)], '#ffffff38'); P(c, [I(-120, 290, 80), I(-95, 290, 80), I(105, 290, 440), I(80, 290, 440)], '#ffffff38'); for (let i = 0; i < 30; i++) { const u = fr(t * 2 + i * 0.618), e = I(-230 + (i * 97) % 460, -150 + (i * 53) % 400, 40 + u * 400); C(c, e[0] + 12 * Math.sin(u * 9 + i), e[1], 7 * Math.sin(u * Math.PI), '#fff3c0'); }
  const e = [[-280, -190], [-230, -190], [-230, 240], [230, 240], [230, -190], [280, -190], [280, 290], [-280, 290]]; P(c, e.map((p) => I(p[0], p[1], h + 36)), '#5fc2ba', '#1f6a68', 4); c.restore();
};

export const Z0017IncubatorCube: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
