import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const gear = (x: number, y: number, n: number, R: number, d: number, a = 0) => Array.from({length: n * 4}, (_, i) => { const u = a + ((Math.floor(i / 4) + [0, 0.2, 0.5, 0.7][i % 4]) * TAU) / n, r = i % 4 === 1 || i % 4 === 2 ? R : R - d; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** roset alat kerja dalam kaca warna; roset berputar perlahan, cahaya beralih. Teknik: kaca warna. */
const LD = '#14121a', SG = ['#c8202f', '#1f8a4a', '#1f4fb0', '#e8b02a'];
const BG = (c: any) => { fill(c, '#0e0c12'); const r = mulberry32(4); for (let y = -1; y < 12; y++) for (let x = -1; x < 20; x++) { const X = x * 104 + (y % 2) * 52, Y = y * 96, k = ['#2a4a8a', '#3a6ab0', '#23407a', '#5a8ac0', '#2f5a90'][Math.floor(r() * 5)]; poly(c, [[X, Y], [X + 52, Y - 30 + 0], [X + 104, Y], [X + 104, Y + 66], [X + 52, Y + 96], [X, Y + 66]], lin(c, X, Y - 30, X + 100, Y + 96, mix(k, '#ffffff', 0.18), mix(k, '#08102a', 0.4)), LD, 9); } };
const DR = (c: any, t: number) => {
  const X = 960, Y = 540, gl = (pts: any[], k: string, cx: number, cy: number) => poly(c, pts, rad(c, cx, cy, 190, mix(k, '#ffffff', 0.42), [0.6, k], mix(k, '#08040c', 0.35)), LD, 9), lt = (a: number) => 0.5 + 0.5 * Math.cos(a - TAU * t * 2); circ(c, X, Y, 506, LD); at(c, X, Y, (TAU / 2) * t, 1, () => {
    for (let i = 0; i < 32; i++) { const a = (i / 32) * TAU, b = ((i + 1) / 32) * TAU, k = SG[i % 4], L = lt(a + (TAU / 2) * t); gl([[Math.cos(a) * 430, Math.sin(a) * 430], [Math.cos(a) * 494, Math.sin(a) * 494], [Math.cos(b) * 494, Math.sin(b) * 494], [Math.cos(b) * 430, Math.sin(b) * 430]], mix(k, '#fff4d0', 0.35 * L), Math.cos((a + b) / 2) * 462, Math.sin((a + b) / 2) * 462); }
    for (let i = 0; i < 8; i++) at(c, 0, 0, (i / 8) * TAU, 1, () => { const L = lt((i / 8) * TAU + (TAU / 2) * t), k = [SG[2], SG[0]][i % 2], bgk = mix(k, '#fff0d0', 0.3 * L), w = Math.PI / 8; const arcp = (r: number, a: number, b: number) => Array.from({length: 7}, (_, m) => [Math.cos(lerp(a, b, m / 6)) * r, Math.sin(lerp(a, b, m / 6)) * r]); gl([...arcp(130, -w, w), ...arcp(424, w, -w)], bgk, 300, 0); const T = i % 4, g = mix(SG[3], '#fff8e0', 0.45 * L), G2 = mix('#e8f0f4', '#ffffff', L), gr = mix(SG[1], '#e0ffd8', 0.35 * L), P = (p: any[], h: string) => { const q = rad(c, 290, 0, 170, mix(h, '#ffffff', 0.5), h); poly(c, p, q, LD, 8); }; if (T === 0) { P([[170, -13], [300, -13], [300, 13], [170, 13]], g); P([[300, -56], [388, -44], [388, 14], [300, 28]], G2); } else if (T === 1) { P([[176, -15], [330, -15], [330, 15], [176, 15]], G2); P([[330, -15], [352, -46], [396, -40], [372, -12], [372, 12], [396, 40], [352, 46], [330, 15]], gr); } else if (T === 2) { P([[170, -24], [250, -24], [250, 24], [170, 24]], g); P([[250, -8], [372, -8], [396, 0], [372, 8], [250, 8]], G2); } else { const gg = gear(290, 0, 8, 74, 20); poly(c, gg, rad(c, 290, 0, 90, mix(gr, '#ffffff', 0.5), gr), LD, 8); circ(c, 290, 0, 27, g, LD, 8); } });
    for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU, b = ((i - 0.5) / 8) * TAU; gl([[0, 0], [Math.cos(a) * 126, Math.sin(a) * 126], [Math.cos(b) * 126, Math.sin(b) * 126]], mix(i % 2 ? SG[3] : SG[1], '#fff8d8', 0.4 * lt((i / 8) * TAU + (TAU / 2) * t)), Math.cos((i / 8) * TAU) * 74, Math.sin((i / 8) * TAU) * 74); } circ(c, 0, 0, 44, rad(c, -8, -10, 50, '#fff8d8', SG[3]), LD, 9); }); const a = TAU * t * 2; for (let k = 0; k < 3; k++) { const d = [0, -0.35, 0.35][k]; poly(c, [[X, Y], [X + Math.cos(a + d - 0.1) * 500, Y + Math.sin(a + d - 0.1) * 500], [X + Math.cos(a + d + 0.1) * 500, Y + Math.sin(a + d + 0.1) * 500]], al('#fff8e0', 0.09)); } glow(c, X + Math.cos(a) * 320, Y + Math.sin(a) * 320, 300, '#fff4d0', 0.42);
};
export const Z0587GlassToolRosette: React.FC = () => <Scene bg={BG} draw={DR} />;
