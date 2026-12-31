import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neon biologi: akar tiga pokok dan jaringan mikoriza; denyut gula turun (magenta), nutrien naik (cyan). */
type B = {d: string; w: number; dep: number; x: number; y: number; len: number};
const roots = (() => { const r = mulberry32(64), out: B[] = [], tips: {x: number; y: number}[] = [];
  const grow = (x: number, y: number, a: number, len: number, w: number, dep: number) => { let d = `M${x.toFixed(1)} ${y.toFixed(1)}`, px = x, py = y, an = a; const n = 5; for (let i = 0; i < n; i++) { an += (r() - 0.5) * 0.55 + (Math.PI / 2 - an) * 0.09; const nx = px + Math.cos(an) * len / n, ny = py + Math.sin(an) * len / n, mx = (px + nx) / 2 + (r() - 0.5) * 16, my = (py + ny) / 2 + (r() - 0.5) * 16; d += `Q${mx.toFixed(1)} ${my.toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`; px = nx; py = ny;
      if (dep < 2 && i > 0 && i < n - 1 && r() < 0.42) grow(px, py, an + (r() > 0.5 ? 1 : -1) * (0.5 + r() * 0.5), len * (0.45 + r() * 0.22), w * 0.55, dep + 1); }
    out.push({d, w, dep, x, y, len}); if (dep < 3) { grow(px, py, an + 0.4, len * 0.55, w * 0.55, dep + 1); grow(px, py, an - 0.4, len * 0.55, w * 0.55, dep + 1); } else tips.push({x: px, y: py}); };
  for (const [x, s] of [[1330, 1.12], [600, 0.72], [1790, 0.6]] as const) for (const a of [0.42, 0.98, 1.57, 2.13, 2.7]) grow(x + (a - 1.57) * -26 * s, 262, a, 330 * s * (0.86 + r() * 0.3), 21 * s, 0);
  return {out, tips: tips.filter((p) => p.x > -40 && p.x < W + 40 && p.y < H + 60)}; })();
/** Hifa: sambung hujung akar ke nod rawak berhampiran. */
const NET = (() => { const r = mulberry32(102), n = [...roots.tips.filter((q, i) => q.y > 330 && i % 2 === 0)]; for (let i = 0; i < 130; i++) n.push({x: r() * W, y: 420 + r() * 640}); const e: {d: string; k: number; p: number; c: number}[] = [];
  n.forEach((a, i) => { const near = n.map((b, j) => ({j, q: Math.hypot(a.x - b.x, a.y - b.y)})).filter((o) => o.j > i && o.q < 190 && o.q > 20).sort((x, y) => x.q - y.q).slice(0, 2); for (const o of near) { const b = n[o.j], mx = (a.x + b.x) / 2 + (r() - 0.5) * 60, my = (a.y + b.y) / 2 + (r() - 0.5) * 60; e.push({d: `M${a.x.toFixed(0)} ${a.y.toFixed(0)}Q${mx.toFixed(0)} ${my.toFixed(0)} ${b.x.toFixed(0)} ${b.y.toFixed(0)}`, k: 2 + Math.floor(r() * 3), p: r(), c: Math.floor(r() * 3)}); } });
  return {n: n.map((p) => ({...p, p: r(), s: 2.5 + r() * 5})), e}; })();
const CY = '#3df5ff', MG = '#ff4fd8', LM = '#b6ff5a';

export const F021RootNetwork: React.FC = () => {
  const t = useT();
  const sk = [...roots.out].sort((a, b) => a.w - b.w);
  return (
    <AbsoluteFill style={{background: '#060a1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f21b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#10214a" /><stop offset="0.3" stopColor="#0b1233" /><stop offset="1" stopColor="#05060f" /></linearGradient>
          <radialGradient id="f21g"><stop offset="0" stopColor="#2f6bff" stopOpacity="0.5" /><stop offset="1" stopColor="#2f6bff" stopOpacity="0" /></radialGradient>
          <radialGradient id="f21m"><stop offset="0" stopColor={MG} stopOpacity="0.4" /><stop offset="1" stopColor={MG} stopOpacity="0" /></radialGradient>
          <radialGradient id="f21c"><stop offset="0" stopColor="#fff" /><stop offset="0.22" stopColor={CY} stopOpacity="0.9" /><stop offset="1" stopColor={CY} stopOpacity="0" /></radialGradient>
          <linearGradient id="f21cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9be9" /><stop offset="1" stopColor="#8a2bd0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f21b)" />
        <ellipse cx={1330} cy={520} rx={720} ry={520} fill="url(#f21g)" opacity={0.75 + 0.15 * wave(t, 2)} /><ellipse cx={520} cy={880} rx={560} ry={320} fill="url(#f21m)" opacity={0.5 + 0.2 * wave(t, 1, 0.3)} />
        {/* lapisan tanah */}
        {[400, 610, 840].map((y, i) => <path key={y} d={`M0 ${y}C400 ${y - 50} 700 ${y + 60} 1100 ${y - 10}C1500 ${y - 60} 1700 ${y + 30} 1920 ${y - 10}`} stroke="#3a58b8" strokeWidth={2.500} fill="none" opacity={0.35 - i * 0.07} strokeDasharray="4 16" strokeLinecap="round" />)}
        {/* hifa */}
        <g fill="none" strokeLinecap="round">{NET.e.map((e, i) => { const c = [CY, LM, MG][e.c]; return <g key={i}><path d={e.d} stroke={c} strokeWidth={6} opacity={0.08} /><path d={e.d} stroke={c} strokeWidth={1.800} opacity={0.42} /><path d={e.d} stroke={c} strokeWidth={11} opacity={0.3} pathLength={100} strokeDasharray="7 93" strokeDashoffset={-100 * (e.k * t + e.p)} /><path d={e.d} stroke="#fff" strokeWidth={4} pathLength={100} strokeDasharray="5 95" strokeDashoffset={-100 * (e.k * t + e.p) - 1} /></g>; })}</g>
        {NET.n.map((n, i) => { const k = 0.55 + 0.45 * wave(t, 2, n.p); return <circle key={i} cx={n.x} cy={n.y} r={n.s * (2.4 + 1.8 * k)} fill="url(#f21c)" opacity={0.4 + 0.5 * k} />; })}
        {/* akar */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {sk.map((b, i) => <path key={'g' + i} d={b.d} stroke="#3b8dff" strokeWidth={b.w * 2.6 + 12} opacity={0.1} />)}
          {sk.map((b, i) => <g key={i}><path d={b.d} stroke="#1c3f9e" strokeWidth={b.w + 5} /><path d={b.d} stroke="#5fb4ff" strokeWidth={b.w + 1} opacity={0.75} /><path d={b.d} stroke="#0d1f5c" strokeWidth={Math.max(0.5, b.w - 3)} /></g>)}
          {sk.map((b, i) => { const L = b.len, k = Math.max(1, Math.round(900 / L)), ph = b.dep * 0.37 + b.x / 900; return <g key={'p' + i}><path d={b.d} stroke={i % 3 ? CY : LM} strokeWidth={Math.max(3, b.w * 0.5)} pathLength={100} strokeDasharray="10 90" strokeDashoffset={100 * (k * t + ph)} opacity={0.95} /><path d={b.d} stroke={MG} strokeWidth={Math.max(2.500, b.w * 0.34)} pathLength={100} strokeDasharray="7 93" strokeDashoffset={-100 * (k * t + ph + 0.5)} opacity={0.95} /></g>; })}
        </g>
        {/* permukaan tanah + batang + cendawan */}
        <path d="M0 262C300 240 520 274 800 256C1100 238 1500 270 1920 250V286C1500 300 1100 272 800 290C520 306 300 274 0 296Z" fill="#132a63" /><path d="M0 262C300 240 520 274 800 256C1100 238 1500 270 1920 250" stroke={LM} strokeWidth={4} fill="none" /><path d="M0 262C300 240 520 274 800 256C1100 238 1500 270 1920 250" stroke={LM} strokeWidth={22} fill="none" opacity={0.13} />
        {[[1330, 1.12], [600, 0.72], [1790, 0.6]].map(([x, s], i) => <g key={i} transform={`translate(${x} 270) scale(${s})`}><path d="M-46 10C-28 -40 -24 -140 -28 -290H28C24 -140 28 -40 46 10Z" fill="#0f2463" stroke="#5fb4ff" strokeWidth={4} />{[-12, 0, 12].map((q, k) => <path key={k} d={`M${q * 1.4} 6C${q} -80 ${q} -180 ${q * 0.8} -290`} stroke={k === 1 ? MG : CY} strokeWidth={4.500} fill="none" strokeDasharray="34 66" strokeDashoffset={(k === 1 ? -1 : 1) * 100 * 6 * t + k * 20} strokeLinecap="round" />)}</g>)}
        {[[870, 1], [930, 0.66], [810, 0.55], [1590, 0.8], [1640, 0.5], [240, 0.9], [300, 0.55]].map(([x, s], i) => <g key={i} transform={`translate(${x} 262) scale(${s * (1 + 0.03 * wave(t, 2, i * 0.2))})`}><circle cy={-60} r={110} fill="url(#f21m)" /><path d="M-9 4C-6 -20 -7 -40 -5 -56H7C8 -40 7 -20 11 4Z" fill="#d7c7ff" /><path d="M-56 -50C-54 -108 54 -108 56 -50C30 -38 -30 -38 -56 -50Z" fill="url(#f21cap)" stroke="#ffc4f3" strokeWidth={3} /><circle cx={-20} cy={-74} r={7} fill="#fff" opacity={0.85} /><circle cx={12} cy={-82} r={5} fill="#fff" opacity={0.85} /><circle cx={28} cy={-62} r={5} fill="#fff" opacity={0.7} /></g>)}
        {/* spora naik */}
        {Array.from({length: 34}, (_, i) => { const u = ((1 + (i % 2)) * t + i * 0.137) % 1; return <circle key={i} cx={(i * 337) % W + 24 * Math.sin(TAU * (u + i * 0.1))} cy={250 - 240 * u} r={2 + (i % 3)} fill={i % 2 ? '#ffb5f0' : '#b8fbff'} opacity={0.75 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
