import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Karusel unta raya: pusingan penuh, unta turun naik pada tiang berpilin, gaya buku cerita. */
const CX = 960, N = 10, R = 470;
const Camel: React.FC<{c: string[]}> = ({c}) => (
  <g>
    <path d="M-74 44L-84 128H-66L-52 50ZM56 44L82 124H64L36 50Z" fill={c[1]} />
    <path d="M-52 46L-40 130H-58L-78 40ZM40 46L48 130H30L22 40Z" fill={c[0]} />
    <path d="M-88 38C-104 6 -92 -26 -58 -30C-46 -64 -30 -84 -16 -84C-2 -84 8 -64 18 -36C42 -34 58 -28 70 -30C92 -34 92 -70 90 -98C90 -122 108 -130 126 -124C140 -122 156 -112 158 -102C158 -92 146 -90 128 -92C122 -64 126 -20 98 12C84 40 60 56 20 56C-20 60 -70 62 -88 38Z" fill={c[0]} />
    <path d="M-88 38C-70 62 -20 60 20 56C60 56 84 40 98 12C70 34 20 40 -20 38C-54 38 -78 40 -88 38Z" fill={c[1]} />
    <path d="M100 -122L96 -138L110 -127Z" fill={c[1]} /><circle cx={126} cy={-110} r={4.5} fill="#2c1510" />
    <path d="M-94 12C-112 24 -108 44 -112 58" stroke={c[1]} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M-58 -28C-44 -62 -30 -84 -16 -84C-2 -84 8 -62 20 -30L26 22C0 34 -40 34 -64 24Z" fill={c[2]} /><path d="M-62 10C-40 22 0 22 25 8L26 22C0 34 -40 34 -64 24Z" fill="#f3c25a" />
    <path d="M-54 -20C-30 -10 0 -10 20 -24" stroke="#f3c25a" strokeWidth={6} fill="none" /><path d="M-18 -8L-10 2L-18 12L-26 2Z" fill="#fff2d0" />
    <path d="M92 -86L128 -92M134 -92L128 -122M80 -30Q96 -20 112 -34" stroke={c[2]} strokeWidth={7} fill="none" /><circle cx={98} cy={-20} r={6} fill="#f3c25a" /><path d="M-60 26v16M-44 31v16M-28 33v16M-12 33v16M4 32v16M20 27v16" stroke="#f3c25a" strokeWidth={5} strokeLinecap="round" />
  </g>
);
const CC = [['#fff4dc', '#dcc096', '#b3323b'], ['#e9b878', '#bb8348', '#167a80'], ['#f6d9c8', '#cf9c88', '#5b3f86'], ['#d79b5e', '#a26a35', '#2f7a4b'], ['#fbe8b8', '#d3b06a', '#c9582b']];
const BULB = 28;
const CONF = (() => { const r = mulberry32(12); return Array.from({length: 46}, () => ({x: r() * W, y: r(), s: 6 + r() * 8, c: ['#c9582b', '#167a80', '#f3c25a', '#b3323b'][Math.floor(r() * 4)], p: r()})); })();

export const M455CamelCarousel: React.FC = () => {
  const t = useT();
  const horses = Array.from({length: N}, (_, i) => { const a = TAU * (t + i / N); return {i, a, z: Math.cos(a), x: CX + Math.sin(a) * R}; }).sort((p, q) => p.z - q.z);
  const D = 24, seg = Array.from({length: D}, (_, i) => TAU * (t + i / D));
  const roof = seg.map((a, i) => ({i, a, b: a + TAU / D})).filter(({a, b}) => Math.cos((a + b) / 2) > -0.02);
  const Pole: React.FC<{x: number; y0: number; y1: number; o: number}> = ({x, y0, y1, o}) => <g opacity={o}><rect x={x - 6} y={y0} width={12} height={y1 - y0} fill="#f0c25e" /><path d={Array.from({length: 15}, (_, k) => `M${x - 6} ${y0 + 14 + k * ((y1 - y0) / 15) + 4}l12 -14`).join('')} stroke="#a86f1c" strokeWidth={5} /><rect x={x - 5} y={y0} width={3} height={y1 - y0} fill="#fff3c6" /></g>;
  return (
    <AbsoluteFill style={{background: '#f7dfb6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".5" cy=".5" r=".75"><stop offset="0" stopColor="#fff6df" /><stop offset=".6" stopColor="#fbdcae" /><stop offset="1" stopColor="#eeb27c" /></radialGradient>
          <linearGradient id="rs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#30100c" stopOpacity=".5" /><stop offset=".35" stopColor="#fff" stopOpacity=".12" /><stop offset="1" stopColor="#30100c" stopOpacity=".5" /></linearGradient>
          <linearGradient id="dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d3a22" /><stop offset=".4" stopColor="#e9b25d" /><stop offset="1" stopColor="#6d2d1c" /></linearGradient>
          <radialGradient id="bl"><stop offset="0" stopColor="#fffbe0" /><stop offset=".35" stopColor="#ffe28a" stopOpacity=".8" /><stop offset="1" stopColor="#ffd46a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform={`rotate(${t * 30} ${CX} 560)`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15} ${CX} 560)`} d={`M${CX} 560L${CX - 80} -900H${CX + 80}Z`} fill={i % 2 ? "#fff8e6" : "none"} fillOpacity={0.28} />)}</g>
        {CONF.map((c, i) => { const y = ((c.y + t) % 1) * 1140 - 30; return <rect key={i} x={-c.s / 2} y={-c.s / 2} width={c.s} height={c.s * 1.5} fill={c.c} opacity={0.5} transform={`translate(${c.x + 30 * wave(t, 1, c.p)} ${y}) rotate(${360 * (t * 2 + c.p)}) scale(1 ${wave(t, 3, c.p)})`} />; })}
        <path d="M0 900Q300 860 640 900T1300 892T1920 890V1080H0Z" fill="#d88a56" opacity={0.55} /><ellipse cx={CX} cy={960} rx={720} ry={86} fill="#7b3a24" opacity={0.35} />
        <g transform="translate(77 78) scale(.92)">
        <ellipse cx={CX} cy={880} rx={610} ry={78} fill="#8d3b2a" /><ellipse cx={CX} cy={868} rx={600} ry={74} fill="#c46a44" />
        <rect x={CX - 130} y={330} width={260} height={550} fill="url(#dr)" />
        {[0, 1, 2, 3, 4, 5].map((k) => { const a = TAU * (t + k / 6), z = Math.cos(a), x = CX + Math.sin(a) * 130; return z > 0 ? <g key={k} transform={`translate(${x} 600) scale(${z} 1)`}><path d="M-46 210V-60C-46 -130 0 -160 0 -190C0 -160 46 -130 46 -60V210Z" fill="#167a80" stroke="#fff0c4" strokeWidth={6} /><path d="M0 -70L12 -26L56 -14L12 -2L0 42L-12 -2L-56 -14L-12 -26Z" transform="scale(.7)" fill="#f3c25a" /></g> : null; })}
        {horses.filter((h) => h.z <= 0).map((h) => { const s = 0.8 + 0.22 * h.z, y = 640 + 32 * h.z + 34 * wave(t, 3, h.i * 0.3); return <g key={h.i}><Pole x={h.x} y0={330} y1={868 + 60 * h.z} o={1} /><g transform={`translate(${h.x} ${y}) scale(${(h.z >= 0 ? 1 : -1) * Math.max(0.12, Math.abs(h.z)) * s} ${s})`}><Camel c={CC[h.i % 5]} /></g><rect x={h.x - 6} y={330} width={12} height={0} /></g>; })}
        {horses.filter((h) => h.z > 0).map((h) => { const s = 0.86 + 0.3 * h.z, y = 680 + 40 * h.z + 38 * wave(t, 3, h.i * 0.3); return <g key={h.i}><Pole x={h.x} y0={330} y1={868 + 66 * h.z} o={1} /><g transform={`translate(${h.x} ${y}) scale(${Math.max(0.12, h.z) * s} ${s})`}><Camel c={CC[h.i % 5]} /></g></g>; })}
        {/* bibir pentas depan */}
        <path d={`M${CX - 610} 880A610 78 0 0 0 ${CX + 610} 880V926A610 78 0 0 1 ${CX - 610} 926Z`} fill="#a4322f" />
        {roof.map(({i, a, b}) => <path key={i} d={`M${CX + Math.sin(a) * 610} ${884 + Math.cos(a) * 76}L${CX + Math.sin(b) * 610} ${884 + Math.cos(b) * 76}V${922 + Math.cos(b) * 76}L${CX + Math.sin(a) * 610} ${922 + Math.cos(a) * 76}Z`} fill={i % 2 ? '#f6dca4' : '#167a80'} />)}
        <path d={`M${CX - 610} 880A610 78 0 0 0 ${CX + 610} 880`} fill="none" stroke="#ffe2a0" strokeWidth={8} />
        {/* bumbung */}
        {roof.map(({i, a, b}) => <path key={i} d={`M${CX} 74L${CX + Math.sin(a) * 620} ${300 + Math.cos(a) * 48}L${CX + Math.sin(b) * 620} ${300 + Math.cos(b) * 48}Z`} fill={i % 2 ? '#fff0cf' : '#b3323b'} />)}
        <path d={`M${CX} 74L${CX - 620} 300A620 48 0 0 0 ${CX + 620} 300Z`} fill="url(#rs)" />
        {roof.map(({i, a, b}) => { const x0 = CX + Math.sin(a) * 620, x1 = CX + Math.sin(b) * 620, y0 = 300 + Math.cos(a) * 48, y1 = 300 + Math.cos(b) * 48; return <path key={i} d={`M${x0} ${y0}L${x1} ${y1}V${y1 + 34}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 88} ${x0} ${y0 + 34}Z`} fill={i % 2 ? '#b3323b' : '#f3c25a'} stroke="#7d1f24" strokeWidth={2} />; })}
        {Array.from({length: BULB}, (_, i) => TAU * (t + i / BULB)).map((a, i) => { const z = Math.cos(a); if (z < 0) return null; const on = 0.5 + 0.5 * wave(t, 8, i / 2); return <g key={i} transform={`translate(${CX + Math.sin(a) * 620} ${304 + z * 48})`}><circle r={24} fill="url(#bl)" opacity={on} /><circle r={7} fill={on > 0.5 ? '#fffbe0' : '#ffd779'} /></g>; })}
        <path d={`M${CX} 78V22`} stroke="#a86f1c" strokeWidth={8} /><circle cx={CX} cy={72} r={16} fill="#f3c25a" /><path transform={`translate(${CX} 6) scale(${Math.cos(TAU * t * 2)} 1)`} d="M12 -24A30 30 0 1 0 28 14A25 25 0 1 1 12 -24Z" fill="#e8a92f" stroke="#a86f1c" strokeWidth={2} /></g>
      </svg>
    </AbsoluteFill>
  );
};
