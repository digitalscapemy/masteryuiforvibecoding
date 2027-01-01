import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** tembikar di roda berubah bentuk makin halus; tanah liat berpusing. Teknik: 3D canvas. */
const PRF = [[1.1, 1.16, 1.06, 1.0, 0.92, 0.9, 0.86, 0.94], [0.9, 1.1, 1.34, 1.38, 1.2, 0.86, 0.72, 0.98], [0.86, 1.3, 1.62, 1.5, 1.06, 0.6, 0.5, 0.84], [0.62, 0.8, 1.22, 1.62, 1.56, 0.96, 0.46, 0.8]];
const BG = (c: any) => { fill(c, rad(c, 820, 420, 1300, '#8f857c', [0.55, '#5f564f'], '#2a2522')); for (let i = 0; i < 3; i++) { const y = 210 + i * 190; rr(c, 1300, y, 640, 18, 3, '#3a302a'); for (let k = 0; k < 4; k++) { const x = 1390 + k * 150, h = 70 + ((k * 37 + i * 53) % 60), w = 30 + ((k * 23 + i * 31) % 22); path(c, `M${x - w * 0.6} ${y} Q${x - w * 1.3} ${y - h * 0.55} ${x - w * 0.5} ${y - h * 0.8} L${x - w * 0.55} ${y - h} L${x + w * 0.55} ${y - h} L${x + w * 0.5} ${y - h * 0.8} Q${x + w * 1.3} ${y - h * 0.55} ${x + w * 0.6} ${y}Z`, lin(c, x - w, 0, x + w, 0, ['#a8735a', '#8a9a94', '#b89a72'][(k + i) % 3], '#3a2a24')); } } c.fillStyle = rad(c, 760, 300, 900, al('#ffe0b0', 0.3), al('#ffe0b0', 0)); c.fillRect(0, 0, W, H); sh(c, 720, 990, 620, 90, 0.7); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .62);
  const q = fr(t) * 4, k = Math.floor(q), e = ss(0.15, 0.85, q - k), X = 720, Y = 850, Hh = lerp([300, 400, 470, 560][k % 4], [300, 400, 470, 560][(k + 1) % 4], e), sq = k === 3 ? 1 : 0, rough = [26, 14, 6, 1.5], rg = lerp(rough[k], rough[(k + 1) % 4], e), R = (u: number) => { const a = clamp(u, 0, 0.9999) * 7, i = Math.floor(a), f = a - i, s = f * f * (3 - 2 * f), g = (P: number[]) => lerp(P[i], P[i + 1], s); return 138 * lerp(g(PRF[k]), g(PRF[(k + 1) % 4]), e) * (1 - 0.2 * sq * Math.sin(e * Math.PI) * u); }, rot = TAU * t * 8;
  ell(c, X, Y + 70, 400, 90, 0, '#2a2320'); ell(c, X, Y + 46, 400, 90, 0, lin(c, X - 400, 0, X + 400, 0, '#4a403a', '#a8988a', '#5a4e46', '#2a2320')); ell(c, X, Y + 30, 380, 84, 0, '#6a5c52'); for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(X, Y + 30, 200 + i * 48, 44 + i * 10.6, 0, rot * 0.5 + i * 1.7, rot * 0.5 + i * 1.7 + 2); paint(c, null, al('#c8a080', 0.4), 5); }
  const M = 40, N = 42; for (let j = 0; j < M; j++) { const u0 = j / M, u1 = (j + 1) / M, y0 = Y + 24 - u0 * Hh, y1 = Y + 24 - u1 * Hh; for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI, b = ((i + 1) / N) * Math.PI, rn = (an: number, u: number) => R(u) + rg * Math.sin((an + rot) * 3 + u * 9) + rg * 0.5 * Math.sin((an + rot) * 5 - u * 14), P = (an: number, u: number, y: number) => { const r = rn(an, u); return [X - Math.cos(an) * r, y + Math.sin(an) * r * 0.2]; }; const s = Math.sin(a + 0.5), gr = 0.06 * Math.sin(u0 * 110 + rot * 0 + Math.sin((a + rot) * 1) * 1.2), L = clamp(0.24 + 0.72 * Math.max(0, Math.cos(a - 0.85)) + gr), k0 = mix(mix('#4a2418', '#c8744e', L), '#ffe0c0', Math.exp(-(((a - 0.78) / 0.16) ** 2)) * 0.42); void s; const p = [P(a, u0, y0), P(b, u0, y0), P(b, u1, y1), P(a, u1, y1)]; poly(c, p, k0, k0, 1); } } const rt = R(0.9999); ell(c, X, Y + 24 - Hh, rt, rt * 0.2, 0, lin(c, X - rt, 0, X + rt, 0, '#e0946a', '#8a4a30')); ell(c, X, Y + 26 - Hh, rt * 0.86, rt * 0.16, 0, '#2f1510');
  // dua alat pembentuk logam mengikut profil
  for (const s of [-1, 1]) { const u = 0.5 + 0.36 * Math.sin(TAU * t * 4 + (s > 0 ? 1.2 : 0)), x = X + s * (R(u) + rg + 6), y = Y + 24 - u * Hh; rr(c, s > 0 ? x + 84 : x - 116, 120, 32, 800, 6, lin(c, s > 0 ? x + 84 : x - 116, 0, s > 0 ? x + 116 : x - 84, 0, '#4a4e56', '#c4cad4', '#3a3e46')); line(c, [[x + s * 20, y], [x + s * 100, y]], '#8a929e', 18); circ(c, x + s * 100, y, 22, '#5a606a', '#d8dce4', 4); circ(c, x + s * 14, y, 24, rad(c, x + s * 14 - 8, y - 8, 34, '#ffffff', '#8a929e')); for (let i = 0; i < 6; i++) { const r = mulberry32(i + (s > 0 ? 20 : 0)), v = fr(t * 10 + r()); circ(c, x + s * v * 50, y + 10 + v * v * 120 * (0.5 + r()), 5 * (1 - v), '#c8744e'); } }
};
export const Z0523PotteryEpochs: React.FC = () => <Scene bg={BG} draw={DR} />;
