import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neraca loyang: timbunan syiling lawan batu retak, palang condong bergilir. */
const ease = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const Coin: React.FC<{x: number; y: number; r?: number; sq?: number; rot?: number; o?: number}> = ({x, y, r = 46, sq = 0.3, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    <path d={`M${-r} 0A${r} ${r * sq} 0 0 0 ${r} 0V13A${r} ${r * sq} 0 0 1 ${-r} 13Z`} fill="url(#edge)" />
    {Array.from({length: 13}, (_, i) => { const a = Math.PI * (i + 1) / 14; return <path key={i} d={`M${Math.cos(a) * r} ${Math.sin(a) * r * sq + 1}v11`} stroke="#6d430f" strokeWidth={2} opacity={0.5} />; })}
    <ellipse rx={r} ry={r * sq} fill="url(#coin)" /><ellipse rx={r * 0.76} ry={r * sq * 0.74} fill="none" stroke="#a36f1c" strokeWidth={2.5} /><ellipse cy={1.5} rx={r * 0.76} ry={r * sq * 0.74} fill="none" stroke="#fff0b8" strokeWidth={1.4} opacity={0.8} />
    <ellipse rx={r * 0.34} ry={r * sq * 0.34} fill="#d19a36" /><path d={`M${-r * 0.92} -2A${r} ${r * sq} 0 0 1 ${r * 0.3} ${-r * sq * 0.94}`} stroke="#fff8dc" strokeWidth={3} fill="none" opacity={0.85} />
  </g>
);
const STACK = (() => { const r = mulberry32(4), o: {x: number; y: number}[] = []; [[-92, 5], [96, 6], [0, 8], [-46, 3], [52, 4]].forEach(([x, n], k) => { for (let i = 0; i < n; i++) o.push({x: x + (r() - 0.5) * 9, y: -16 - i * 14 + (k > 2 ? 12 : 0)}); }); return o; })();
const Chains: React.FC<{len: number}> = ({len}) => (
  <g>{[-190, 0, 190].map((x) => <g key={x}><path d={`M0 0L${x} ${len + (x ? 0 : 26)}`} stroke="#5a3a12" strokeWidth={7} /><path d={`M0 0L${x} ${len + (x ? 0 : 26)}`} stroke="#eec46a" strokeWidth={4} strokeDasharray="11 5" strokeLinecap="round" /></g>)}<circle r={13} fill="url(#ball)" /></g>
);
const Pan: React.FC<{len: number; children: React.ReactNode}> = ({len, children}) => (
  <g><path d={`M0 0L0 ${len - 24}`} stroke="#7a5318" strokeWidth={4} strokeDasharray="11 5" />
    <g transform={`translate(0 ${len})`}><ellipse rx={198} ry={34} fill="url(#pan)" /><ellipse rx={180} ry={26} fill="#5d3b12" /><ellipse cy={5} rx={172} ry={20} fill="#9b6b26" />{children}
      <path d="M-198 0C-180 84 -80 104 0 104C80 104 180 84 198 0C170 34 80 34 0 34C-80 34 -170 34 -198 0Z" fill="url(#bowl)" /><path d="M-176 30C-150 78 -90 90 -40 94" stroke="#fff1be" strokeWidth={6} fill="none" opacity={0.55} strokeLinecap="round" /></g>
    <Chains len={len} /></g>
);
export const W401BrassBalance: React.FC = () => {
  const t = useT(), a = 9 * wave(t, 1, 0.02) + 1.6 * wave(t, 3, 0.1), ar = (a * TAU) / 360, L = 400, px = 1230, py = 262;
  const lx = px - Math.cos(ar) * L, ly = py - Math.sin(ar) * L, rx = px + Math.cos(ar) * L, ry = py + Math.sin(ar) * L, sw = wave(t, 2, 0.2) * 1.5;
  const f = ease((t - 0.52) / 0.16) ** 1.4, fy = -520 + f * 402, fo = Math.min(1, Math.max(0, (t - 0.5) / 0.04)) * (1 - ease((t - 0.93) / 0.06));
  const r = mulberry32(9);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.68" cy="0.4" r="0.85"><stop offset="0" stopColor="#3f6a57" /><stop offset="0.45" stopColor="#1c3d33" /><stop offset="1" stopColor="#081714" /></radialGradient>
        <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b3420" /><stop offset="0.12" stopColor="#3c2014" /><stop offset="1" stopColor="#150a07" /></linearGradient>
        <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5d3a0e" /><stop offset="0.3" stopColor="#ffe39a" /><stop offset="0.5" stopColor="#cf9736" /><stop offset="1" stopColor="#4e2f0b" /></linearGradient>
        <linearGradient id="brv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0b9" /><stop offset="0.35" stopColor="#d9a544" /><stop offset="1" stopColor="#6b4210" /></linearGradient>
        <linearGradient id="bowl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d5215" /><stop offset="0.25" stopColor="#ffdf92" /><stop offset="0.55" stopColor="#b97f29" /><stop offset="1" stopColor="#4c2d0b" /></linearGradient>
        <linearGradient id="pan" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f3cb73" /><stop offset="1" stopColor="#8b5b1b" /></linearGradient>
        <linearGradient id="coin" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor="#ffeaa3" /><stop offset="0.5" stopColor="#e8b448" /><stop offset="1" stopColor="#b77a20" /></linearGradient>
        <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a86f1b" /><stop offset="0.3" stopColor="#ffdc85" /><stop offset="1" stopColor="#7a4a10" /></linearGradient>
        <radialGradient id="ball" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff6d0" /><stop offset="0.4" stopColor="#dba545" /><stop offset="1" stopColor="#5d380c" /></radialGradient>
        <linearGradient id="rock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9c5bd" /><stop offset="0.5" stopColor="#7e7a77" /><stop offset="1" stopColor="#34302f" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#000" stopOpacity="0.7" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        <linearGradient id="beam" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9b0" stopOpacity="0.26" /><stop offset="1" stopColor="#ffe9b0" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 12}, (_, i) => <rect key={i} x={i * 165} y={0} width={3} height={880} fill="#06110e" opacity={0.35} />)}
      <path d="M1920 -60L1560 -60L420 900H1400Z" fill="url(#beam)" opacity={0.85 + 0.15 * wave(t, 1)} />
      <rect y={880} width={W} height={200} fill="url(#desk)" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M0 ${892 + i * 13}Q${400 + r() * 900} ${884 + i * 13 + r() * 16} 1920 ${892 + i * 13}`} stroke="#8b5636" strokeWidth={1 + r() * 2} fill="none" opacity={0.28} />)}
      <ellipse cx={px} cy={952} rx={330} ry={46} fill="url(#sh)" />
      <ellipse cx={lx + 40} cy={960} rx={230} ry={26} fill="url(#sh)" opacity={0.65} /><ellipse cx={rx + 40} cy={960} rx={230} ry={26} fill="url(#sh)" opacity={0.65} />
      <path d={`M${px - 210} 950C${px - 210} 904 ${px - 130} 896 ${px - 60} 884C${px - 34} 868 ${px - 26} 840 ${px - 22} 800H${px + 22}C${px + 26} 840 ${px + 34} 868 ${px + 60} 884C${px + 130} 896 ${px + 210} 904 ${px + 210} 950Z`} fill="url(#br)" />
      <path d={`M${px - 13} 810L${px - 9} 290H${px + 9}L${px + 13} 810Z`} fill="url(#br)" />{[420, 600, 780].map((y) => <g key={y}><ellipse cx={px} cy={y} rx={27} ry={11} fill="url(#ball)" /><ellipse cx={px} cy={y + 15} rx={19} ry={8} fill="url(#ball)" /></g>)}
      <g transform={`translate(${lx} ${ly}) rotate(${sw})`}><Pan len={430}>{STACK.map((c, i) => <Coin key={i} {...c} />)}<Coin x={2} y={fy} rot={(1 - f) * 40} sq={0.3 + (1 - f) * 0.35} o={fo} /></Pan></g>
      <g transform={`translate(${rx} ${ry}) rotate(${-sw})`}><Pan len={430}>
        <path d="M-120 6L-136 -52L-96 -120L-30 -154L48 -142L112 -92L134 -30L112 8Z" fill="url(#rock)" /><path d="M-96 -120L-30 -154L48 -142L14 -96L-54 -84Z" fill="#dedad1" /><path d="M14 -96L112 -92L134 -30L60 -42Z" fill="#6a6563" /><path d="M-54 -84L14 -96L60 -42L10 8H-90Z" fill="#8d8884" />
        <path d="M-8 -150L6 -118L-14 -92L10 -62L-8 -34L14 6M10 -62L44 -50M-14 -92L-46 -76" stroke="#b3261e" strokeWidth={8} fill="none" strokeLinejoin="bevel" /><path d="M-8 -150L6 -118L-14 -92L10 -62L-8 -34L14 6M10 -62L44 -50M-14 -92L-46 -76" stroke="#ffb27a" strokeWidth={3} fill="none" opacity={0.6 + 0.4 * wave(t, 3)} /></Pan></g>
      <g transform={`translate(${px} ${py}) rotate(${a})`}><path d={`M${-L - 14} -5C-280 -10 -120 -26 0 -30C120 -26 280 -10 ${L + 14} -5V7C280 8 120 20 0 24C-120 20 -280 8 ${-L - 14} 7Z`} fill="url(#brv)" /><path d="M-300 -2C-200 -6 -110 -12 -48 -14V8C-110 8 -200 4 -300 2ZM300 -2C200 -6 110 -12 48 -14V8C110 8 200 4 300 2Z" fill="#17362d" /><circle cx={-L} r={15} fill="url(#ball)" /><circle cx={L} r={15} fill="url(#ball)" /><path d="M-7 20L0 170L7 20Z" fill="url(#br)" /></g>
      <circle cx={px} cy={py} r={36} fill="url(#ball)" /><circle cx={px} cy={py} r={15} fill="#6b4210" /><path d={`M${px} ${py - 100}L${px + 14} ${py - 44}H${px - 14}Z`} fill="url(#br)" /><circle cx={px} cy={py - 104} r={17} fill="url(#ball)" />
      {Array.from({length: 30}, (_, i) => { const x = 500 + r() * 1300, y = 100 + r() * 720, p = r(); return <circle key={i} cx={x + wave(t, 1, p) * 30} cy={y + wave(t, 1, p + 0.3) * 24} r={1 + r() * 2} fill="#ffe9b0" opacity={0.25 + 0.2 * wave(t, 2, p)} />; })}
    </svg></AbsoluteFill>
  );
};
