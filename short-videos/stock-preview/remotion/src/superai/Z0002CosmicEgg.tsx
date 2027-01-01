import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Telur kosmik berkulit plat: plat cangkerang terbuka, cahaya keluar. Teknik: volumetrik gelap. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const X3 = (p: number[], a: number, b = 0) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const ND = 24, NR = 13, rr = mulberry32(8), OFF = A(NR * 6, () => rr());
const STR = A(260, () => [rr() * W, rr() * H, rr() * 1.7 + 0.4, rr()]);
const egg = (v: number, a: number, k: number) => { const y = -Math.cos(v * Math.PI), s = Math.sin(v * Math.PI) * (1 + 0.17 * y); return [Math.cos(a) * s * 268 * k, y * 372 * k, Math.sin(a) * s * 268 * k]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#070618', '#120d33', '#0a0720');
  G(c, 1250, 540, 1100, '#3b2a86', 0.5); G(c, 500, 900, 800, '#14366b', 0.35);
  for (const s of STR) C(c, s[0], s[1], s[2] * (0.6 + 0.6 * os(t, 2, s[3])), '#cfd4ff');
  const cx = 1290, cy = 545, br = os(t, 1);
  for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU + 0.05 * wave(t, 1, i / 9), l = 560 + 260 * os(t, 2, i * 0.37); c.fillStyle = RG(c, cx, cy, l, '#ffd98a66', '#ffb24d22', '#ffb24d00'); c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * l, cy + Math.sin(a) * l); c.lineTo(cx + Math.cos(a + 0.05) * l, cy + Math.sin(a + 0.05) * l); c.fill(); }
  const all: {z: number; p: number[][]; l: number; o: number}[] = [];
  for (let j = 0; j < NR; j++) for (let i = 0; i < ND; i++) {
    const o = OFF[j * 6 + (i % 6)], open = 1.02 + (0.06 + 0.42 * br * (0.35 + o)) * Math.sin(((j + 0.5) / NR) * Math.PI), sp = t * TAU / 4, g = 0.06, a0 = ((i + g + (j % 2) * 0.5) / ND) * TAU + sp, a1 = ((i + 1 - g + (j % 2) * 0.5) / ND) * TAU + sp;
    const q = [[j + g, a0], [j + g, a1], [j + 1 - g, a1], [j + 1 - g, a0]].map(([v, a]) => X3(egg(v / NR, a, open), 0, 0.28)), z = q.reduce((s, p) => s + p[2], 0) / 4, am = (a0 + a1) / 2;
    all.push({z, p: q.map((p) => { const k = 1500 / (1500 - p[2]); return [cx + p[0] * k, cy + p[1] * k]; }), l: 0.5 + 0.5 * Math.cos(am - 2.4), o});
  }
  all.sort((a, b) => a.z - b.z); let lit = false;
  for (const q of all) {
    if (!lit && q.z > 0) { lit = true; G(c, cx, cy, 430, '#ffb648', 0.95); E(c, cx, cy, 120 + 14 * br, 170 + 18 * br, 0, RG(c, cx, cy, 190, '#ffffff', '#fff2c4', '#ffc25a')); }
    const back = q.z < 0; P(c, q.p, back ? M('#5a2e10', '#ffcf7a', 0.45 + q.o * 0.4) : M('#171338', '#8f86d8', q.l * 0.75 + q.o * 0.1), back ? '#ffdf9c' : M('#4a3f9a', '#ffd48a', 0.35 + 0.4 * br), 2);
  }
  for (let i = 0; i < 70; i++) { const u = fr(t * 2 + i * 0.6180), a = i * 2.399, d = 190 + u * 560; C(c, cx + Math.cos(a) * d * 0.85, cy + Math.sin(a) * d, 3.4 * Math.sin(u * Math.PI), '#ffe2a6'); }
};

export const Z0002CosmicEgg: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
