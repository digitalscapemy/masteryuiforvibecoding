import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** telur diuji dengan payung terjun berlainan; telur turun berayun. Teknik: komik. */
const K = '#16161c'; const ht = (c: any, x0: number, y0: number, w: number, h: number, g: number, k: string) => { c.fillStyle = k; c.beginPath(); for (let j = 0; j * g < h; j++) for (let i = 0; i * g < w; i++) { const r = g * 0.3 * (j * g) / h; if (r > 0.7) { const x = x0 + i * g + (j % 2 ? g / 2 : 0), y = y0 + j * g; c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } } c.fill(); };
const BG = (c: any) => { fill(c, '#5ac0f4'); ht(c, 0, 0, W, 900, 24, '#2f9ae0'); for (const [x, y, s] of [[300, 210, 1.1], [1540, 160, 0.9], [960, 420, 0.7], [1700, 560, 0.8]]) at(c, x, y, 0, s, () => path(c, 'M-170 40 Q-200 -20 -130 -24 Q-110 -90 -40 -74 Q10 -120 70 -76 Q140 -80 146 -20 Q200 -10 180 40Z', '#ffffff', K, 8)); c.fillStyle = '#7fd05a'; c.beginPath(); c.moveTo(-10, H); c.lineTo(-10, 940); c.quadraticCurveTo(960, 870, W + 10, 950); c.lineTo(W + 10, H); c.fill(); path(c, `M-10 940 Q960 870 ${W + 10} 950`, null, K, 9); for (let i = 0; i < 40; i++) { const r = mulberry32(i), x = r() * W, y = 965 + r() * 90; path(c, `M${x} ${y} l7 -24 l7 24 l8 -18 l5 18`, null, '#2f8a3a', 5); } };
const DR = (c: any, t: number) => {
  const egg = (x: number, y: number, a: number, k: number, s = 1) => at(c, x, y, a, s, () => { path(c, 'M0 -62 Q46 -40 46 14 Q44 58 0 60 Q-44 58 -46 14 Q-46 -40 0 -62Z', '#fff6e0', K, 8); path(c, 'M26 -32 Q42 0 30 40', null, '#f0d8a8', 11); if (k === 3) { path(c, 'M-44 2 L-26 14 L-10 -2 L8 16 L24 0 L45 12', null, K, 7); } for (const q of [-14, 14]) { circ(c, q, 4, 8, K); circ(c, q + 2, 1, 3, '#ffffff'); } path(c, k === 3 ? 'M-9 26 Q0 16 9 26' : 'M-10 20 Q0 32 10 20', null, K, 5); });
  const TY = [[330, 0, 1.0, 1], [800, 0.27, 0.7, 2], [1250, 0.55, 2, 3], [1640, 0.8, 1, 0]] as any[]; TY.forEach(([x0, ph, , k], i) => { const sp = k === 3 ? 2 : 1, u = fr(t * sp + ph), fe = k === 3 ? 0.42 : 0.74, d = clamp(u / fe), y = lerp(-280, 850, k === 3 ? d * d : d), sw = k === 3 ? 0 : 0.26 * Math.sin(TAU * d * 2.5) * (k === 2 ? 1.5 : 1), x = x0 + sw * 170, ld = u > fe, q = (u - fe) / (1 - fe), out = ss(0.72, 1, q);
    if (ld && k === 3) { c.globalAlpha = 1 - out; poly(c, star(x, 890, 11, 190 * Math.min(1, q * 9), 120 * Math.min(1, q * 9), 0.2), '#ffd23a', K, 9); ell(c, x, 905, 110, 30, 0, '#ffffff', K, 8); circ(c, x, 894, 36, '#ffb02a', K, 7); for (const s of [-1, 1]) at(c, x + s * (70 + 50 * Math.min(1, q * 4)), 880 - 60 * Math.sin(Math.min(1, q * 2.4) * Math.PI), s * (0.5 + q), 1, () => path(c, 'M-30 -20 L-14 -6 L0 -22 L14 -6 L30 -20 Q34 30 0 34 Q-34 30 -30 -20Z', '#fff6e0', K, 7)); c.globalAlpha = 1; return; }
    c.globalAlpha = ld ? 1 - out : 1; const yy = Math.min(y, 850) - (ld ? 30 * Math.exp(-q * 7) * Math.abs(Math.sin(q * 26)) : 0); if (ld) ell(c, x0, 918, 80, 15, 0, al(K, 0.3)); const co = ld ? ss(0, 0.5, q) : 0; if (k !== 3) at(c, ld ? x0 : x, yy, sw * 0.8, 1, () => { const cy = -250 + co * 190, cx = co * 130, sc = 1 - co * 0.35; for (const s of k === 1 ? [-150, -76, 0, 76, 150] : [-120, 0, 120]) line(c, [[s * 0.1, -46], [cx + s * sc, cy + 30 * co]], K, 5); at(c, cx, cy, co * 0.5, [sc, sc * (1 - co * 0.5)], () => { if (k === 1) { path(c, 'M-160 6 Q-160 -140 0 -146 Q160 -140 160 6 Q120 -26 80 4 Q40 -26 0 4 Q-40 -26 -80 4 Q-120 -26 -160 6Z', '#ff5a4a', K, 9); path(c, 'M-80 4 Q-74 -110 0 -146 Q74 -110 80 4 Q40 -26 0 4 Q-40 -26 -80 4Z', '#ffd23a', K, 7); path(c, 'M-26 -6 Q-22 -100 0 -146 Q22 -100 26 -6 Q10 -14 0 4 Q-10 -14 -26 -6Z', '#ffffff', K, 6); } else if (k === 2) { poly(c, [[-130, 8], [-90, -96], [90, -96], [130, 8]], '#b070f0', K, 9); poly(c, [[-44, 8], [-30, -96], [30, -96], [44, 8]], '#ffffff', K, 6); } else { for (const [X, Y, h] of [[-86, -40, '#ff8fb8'], [86, -40, '#ffd23a'], [0, -90, '#3fd0c0'], [0, 0, '#ff5a4a']] as any[]) { ell(c, X, Y, 52, 62, 0, h, K, 8); ell(c, X - 17, Y - 24, 9, 16, 0.4, '#ffffff'); } } }); }); egg(ld ? x0 : x, yy, k === 3 ? d * 9 : sw * 0.8, k); if (ld && k !== 3 && q < 0.72) { const g = ss(0, 0.16, q); line(c, [[x0 + 74, 800], [x0 + 92, 822], [x0 + 92 + 40 * g, 822 - 56 * g]], K, 24 * g); line(c, [[x0 + 74, 800], [x0 + 92, 822], [x0 + 92 + 40 * g, 822 - 56 * g]], '#7fff6a', 12 * g); } if (k === 3) for (let m = 0; m < 3; m++) line(c, [[x - 40 + m * 40, yy - 110 - m * 10], [x - 40 + m * 40, yy - 190]], K, 7); c.globalAlpha = 1; void i; });
};
export const Z0537EggParachutes: React.FC = () => <Scene bg={BG} draw={DR} />;
