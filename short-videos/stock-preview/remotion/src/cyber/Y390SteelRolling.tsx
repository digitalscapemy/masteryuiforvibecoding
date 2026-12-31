import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Art deco: kilang gelek keluli; kepingan membara meluncur atas penggelek, percikan emas, tiga dirian gelek berputar. */
const G0 = '#0c2b26', G1 = '#14453c', G2 = '#1f6557', AU = '#e2b04a', AL = '#fbe3a0', OR = '#ff7a2a';
const ST = [560, 1000, 1440];
const SP = (() => { const r = mulberry32(7); return Array.from({length: 96}, (_, i) => ({s: i % 3, a: -0.35 - r() * 1.5, v: 0.5 + r(), p: r(), k: 5 + Math.floor(r() * 5), l: 16 + r() * 26, d: r() < 0.3 ? -1 : 1})); })();
export const Y390SteelRolling: React.FC = () => {
  const t = useT(), L = 2720, sl = [0, 1].map((k) => -760 + ((t * 2 + k / 2) % 1) * L);
  const Roll: React.FC<{x: number; y: number; r: number; d: number; n: number}> = ({x, y, r, d, n}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={G0} stroke={AU} strokeWidth={6} /><g transform={`rotate(${d * t * 360 * n})`}><circle r={r * 0.8} fill={G2} stroke={AU} strokeWidth={3} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${-r * 0.3}L${r * 0.11} ${-r * 0.76}H${-r * 0.11}Z`} fill={i % 2 ? AU : AL} transform={`rotate(${i * 30})`} />)}<circle r={r * 0.28} fill={AU} stroke={G0} strokeWidth={5} /><path d={`M0 ${-r * 0.13}V${r * 0.13}`} stroke={G0} strokeWidth={r * 0.12} strokeLinecap="round" /></g></g>;
  return (
    <AbsoluteFill style={{background: G0}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#081d1a" /><stop offset="0.75" stopColor={G1} /><stop offset="1" stopColor="#0a2420" /></linearGradient><linearGradient id="sb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.4" stopColor="#ffb648" /><stop offset="1" stopColor="#f0481a" /></linearGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f6420" /><stop offset="0.4" stopColor={AL} /><stop offset="1" stopColor="#a87828" /></linearGradient><radialGradient id="gw"><stop offset="0" stopColor="#ff9a3a" stopOpacity="0.75" /><stop offset="1" stopColor="#ff6a1a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* kipas sinar deco */}
        <g opacity={0.8}>{Array.from({length: 25}, (_, i) => { const a = Math.PI + (i / 24) * Math.PI, b = a + Math.PI / 48; return <path key={i} d={`M960 760L${960 + 1500 * Math.cos(a)} ${760 + 1500 * Math.sin(a)}L${960 + 1500 * Math.cos(b)} ${760 + 1500 * Math.sin(b)}Z`} fill={AU} opacity={0.07 + 0.05 * wave(t, 2, i / 8)} />; })}</g>
        {[190, 270].map((r, i) => <g key={r}>{[0, 480, 960, 1440, 1920].map((x) => <path key={x} d={`M${x - r} 0A${r} ${r} 0 0 0 ${x + r} 0`} fill="none" stroke={AU} strokeWidth={i ? 3 : 5} opacity={0.35} />)}</g>)}
        {/* tingkap kilang */}
        {[90, 330, 1590, 1830].map((x, i) => <g key={x} opacity={0.6}><path d={`M${x - 66} 640V390A66 66 0 0 1 ${x + 66} 390V640Z`} fill={i % 2 ? '#1a5044' : '#184a3f'} stroke={AU} strokeWidth={4} /><path d={`M${x} 324V640M${x - 66} 440H${x + 66}M${x - 66} 540H${x + 66}`} stroke={AU} strokeWidth={3} /></g>)}
        {/* dirian belakang */}
        {ST.map((x, i) => <g key={x}><path d={`M${x - 150} 960V430L${x - 96} 366H${x + 96}L${x + 150} 430V960Z`} fill={G1} stroke={AU} strokeWidth={6} /><path d={`M${x - 122} 960V444L${x - 82} 396H${x + 82}L${x + 122} 444V960`} fill="none" stroke={AU} strokeWidth={2.5} opacity={0.7} /><path d={`M${x - 60} 366V322H${x + 60}V366M${x - 36} 322V288H${x + 36}V322M${x - 12} 288V${262}H${x + 12}V288`} fill={G2} stroke={AU} strokeWidth={5} /><circle cx={x} cy={248} r={15} fill={wave(t, 6, i / 3) > 0 ? '#ff4a2a' : '#7a2412'} stroke={AU} strokeWidth={4} /></g>)}
        {/* cahaya + kepingan */}
        <rect x={0} y={735} width={W} height={18} fill="#071a17" />
        {sl.map((x, i) => <g key={i}><ellipse cx={x + 330} cy={722} rx={470} ry={150} fill="url(#gw)" /><rect x={x} y={698} width={660} height={46} rx={9} fill="url(#sb)" /><path d={`M${x + 18} 707H${x + 642}`} stroke="#fff" strokeWidth={6} opacity={0.8} strokeLinecap="round" />{Array.from({length: 9}, (_, k) => <path key={k} d={`M${x + 50 + k * 68} ${722 + (k % 3) * 5}h${22 + (k % 4) * 9}`} stroke="#b53210" strokeWidth={4} opacity={0.5 + 0.4 * wave(t, 6, k * 0.21)} strokeLinecap="round" />)}</g>)}
        {/* gelek */}
        {ST.map((x) => <g key={x}><rect x={x - 26} y={440} width={52} height={90} fill="url(#gd)" stroke={G0} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x - 26} ${456 + k * 18}h52`} stroke={G0} strokeWidth={4} />)}<Roll x={x} y={610} r={86} d={1} n={4} /><Roll x={x} y={832} r={86} d={-1} n={4} /></g>)}
        {/* penggelek meja */}
        {Array.from({length: 13}, (_, i) => 60 + i * 150).filter((x) => ST.every((s) => Math.abs(s - x) > 118)).map((x) => <g key={x}><rect x={x - 9} y={782} width={18} height={170} fill="url(#gd)" /><Roll x={x} y={780} r={34} d={-1} n={10} /></g>)}
        {/* percikan */}
        {SP.map((s, i) => { const x = ST[s.s], on = sl.some((q) => q < x + 20 && q + 660 > x - 20), k = (t * s.k + s.p) % 1; if (!on) return null; const vx = Math.cos(s.a) * s.v * s.d, vy = Math.sin(s.a) * s.v, px = x + s.d * 30 + vx * 330 * k, py = 716 + vy * 260 * k + 330 * k * k, dx = vx * 330, dy = vy * 260 + 660 * k, m = Math.hypot(dx, dy) || 1; return <path key={i} d={`M${px} ${py}l${(-dx / m) * s.l * (1 - k * 0.5)} ${(-dy / m) * s.l * (1 - k * 0.5)}`} stroke={i % 3 ? AL : OR} strokeWidth={5 * (1 - k) + 1} strokeLinecap="round" opacity={1 - k * k} />; })}
        {/* lantai deco */}
        <rect y={950} width={W} height={130} fill="#081d1a" /><path d="M0 952H1920" stroke={AU} strokeWidth={7} /><path d="M0 968H1920" stroke={AU} strokeWidth={2.5} />{Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80} 1072L${i * 80 + 40} 996L${i * 80 + 80} 1072Z`} fill={i % 2 ? G2 : 'none'} stroke={AU} strokeWidth={3.5} opacity={0.85} />)}
      </svg>
    </AbsoluteFill>
  );
};
