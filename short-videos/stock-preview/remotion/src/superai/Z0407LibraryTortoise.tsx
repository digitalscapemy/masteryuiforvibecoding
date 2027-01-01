import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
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
const hatch = (c: any, x: number, y: number, w: number, h: number, a: number, g: number, s: any, lw: number, wob = 0) => at(c, x + w / 2, y + h / 2, a, 1, () => { const R = Math.hypot(w, h) / 2; c.beginPath(); for (let v = -R; v < R; v += g) { c.moveTo(-R, v); if (wob) for (let u = -R; u <= R; u += 40) c.lineTo(u, v + Math.sin(u * 0.03 + v * 0.7) * wob); else c.lineTo(R, v); } paint(c, null, s, lw); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kura-kura gergasi membawa perpustakaan di cengkerang; kaki melangkah, cahaya tingkap berkelip. Teknik: ukiran kayu. */
const K = '#17130f', P = '#f0e4c8';
const BG = (c: any) => { fill(c, P); circ(c, 1480, 300, 170, '#c8402c'); for (let i = 0; i < 46; i++) { const r = mulberry32(i), y = 40 + i * 13; line(c, [[r() * 500, y], [900 + r() * 1400, y + r() * 4]], al(K, 0.16), 2 + r() * 2); } hatch(c, -100, 640, W + 200, 120, -0.04, 11, al(K, 0.5), 3, 3); };
const DR = (c: any, t: number) => {
  // tanah bergerak
  const mv = t * 960; c.fillStyle = K; c.fillRect(0, 880, W, 200); for (let i = -1; i < 3; i++) for (let j = 0; j < 46; j++) { const r = mulberry32(j + 90), x = i * 960 - (mv % 960) + r() * 960, y = 890 + r() * 180; line(c, [[x, y], [x + 30 + r() * 90, y - 3]], P, 2 + r() * 4); if (j < 16) for (let k = 0; k < 5; k++) line(c, [[x, 884], [x - 16 + k * 8, 884 - 26 - r() * 30]], K, 5); }
  const X = 760, b = 8 * wave(t, 4), Y = 690 + b;
  const leg = (x: number, ph: number, far: boolean) => { const s = Math.sin(TAU * (2 * t + ph)), l = Math.max(0, Math.cos(TAU * (2 * t + ph))) * 34; path(c, `M${x - 62} ${Y + 40} Q${x - 60 + s * 30} 800 ${x - 58 + s * 62} ${892 - l} L${x + 52 + s * 62} ${892 - l} Q${x + 60 + s * 30} 800 ${x + 66} ${Y + 40}Z`, K); if (!far) for (let k = 0; k < 6; k++) line(c, [[x - 40 + s * (16 + k * 7), 770 + k * 19 - l], [x + 34 + s * (16 + k * 7), 764 + k * 19 - l]], P, 4); };
  leg(560, 0.5, true); leg(1000, 0, true);
  path(c, `M1060 ${Y + 30} Q1180 ${Y + 20} 1250 ${Y - 90 + b} Q1290 ${Y - 190 + b} 1390 ${Y - 180 + b} Q1470 ${Y - 160 + b} 1462 ${Y - 100 + b} Q1440 ${Y - 60 + b} 1360 ${Y - 62 + b} Q1310 ${Y + 60} 1070 ${Y + 90}Z`, K); for (let k = 0; k < 9; k++) line(c, [[1110 + k * 22, Y + 62 - k * 9], [1130 + k * 20, Y + 22 - k * 13]], P, 4); circ(c, 1392, Y - 128 + b, 15, P); circ(c, 1396, Y - 127 + b, 7, K); line(c, [[1408, Y - 84 + b], [1456, Y - 92 + b]], P, 4); path(c, `M420 ${Y + 50} Q330 ${Y + 60} 270 ${Y + 110} Q350 ${Y + 96} 430 ${Y + 92}Z`, K);
  // cengkerang = rak buku
  const dome = () => { c.beginPath(); c.moveTo(390, Y + 60); c.bezierCurveTo(400, Y - 470, 1110, Y - 470, 1130, Y + 60); c.closePath(); };
  dome(); paint(c, K); clip(c, dome, () => { for (let j = 0; j < 5; j++) { const y = Y + 6 - j * 92; rr(c, 380, y, 770, 10, 0, P); let x = 400; const r = mulberry32(j * 9 + 2); while (x < 1130) { const w = 18 + r() * 26, h = 50 + r() * 28, lit = Math.floor(r() * 7), red = r() < 0.16; if (lit === 0) { const a = 0.5 + 0.5 * Math.sin(TAU * (t * 2 + r())); rr(c, x, y - 72, 64, 72, [30, 30, 0, 0] as any, mix('#3a2418', '#f2b63e', a)); line(c, [[x + 32, y - 72], [x + 32, y]], K, 5); line(c, [[x, y - 34], [x + 64, y - 34]], K, 5); x += 72; } else { rr(c, x, y - h, w, h, 2, red ? '#c8402c' : P); for (let k = 1; k < 4; k++) line(c, [[x + 4, y - h + (k * h) / 4], [x + w - 4, y - h + (k * h) / 4]], K, 3); x += w + 5; } } } });
  dome(); paint(c, null, K, 20); dome(); paint(c, null, P, 5); rr(c, 372, Y + 48, 778, 34, 17, K, P, 5);
  // menara + bendera kosong + asap
  rr(c, 730, Y - 440, 70, 110, 4, K); poly(c, [[710, Y - 436], [820, Y - 436], [765, Y - 510]], '#c8402c', K, 7); rr(c, 752, Y - 412, 26, 40, 12, '#f2b63e'); leg(460, 0, false); leg(1080, 0.5, false);
  for (let i = 0; i < 3; i++) { const q = (fr(t + i / 3) * 1.3 - 0.15) * W; path(c, `M${W - q} ${180 + i * 70} q14 -18 28 0 q14 -18 28 0`, null, K, 5); }
};
export const Z0407LibraryTortoise: React.FC = () => <Scene bg={BG} draw={DR} />;
