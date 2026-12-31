import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Kubah cengkerang konkrit moden Jerman: kelopak konkrit terbuka seperti kuntum, teras kaca menyala kuning, kemudian menguncup semula. */
const CX = 1230, GY = 838;
type P = {a0: number; a1: number; x: number; L: number; l1: number; w: number; w1: number; lay: number; d: number};
// lay 0 belakang (nampak dalam), 1 sisi, 2 depan (nampak luar). a = condong darjah kuncup -> mekar
const PET: P[] = [
  {a0: -7, a1: -34, x: -60, L: 610, l1: 0.98, w: 148, w1: 150, lay: 0, d: 0}, {a0: 7, a1: 34, x: 60, L: 610, l1: 0.98, w: 148, w1: 150, lay: 0, d: 0.03}, {a0: 0, a1: 0, x: 0, L: 640, l1: 1.02, w: 168, w1: 176, lay: 0, d: 0.06},
  {a0: -9, a1: -60, x: -106, L: 580, l1: 0.98, w: 130, w1: 124, lay: 1, d: 0.05}, {a0: 9, a1: 60, x: 106, L: 580, l1: 0.98, w: 130, w1: 124, lay: 1, d: 0.08},
  {a0: -5, a1: -42, x: -70, L: 560, l1: 0.6, w: 144, w1: 150, lay: 2, d: 0.1}, {a0: 5, a1: 42, x: 70, L: 560, l1: 0.6, w: 144, w1: 150, lay: 2, d: 0.13}, {a0: 0, a1: 0, x: 0, L: 580, l1: 0.44, w: 166, w1: 184, lay: 2, d: 0.16},
];
const ss = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * k * (k * (6 * k - 15) + 10); };

export const M143PetalDome: React.FC = () => {
  const t = (useT() + 0.52) % 1;
  const op = (d: number) => ss((t - 0.03 - d) / 0.34) - ss((t - 0.62 - (0.16 - d) * 0.6) / 0.27);
  const all = op(0.08), sweep = -500 + ((t * 2) % 1) * 1000;
  const petal = (p: P, i: number) => {
    const k = op(p.d), a = p.a0 + (p.a1 - p.a0) * k, L = p.L * (1 + (p.l1 - 1) * k), w = p.w + (p.w1 - p.w) * k, curl = p.lay === 2 ? 26 * k : 10 * k;
    const d = `M${-w * 0.42} 0C${-w * 1.16} ${-L * 0.26} ${-w * 1.02} ${-L * 0.66} ${-w * 0.2} ${-L * 0.93}Q${-w * 0.06} ${-L * 0.985} 0 ${-L}Q${w * 0.06} ${-L * 0.985} ${w * 0.2} ${-L * 0.93}C${w * 1.02} ${-L * 0.66} ${w * 1.16} ${-L * 0.26} ${w * 0.42} 0Q0 ${26} ${-w * 0.42} 0Z`;
    const inner = p.lay === 0 || (p.lay === 1), id = `cp${i}`;
    return (
      <g key={i} transform={`translate(${CX + p.x * (0.55 + 0.6 * k)} ${GY - 22 + (p.lay === 2 ? 14 : p.lay === 1 ? 2 : -14)}) rotate(${a})`}>
        <clipPath id={id}><path d={d} /></clipPath>
        <path d={d} fill="#5a6482" opacity={0.2} transform={`translate(${14 + 8 * k} ${8})`} />
        <path d={d} fill={p.lay === 2 ? 'url(#ou)' : 'url(#si)'} />
        <g clipPath={`url(#${id})`}>
          {inner && <path d={d} fill="url(#wm)" opacity={0.15 + 0.85 * k} />}
          {/* jalur acuan konkrit + rusuk tengah */}
          {[0.16, 0.32, 0.48, 0.64, 0.8].map((v) => <path key={v} d={`M${-w * 1.2} ${-L * v}Q0 ${-L * v - (inner ? -30 : 34)} ${w * 1.2} ${-L * v}`} stroke={inner ? '#b98a4a' : '#8a94ac'} strokeWidth={2.4} fill="none" opacity={0.3} />)}
          <path d={`M0 20C${w * 0.1} ${-L * 0.4} ${w * 0.06} ${-L * 0.75} 0 ${-L}L${w * 1.3} ${-L}V20Z`} fill={inner ? '#a86a2a' : '#5f6a8a'} opacity={inner ? 0.14 : 0.2} />
          <path d={`M0 10C${w * 0.1} ${-L * 0.4} ${w * 0.06} ${-L * 0.75} 0 ${-L}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} />
          {p.lay === 2 && <rect x={sweep - 70} y={-L - 30} width={150} height={L + 60} fill="url(#gl)" transform="skewX(-12)" />}
          <path d={`M${-w * 0.2} ${-L * 0.93}Q0 ${-L * (0.9 - 0.02 * curl / 10)} ${w * 0.2} ${-L * 0.93}L0 ${-L}Z`} fill="#fff" opacity={0.5} />
        </g>
        <path d={d} fill="none" stroke="#fff" strokeWidth={6} strokeLinejoin="round" /><path d={d} fill="none" stroke="#9aa5bc" strokeWidth={1.6} strokeLinejoin="round" transform="translate(3 2)" opacity={0.7} />
      </g>);
  };
  return (
    <AbsoluteFill style={{background: '#e9ecf2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbfcff" /><stop offset="0.55" stopColor="#dbe3ee" /><stop offset="1" stopColor="#aebbd2" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfd8e6" /><stop offset="0.35" stopColor="#eef1f6" /><stop offset="1" stopColor="#bcc7da" /></linearGradient>
          <linearGradient id="ou" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#f0f3f8" /><stop offset="1" stopColor="#a9b4ca" /></linearGradient>
          <linearGradient id="si" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stopColor="#f3f5fa" /><stop offset="0.6" stopColor="#d6deea" /><stop offset="1" stopColor="#94a1bb" /></linearGradient>
          <linearGradient id="wm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffc04d" /><stop offset="0.45" stopColor="#ffe2a6" stopOpacity="0.92" /><stop offset="1" stopColor="#fff8ea" stopOpacity="0.55" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#4a5470" stopOpacity="0.6" /><stop offset="0.6" stopColor="#5a6482" stopOpacity="0.24" /><stop offset="1" stopColor="#5a6482" stopOpacity="0" /></radialGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd98c" stopOpacity="0" /></radialGradient>
          <radialGradient id="cr" cx="0.45" cy="0.4"><stop offset="0" stopColor="#fffbe4" /><stop offset="0.6" stopColor="#ffdd88" /><stop offset="1" stopColor="#f0a03a" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 700H1920V1080H0Z" fill="url(#fl)" /><path d="M0 700H1920" stroke="#fff" strokeWidth={4} opacity={0.8} />
        <path d="M0 700V610H560V700Z" fill="#cdd6e4" /><path d="M0 608H560V620H0Z" fill="#fff" />{Array.from({length: 18}, (_, i) => <path key={i} d={`M${16 + i * 31} 700V634`} stroke="#a3afc4" strokeWidth={8} />)}
        <path d="M600 714L620 130L642 106V722Z" fill="#f8f9fc" /><path d="M642 106L668 176V714H642Z" fill="#a3aec4" /><path d="M622 240L638 230V640L620 650Z" fill="#ffd27a" opacity={0.75 + 0.2 * wave(t, 1)} />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-300 + i * 420} 1080L${300 + i * 210} 700`} stroke="#aab6ca" strokeWidth={3} opacity={0.55} />)}{[738, 800, 896].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#aab6ca" strokeWidth={3} opacity={0.5} />)}
        <ellipse cx={CX + 100} cy={GY + 40} rx={400 + 230 * all} ry={84 + 24 * all} fill="url(#sh)" /><ellipse cx={CX} cy={GY + 34} rx={300 + 260 * all} ry={66 + 34 * all} fill="url(#gw)" opacity={0.75 * all} />
        <path d={`M${CX - 280} ${GY}V${GY + 26}A280 60 0 0 0 ${CX + 280} ${GY + 26}V${GY}Z`} fill="#a9b4c9" /><ellipse cx={CX} cy={GY} rx={280} ry={60} fill="#f7f9fc" /><ellipse cx={CX} cy={GY - 4} rx={220} ry={45} fill="#dbe2ee" />
        {PET.map((p, i) => p.lay === 0 && petal(p, i))}
        <circle cx={CX} cy={GY - 210} r={330} fill="url(#gw)" opacity={0.85 * all} />
        {/* teras kaca bercahaya */}
        <g transform={`translate(${CX} ${GY - 20})`}><path d="M-112 6C-128 -150 -60 -250 0 -286C60 -250 128 -150 112 6Q0 34 -112 6Z" fill="url(#cr)" />{[-0.66, -0.3, 0.3, 0.66].map((q) => <path key={q} d={`M${112 * q} 16C${128 * q} -150 ${60 * q} -250 0 -286`} stroke="#c9802a" strokeWidth={3} fill="none" opacity={0.55} />)}{[-60, -130, -200].map((y, i) => <path key={y} d={`M${-117 + i * 14} ${y}Q0 ${y + 24} ${117 - i * 14} ${y}`} stroke="#c9802a" strokeWidth={3} fill="none" opacity={0.5} />)}<path d="M-76 -40C-84 -140 -50 -200 -22 -236" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.75} /></g>
        {PET.map((p, i) => p.lay === 1 && petal(p, i))}{PET.map((p, i) => p.lay === 2 && petal(p, i))}
        {Array.from({length: 22}, (_, i) => { const p = (t * 2 + i / 22) % 1; return <circle key={i} cx={CX + Math.sin(i * 2.4) * (50 + p * 170)} cy={GY - 250 - p * 380} r={(3 + (i % 3) * 1.8) * Math.sin(p * Math.PI)} fill="#ffbf55" opacity={all * 0.9} />; })}
        {[[300, 838, 1.05], [1790, 800, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={60} cy={6} rx={96} ry={15} fill="#7c879e" opacity={0.3} /><path d="M-4 0L-3 -110H3L5 0Z" fill="#8a93a8" /><g transform={`translate(${wave(t, 1, i * 0.4) * 5} 0)`}><circle cy={-170} r={70} fill="#b9ccc4" /><circle cx={-18} cy={-188} r={44} fill="#dce9e0" /></g></g>)}
      </svg>
    </AbsoluteFill>
  );
};
