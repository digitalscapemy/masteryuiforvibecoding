import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bekas buah dan jag ditukar jadi garis tepi; bar menyapu, sebelah lukisan sebelah garis. Teknik: lukisan lawan garis. */
const sc = (c: any, real: boolean) => {
  const S = '#f4f1ea', lw = 4, E = (p: any[], f: any, cl = true) => smooth(c, p, real ? f : null, real ? null : S, lw, cl), g = (x0: number, x1: number, a: string, b: string, d: string) => lin(c, x0, 0, x1, 0, a, [0.35, b], d);
  if (real) { fill(c, lin(c, 0, 0, W, 700, '#b8a36a', '#7d6f46')); for (let i = 0; i < 500; i++) { const r = mulberry32(i + 2); ell(c, r() * W, r() * 760, 30 + r() * 90, 8 + r() * 22, -0.5, al(r() > 0.5 ? '#d8c48a' : '#5a5030', 0.12)); } c.fillStyle = lin(c, 0, 720, 0, H, '#8a4a2e', '#4a2418'); c.fillRect(0, 720, W, 360); for (let i = 0; i < 260; i++) { const r = mulberry32(i + 900); ell(c, r() * W, 730 + r() * 340, 60 + r() * 120, 4 + r() * 8, 0, al(r() > 0.5 ? '#b8683f' : '#33160e', 0.2)); } for (const [x, w] of [[560, 230], [980, 330], [1330, 120], [1500, 120]]) sh(c, x + 60, 880, w * 1.3, 40, 0.5, '#1a0a06'); } else { fill(c, '#17191f'); line(c, [[0, 720], [W, 720]], S, lw); }
  // jag
  E([[450, 420], [480, 360], [470, 300], [520, 280], [640, 280], [680, 310], [650, 370], [690, 470], [730, 640], [700, 820], [600, 880], [480, 870], [410, 800], [400, 620]], g(400, 730, '#5f7a4a', '#a8c07a', '#33472a')); if (real) { path(c, 'M690 370 Q850 380 830 540 Q810 660 722 700', null, '#4a6038', 30); path(c, 'M690 364 Q836 376 818 530', null, '#a8c07a', 8); ell(c, 500, 560, 24, 120, 0.12, al('#ffffff', 0.28)); ell(c, 575, 290, 84, 16, 0, '#2a3a20'); } else { path(c, 'M678 356 Q866 366 846 540 Q824 674 716 718 M690 394 Q820 400 806 540 Q790 640 726 672', null, S, lw); ell(c, 575, 290, 84, 16, 0, null, S, lw); }
  // buah dalam mangkuk
  const fr_ = [[900, 690, 92, '#d8502f'], [1070, 700, 96, '#e0a02f'], [985, 620, 88, '#9fae3a'], [1150, 640, 78, '#c23f35']] as any[]; fr_.forEach(([x, y, r, k]) => { circ(c, x, y, r, real ? rad(c, x - r * 0.35, y - r * 0.4, r * 1.5, mix(k, '#fff2c8', 0.6), [0.4, k], mix(k, '#2a0a10', 0.65)) : '#17191f', real ? null : S, lw); path(c, `M${x} ${y - r + 6} q6 -26 26 -36`, null, real ? '#4a3018' : S, real ? 7 : lw); if (!real) arc(c, x - r * 0.3, y - r * 0.3, r * 0.42, 3.2, 4.6, S, 2.5); });
  path(c, 'M730 720 Q980 790 1240 720 Q1210 880 1060 896 L910 896 Q760 880 730 720Z', real ? g(730, 1240, '#efe6d2', '#ffffff', '#9a8f7a') : '#17191f', real ? null : S, lw); if (real) for (let i = 0; i < 11; i++) circ(c, 776 + i * 42, 776 + Math.sin((i / 10) * Math.PI) * 22, 7, '#3f6a98'); else for (let i = 0; i < 11; i++) circ(c, 776 + i * 42, 776 + Math.sin((i / 10) * Math.PI) * 22, 7, null, S, 2.5);
  for (const [x, y, k] of [[1350, 810, '#d9b03a'], [1500, 836, '#c9a02f']] as any[]) { E([[x - 90, y], [x - 50, y - 60], [x + 40, y - 62], [x + 110, y - 6], [x + 40, y + 54], [x - 50, y + 52]], rad(c, x - 30, y - 30, 130, '#fff0a8', [0.5, k], '#7a5a14')); if (!real) arc(c, x - 20, y - 10, 34, 3.3, 4.8, S, 2.5); }
};
const BG = (c: any) => { sc(c, true); };
const DR = (c: any, t: number) => {
  const x = 960 + 760 * Math.sin(TAU * t); clip(c, () => { c.beginPath(); c.rect(x, 0, W - x + 2, H); }, () => sc(c, false)); for (let i = 0; i < 40; i++) { const r = mulberry32(i + 7), u = fr(t * 4 + r()), y = r() * H; c.fillStyle = al('#7fe8d0', 0.8 * (1 - u)); c.fillRect(x + u * 130 * (r() + 0.3), y, 3 + r() * 9, 3); } c.fillStyle = lin(c, x - 90, 0, x + 90, 0, al('#7fe8d0', 0), al('#7fe8d0', 0.3), al('#7fe8d0', 0)); c.fillRect(x - 90, 0, 180, H); rr(c, x - 7, 0, 14, H, 0, '#eafff8'); at(c, x, 980, 0, 1, () => { circ(c, 0, 0, 44, '#eafff8'); poly(c, [[-26, 0], [-10, -12], [-10, 12]], '#17191f'); poly(c, [[26, 0], [10, -12], [10, 12]], '#17191f'); });
};
export const Z0454EdgeWiper: React.FC = () => <Scene bg={BG} draw={DR} />;
