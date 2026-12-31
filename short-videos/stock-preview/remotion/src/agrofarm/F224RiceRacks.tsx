import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Latar anime dilukis: ikatan padi dijemur pada para buluh menuju gunung; awan kumulus, pepatung merah. */
const VX = 720, VY = 560;
const P = (x: number, y: number, z: number): [number, number, number] => { const k = 1 / z; return [VX + (x - 0) * k * 900, VY + (1 - y) * k * 520, k]; };
const SHEAF = (() => { const r = mulberry32(31); return Array.from({length: 40}, () => Array.from({length: 13}, () => ({a: (r() - 0.5), l: 0.86 + r() * 0.24, c: Math.floor(r() * 4), p: r()}))); })();
const GC = ['#f2c75a', '#d99a2e', '#ffe08a', '#b97a22'];
const Sheaf: React.FC<{x: number; y: number; s: number; i: number; t: number; shade: number}> = ({x, y, s, i, t, shade}) => {
  const sw = wave(t, 1, i * 0.09) * 4 + wave(t, 2, i * 0.13) * 1.6;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})`}>
      <path d="M-26 -46C-30 -20 -20 -8 -12 0H12C20 -8 30 -20 26 -46C14 -58 -14 -58 -26 -46Z" fill="#c8a24a" /><path d="M-22 -48L-10 0M-10 -52L-4 0M4 -53L3 0M16 -50L9 0" stroke="#8d6a24" strokeWidth={3} />
      <g transform={`rotate(${sw})`}>
        {SHEAF[i % 40].map((g, j) => { const ex = g.a * 190, ey = 205 * g.l; return <path key={j} d={`M${g.a * 24} 0C${g.a * 60} ${ey * 0.4} ${ex} ${ey * 0.6} ${ex * 1.06} ${ey}C${ex * 1.06 + 10} ${ey + 34} ${ex - 14} ${ey + 34} ${ex - 14} ${ey - 4}C${ex * 0.8 - 12} ${ey * 0.6} ${g.a * 40 - 10} ${ey * 0.4} ${g.a * 24 - 7} 0Z`} fill={GC[g.c]} />; })}
        {SHEAF[i % 40].slice(0, 8).map((g, j) => <path key={j} d={`M${g.a * 20} 8C${g.a * 60} 80 ${g.a * 160} 120 ${g.a * 176} ${188 * g.l}`} stroke="#fff0b0" strokeWidth={2.6} fill="none" opacity={0.75} />)}
        <path d="M0 0C-50 80 -110 130 -104 220C-60 240 -20 236 0 220Z" fill="#7a4a1a" opacity={0.2 + shade * 0.2} />
      </g>
      <rect x={-21} y={-10} width={42} height={16} rx={6} fill="#e8d9a0" stroke="#8d6a24" strokeWidth={2.4} />
    </g>
  );
};
const Rack: React.FC<{x: number; z0: number; z1: number; n: number; t: number; o: number}> = ({x, z0, z1, n, t, o}) => {
  const items = Array.from({length: n}, (_, i) => { const u = i / (n - 1), z = 1 / (1 / z1 + (1 / z0 - 1 / z1) * u); return {i, z}; });
  const posts = Array.from({length: 7}, (_, i) => z0 + (z1 - z0) * (i / 6) ** 1.4).reverse();
  const bar = (y: number, w: number) => { const a = P(x, y, z1), b = P(x, y, z0 * 0.86); return <g><path d={`M${a[0]} ${a[1] - w * a[2]}L${b[0]} ${b[1] - w * b[2]}V${b[1] + w * b[2]}L${a[0]} ${a[1] + w * a[2]}Z`} fill="#8b6b45" /><path d={`M${a[0]} ${a[1] - w * a[2]}L${b[0]} ${b[1] - w * b[2]}V${b[1] - w * 0.3 * b[2]}L${a[0]} ${a[1]}Z`} fill="#d9b98a" /></g>; };
  return (
    <g>
      {posts.map((z, i) => { const a = P(x, 1.62, z), b = P(x - 0.13, 0, z), c = P(x + 0.13, 0, z), w = 13 * a[2]; return <path key={i} d={`M${a[0] - w} ${a[1]}L${b[0] - w} ${b[1]}H${b[0] + w}L${a[0] + w} ${a[1]}ZM${a[0] - w} ${a[1]}L${c[0] - w} ${c[1]}H${c[0] + w}L${a[0] + w} ${a[1]}Z`} fill="#6d5133" />; })}
      {bar(1.45, 11)}
      {items.map((q) => { const p = P(x, 1.45, q.z); return <Sheaf key={q.i} x={p[0]} y={p[1]} s={p[2] * 1.62} i={q.i + o} t={t} shade={q.i % 2} />; })}
    </g>
  );
};
const Cloud: React.FC<{x: number; y: number; s: number; seed: number; t: number}> = ({x, y, s, seed, t}) => { const r = mulberry32(seed), b = Array.from({length: 24}, (_, i) => { const u = i / 23 * 2 - 1; return {x: u * 230, y: -Math.max(0, 1 - u * u) * 150 * (0.45 + r() * 0.6), r: 42 + (1 - Math.abs(u)) * 44 + r() * 18, p: r()}; }); return <g transform={`translate(${x + wave(t, 1, seed * 0.13) * 22} ${y}) scale(${s})`}>{b.map((c, i) => <circle key={i} cx={c.x} cy={c.y + 14} r={c.r} fill="#a9c6dd" />)}{b.map((c, i) => <circle key={i} cx={c.x - 8} cy={c.y - 6 + wave(t, 1, c.p) * 4} r={c.r * 0.92} fill="#e6f0f4" />)}{b.map((c, i) => <circle key={i} cx={c.x - 18} cy={c.y - 20 + wave(t, 1, c.p) * 4} r={c.r * 0.68} fill="#fffdf4" />)}<path d="M-300 40C-200 16 200 16 300 40C200 70 -200 70 -300 40Z" fill="#c3d8e6" /></g>; };

export const F224RiceRacks: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#5aa9e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b7cc9" /><stop offset="0.55" stopColor="#74bdea" /><stop offset="1" stopColor="#dff1ee" /></linearGradient>
          <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9c06a" /><stop offset="0.25" stopColor="#b99a45" /><stop offset="1" stopColor="#6d5a2a" /></linearGradient>
          <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f8fb5" /><stop offset="1" stopColor="#b9d6dc" /></linearGradient>
          <linearGradient id="m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f7a5c" /><stop offset="1" stopColor="#8fb57e" /></linearGradient>
        </defs>
        <rect width={W} height={600} fill="url(#sky)" />
        <Cloud x={1290} y={430} s={1.5} seed={3} t={t} /><Cloud x={300} y={480} s={0.95} seed={6} t={t} /><Cloud x={1790} y={260} s={0.6} seed={8} t={t} />
        <path d="M-20 580L150 470L260 500L420 390L560 470L690 430L880 520L1080 440L1240 500L1420 420L1600 500L1760 440L1940 530V640H-20Z" fill="url(#m1)" />
        <path d="M-20 600C140 500 300 520 440 545C620 480 760 530 900 560C1100 490 1300 510 1480 550C1660 490 1800 520 1940 540V680H-20Z" fill="url(#m2)" />
        {Array.from({length: 90}, (_, i) => { const r = mulberry32(i + 3), x = i * 22, y = 584 + r() * 8; return <ellipse key={i} cx={x} cy={y} rx={16 + r() * 12} ry={12 + r() * 16} fill={['#2f6248', '#4c8258', '#c2662e', '#d99a3a', '#3a7050'][Math.floor(r() * 5)]} />; })}
        {[[1160, 586, 1], [1246, 590, 0.8], [300, 588, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-30} y={-22} width={60} height={26} fill="#f2ead8" /><path d="M-44 -20L-20 -52H20L44 -20Z" fill="#6b5a55" /><path d="M-44 -20L-20 -52H-6L-24 -20Z" fill="#8d7a72" /></g>)}
        <rect y={592} width={W} height={H - 592} fill="url(#gr)" />
        {/* barisan tunggul jerami menuju titik lenyap */}
        {Array.from({length: 26}, (_, r) => { const z = 5.4 / (1 + r * 0.42), row = Array.from({length: 40}, (_, c) => { const x = (c - 19.5) * 0.17 + (r % 2) * 0.04; const p = P(x, 0, z); return p[0] < -40 || p[0] > W + 40 || p[1] > H + 40 ? '' : `M${p[0]} ${p[1]}l${-7 * p[2] * 5} ${-15 * p[2] * 5}M${p[0]} ${p[1]}l${1 * p[2] * 5} ${-19 * p[2] * 5}M${p[0]} ${p[1]}l${8 * p[2] * 5} ${-14 * p[2] * 5}`; }).join(''); const k = 5 / z; return <g key={r}><path d={row} stroke="#7c6327" strokeWidth={1.1 * k * 1.7} strokeLinecap="round" transform={`translate(${k * 1.4} ${k})`} /><path d={row} stroke={r % 3 ? '#ead07a' : '#a9b85a'} strokeWidth={0.9 * k * 1.3} strokeLinecap="round" /></g>; })}
        {/* bayang para */}
        {[1.02, -0.74].map((x, i) => { const a = P(x + 0.05, 0, 6), b = P(x + 0.7, 0, 6), c = P(x + 0.62, 0, 0.62), d = P(x - 0.05, 0, 0.62); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}L${d[0]} ${d[1]}Z`} fill="#3f3a30" opacity={0.34} />; })}
        <path d={`M${VX - 6} 596L${VX + 6} 596L${VX + 260} 1080H${VX - 330}Z`} fill="#cdb572" opacity={0.7} />{Array.from({length: 22}, (_, i) => { const r = mulberry32(i + 90), z = 0.95 + r() * 4, p = P((r() - 0.5) * 0.3 - 0.03, 0, z); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={20 * p[2]} ry={5 * p[2]} fill="#9a8347" opacity={0.6} />; })}
        <Rack x={-0.74} z0={0.78} z1={6} n={19} t={t} o={0} />
        <Rack x={1.02} z0={0.84} z1={6} n={21} t={t} o={13} />
        {/* pepatung */}
        {[[620, 250, 1.15, 0.1, 1], [1010, 160, 0.85, 0.45, 2], [470, 420, 0.7, 0.75, 1], [860, 380, 0.6, 0.3, 2]].map(([x, y, s, p, k], i) => { const px = x + Math.sin(TAU * (t + p)) * 150, py = y + Math.sin(TAU * (t * 2 + p)) * 40, d = Math.cos(TAU * (t + p)) > 0 ? 1 : -1, tw = Math.max(-1, Math.min(1, Math.cos(TAU * (t + p)) * 4)); const f = 0.35 + 0.65 * Math.abs(Math.sin(TAU * (t * 40 * k + p))); return <g key={i} transform={`translate(${px} ${py}) scale(${s * (Math.abs(tw) < 0.15 ? 0.15 * d : tw)} ${s}) rotate(-8)`}><path d="M-96 6C-60 -4 -20 -6 6 -6L6 6C-20 6 -60 10 -96 10Z" fill="#c8361f" /><circle cx={14} cy={0} r={13} fill="#a82a18" /><circle cx={32} cy={-1} r={10} fill="#d9472c" /><circle cx={37} cy={-4} r={5} fill="#3a1410" />{[-1, 1].map((q) => <g key={q} transform={`translate(8 -4) scale(1 ${q * f})`}><path d="M0 0C-10 -40 -34 -86 -58 -92C-66 -70 -30 -20 0 0Z" fill="#fff" opacity={0.62} stroke="#7a4a3a" strokeWidth={1.6} /><path d="M6 0C10 -44 16 -92 40 -100C56 -80 34 -24 6 0Z" fill="#fff" opacity={0.62} stroke="#7a4a3a" strokeWidth={1.6} /></g>)}</g>; })}
        {/* rumput depan */}
        {Array.from({length: 60}, (_, i) => { const r = mulberry32(i + 500), x = r() < 0.5 ? r() * 420 : 1300 + r() * 640, h = 60 + r() * 120, b = (r() - 0.5) * 70 + wave(t, 2, r()) * 12; return <path key={i} d={`M${x - 5} 1090Q${x + b * 0.2} ${1080 - h * 0.6} ${x + b} ${1080 - h}Q${x + b * 0.4 + 5} ${1080 - h * 0.5} ${x + 6} 1090Z`} fill={['#4c6b2c', '#6f8f38', '#38541f'][i % 3]} />; })}
        <rect width={W} height={H} fill="#ffdf9a" opacity={0.07} />
      </svg>
    </AbsoluteFill>
  );
};
