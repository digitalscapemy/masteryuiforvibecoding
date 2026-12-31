import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pandangan atas koridor pusat data: lampu UV menyusur dari bawah ke atas, tapak kasut menyala lalu pudar. */
const N = 11;
const PATH = (s: number) => ({x: 700 + 150 * Math.sin(s * 5.2 + 0.4), y: 1230 - s * 1390, a: (-Math.atan2(150 * 5.2 * Math.cos(s * 5.2 + 0.4), 1390) * -180) / Math.PI});
const STEPS = Array.from({length: N}, (_, i) => { const s = (i + 0.7) / N, p = PATH(s); return {s, side: i % 2 ? 1 : -1, ...p}; });
const TILES = (() => { const r = mulberry32(6); return Array.from({length: 9 * 7}, (_, i) => ({x: 330 + (i % 9) * 160, y: -20 + Math.floor(i / 9) * 160, k: r(), vent: r() > 0.86})); })();
const Print: React.FC<{o: number}> = ({o}) => (
  <g>
    <g opacity={0.16} fill="#0a0716"><path d="M-30 -78C-34 -112 30 -116 34 -72C36 -40 22 -18 20 6H-20C-20 -20 -28 -44 -30 -78Z" /><path d="M-22 26H21C26 60 20 88 0 88S-26 62 -22 26Z" /></g>
    <g opacity={o}>
      <path d="M-30 -78C-34 -112 30 -116 34 -72C36 -40 22 -18 20 6H-20C-20 -20 -28 -44 -30 -78Z" fill="#6dffb0" fillOpacity={0.28} stroke="#8dffc4" strokeWidth={4} />
      <path d="M-22 26H21C26 60 20 88 0 88S-26 62 -22 26Z" fill="#6dffb0" fillOpacity={0.28} stroke="#8dffc4" strokeWidth={4} />
      <path d="M-20 -84L0 -96L22 -84M-24 -66L0 -80L26 -66M-24 -48L0 -62L25 -48M-20 -30L0 -44L21 -30M-16 -12L0 -26L17 -12M-15 40H15M-17 54H17M-13 68H13" stroke="#d9ffea" strokeWidth={6} strokeLinejoin="round" fill="none" />
    </g>
  </g>
);
const Rack: React.FC<{x: number; y: number; k: number; t: number; f: number}> = ({x, y, k, t, f}) => (
  <g transform={`translate(${x} ${y}) scale(${f} 1)`}>
    <rect x={0} y={0} width={300} height={206} fill="#15102a" /><rect x={0} y={0} width={300} height={206} fill="none" stroke="#000" strokeWidth={5} />
    <rect x={18} y={16} width={220} height={174} rx={6} fill="#201a3d" />{[0, 1, 2].map((i) => <g key={i}><circle cx={62 + i * 66} cy={60} r={26} fill="#0c0819" /><circle cx={62 + i * 66} cy={60} r={8} fill="#3a3168" /><path d="M0 -24C10 -14 8 -8 0 -6ZM21 12C8 14 4 10 5 3ZM-21 12C-18 0 -12 -2 -5 3Z" fill="#4a3f82" transform={`translate(${62 + i * 66} 60) rotate(${360 * 6 * t + i * 40})`} /></g>)}
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M34 ${110 + i * 12}H222`} stroke="#352c62" strokeWidth={4} />)}
    <rect x={252} y={0} width={48} height={206} fill="#0b0718" />
    {Array.from({length: 7}, (_, i) => <rect key={i} x={262} y={16 + i * 26} width={26} height={9} rx={2} fill={(i * 7 + k * 3) % 9 === 0 ? '#ff5c8a' : '#7a6bff'} opacity={0.55 + 0.45 * wave(t, 2 + ((i + k) % 5), i * 0.19 + k * 0.31)} />)}
  </g>
);
export const Y404ForensicFootprints: React.FC = () => {
  const t = useT(), q = ((t + 0.55) % 1) * 1.62 - 0.38, L = PATH(q);
  const glow = (s: number) => { const d = (((q - s) % 1.62) + 1.62) % 1.62; return d < 0.05 ? d / 0.05 : Math.max(0, 1 - (d - 0.05) / 0.8) ** 1.1; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#1b1636'}}>
      <defs>
        <radialGradient id="uv"><stop offset="0" stopColor="#c9a6ff" stopOpacity="0.85" /><stop offset="0.3" stopColor="#8f5cff" stopOpacity="0.55" /><stop offset="0.7" stopColor="#6a35ee" stopOpacity="0.2" /><stop offset="1" stopColor="#6a35ee" stopOpacity="0" /></radialGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1d1740" /><stop offset="0.4" stopColor="#2f2660" /><stop offset="1" stopColor="#1b1538" /></linearGradient>
        <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#05030d" stopOpacity="0.85" /><stop offset="1" stopColor="#05030d" stopOpacity="0" /></linearGradient>
        <radialGradient id="vg" cx="0.42" cy="0.5" r="0.75"><stop offset="0.5" stopColor="#0a0618" stopOpacity="0" /><stop offset="1" stopColor="#0a0618" stopOpacity="0.7" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#fl)" />
      {TILES.map((q, i) => <g key={i}><rect x={q.x + 3} y={q.y + 3} width={154} height={154} fill={q.k > 0.5 ? '#3a3072' : '#33296a'} opacity={0.35 + q.k * 0.3} /><path d={`M${q.x + 4} ${q.y + 156}V${q.y + 4}H${q.x + 156}`} stroke="#8f7ee0" strokeOpacity={0.25} strokeWidth={2} fill="none" />
        {q.vent && Array.from({length: 25}, (_, k) => <circle key={k} cx={q.x + 26 + (k % 5) * 27} cy={q.y + 26 + Math.floor(k / 5) * 27} r={6} fill="#0f0a22" />)}</g>)}
      <circle cx={L.x} cy={L.y} r={470} fill="url(#uv)" />
      {STEPS.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) translate(${p.side * 58} 0) scale(${p.side * 0.92} 0.92) rotate(6)`}><Print o={glow(p.s)} /></g>)}
      {Array.from({length: 40}, (_, i) => { const s = ((i * 0.618) % 1), p = PATH(s), dx = Math.sin(i * 7.1) * 150, dy = Math.cos(i * 3.7) * 60; return <circle key={i} cx={p.x + dx} cy={p.y + dy} r={2 + (i % 4)} fill="#a7ffd2" opacity={0.8 * glow(s)} />; })}
      {[0, 1, 2, 3, 4, 5].map((i) => <Rack key={i} x={0} y={i * 206 - 80} k={i} t={t} f={1} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <Rack key={i} x={W} y={i * 206 - 150} k={i + 9} t={t} f={-1} />)}
      <rect x={300} width={130} height={H} fill="url(#sh)" /><rect x={-1620} width={130} height={H} fill="url(#sh)" transform="scale(-1 1)" />
      {/* lampu UV forensik di atas dron kecil */}
      <g transform={`translate(${L.x + 10} ${L.y + 24})`}>
        <g transform={`rotate(${wave(t, 3) * 5})`}>
          <path d="M-84 -84L84 84M84 -84L-84 84" stroke="#0d0a1c" strokeWidth={17} strokeLinecap="round" /><path d="M-84 -84L84 84M84 -84L-84 84" stroke="#e9e4ff" strokeWidth={9} strokeLinecap="round" />
          {[[-84, -84], [84, -84], [84, 84], [-84, 84]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={50} fill="#cfc4ff" fillOpacity={0.14} stroke="#cfc4ff" strokeOpacity={0.6} strokeWidth={3} /><rect x={-46} y={-4} width={92} height={8} rx={4} fill="#f4f0ff" opacity={0.7} transform={`rotate(${(i % 2 ? -1 : 1) * 360 * 25 * t + i * 30})`} /><circle r={9} fill="#2a2150" /></g>)}
          <rect x={-40} y={-46} width={80} height={92} rx={26} fill="#f1edff" /><rect x={-40} y={6} width={80} height={40} rx={20} fill="#c3b8ee" /><circle r={20} fill="#2a2150" /><circle r={11} fill="#b48bff" /><circle cx={-4} cy={-4} r={4} fill="#fff" />
        </g>
      </g>
      <rect width={W} height={H} fill="url(#vg)" />
    </svg>
  );
};
