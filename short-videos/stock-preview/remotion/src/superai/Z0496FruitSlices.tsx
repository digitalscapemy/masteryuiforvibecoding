import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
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
const R3 = (p: any, ry: number, rx = 0) => { const a = Math.cos(ry), b = Math.sin(ry), x = p[0] * a + p[2] * b, z = -p[0] * b + p[2] * a, e = Math.cos(rx), g = Math.sin(rx); return [x, p[1] * e - z * g, p[1] * g + z * e]; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** delima diimbas hirisan demi hirisan; satah imbasan turun, hirisan terpapar. Teknik: volumetrik. */
const BG = (c: any) => { fill(c, rad(c, 820, 520, 1250, '#152430', [0.6, '#0a1118'], '#030507')); };
const SL = 26, arils = Array.from({length: SL}, (_, s) => { const r = mulberry32(s + 5), h = (s + 0.5) / SL * 2 - 1, R = Math.sqrt(Math.max(0, 1 - h * h)), o: any[] = []; for (let k = 0; k < 6; k++) for (let i = 0; i < 26; i++) { const a = ((k + 0.12 + r() * 0.76) / 6) * TAU, d = Math.sqrt(0.06 + r() * 0.72) * R * 0.92; if (d < 0.1) continue; o.push([Math.cos(a) * d, Math.sin(a) * d, 0.032 + r() * 0.022, r()]); } return {h, R, o}; });
const slice = (c: any, P: (x: number, z: number) => any, k: number, R: number, o: any[], sc: number, a: number, edge: boolean) => { const ring = (q: number) => Array.from({length: 48}, (_, i) => P(Math.cos((i / 48) * TAU) * R * q, Math.sin((i / 48) * TAU) * R * q)); poly(c, ring(1), al('#c8283f', 0.55 * a), al('#ff6a7a', a * (edge ? 1 : 0.35)), edge ? 4 : 1.5); poly(c, ring(0.93), al('#f8e4c0', 0.5 * a)); if (R > 0.2) { o.forEach(([x, z, s, v]: any) => { const p = P(x, z); ell(c, p[0], p[1], s * sc, s * sc * k, 0, al(mix('#d8143a', '#ff5a78', v), a)); ell(c, p[0] - s * sc * 0.25, p[1] - s * sc * k * 0.3, s * sc * 0.25, s * sc * 0.2 * k, 0, al('#ffffff', 0.5 * a)); }); for (let i = 0; i < 6; i++) line(c, [P(0, 0), P(Math.cos((i / 6) * TAU) * R * 0.94, Math.sin((i / 6) * TAU) * R * 0.94)], al('#f8e4c0', 0.75 * a), 5); } };
const DR = (c: any, t: number) => {
  const X = 590, Y = 540, S = 330, q = (0.5 - 0.5 * Math.cos(TAU * (t + 0.28))) * (SL - 1), cur = Math.round(SL - 1 - q); const PP = (h: number) => (x: number, z: number) => { const p = R3([x, h, z], TAU * t * 1, -0.5), k = 5 / (5 + p[2]); return [X + p[0] * S * k, Y - p[1] * S * k]; };
  arils.forEach(({h, R, o}, s) => { const act = s === cur, below = s < cur; if (below) slice(c, PP(h), 0.5, R, act ? o : s === cur - 1 ? o : [], S, s % 2 ? 0.5 : 0.62, false); else if (act) slice(c, PP(h), 0.5, R, o, S, 1, true); else { const ring = Array.from({length: 48}, (_, i) => PP(h)(Math.cos((i / 48) * TAU) * R, Math.sin((i / 48) * TAU) * R)); poly(c, ring, null, al('#3fd8f0', 0.3), 1.8); } });
  const sl = arils[cur], hy = PP(sl.h); const fr_ = [[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]].map(([x, z]) => { const p = R3([x, sl.h, z], 0.0, -0.5), k = 5 / (5 + p[2]); return [X + p[0] * S * k, Y - p[1] * S * k]; }); poly(c, fr_, al('#3fe0ff', 0.08), '#3fe0ff', 4); for (const p of fr_) circ(c, p[0], p[1], 8, '#eaffff'); void hy; for (let i = 0; i < 5; i++) path(c, `M${X - 24 + i * 12} ${Y - S * 0.96} L${X - 40 + i * 20} ${Y - S * 1.16}`, null, al('#3fd8f0', 0.5), 4);
  // panel: hirisan diratakan
  rr(c, 1180, 190, 620, 620, 20, al('#0a1820', 0.9), al('#3fe0ff', 0.7), 3); slice(c, (x, z) => [1490 + x * 270, 500 + z * 270], 1, sl.R, sl.o, 270, 1, true); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) line(c, [[1490 + a * 290, 500 + b * 250], [1490 + a * 290, 500 + b * 290], [1490 + a * 250, 500 + b * 290]], '#3fe0ff', 5); for (let i = 0; i < SL; i++) { const on = i === cur; rr(c, 1180 + i * 24, 860 - (on ? 14 : 0), 16, 26 + (on ? 28 : 0) + arils[i].R * 34, 5, on ? '#ff5a78' : al('#3fe0ff', 0.25 + 0.3 * arils[i].R)); } line(c, [fr_[1], [1180, 500]], al('#3fe0ff', 0.5), 2.5);
};
export const Z0496FruitSlices: React.FC = () => <Scene bg={BG} draw={DR} />;
