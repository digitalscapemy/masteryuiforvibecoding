import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** populasi bentuk bermutasi setiap generasi; bentuk berubah beransur. Teknik: generatif geometri. */
const PL = ['#1f5a4a', '#6a4ac0', '#16181c', '#3fa880', '#a890e8'];
const gene = (i: number, g: number) => { const r = mulberry32(i * 97 + (g % 4) * 1013 + 11); const b = mulberry32((g % 4) * 7 + 3); return {n: r() > 0.5 ? 3 + Math.floor(r() * 6) : 3 + Math.floor(b() * 5), a: 0.28 + b() * 0.4 + (r() - 0.5) * 0.24, tw: (b() - 0.5) * 1.6 + (r() - 0.5) * 0.7, h: 0.18 + b() * 0.24 + (r() - 0.5) * 0.1, k: Math.floor(r() * 5), m: 1 + Math.floor(b() * 3), p: r()}; };
const BG = (c: any) => { fill(c, '#f6f1e4'); c.fillStyle = '#16181c'; c.fillRect(0, 0, 330, H); };
const DR = (c: any, t: number) => {
  const NX = 8, NY = 6, CX = 198, CY = 180, q = fr(t) * 4, g = Math.floor(q); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const id = j * NX + i, d = (i + j) / 13, e = ss(0.45 + d * 0.3, 0.68 + d * 0.3, q - g), A = gene(id, g), B = gene(id, g + 1), x = 330 + i * CX + CX / 2 + 2, y = j * CY + CY / 2, sA = A.p > 0.8 ? 1 - e : 0, sB = B.p > 0.8 ? e : 0, sel = sA + sB, pu = sA * pulse(q - g, 0.3, 0.1); const pts: any[] = []; const R = 62 * (1 + 0.12 * pu) * (1 - 0.25 * Math.sin(e * Math.PI)); for (let m = 0; m < 90; m++) { const a = (m / 90) * TAU, f = (G: any) => (1 - G.a * 0.5) + G.a * 0.5 * Math.cos(G.n * a), r = lerp(f(A), f(B), e) * R, tw = lerp(A.tw, B.tw, e) * (r / 62) + TAU * t; pts.push([x + Math.cos(a + tw) * r, y + Math.sin(a + tw) * r]); } if (sel > 0) { c.fillStyle = al('#3fa880', 0.16 * sel + 0.22 * pu); c.fillRect(x - CX / 2 + 8, y - CY / 2 + 8, CX - 16, CY - 16); } const k = mix(PL[A.k], PL[B.k], e); poly(c, pts, k); const hh = lerp(A.h, B.h, e) * 62; circ(c, x, y, hh, '#f6f1e4'); const mm = e < 0.5 ? A.m : B.m; for (let s = 0; s < mm; s++) { const a = (s / mm) * TAU - TAU * t * 2; circ(c, x + Math.cos(a) * hh * 0.5, y + Math.sin(a) * hh * 0.5, hh * 0.26 * Math.abs(1 - 2 * e * (e < 1 ? 1 : 0)) + 1, k); } if (e > 0 && e < 1) circ(c, x, y, 40 + e * 50, null, al(k, 0.5 * (1 - e)), 3); }
  // bar kiri: pokok generasi
  for (let k = 0; k < 4; k++) { const y = 210 + k * 220, f0 = q - g, on = k === g, f = on ? f0 : 0, oa = on ? ss(0, 0.06, f0) * ss(1, 0.92, f0) : 0; circ(c, 165, y, 62, mix('#2a2e36', '#3fa880', oa)); const G = gene(0, k), p: any[] = []; for (let m = 0; m < 72; m++) { const a = (m / 72) * TAU, r = ((1 - G.a * 0.5) + G.a * 0.5 * Math.cos(G.n * a)) * 40; p.push([165 + Math.cos(a + G.tw + TAU * t) * r, y + Math.sin(a + G.tw + TAU * t) * r]); } poly(c, p, mix('#5a606c', '#f6f1e4', oa)); if (k < 3) { line(c, [[165, y + 66], [165, y + 154]], '#2a2e36', 9); if (on) line(c, [[165, y + 66], [165, y + 66 + 88 * f]], al('#a890e8', oa), 9); } if (on) { c.beginPath(); c.arc(165, y, 76, -Math.PI / 2, -Math.PI / 2 + TAU * f); paint(c, null, al('#a890e8', oa), 9); } }
};
export const Z0512MutationGrid: React.FC = () => <Scene bg={BG} draw={DR} />;
