import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kain kait yang coraknya mengikut gelombang bunyi; jahitan berubah warna beralun. Teknik: kait. */
const PAL_ = ['#f4ead6', '#a83a2c', '#2f5a48', '#e0a83a'];
const BG = (c: any) => fill(c, '#d8cab0');
const DR = (c: any, t: number) => {
  const SX = 30, SY = 26, NX = W / SX, NY = Math.ceil(H / SY) + 1, amp = (i: number) => { const u = i / NX; return 2 + 8.5 * Math.abs(Math.sin(TAU * (u * 2 + 0.1) - TAU * t)) * (0.45 + 0.55 * Math.abs(Math.sin(TAU * (u * 3) + TAU * t * 2))) + 2.5 * Math.abs(Math.sin(TAU * u * 11 + TAU * t * 3)); }; const mid = NY / 2;
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = amp(i), d = Math.abs(j - mid + 0.5), f = ss(0, 1, a - d + 0.5), top = j < 6 || j > NY - 8, k0 = top ? (() => { const q = j < 6 ? j : NY - 2 - j, m = i % 8; return q === 0 || q === 5 ? PAL_[2] : Math.abs(m - 3.5) + Math.abs(q - 2.5) < 2.6 ? PAL_[1] : q === 2 && m === 7 ? PAL_[3] : PAL_[0]; })() : PAL_[0]; let k = f > 0 && !top ? mix(k0, d < 2 ? PAL_[3] : i % 4 === 3 ? PAL_[2] : PAL_[1], f) : k0; const r = mulberry32(j * 61 + i); k = mix(k, '#1a120c', r() * 0.08); const x = i * SX + SX / 2 + 1.5 * Math.sin(j * 0.5), y = j * SY - 6 + 2.4 * Math.sin(TAU * t + i * 0.22 + j * 0.1); const dk = mix(k, '#1a120c', 0.42); for (const s of [-1, 1]) { at(c, x + s * 7, y, s * -0.46, 1, () => { ell(c, 0, 2.5, 7.6, 16.5, 0, dk); ell(c, 0, 0, 7, 15.5, 0, k); ell(c, -s * 1.5, -3, 2.6, 9.5, 0, mix(k, '#ffffff', 0.26)); }); } }
  c.fillStyle = lin(c, 0, 0, W, H, al('#fff6e0', 0.14), [0.5, al('#000000', 0)], al('#1a0c04', 0.28)); c.fillRect(0, 0, W, H);
};
export const Z0495KnittedSound: React.FC = () => <Scene bg={BG} draw={DR} />;
