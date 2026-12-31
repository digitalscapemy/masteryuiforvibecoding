import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Poster art deco: lampu sorot kubu menyapu awan dan menemui pepijat gergasi yang bersembunyi. */
const R = mulberry32(286), BX = 1010, BY = 270;
const STARS = Array.from({length: 60}, () => ({x: R() * W, y: 330 + R() * 480, s: 1 + R() * 2.4, p: R()}));
const L = [{x: 250, y: 838}, {x: 660, y: 772}, {x: 1290, y: 772}, {x: 1690, y: 838}];

const Bug: React.FC<{t: number; hot: number}> = ({t, hot}) => { const f = hot > 0.5 ? '#c8242e' : '#3a1a1e', d = '#14090b'; return <g>{[-1, 1].map((s) => [0, 1, 2].map((i) => { const k = 8 * wave(t, 6, i * 0.33 + (s > 0 ? 0.5 : 0)) * hot; return <path key={`${s}${i}`} d={`M${s * 80} ${-44 + i * 58}L${s * (184 + i * 8)} ${-92 + i * 76 + k}L${s * (238 + i * 6)} ${-30 + i * 92 + k}`} stroke={hot > 0.5 ? '#7c101a' : d} strokeWidth={17} fill="none" strokeLinejoin="bevel" />; }))}<path d="M-34 -138L-84 -206L-128 -210M34 -138L84 -206L128 -210" stroke={hot > 0.5 ? '#7c101a' : d} strokeWidth={12} fill="none" /><path d="M-62 -96L-40 -150H40L62 -96Z" fill={d} /><path d="M0 -108L92 -76L120 30L84 130L0 172L-84 130L-120 30L-92 -76Z" fill={f} /><path d="M0 -108L92 -76L120 30L84 130L0 172Z" fill="#000" opacity={0.22} /><path d="M0 -108V172M-108 -10L0 24L108 -10M-108 72L0 108L108 72" stroke={d} strokeWidth={9} fill="none" /><path d="M-52 -20L-26 -8L-52 26L-74 6ZM52 -20L74 6L52 26L26 -8Z" fill={hot > 0.5 ? '#f6e6c4' : d} />{[-22, 22].map((x) => <circle key={x} cx={x} cy={-122} r={9} fill={hot > 0.5 ? '#f6e6c4' : '#5c2a2e'} />)}</g>; };

export const Y286Searchlights: React.FC = () => {
  const t = (useT() + 0.35) % 1, cx = BX + 26 * wave(t, 1, 0.2), cy = BY + 12 * wave(t, 1), tw = (k: number, p: number) => wave(t, k, p);
  // setiap lampu menyapu, kemudian mengunci pepijat pada t≈.25–.62
  const lock = (() => { const s = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); }; return s((t - 0.14) / 0.16) * (1 - s((t - 0.62) / 0.16)); })();
  const beam = L.map((l, i) => { const ax = l.x + (i % 2 ? -1 : 1) * 260 + 480 * tw(1, i * 0.27 + 0.1), ay = 80, X = ax + (cx - ax) * lock, Y = ay + (cy - ay) * lock, a = Math.atan2(Y - (l.y - 40), X - l.x), len = 1500; return {x: l.x, y: l.y - 40, a: (a * 180) / Math.PI, len, X, Y}; });
  const poly = (b: typeof beam[0], w: number) => { const r = (b.a * Math.PI) / 180, dx = Math.cos(r), dy = Math.sin(r), nx = -dy, ny = dx, e = b.len * w; return `M${b.x + nx * 20} ${b.y + ny * 20}L${b.x + dx * b.len + nx * e} ${b.y + dy * b.len + ny * e}L${b.x + dx * b.len - nx * e} ${b.y + dy * b.len - ny * e}L${b.x - nx * 20} ${b.y - ny * 20}Z`; };
  const cloud = (x: number, y: number, s: number, c: string, c2: string, k: number) => <g transform={`translate(${x + 26 * wave(t, 1, k)} ${y}) scale(${s})`}>{[[-250, 0, 74], [-140, -46, 104], [10, -84, 138], [160, -40, 104], [262, 2, 70]].map(([a, b, r], i) => <g key={i}><path d={`M${a - r} ${b + 60}A${r} ${r} 0 0 1 ${a + r} ${b + 60}Z`} fill={c} />{[0.78, 0.56, 0.34].map((q) => <path key={q} d={`M${a - r * q} ${b + 60}A${r * q} ${r * q} 0 0 1 ${a + r * q} ${b + 60}`} stroke={c2} strokeWidth={6} fill="none" />)}</g>)}<path d="M-330 60H336L300 82H-296Z" fill={c2} /></g>;
  const tower = (x: number, y: number, s: number, i: number) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-92 300V60L-70 40V0H70V40L92 60V300Z" fill="#17131a" /><path d="M-92 60L-70 40H70L92 60ZM-78 0H78V14H-78Z" fill="#d9a441" />{[-46, -15, 15, 46].map((q) => <path key={q} d={`M${q} 74V300`} stroke="#d9a441" strokeWidth={5} />)}<path d="M-30 0V-22H30V0Z" fill="#2c2430" /><g transform={`translate(0 -40) rotate(${beam[i].a + 90})`}><path d="M-34 30L-42 -20H42L34 30Q0 48 -34 30Z" fill="#2c2430" /><path d="M-42 -20H42V-32H-42Z" fill="#fff0c8" /><path d="M-36 4H36" stroke="#d9a441" strokeWidth={6} /></g></g>;
  return (
    <AbsoluteFill style={{background: '#100c12'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0c0a10" /><stop offset="0.6" stopColor="#2a1420" /><stop offset="1" stopColor="#7d1d24" /></linearGradient>{beam.map((b, i) => <radialGradient key={i} id={`b${i}`} gradientUnits="userSpaceOnUse" cx={b.x} cy={b.y} r={1300}><stop offset="0" stopColor="#fff0c8" stopOpacity="0.95" /><stop offset="0.6" stopColor="#f3dca6" stopOpacity="0.42" /><stop offset="1" stopColor="#f3dca6" stopOpacity="0.1" /></radialGradient>)}<clipPath id="lit">{beam.map((b, i) => <path key={i} d={poly(b, 0.13)} />)}</clipPath></defs>
        <rect width={W} height={H} fill="url(#sky)" />
        <g transform="translate(970 850)">{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${(i - 11.5) * 7.6})`} d="M-22 0L-60 -1200H60L22 0Z" fill="#b5303a" opacity={i % 2 ? 0.11 : 0.04} />)}</g>
        {STARS.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) scale(${s.s * (0.8 + 0.3 * wave(t, 2, s.p))})`} d="M0 -5L1.2 -1.2L5 0L1.2 1.2L0 5L-1.2 1.2L-5 0L-1.2 -1.2Z" fill="#e9c987" opacity={0.6} />)}
        <g transform={`translate(${cx} ${cy}) scale(1.02)`} opacity={0.6}><Bug t={t} hot={0} /></g>
        {beam.map((b, i) => <path key={i} d={poly(b, 0.13)} fill={`url(#b${i})`} opacity={0.55} />)}{beam.map((b, i) => <path key={i} d={poly(b, 0.045)} fill={`url(#b${i})`} opacity={0.6} />)}
        <g clipPath="url(#lit)"><g transform={`translate(${cx} ${cy}) scale(1.02)`}><Bug t={t} hot={1} /></g></g>
        {cloud(790, 420, 0.72, '#efdcb2', '#c99a45', 0.1)}{cloud(1260, 470, 0.8, '#f6e8c8', '#d4a853', 0.6)}{cloud(120, 560, 0.7, '#caa468', '#8d6330', 0.4)}{cloud(1800, 540, 0.72, '#caa468', '#8d6330', 0.85)}
        {/* bandar deco dan kubu */}
        <path d="M0 860V770H90V720H150V790H350V740H380V700H420V740H470V800H840V730H870V690H900V640H920V590L935 560L950 590V640H970V690H1000V730H1030V800H1450V730H1480V690H1530V730H1560V800H1800V740H1850V780H1920V860Z" fill="#241722" />{Array.from({length: 40}, (_, i) => <rect key={i} x={20 + ((i * 131) % 1880)} y={806 + (i % 3) * 16} width={7} height={11} fill="#f0b84e" opacity={0.35 + 0.35 * wave(t, 1 + (i % 2), i * 0.13)} />)}
        {L.map((l, i) => tower(l.x, l.y, i % 3 ? 0.92 : 1.06, i))}
        <path d={'M0 1080V930' + Array.from({length: 20}, (_, i) => `H${i * 100 + 50}V904H${i * 100 + 100}V930`).join('') + 'V1080Z'} fill="#100c12" /><path d="M0 958H1920" stroke="#d9a441" strokeWidth={9} /><path d="M0 976H1920" stroke="#d9a441" strokeWidth={3} />
        <g transform="translate(960 1022)"><path d="M0 -44L48 -28V6Q44 34 0 50Q-44 34 -48 6V-28Z" fill="#d9a441" /><path d="M0 -28L34 -17V6Q30 24 0 36Q-30 24 -34 6V-17Z" fill="#100c12" /><path d="M-15 0L-4 12L16 -12" stroke="#f6e8c8" strokeWidth={8} fill="none" /></g>{[-1, 1].map((s) => [0, 1, 2, 3].map((k) => <path key={`${s}${k}`} d={`M${960 + s * (90 + k * 26)} ${996 + k * 16}H${960 + s * (860 - k * 60)}`} stroke="#d9a441" strokeWidth={4} opacity={0.9 - k * 0.18} />))}
      </svg>
    </AbsoluteFill>
  );
};
