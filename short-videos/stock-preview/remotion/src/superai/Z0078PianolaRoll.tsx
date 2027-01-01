import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rol kertas berlubang memainkan pianola: rol bergerak, kekunci turun sendiri. Teknik: retro still life. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ry0 = mulberry32(47), NT: number[][] = []; for (let i = 0; i < 74; i++) { const k = 3 + Math.floor(ry0() * 30), s = ry0(), l = 0.02 + ry0() * 0.045; if (NT.every((n) => n[0] !== k || Math.abs(fr(n[1] - s + 0.5) - 0.5) > 0.1)) NT.push([k, s, l]); }

const draw = (c: Ctx, t: number) => {
  BG(c, '#5b2e22', '#6f3a2a', '#3a1c14'); for (let i = 0; i < 14; i++) for (let j = 0; j < 8; j++) { const x = i * 150 + (j % 2) * 75, y = j * 130; P(c, [[x, y - 34], [x + 22, y], [x, y + 34], [x - 22, y]], '#83493488'); C(c, x, y, 6, '#c98a5a66'); } G(c, 300, 200, 700, '#ffd08a', 0.35);
  const wd = (x: number, y: number, w: number, h: number, r: number) => { R(c, x, y, w, h, r, LG(c, 0, y, 0, y + h, '#9a5f36', '#6d3d1f', '#54300f'), '#2c1608', 5); for (let i = 0; i < 4; i++) { c.beginPath(); for (let q = 0; q <= 20; q++) c.lineTo(x + 8 + (q / 20) * (w - 16), y + ((i + 0.6) * h) / 4 + 4 * Math.sin(q * 0.6 + i * 2)); c.strokeStyle = '#c98a5033'; c.lineWidth = 3; c.stroke(); } }; wd(330, 90, 1260, 960, 18); R(c, 300, 60, 1320, 54, 14, LG(c, 0, 60, 0, 114, '#b87a48', '#7a4622'), '#2c1608', 5);
  const PX = 560, PW = 800, PY = 190, PB = 590; R(c, 470, 150, 980, 480, 14, '#1f0f07', '#c9974a', 7); for (const [y, d] of [[PY - 6, 1], [PB + 10, 1]]) { R(c, PX - 50, y - 24, PW + 100, 50, 24, LG(c, 0, y - 24, 0, y + 26, '#c9974a', '#fff0c0', '#8a5f22'), '#2c1608', 3); for (const e of [PX - 62, PX + PW + 40]) for (let i = 0; i < 6; i++) { const q = fr(i / 6 + t * 4 * d); L(c, [[e, y - 30 + q * 60], [e + 22, y - 30 + q * 60]], `rgba(44,22,8,${Math.sin(q * Math.PI)})`, 5); } }
  R(c, PX, PY, PW, PB - PY, 0, LG(c, 0, PY, 0, PB, '#cdb98a', '#f8eccb', '#f8eccb', '#cdb98a')); c.save(); c.beginPath(); c.rect(PX, PY, PW, PB - PY); c.clip(); const KN = 35, kw = PW / KN, TY = 470, SPN1 = 2600; for (const n of NT) for (const o of [-1, 0, 1]) { const y = TY - (n[1] - t + o) * SPN1, h = n[2] * SPN1; if (y - h > PB || y < PY) continue; R(c, PX + n[0] * kw + 5, y - h, kw - 10, h, 6, '#2c1608'); } c.restore(); R(c, PX - 30, TY - 12, PW + 60, 24, 6, LG(c, 0, TY - 12, 0, TY + 12, '#fff0c0', '#b8862e', '#7a5418'), '#2c1608', 3); for (let i = 0; i < KN; i++) C(c, PX + (i + 0.5) * kw, TY, 4, '#2c1608');
  const pl = A(KN, (i) => NT.reduce((m, n) => { if (n[0] !== i) return m; const e = fr(t - n[1] + 0.5) - 0.5; return Math.max(m, e > -0.004 && e < n[2] + 0.006 ? Math.min(1, (e + 0.004) / 0.004, (n[2] + 0.006 - e) / 0.006) : 0); }, 0)); wd(350, 690, 1220, 60, 8); R(c, 392, 748, 1136, 12, 0, '#a8231c'); const WK = 24, ww = 1136 / WK; for (let i = 0; i < WK; i++) { const p = pl[Math.floor((i / WK) * KN)], d = 13 * p; R(c, 392 + i * ww, 758, ww - 2, 168 + d, 5, LG(c, 0, 758, 0, 930, '#c9bd9f', p > 0.1 ? M('#fffbee', '#ffdf8a', p) : '#fffbee'), '#3a2412', 2); R(c, 392 + i * ww, 926 + d, ww - 2, 16, 3, '#d8c9a4', '#3a2412', 2); } for (let i = 0; i < WK - 1; i++) { if ([2, 6].includes(i % 7)) continue; const p = pl[(Math.floor((i / WK) * KN) + 1) % KN] * 0.9; R(c, 392 + (i + 1) * ww - 15, 758, 30, 104 + 9 * p, 4, LG(c, 0, 758, 0, 866, '#4a4038', '#16100c', '#2c241e'), '#000000', 2); } wd(330, 944, 1260, 50, 8);
  for (let i = 0; i < KN; i++) if (pl[i] > 0.05) G(c, PX + (i + 0.5) * kw, TY, 46, '#ffd86a', 0.8 * pl[i]); for (const x of [420, 1500]) { R(c, x - 14, 330, 28, 120, 8, '#c9974a', '#2c1608', 3); const f = 1 + 0.12 * wave(t, 7, x); G(c, x, 290, 170, '#ffc86a', 0.6); Q(c, `M${x} ${330 - 72 * f}C${x + 20} 300 ${x + 17} 326 ${x} 328C${x - 17} 326 ${x - 20} 300 ${x} ${330 - 72 * f}Z`, '#fff0b0', '#ff9a2e', 5); } GR(c, 0.08);
};

export const Z0078PianolaRoll: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
