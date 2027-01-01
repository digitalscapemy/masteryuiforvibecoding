import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pakej pemproses terurai berlapis: lapisan naik dan bercantum. Teknik: exploded view. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 720, OY = 720;

const draw = (c: Ctx, t: number) => {
  BG(c, '#eaf0f5', '#d6e0ea'); G(c, 500, 250, 1000, '#ffffff', 0.9); c.save(); c.translate(150, 190); c.scale(0.79, 0.79); const o = sm(os(t) * 1.3 - 0.12), sp = (n: number) => n * mx(3, 112, o) + (n ? 5 * wave(t, 1, n * 0.12) * o : 0); for (let i = 0; i < 4; i++) { const q = [[-230, -230], [230, -230], [230, 230], [-230, 230]][i]; const a = I(q[0], q[1], -40), b = I(q[0], q[1], sp(5) + 60); if (o > 0.05) { c.setLineDash([12, 12]); L(c, [a, b], '#7f93a888', 3); c.setLineDash([]); } } P(c, [I(-290, -290, -90), I(290, -290, -90), I(290, 290, -90), I(-290, 290, -90)].map((p) => [p[0] + 24, p[1] + 34]), '#7f93a844'); B(c, -330, -330, -116, 660, 660, 26, ['#2f6f5a', '#1f5442', '#184536']); for (let i = 0; i < 12; i++) { L(c, [I(-320, -300 + i * 54, -89), I(-250 + (i % 3) * 20, -300 + i * 54, -89)], '#5fb090', 4); L(c, [I(-300 + i * 54, 320, -89), I(-300 + i * 54, 262 + (i % 3) * 14, -89)], '#5fb090', 4); } for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { if (j < 11 && i < 11 && o < 0.1) continue; const q = I(-214 + i * 39, -214 + j * 39, -74); C(c, q[0], q[1], 10, RG(c, q[0] - 3, q[1] - 4, 14, '#ffffff', '#c9d2dc', '#77838f')); }
  const z1 = -60 + sp(1) * 0.55; B(c, -250, -250, z1, 500, 500, 24, ['#3f9a78', '#2c7359', '#225d47']); for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if (i < 2 || j < 2 || i > 6 || j > 6) { const a = I(-224 + i * 50, -224 + j * 50, z1 + 24); P(c, [I(-224 + i * 50, -224 + j * 50, z1 + 24), I(-196 + i * 50, -224 + j * 50, z1 + 24), I(-196 + i * 50, -210 + j * 50, z1 + 24), I(-224 + i * 50, -210 + j * 50, z1 + 24)], '#ffe0a0'); void a; } const z2 = z1 + 24 + sp(1); B(c, -165, -165, z2, 330, 330, 14, ['#f2c46a', '#c9923a', '#a8762a']); for (let i = 0; i < 9; i++) { L(c, [I(-150, -144 + i * 36, z2 + 14), I(150, -144 + i * 36, z2 + 14)], '#fff0c8', 3); L(c, [I(-144 + i * 36, -150, z2 + 14), I(-144 + i * 36, 150, z2 + 14)], '#fff0c8', 3); } const z3 = z2 + 14 + sp(1); for (const [x, y, w, d, k] of [[-140, -140, 170, 280, ['#5a7ae8', '#3a54b8', '#2c429a']], [50, -140, 90, 130, ['#8f6ae0', '#6a48b4', '#543896']], [50, 10, 90, 130, ['#8f6ae0', '#6a48b4', '#543896']]] as [number, number, number, number, string[]][]) { B(c, x, y, z3, w, d, 20, k); for (let i = 0; i < Math.floor(w / 28); i++) for (let j = 0; j < Math.floor(d / 28); j++) { const g = Math.pow(os(t, 3, fr(i * 0.17 + j * 0.13 + x * 0.01)), 3), a = x + 6 + i * 28, b = y + 6 + j * 28; P(c, [I(a, b, z3 + 20), I(a + 21, b, z3 + 20), I(a + 21, b + 21, z3 + 20), I(a, b + 21, z3 + 20)], M(M(k[0], '#ffffff', 0.25), '#ffffff', g * 0.8)); } } const z4 = z3 + 20 + sp(1); B(c, -150, -150, z4, 300, 300, 9, ['#dfe4ea', '#b0bac4', '#96a2ae']); for (let i = 0; i < 6; i++) { const q = I(-100 + (i % 3) * 90, -60 + Math.floor(i / 3) * 110, z4 + 9); E(c, q[0], q[1], 34, 18, 0, '#f4f7fa'); } const z5 = z4 + 9 + sp(1); B(c, -235, -235, z5, 470, 470, 16, ['#c9d3de', '#98a6b4', '#7f8e9e']); B(c, -195, -195, z5 + 16, 390, 390, 26, [LG(c, 380, 0, 1060, 0, '#dfe7ef', '#ffffff', '#c3cfdb'), '#aebbc8', '#93a2b2']); const g = fr(t) * 560 - 280; c.save(); c.beginPath(); [I(-195, -195, z5 + 42), I(195, -195, z5 + 42), I(195, 195, z5 + 42), I(-195, 195, z5 + 42)].forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.clip(); P(c, [I(g, -195, z5 + 42), I(g + 50, -195, z5 + 42), I(g - 10, 195, z5 + 42), I(g - 60, 195, z5 + 42)], '#ffffffbb'); c.restore(); R(c, I(0, 0, z5 + 42)[0] - 46, I(0, 0, z5 + 42)[1] - 5, 92, 10, 5, '#b8c4d0'); c.restore(); GR(c, 0.04);
};

export const Z0140ExplodedPackage: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
