import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Enjin kira loyang bertiang roda: roda berputar berpilin. Teknik: steampunk loyang. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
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

const draw = (c: Ctx, t: number) => {
  BG(c, '#2a1610', '#3c2117', '#1c0e0a'); for (let i = 0; i < 12; i++) { R(c, i * 166 - 20, 40, 146, 860, 8, '#4a291c', '#2a1610', 5); R(c, i * 166, 70, 106, 800, 6, '#3f2217', '#5f3826', 3); } G(c, 600, 300, 900, '#ffb86a', 0.28); R(c, 0, 920, W, 180, 0, LG(c, 0, 920, 0, H, '#5f3623', '#2c160d')); E(c, 1200, 960, 640, 40, 0, '#00000077'); const X0 = 760, NC1 = 5, NR1 = 9, CW1 = 210; const br = (x: number, y: number, w: number, h: number, r: number) => R(c, x, y, w, h, r, LG(c, 0, y, 0, y + h, '#f6d88a', '#c9943a', '#7a5218'), '#3a2208', 4); br(X0 - 50, 60, NC1 * CW1 + 90, 44, 10); br(X0 - 70, 908, NC1 * CW1 + 130, 56, 12); for (let i = 0; i <= NC1; i++) { const x = X0 - 24 + i * CW1; R(c, x - 11, 100, 22, 812, 0, LG(c, x - 11, 0, x + 11, 0, '#7a5218', '#ffe9b0', '#8a5f1e'), '#3a2208', 3); C(c, x, 100, 18, '#f6d88a', '#3a2208', 4); }
  for (let i = 0; i < NC1; i++) { const x = X0 + 81 + i * CW1; R(c, x - 9, 104, 18, 804, 0, LG(c, x - 9, 0, x + 9, 0, '#5a5a62', '#e6e8ee', '#6a6a74')); for (let j = 0; j < NR1; j++) { const y = 152 + j * 86, ph = fr(t * 2 - j * 0.05 - i * 0.09), ro = (Math.floor(t * 2 - j * 0.05 - i * 0.09) + sm(ph / 0.42)) * (TAU / 10), mv = ph < 0.42 ? Math.sin((ph / 0.42) * Math.PI) : 0, w = 74, h = 50; E(c, x, y + h + 3, w + 2, 15, 0, '#1c0e0a88'); P(c, [...A(20, (k) => [x - w + (k / 19) * 2 * w, y + 0 - 0]), ...A(20, (k) => { const q = 1 - k / 19, xx = x - w + q * 2 * w; return [xx, y + h + 13 * Math.sqrt(Math.max(0, 1 - ((xx - x) / w) ** 2))]; })], LG(c, x - w, 0, x + w, 0, '#6a4414', '#d9a548', '#ffeeb8', '#c48c34', '#5f3c10')); for (let k = 0; k < 20; k++) { const a = (k / 20) * TAU + ro * 1, cs = Math.cos(a), sn = Math.sin(a); if (cs <= 0.05) continue; const xx = x + sn * w, dy = 13 * cs; if (k % 2) L(c, [[xx, y + dy + 3], [xx, y + h + dy - 2]], '#5f3c1099', 3.5 * cs + 1); else { E(c, xx, y + h / 2 + dy, 8.5 * cs, 8.5, 0, k % 4 ? '#3a2208' : '#a8281c'); } } E(c, x, y, w, 13, 0, LG(c, x - w, 0, x + w, 0, '#c48c34', '#fff3c8', '#b87c28'), '#3a2208', 3); for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU + ro; P(c, [[x + Math.cos(a - 0.1) * w, y + Math.sin(a - 0.1) * 13], [x + Math.cos(a) * (w + 11), y + Math.sin(a) * 15], [x + Math.cos(a + 0.1) * w, y + Math.sin(a + 0.1) * 13]], '#e0ae50', '#3a2208', 2); } E(c, x, y, 22, 5, 0, '#8f8f9a', '#3a2208', 2); if (mv > 0.05) G(c, x - 20, y + 24, 92, '#ffe9a8', 0.5 * mv); } }
  const cx = 620, cy = 720; L(c, [[cx, cy], [X0 - 20, cy]], '#c9943a', 26); L(c, [[cx, cy - 6], [X0 - 20, cy - 6]], '#ffe9b0', 6); const ca = TAU * t * 2, hd = [cx + Math.cos(ca) * 40, cy + Math.sin(ca) * 150]; E(c, cx, cy, 46, 156, 0, undefined, '#7a5218', 20); E(c, cx, cy, 46, 156, 0, undefined, '#f0c868', 8); for (let k = 0; k < 4; k++) { const a = ca + (k * TAU) / 4; L(c, [[cx, cy], [cx + Math.cos(a) * 46, cy + Math.sin(a) * 156]], '#c9943a', 11); } C(c, cx, cy, 24, '#f6d88a', '#3a2208', 4); L(c, [hd, [hd[0] - 80, hd[1]]], '#5a2a1a', 26); L(c, [[hd[0], hd[1] - 6], [hd[0] - 78, hd[1] - 6]], '#b8643a', 7); GR(c, 0.08);
};

export const Z0129BrassEngine: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
