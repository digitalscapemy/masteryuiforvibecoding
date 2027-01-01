import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** mesin cetak silinder mencetak corak bentuk; silinder berputar, jalur kertas berjalan. Teknik: cetakan retro. */
const O = '#e8642c', B = '#5f93a6', K = '#2b2a33', P = '#f6ead0';
const mk = (c: any, k: number, h: string, h2: string) => { if (k === 0) { circ(c, 0, 0, 40, h); circ(c, 0, 0, 16, P); } else if (k === 1) { poly(c, [[-42, 38], [42, 38], [0, -42]], h2); } else if (k === 2) { for (let i = 0; i < 3; i++) rr(c, -42, -38 + i * 29, 84, 18, 9, i === 1 ? h2 : h); } else if (k === 3) { c.beginPath(); c.arc(0, 20, 44, Math.PI, 0); paint(c, h); rr(c, -44, 26, 88, 12, 6, h2); } else if (k === 4) poly(c, star(0, 0, 6, 46, 20), h); else { rr(c, -38, -38, 76, 76, 8, null, h2, 14); circ(c, 0, 0, 12, h); } };
const BG = (c: any) => { fill(c, P); c.fillStyle = '#efd9ae'; c.fillRect(0, 850, W, 230); for (let i = 0; i < 24; i++) poly(c, [[960, 560], [960 + Math.cos((i * TAU) / 24) * 1500, 560 + Math.sin((i * TAU) / 24) * 1500], [960 + Math.cos(((i + 0.5) * TAU) / 24) * 1500, 560 + Math.sin(((i + 0.5) * TAU) / 24) * 1500]], al(O, 0.07)); c.fillStyle = '#efd9ae'; c.fillRect(0, 850, W, 230); grain(c, 16000, '#7a4a20', 0.22, 2.4); };
const DR = (c: any, t: number) => {
  const S = 1680, mv = t * S, Yp = 636; // 12 corak x 140
  const roll = (x: number, y: number, R: number, h: string, rot: number, pat: boolean) => { circ(c, x + 10, y + 12, R, al(K, 0.18)); circ(c, x, y, R, h, K, 8); at(c, x, y, rot, 1, () => { if (pat) for (let i = 0; i < 6; i++) at(c, Math.cos((i * TAU) / 6) * (R - 44), Math.sin((i * TAU) / 6) * (R - 44), (i * TAU) / 6 + Math.PI / 2, 0.62, () => mk(c, i, P, K)); else for (let i = 0; i < 8; i++) line(c, [[Math.cos((i * TAU) / 8) * R * 0.45, Math.sin((i * TAU) / 8) * R * 0.45], [Math.cos((i * TAU) / 8) * R * 0.85, Math.sin((i * TAU) / 8) * R * 0.85]], K, 8); circ(c, 0, 0, R * 0.28, P, K, 7); circ(c, 0, 0, R * 0.08, K); }); };
  const th = TAU * t * 2; rr(c, 470, 250, 980, 60, 12, B, K, 8); for (const x of [520, 1340]) rr(c, x, 250, 60, 600, 8, B, K, 8);
  // kertas: dari gulungan kiri, bawah silinder, keluar kanan
  line(c, [[250, 590], [560, Yp], [W + 40, Yp]], K, 30); line(c, [[250, 590], [560, Yp], [W + 40, Yp]], '#fffaf0', 18);
  poly(c, [[560, Yp + 8], [W + 40, Yp + 8], [W + 40, Yp + 190], [700, Yp + 190]], '#fffaf0', K, 6); clip(c, () => { c.beginPath(); c.moveTo(1010, Yp); c.lineTo(W + 40, Yp); c.lineTo(W + 40, Yp + 190); c.lineTo(1010, Yp + 190); c.closePath(); }, () => { for (let i = -2; i < 9; i++) { const k = ((i % 6) + 6) % 6, x = 1000 + i * 140 + (mv % 840); for (const o of [0, -840]) at(c, x + o, Yp + 98, 0, 1, () => mk(c, k, O, B)); } });
  roll(250, 560, 190, '#fffaf0', -th * 2, false); for (let k = 1; k < 5; k++) circ(c, 250, 560, 60 + k * 26, null, al(K, 0.35), 3);
  roll(960, 520, 168, O, th, true); roll(960, 262, 92, B, -th * 2, false); roll(790, 360, 62, '#f2b84a', th * 3, false); roll(1130, 360, 62, '#f2b84a', th * 3, false); roll(960, 790, 120, B, -th, false);
  c.beginPath(); c.arc(960, 520, 168, -Math.PI / 2, -0.1); paint(c, null, al(K, 0.0), 1); rr(c, 380, 850, 1180, 44, 8, K); rr(c, 440, 900, 90, 60, 6, K); rr(c, 1400, 900, 90, 60, 6, K);
  // roda tenaga
  at(c, 1600, 410, th, 1, () => { circ(c, 0, 0, 120, null, K, 26); circ(c, 0, 0, 120, null, O, 12); for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); rr(c, -8, 0, 16, 112, 4, K); } circ(c, 0, 0, 22, O, K, 8); }); line(c, [[960, 428], [1600, 290]], K, 7); line(c, [[960, 600], [1600, 530]], K, 7);
};
export const Z0414RotaryPress: React.FC = () => <Scene bg={BG} draw={DR} />;
