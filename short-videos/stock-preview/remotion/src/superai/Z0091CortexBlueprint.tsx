import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Otak sebagai pelan kejuruteraan: garis dilukis, keratan berputar. Teknik: blueprint. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
/** Potongan laluan dari pecahan a ke b. */
const PT = (p: number[][], a: number, b: number) => { const o: number[][] = [], d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), all = d.reduce((x, y) => x + y, 0); let s = 0; for (let i = 0; i < d.length; i++) { const u = (Math.max(0, a) * all - s) / d[i], v = (Math.min(1, b) * all - s) / d[i]; if (v > 0 && u < 1) { const f = (k: number) => [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; if (!o.length) o.push(f(Math.max(0, u))); o.push(f(Math.min(1, v))); } s += d[i]; } return o; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#1b5fb8', '#144a98'); for (let i = 0; i <= 64; i++) L(c, [[i * 30, 0], [i * 30, H]], i % 4 ? '#ffffff12' : '#ffffff26', 1.5); for (let i = 0; i <= 36; i++) L(c, [[0, i * 30], [W, i * 30]], i % 4 ? '#ffffff12' : '#ffffff26', 1.5); R(c, 34, 34, W - 68, H - 68, 0, undefined, '#ffffffaa', 4); R(c, 46, 46, W - 92, H - 92, 0, undefined, '#ffffff55', 2); const w = '#f2f8ff', u = fr(t + 0.25), dr = sm(u / 0.4) * (1 - sm((u - 0.9) / 0.09));
  const X = 640, Y = 470, bz = (d: string, n = 90) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); const l = e.getTotalLength(); return A(n, (i) => { const p = e.getPointAtLength((i / (n - 1)) * l); return [X + p.x, Y + p.y]; }); }; const ln = (d: string, lw: number, k: string, o = 0) => { const p = PT(bz(d), 0, cl(dr * 1.5 - o)); if (p.length > 1) L(c, p, k, lw); };
  const out = 'M-60 236C-130 250 -220 226 -262 176C-350 176 -410 110 -396 36C-436 -40 -400 -130 -326 -160C-296 -240 -196 -280 -106 -256C-30 -300 90 -290 156 -236C250 -230 330 -166 346 -84C400 -30 410 60 366 116C372 190 300 246 216 236C180 262 130 262 96 240C80 300 90 340 84 390H10C14 330 0 270 -60 236Z'; c.fillStyle = '#ffffff14'; Q(c, out.replace(/M-60 236/, 'M-60 236'), undefined); c.save(); c.translate(X, Y); Q(c, out, '#ffffff12'); c.restore(); ln(out, 6, w);
  ['M-320 -150C-250 -130 -250 -60 -180 -70C-110 -80 -120 -170 -50 -160', 'M-50 -258C-40 -190 20 -190 30 -130C40 -60 -40 -40 -30 20', 'M-392 30C-320 0 -270 40 -210 20C-130 -10 -90 40 -30 20C60 -10 130 30 200 0C260 -24 300 10 372 -10', 'M150 -234C130 -170 190 -150 170 -90C156 -50 210 -40 220 0', 'M-258 176C-230 120 -160 130 -110 110C-60 90 0 130 60 110', 'M344 -84C300 -60 280 -110 240 -90', 'M-260 -228C-240 -190 -200 -210 -180 -180', 'M100 236C130 180 220 160 360 130', 'M130 236C160 200 250 190 340 180', 'M-380 -60C-340 -60 -330 -90 -290 -80', 'M60 -280C80 -230 110 -240 120 -200'].forEach((d, i) => ln(d, 4, w, 0.15 + i * 0.03)); for (let i = 0; i < 26; i++) { const a = X + 130 + i * 9; if (dr > 0.7) L(c, [[a, Y + 236 - i * 1.5], [a + 14, Y + 150 - i * 0.6]], `rgba(255,255,255,${(dr - 0.7) * 1.4})`, 2); }
  c.setLineDash([22, 9, 5, 9]); c.lineDashOffset = -t * 45 * 8; L(c, [[170, Y - 20], [1110, Y - 20]], '#ffe38a', 2.5); L(c, [[X, 120], [X, 890]], '#ffe38a', 2.5); c.setLineDash([]); c.lineDashOffset = 0; const dm = (x0: number, x1: number, y: number, o: number) => { const q = sm((dr - o) * 4), m = (x0 + x1) / 2, h = ((x1 - x0) / 2) * q; if (q < 0.01) return; L(c, [[m - h, y], [m + h, y]], w, 2.5); for (const d of [-1, 1]) { L(c, [[m + d * h, y - 16], [m + d * h, y + 16]], w, 2.5); P(c, [[m + d * h, y], [m + d * (h - 22), y - 7], [m + d * (h - 22), y + 7]], w); } R(c, m - 32, y - 16, 64 * q, 9, 3, '#ffe38a'); }; dm(236, 1020, 930, 0.3); dm(236, 640, 976, 0.45); dm(640, 1020, 976, 0.5);
  const sx = 1490, sy = 350; C(c, sx, sy, 214, '#12408a88', w, 4); C(c, sx, sy, 230, undefined, '#ffffff55', 2); for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU; L(c, [[sx + Math.cos(a) * 214, sy + Math.sin(a) * 214], [sx + Math.cos(a) * (i % 4 ? 224 : 236), sy + Math.sin(a) * (i % 4 ? 224 : 236)]], w, 2); } const ro = TAU * t; for (let k = -4; k < 5; k++) { const y = k * 36, r = Math.sqrt(Math.max(0, 170 * 170 - y * y * 1.25)); L(c, A(61, (i) => { const a = (i / 60) * TAU, q = r * (1 + 0.1 * Math.sin(a * 7 + k)) , x = Math.cos(a) * q, z = Math.sin(a) * q * 0.82, xx = x * Math.cos(ro) + z * Math.sin(ro), zz = -x * Math.sin(ro) + z * Math.cos(ro); return [sx + xx, sy + y * 1.05 + zz * 0.3]; }), k === 0 ? '#ffe38a' : w, k === 0 ? 4 : 2.2); }
  for (let i = 0; i < 4; i++) { R(c, 1290, 700 + i * 62, 400, 40, 0, undefined, '#ffffff77', 2); R(c, 1302, 714 + i * 62, (120 + ((i * 97) % 200)) * (0.8 + 0.2 * os(t, 2, i * 0.2)), 11, 3, i % 2 ? '#ffe38a' : '#f2f8ffcc'); }
};

export const Z0091CortexBlueprint: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
