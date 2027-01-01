import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const hatch = (c: any, x: number, y: number, w: number, h: number, a: number, g: number, s: any, lw: number, wob = 0) => at(c, x + w / 2, y + h / 2, a, 1, () => { const R = Math.hypot(w, h) / 2; c.beginPath(); for (let v = -R; v < R; v += g) { c.moveTo(-R, v); if (wob) for (let u = -R; u <= R; u += 40) c.lineTo(u, v + Math.sin(u * 0.03 + v * 0.7) * wob); else c.lineTo(R, v); } paint(c, null, s, lw); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** evolusi ikan ke makhluk berkaki ke kenderaan; barisan berjalan, bentuk bertukar. Teknik: ukiran kayu. */
const K = '#1a1512', P = '#f2e7cd', R_ = '#c4402c';
const hz = (c: any, d: string, a: number, g: number) => { c.save(); c.clip(new Path2D(d)); hatch(c, -240, -240, 480, 480, a, g, P, 3.4); c.restore(); };
const cr = (c: any, k: number, t: number) => { // 6 peringkat, pusat 0,0 tapak 120
  const s = Math.sin(TAU * t * 8), sh_ = (d: string, a = 0.3, g = 11) => { path(c, d, K); hz(c, d, a, g); path(c, d, null, K, 7); }; if (k === 0) { sh_(`M-130 40 Q-60 -50 40 -40 Q120 -30 140 20 Q110 80 20 84 Q-70 84 -130 40Z`); path(c, `M-120 40 L-196 ${-16 + s * 22} L-180 ${44 + s * 10} L-196 ${100 + s * 22}Z`, K); path(c, 'M-20 -44 Q10 -110 60 -100 L56 -42Z', R_, K, 6); path(c, `M10 60 Q0 ${110 + s * 10} -50 ${116 + s * 12} Q-30 84 -14 66Z`, R_, K, 6); } else if (k === 1) { sh_(`M-150 40 Q-60 -60 50 -50 Q140 -44 156 6 Q130 60 30 74 Q-80 80 -150 40Z`); path(c, `M-140 36 L-216 ${10 + s * 16} L-206 ${70 + s * 16}Z`, K); for (const [x, q] of [[-50, 1], [60, -1]]) line(c, [[x, 60], [x + 14 * s * q, 96], [x + 30 + 20 * s * q, 120]], K, 20); path(c, 'M-60 -46 Q-20 -96 40 -88 L40 -48Z', R_, K, 6); } else if (k === 2) { sh_('M-150 10 Q-70 -60 40 -40 Q90 -80 150 -50 Q178 -20 150 10 Q100 20 60 30 Q-70 64 -150 10Z'); path(c, `M-144 6 Q-216 ${-10 + s * 10} -240 ${50 + s * 20} Q-190 30 -136 30Z`, K); for (const [x, q] of [[-100, 1], [-50, -1], [30, 1], [76, -1]]) line(c, [[x, 24], [x + 24 * s * q - 6, 76], [x + 34 * s * q + 8, 118]], K, 19); for (let i = 0; i < 5; i++) poly(c, [[-100 + i * 32, -36 + Math.abs(i - 2) * 5], [-84 + i * 32, -78 + Math.abs(i - 2) * 6], [-70 + i * 32, -38 + Math.abs(i - 2) * 5]], R_, K, 5); } else if (k === 3) { sh_('M-130 -10 Q-90 -90 20 -76 L60 -110 Q110 -150 150 -120 Q166 -90 130 -74 L96 -60 Q90 20 20 26 Q-90 30 -130 -10Z'); path(c, `M-126 -20 Q-180 ${-60 + s * 14} -200 ${-110 + s * 18}`, null, K, 16); for (const [x, q] of [[-90, 1], [-54, -1], [34, -1], [66, 1]]) line(c, [[x, 10], [x + 30 * s * q, 64], [x + 26 * s * q - 4, 118]], K, 17); poly(c, [[70, -116], [66, -166], [96, -130]], R_, K, 5); } else if (k === 4) { sh_('M-140 -50 L120 -50 L160 0 L150 50 L-150 50 L-160 0Z', 0, 12); rr(c, 30, -116, 90, 70, 12, R_, K, 7); circ(c, 92, -82, 15, P, K, 5); for (const [x, q] of [[-100, 1], [-30, -1], [44, 1], [110, -1]]) { line(c, [[x, 46], [x + 20 * s * q, 84], [x + 26 * s * q - 2, 116]], K, 14); circ(c, x + 20 * s * q, 84, 10, P, K, 5); } line(c, [[-120, -50], [-140, -110 + s * 8]], K, 8); circ(c, -140, -114 + s * 8, 12, R_, K, 5); } else { sh_('M-170 20 L-160 -40 L-70 -50 Q-40 -116 40 -116 Q104 -112 126 -50 L176 -30 L180 30 L160 60 L-160 60Z', 0, 12); path(c, 'M-44 -52 Q-24 -96 30 -98 L30 -52Z M44 -98 Q86 -94 104 -52 L44 -52Z', R_, K, 6); for (const x of [-96, 104]) { circ(c, x, 70, 50, K); circ(c, x, 70, 30, P); at(c, x, 70, TAU * t * 6, 1, () => { for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); rr(c, -4, 0, 8, 30, 2, K); } }); circ(c, x, 70, 9, R_); } } if (k < 4) { const e = [[96, 4], [104, -6], [128, -28], [122, -104]][k]; circ(c, e[0], e[1], 12, P, K, 5); circ(c, e[0] + 3, e[1], 5, K); }
};
const BG = (c: any) => { fill(c, P); circ(c, 960, 360, 250, al(R_, 0.9)); for (let i = 0; i < 40; i++) { const r = mulberry32(i), y = 90 + i * 13; line(c, [[r() * 600, y], [900 + r() * 1100, y]], al(K, 0.13), 2); } grain(c, 6000, K, 0.2, 2.4); };
const DR = (c: any, t: number) => {
  // perarakan 6 peringkat bergerak ke kanan, air bertukar darat
  const P0 = 2400, gx = (x: number) => 790; void gx; c.fillStyle = K; c.beginPath(); c.moveTo(0, H); c.lineTo(0, 800); for (let x = 0; x <= W; x += 12) c.lineTo(x, 800 + (x < 620 ? 12 * Math.sin(((x + t * 480) / 240) * TAU) * ss(620, 420, x) : 0)); c.lineTo(W, H); c.fill(); for (let j = 0; j < 7; j++) { const y = 836 + j * 36; for (let i = 0; i < 15; i++) { const r = mulberry32(j * 20 + i), x = ((r() * 1920 - t * 1920 * 0 + 0) % W), L = 40 + r() * 120; if (x < 560) path(c, `M${x} ${y} q20 -12 40 0 q20 12 40 0`, null, P, 4); else line(c, [[x, y], [x + L, y]], P, 4); } }
  for (let i = 0; i < 6; i++) { const u = fr(t + i / 6), x = -240 + u * P0, k = Math.min(5, Math.floor(((x + 120) / 2000) * 6)); if (k < 0) continue; const e = fr(((x + 120) / 2000) * 6), b = 5 * Math.abs(Math.sin(TAU * t * 8 + i)); at(c, x, 676 - b + (k === 0 ? 20 : 0), 0, 0.96 + 0.1 * Math.exp(-e * 14) , () => cr(c, k, t)); if (e < 0.22 && k > 0) for (let q = 0; q < 10; q++) { const a = (q / 10) * TAU, d = 150 + e * 260; line(c, [[x + Math.cos(a) * d, 680 + Math.sin(a) * d * 0.8], [x + Math.cos(a) * (d + 30), 680 + Math.sin(a) * (d + 30) * 0.8]], al(K, 1 - e / 0.22), 7); } }
};
export const Z0505FinToWheel: React.FC = () => <Scene bg={BG} draw={DR} />;
