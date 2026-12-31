import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cendol: helai hijau tenggelam dalam santan ke lapisan gula melaka. */
const CX = 600;
const X = (y: number) => 236 - (y - 250) * 0.088; // separuh lebar gelas
const WRM = (() => { const r = mulberry32(9); return Array.from({length: 40}, () => ({x: (r() - 0.5) * 1.6, ph: r(), k: 1 + Math.floor(r() * 2), a: r() * 360, l: 54 + r() * 44, b: 12 + r() * 20, w: 17 + r() * 7, c: Math.floor(r() * 3), d: r()})); })();
const PILE = (() => { const r = mulberry32(19); return Array.from({length: 40}, () => ({x: (r() - 0.5) * 1.7, y: 742 + r() * 120, a: r() * 180, l: 50 + r() * 40, b: 10 + r() * 20, c: Math.floor(r() * 3), ph: r()})); })();
const ICE = (() => { const r = mulberry32(29); return Array.from({length: 74}, () => { const x = (r() + r() - 1) * 250; return {x, y: 262 - (1 - (x / 250) ** 2) * 150 * r(), s: 18 + r() * 30, a: r() * 90, c: Math.floor(r() * 4), ph: r()}; }).sort((a, b) => a.y - b.y); })();
const GC = [['#4fae3a', '#a6e07a'], ['#3b9440', '#8ed67a'], ['#6cc04a', '#c6ee92']];
const Worm: React.FC<{l: number; b: number; w: number; c: number}> = ({l, b, w, c}) => { const d = `M${-l / 2} 0C${-l / 5} ${-b} ${l / 5} ${b} ${l / 2} 0`; return <g fill="none" strokeLinecap="round"><path d={d} transform="translate(3 6)" stroke="#5a4a2a" strokeWidth={w} opacity={0.22} /><path d={d} stroke={GC[c][0]} strokeWidth={w} /><path d={d} transform="translate(-1 -4)" stroke={GC[c][1]} strokeWidth={w * 0.3} /></g>; };

export const M078CendolStrata: React.FC = () => {
  const t = useT();
  const surf = (y: number, a: number, k: number, ph: number) => { let d = `M${CX - 260} ${y + wave(t, k, ph) * a}`; for (let i = 1; i <= 26; i++) d += `L${CX - 260 + i * 20} ${(y + wave(t, k, ph - i / 13) * a + Math.sin(i * 0.8) * a * 0.4).toFixed(1)}`; return d; };
  return (
    <AbsoluteFill style={{background: '#cfe9b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="mk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffdf4" /><stop offset="0.6" stopColor="#fbf0d8" /><stop offset="1" stopColor="#edcf9e" /></linearGradient>
          <linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8692a" /><stop offset="0.4" stopColor="#7d3c12" /><stop offset="1" stopColor="#4a1e08" /></linearGradient>
          <linearGradient id="vg" x1="0" x2="1"><stop offset="0" stopColor="#4a2a10" stopOpacity="0.3" /><stop offset="0.18" stopColor="#fff" stopOpacity="0.2" /><stop offset="0.7" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#4a2a10" stopOpacity="0.32" /></linearGradient>
          <clipPath id="gl"><path d={`M${CX - X(300) + 14} 200L${CX - X(880) + 12} 862Q${CX - X(880) + 16} 898 ${CX - 130} 898H${CX + 130}Q${CX + X(880) - 16} 898 ${CX + X(880) - 12} 862L${CX + X(300) - 14} 200Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#d7efc0" /><path d="M1000 0H1920V1080H760Z" fill="#c2e3a6" /><circle cx={600} cy={560} r={450} fill="#f2f9d8" opacity={0.85} />
        {/* daun pandan */}
        {[[-20, 1080, -62], [60, 1090, -80], [150, 1100, -98], [1000, 1100, -66], [1920, 1090, -128], [1860, 1100, -108], [1770, 1110, -94]].map((p, i) => { const L = 560 + (i % 3) * 110; return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${p[2] + wave(t, 1, i * 0.17) * 3})`}><path d={`M0 -30Q${L * 0.5} -52 ${L} 6Q${L * 0.5} 26 0 30Z`} fill={i % 2 ? '#4f9a3c' : '#6bb44a'} /><path d={`M0 0Q${L * 0.5} -14 ${L} 6`} stroke="#b6de8a" strokeWidth={5} fill="none" /></g>; })}
        <ellipse cx={CX + 60} cy={926} rx={330} ry={34} fill="#5c8a3a" opacity={0.4} /><ellipse cx={CX} cy={918} rx={300} ry={34} fill="#c98a4a" /><ellipse cx={CX} cy={908} rx={300} ry={32} fill="#e6b06a" /><ellipse cx={CX} cy={906} rx={236} ry={22} fill="#c98a4a" opacity={0.5} />
        {/* gelas */}
        <path d={`M${CX - 242} 200L${CX - X(880) - 4} 866Q${CX - X(880)} 912 ${CX - 130} 912H${CX + 130}Q${CX + X(880)} 912 ${CX + X(880) + 4} 866L${CX + 242} 200Z`} fill="#fff" opacity={0.45} />
        <g clipPath="url(#gl)">
          <rect x={CX - 270} y={262} width={540} height={650} fill="url(#mk)" />
          <path d={`${surf(650, 14, 1, 0)}V920H${CX - 260}Z`} fill="#e7bd86" /><path d={`${surf(696, 18, 1, 0.35)}V920H${CX - 260}Z`} fill="#cf9250" /><path d={`${surf(742, 16, 1, 0.7)}V920H${CX - 260}Z`} fill="url(#gm)" />
          {/* gula berpusar naik */}
          {[-150, -60, 40, 130].map((x, i) => { let d = ''; for (let k = 0; k <= 24; k++) { const f = k / 24; d += `${k ? 'L' : 'M'}${(CX + x + Math.sin(f * 7 - TAU * t + i * 1.7) * (8 + 34 * f)).toFixed(1)} ${(760 - f * 300).toFixed(1)}`; } return <path key={i} d={d} stroke="#c98a4a" strokeWidth={22 - i * 2} fill="none" opacity={0.3} strokeLinecap="round" />; })}
          {PILE.map((p, i) => <g key={i} transform={`translate(${CX + p.x * (X(p.y) - 52)} ${p.y + wave(t, 1, p.ph) * 4}) rotate(${p.a + wave(t, 1, p.ph) * 5})`}><Worm l={p.l} b={p.b} w={21} c={p.c} /></g>)}
          {WRM.map((q, i) => { const p = (t * q.k + q.ph) % 1, y = 250 + p * 520 + Math.sin(p * TAU * 2) * 10; return <g key={i} opacity={Math.min(1, p * 9) * Math.min(1, (1 - p) * 9)} transform={`translate(${CX + q.x * (X(y) - 62) + Math.sin(p * TAU * 2 + q.d * 6) * 20} ${y}) rotate(${q.a + Math.sin(p * TAU + q.d * 5) * 50})`}><Worm l={q.l} b={q.b * Math.cos(p * TAU * 2 + q.d * 9)} w={q.w} c={q.c} /></g>; })}
          <rect x={CX - 270} y={262} width={540} height={650} fill="url(#vg)" />
        </g>
        {/* ais kisar */}
        {ICE.map((c, i) => <path key={i} transform={`translate(${CX + c.x * 0.86} ${c.y + 12 + wave(t, 1, c.ph) * 3}) rotate(${c.a}) scale(${c.s / 20})`} d="M-18 -8L2 -19L19 -5L13 14L-10 17Z" fill={['#ffffff', '#eef8fb', '#dff1f6', '#cfe8f0'][c.c]} />)}
        {/* kuah gula di atas ais */}
        <path d={`M${CX - 96} 158C${CX - 60} 100 ${CX + 60} 96 ${CX + 104} 156C${CX + 118} ${196 + wave(t, 1) * 12} ${CX + 82} ${214 + wave(t, 1) * 14} ${CX + 74} 178C${CX + 60} 168 ${CX + 44} 172 ${CX + 40} 190C${CX + 38} ${248 + wave(t, 1, 0.3) * 18} ${CX - 4} ${248 + wave(t, 1, 0.3) * 18} ${CX - 6} 192C${CX - 20} 172 ${CX - 40} 176 ${CX - 46} 194C${CX - 50} ${226 + wave(t, 1, 0.6) * 12} ${CX - 104} ${220 + wave(t, 1, 0.6) * 12} ${CX - 96} 158Z`} fill="#7d3c12" /><path d={`M${CX - 66} 146C${CX - 40} 118 ${CX + 10} 112 ${CX + 44} 122`} stroke="#e0a05a" strokeWidth={9} fill="none" strokeLinecap="round" />
        {[[-40, 112, 20], [18, 96, -30], [60, 120, 40], [-6, 128, 80]].map((q, i) => <g key={i} transform={`translate(${CX + q[0]} ${q[1]}) rotate(${q[2]})`}><Worm l={70} b={16} w={21} c={i % 3} /></g>)}
        <path d={`M${CX - 242} 200L${CX - X(880) - 4} 866Q${CX - X(880)} 912 ${CX - 130} 912H${CX + 130}Q${CX + X(880)} 912 ${CX + X(880) + 4} 866L${CX + 242} 200`} fill="none" stroke="#fff" strokeWidth={9} opacity={0.9} /><path d={`M${CX - 206} 300L${CX - 164} 800`} stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.6} /><path d={`M${CX + 200} 330L${CX + 184} 520`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
