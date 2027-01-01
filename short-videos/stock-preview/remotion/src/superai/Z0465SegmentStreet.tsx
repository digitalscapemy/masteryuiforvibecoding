import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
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
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** jalan bandar diwarnakan ikut kelas objek; kereta bergerak, sempadan warna menyapu. Teknik: flat vektor. */
const seg_ = { sky: ['#bfe4f2', '#5a7af0'], b: ['#f2c6a8', '#8a4ae0'], t: ['#8fc48f', '#1fc060'], r: ['#8d93a3', '#40465a'], w: ['#d8d3c6', '#f03a9a'], car: ['#e86a5a', '#ff8a1a'] } as any;
const world = (c: any, m: number, t: number) => {
  const K = (k: string, a = 0, d = '#ffffff') => (m ? seg_[k][1] : mix(seg_[k][0], d, a)); fill(c, m ? K('sky') : lin(c, 0, 0, 0, 760, '#a8d8ee', '#f8f2dc')); if (!m) circ(c, 1500, 190, 78, '#fff3c0'); for (let i = 0; i < 4; i++) { const u = fr(t + i / 4); if (!m) at(c, -200 + u * 2320, 130 + i * 55, 0, 0.7 + i * 0.13, () => path(c, 'M-130 24 Q-120 -14 -70 -10 Q-50 -52 0 -44 Q50 -60 72 -14 Q130 -16 130 24Z', '#ffffff')); }
  const r = mulberry32(8); let x = -10, i = 0; while (x < W) { const w = 190 + r() * 110, h = 330 + r() * 270, y = 760 - h, k = ['#f2c6a8', '#e8a8a0', '#f4dcaa', '#b8c8dc', '#d8b8d0'][i % 5]; c.fillStyle = m ? K('b') : k; c.fillRect(x, y, w - 8, h); if (m) { c.fillStyle = al('#ffffff', (i % 2) * 0.1); c.fillRect(x, y, w - 8, h); } else { if (i % 2) poly(c, [[x - 6, y], [x + w - 2, y], [x + w / 2, y - 70]], mix(k, '#5a3040', 0.35)); else { c.fillStyle = mix(k, '#5a3040', 0.3); c.fillRect(x - 5, y - 14, w + 2, 16); } for (let a = 0; a < 4; a++) for (let b = 0; b < h / 86 - 1.4; b++) { c.fillStyle = (a * 3 + b * 5 + i) % 4 ? '#6a86a0' : '#ffe6a0'; c.fillRect(x + 20 + (a * (w - 46)) / 4, y + 28 + b * 84, 30, 48); } c.fillStyle = mix(k, '#5a3040', 0.5); c.fillRect(x + 12, 688, w - 32, 72); poly(c, [[x + 6, 684], [x + w - 14, 684], [x + w - 24, 712], [x + 16, 712]], i % 2 ? '#e86a5a' : '#4f9a8a'); } x += w; i++; }
  c.fillStyle = m ? K('w') : '#d8d3c6'; c.fillRect(0, 760, W, 56); c.fillStyle = m ? K('r') : lin(c, 0, 816, 0, H, '#7c8292', '#9aa0b0'); c.fillRect(0, 816, W, 270); if (!m) for (let q = 0; q < 14; q++) rr(c, q * 150 - 30, 930, 84, 12, 3, '#f4f1e4'); for (let q = 0; q < 7; q++) { const tx = 130 + q * 290, s = 4 * wave(t, 1, q / 7); rr(c, tx - 8, 620, 16, 160, 3, m ? K('t') : '#7a5238'); circ(c, tx + s, 580, 74, K('t')); circ(c, tx - 46 + s, 622, 48, m ? K('t') : '#7ab47f'); circ(c, tx + 44 + s, 616, 52, m ? K('t') : '#a5d4a0'); }
  const car = (X: number, Y: number, d: number, h: string, s: number, k: number) => at(c, X, Y + 2 * wave(t, 12, k), 0, [d * s, s], () => { const q = m ? K('car') : h; path(c, k === 2 ? 'M-170 0 L-170 -130 Q-170 -150 -150 -150 L150 -150 Q172 -150 176 -120 L180 0Z' : 'M-130 0 Q-134 -46 -100 -50 L-62 -54 Q-36 -102 10 -102 L40 -102 Q76 -98 92 -54 Q134 -50 136 -18 L134 0Z', q); if (!m) { if (k === 2) for (let a = 0; a < 5; a++) rr(c, -150 + a * 62, -130, 50, 50, 6, '#cfeaf4'); else { path(c, 'M-50 -56 Q-30 -90 4 -90 L4 -56Z', '#cfeaf4'); path(c, 'M14 -90 L38 -90 Q62 -86 76 -56 L14 -56Z', '#cfeaf4'); } } for (const w of k === 2 ? [-106, 110] : [-76, 82]) { circ(c, w, 0, 28, m ? q : '#2a2d38'); if (!m) { circ(c, w, 0, 13, '#d8dce4'); at(c, w, 0, TAU * t * 9, 1, () => rr(c, -12, -2, 24, 4, 1, '#6a7080')); } } });
  const sp = [[0, 1, '#e86a5a', 0], [0.34, 1, '#f2b84a', 1], [0.68, 1, '#4f8fb8', 2]] as any[]; sp.forEach(([p, , h, k]) => car(W + 260 - fr(t + p) * (W + 520), 884, -1, h, 0.82, k)); [[0.1, '#5aa08a', 0], [0.45, '#c86a9a', 1], [0.78, '#e8823a', 2]].forEach(([p, h, k]: any) => car(-260 + fr(t + p) * (W + 520), 1022, 1, h, 1.1, k));
};
const BG = (c: any) => fill(c, '#bfe4f2');
const DR = (c: any, t: number) => {
  world(c, 0, t); const x0 = -620 + fr(t) * (W + 1240), w = 430, sk = 160; const reg = () => { c.beginPath(); c.moveTo(x0 - w + sk, 0); c.lineTo(x0 + w + sk, 0); c.lineTo(x0 + w - sk, H); c.lineTo(x0 - w - sk, H); c.closePath(); }; clip(c, reg, () => world(c, 1, t)); for (const s of [-1, 1]) { line(c, [[x0 + s * w + sk, 0], [x0 + s * w - sk, H]], '#ffffff', 10); }
};
export const Z0465SegmentStreet: React.FC = () => <Scene bg={BG} draw={DR} />;
