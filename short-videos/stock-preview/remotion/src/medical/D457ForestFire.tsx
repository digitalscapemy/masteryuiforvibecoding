import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Siluet berlapis: kebakaran hutan pain di rabung malam, nyalaan hidup, bara naik, asap menutup bulan. Ruang teks langit. */
type Tr = {x: number; h: number; w: number; p: number; b: boolean};
const row = (sd: number, n: number, h0: number, h1: number): Tr[] => { const r = mulberry32(sd); return Array.from({length: n}, (_, i) => ({x: ((i + r() * 0.8) / n) * (W + 160) - 80, h: h0 + r() * (h1 - h0), w: 0.26 + r() * 0.1, p: r(), b: r() > 0.72})); };
const pine = (h: number, w: number, bare: boolean) => { if (bare) return `M-${h * 0.018} 0L-2 ${-h}L2 ${-h}L${h * 0.018} 0ZM0 ${-h * 0.4}L${h * 0.12} ${-h * 0.56}L${h * 0.02} ${-h * 0.44}ZM0 ${-h * 0.55}L${-h * 0.13} ${-h * 0.7}L${-h * 0.01} ${-h * 0.6}ZM0 ${-h * 0.7}L${h * 0.09} ${-h * 0.82}L${h * 0.01} ${-h * 0.74}Z`; let d = `M-${h * 0.02} 0V${-h * 0.14}`, L = '', R = ''; const n = 7; for (let i = 0; i < n; i++) { const y = -h * (0.12 + (i / n) * 0.8), y2 = -h * (0.12 + ((i + 1) / n) * 0.8), q = h * w * (1 - i / n), qi = h * w * (1 - (i + 1) / n) * 0.45; L += `L${-q} ${y}L${-qi} ${y2}`; R = `L${qi} ${y2}L${q} ${y}` + R; } d += L + `L0 ${-h}` + R + `L${h * 0.02} ${-h * 0.14}V0Z`; return d.replace(/(\d+\.\d)\d+/g, '$1'); };
const hy = (x: number, y: number, a: number, k: number, p: number) => y - a * Math.sin(TAU * (k * x / W + p)) - a * 0.4 * Math.sin(TAU * (k * 2.3 * x / W + p * 2));
const ridge = (y: number, a: number, k: number, p: number) => { let d = `M0 ${H}`; for (let x = 0; x <= W; x += 20) d += `L${x} ${hy(x, y, a, k, p).toFixed(1)}`; return d + `L${W} ${H}Z`; };
const A = row(3, 56, 70, 130), B = row(7, 38, 130, 240), C = row(11, 21, 260, 440);
const FL = (sd: number, n: number, s0: number, s1: number) => { const r = mulberry32(sd); return Array.from({length: n}, () => ({x: r() * W, s: s0 + r() * (s1 - s0), p: r(), k: 3 + Math.floor(r() * 4)})); }, F1 = FL(21, 54, 40, 110), F2 = FL(31, 40, 80, 200);
const flame = (s: number, a: number, h: number) => `M${-s * 0.34} 0C${-s * 0.5} ${-h * 0.3} ${-s * 0.1 + a * 0.3} ${-h * 0.5} ${a} ${-h}C${s * 0.12 + a * 0.3} ${-h * 0.56} ${s * 0.52} ${-h * 0.3} ${s * 0.34} 0Z`;
const EMB = (() => { const r = mulberry32(44); return Array.from({length: 130}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 3), r: 1.4 + r() * 3.6, a: r(), d: 20 + r() * 70})); })(), SMK = (() => { const r = mulberry32(51); return Array.from({length: 26}, () => ({x: r() * W, p: r(), s: 120 + r() * 200, a: r()})); })();
export const D457ForestFire: React.FC = () => {
  const t = useT();
  const Fl = ({a, y, am, k, p, c}: {a: typeof F1; y: number; am: number; k: number; p: number; c: [string, string, string]}) => <g>{a.map((f, i) => { const h = f.s * (1.5 + 0.45 * wave(t, f.k, f.p) + 0.2 * wave(t, f.k * 2 + 1, f.p)), s = wave(t, f.k, f.p + 0.3) * f.s * 0.22, yy = hy(f.x, y, am, k, p) + 14; return <g key={i} transform={`translate(${f.x} ${yy})`}><path d={flame(f.s, s, h)} fill={c[0]} /><path d={flame(f.s * 0.64, s * 0.6, h * 0.66)} fill={c[1]} /><path d={flame(f.s * 0.34, s * 0.4, h * 0.36)} fill={c[2]} /></g>; })}</g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#160a18" /><stop offset="0.34" stopColor="#4a1518" /><stop offset="0.58" stopColor="#b5381a" /><stop offset="0.76" stopColor="#ff8a2a" /><stop offset="1" stopColor="#ffc04a" /></linearGradient><radialGradient id="sm"><stop offset="0" stopColor="#1c0d14" stopOpacity="0.75" /><stop offset="1" stopColor="#1c0d14" stopOpacity="0" /></radialGradient><radialGradient id="sm2"><stop offset="0" stopColor="#7a2f1e" stopOpacity="0.5" /><stop offset="1" stopColor="#7a2f1e" stopOpacity="0" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffd05a" stopOpacity="0.8" /><stop offset="1" stopColor="#ff7a1f" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={1470} cy={250} r={86} fill="#e8602a" /><circle cx={1470} cy={250} r={86} fill="#ffb067" opacity={0.35} /><circle cx={1444} cy={232} r={15} fill="#b5381a" opacity={0.4} /><circle cx={1500} cy={278} r={22} fill="#b5381a" opacity={0.35} />
      {SMK.map((s, i) => { const u = (s.p + t) % 1, r = s.s * (0.5 + u); return <ellipse key={i} cx={s.x + u * 260 + wave(t, 1, s.a) * 40 - 130} cy={720 - u * 700} rx={r * 1.5} ry={r * 0.8} fill={i % 3 ? 'url(#sm)' : 'url(#sm2)'} opacity={Math.sin(Math.PI * u)} />; })}
      {[[320, 640, 420], [1040, 640, 520], [1660, 600, 460]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="url(#gl)" opacity={0.66 + 0.2 * wave(t, 4, i * 0.3)} />)}
      <path d={ridge(640, 40, 1.4, 0.1)} fill="#7a2413" />{A.map((q, i) => <path key={i} transform={`translate(${q.x} ${hy(q.x, 640, 40, 1.4, 0.1) + 6})`} d={pine(q.h, q.w, q.b)} fill="#7a2413" />)}
      <Fl a={F1} y={730} am={46} k={1.2} p={0.55} c={['#ff6a1a', '#ffa62b', '#ffe07a']} />
      <path d={ridge(742, 46, 1.2, 0.55)} fill="#43130f" />{B.map((q, i) => <path key={i} transform={`translate(${q.x} ${hy(q.x, 742, 46, 1.2, 0.55) + 10}) rotate(${wave(t, 2, q.p) * 0.9})`} d={pine(q.h, q.w, q.b)} fill="#43130f" />)}
      <Fl a={F2} y={880} am={34} k={1} p={0.2} c={['#ff4f12', '#ff941f', '#fff0a8']} />
      <path d={ridge(900, 34, 1, 0.2)} fill="#12070c" />{C.map((q, i) => <g key={i} transform={`translate(${q.x} ${hy(q.x, 900, 34, 1, 0.2) + 16}) rotate(${wave(t, 2, q.p) * 0.8})`}><path d={pine(q.h, q.w, q.b)} fill="#ff7a1f" transform="translate(-4 0)" opacity={0.7} /><path d={pine(q.h, q.w, q.b)} fill="#12070c" /></g>)}
      {EMB.map((e, i) => { const u = (e.p + t * e.k) % 1; return <circle key={i} cx={e.x + wave(t, e.k, e.a) * e.d + u * 120 - 60} cy={960 - u * 960} r={e.r * (1 - u * 0.5)} fill={i % 3 ? '#ffb347' : '#fff0a8'} opacity={Math.min(1, u * 10) * (1 - u) ** 0.7 * (0.7 + 0.3 * wave(t, 8, e.a))} />; })}
    </svg></AbsoluteFill>
  );
};
