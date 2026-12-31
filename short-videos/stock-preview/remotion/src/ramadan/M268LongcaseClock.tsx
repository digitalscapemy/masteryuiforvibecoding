import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Jam berdiri di sudut bilik solat: bandul loyang berayun, jarum bergerak, cahaya tingkap mashrabiya merayap di dinding. */
const X = 560;
export const M268LongcaseClock: React.FC = () => {
  const t = useT();
  const sw = 13 * wave(t, 5), glint = wave(t, 5, 0.1);
  const lx = wave(t, 1) * 70;
  return (
    <AbsoluteFill style={{background: '#77804f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6c7747" /><stop offset="0.6" stopColor="#8d9560" /><stop offset="1" stopColor="#7c8653" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a2415" /><stop offset="0.3" stopColor="#a5512f" /><stop offset="1" stopColor="#6d2d1a" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.5" stopColor="#dda443" /><stop offset="1" stopColor="#8a5a17" /></linearGradient>
          <pattern id="mash" width="92" height="92" patternUnits="userSpaceOnUse"><path d="M46 6L56 36L86 46L56 56L46 86L36 56L6 46L36 36Z" fill="#fff3c4" /><circle cx="0" cy="0" r="15" fill="#fff3c4" /><circle cx="92" cy="0" r="15" fill="#fff3c4" /><circle cx="0" cy="92" r="15" fill="#fff3c4" /><circle cx="92" cy="92" r="15" fill="#fff3c4" /></pattern>
          <pattern id="car" width="160" height="160" patternUnits="userSpaceOnUse"><rect width="160" height="160" fill="#b5462c" /><path d="M80 10L150 80L80 150L10 80Z" fill="#1f4e52" /><path d="M80 34L126 80L80 126L34 80Z" fill="#e2a94c" /><path d="M80 56L104 80L80 104L56 80Z" fill="#b5462c" /><circle cx="0" cy="0" r="18" fill="#f2dcae" /><circle cx="160" cy="0" r="18" fill="#f2dcae" /><circle cx="0" cy="160" r="18" fill="#f2dcae" /><circle cx="160" cy="160" r="18" fill="#f2dcae" /></pattern>
          <pattern id="tile" width="96" height="96" patternUnits="userSpaceOnUse"><rect width="96" height="96" fill="#f0dfb6" /><path d="M48 4L62 34L92 48L62 62L48 92L34 62L4 48L34 34Z" fill="#c25a35" /><path d="M48 24L56 40L72 48L56 56L48 72L40 56L24 48L40 40Z" fill="#23595c" /><path d="M0 0L18 0L0 18ZM96 0V18L78 0ZM0 96V78L18 96ZM96 96H78L96 78Z" fill="#23595c" /></pattern>
        </defs>
        <rect width={W} height={860} fill="url(#wl)" />
        {/* cahaya tingkap */}
        <g transform={`translate(${1010 + lx} 90) skewX(-16)`} opacity={0.42}><path d="M0 600V240C0 110 150 80 200 0C250 80 400 110 400 240V600Z" fill="url(#mash)" /></g>
        <g transform={`translate(${1500 + lx} 90) skewX(-16)`} opacity={0.26}><path d="M0 600V240C0 110 150 80 200 0C250 80 400 110 400 240V600Z" fill="url(#mash)" /></g>
        <rect y={652} width={W} height={192} fill="url(#tile)" /><rect y={640} width={W} height={14} fill="#dda443" /><rect y={844} width={W} height={26} fill="#4d5a37" /><rect y={640} width={W} height={204} fill="#3a2a14" opacity={0.12} />
        {/* lantai permaidani perspektif */}
        <rect y={868} width={W} height={212} fill="#7a2c1c" /><g transform="translate(0 868) scale(1 0.42)"><rect x={-200} width={2400} height={520} fill="url(#car)" /></g><rect y={868} width={W} height={14} fill="#f2dcae" /><rect y={886} width={W} height={6} fill="#1f4e52" /><rect y={868} width={W} height={60} fill="#2a100a" opacity={0.28} />
        {/* bayang jam ke dinding */}
        <path d={`M${X + 150} 870V200L${X + 226} 150L${X + 300} 260V870Z`} fill="#2f3a20" opacity={0.3} /><ellipse cx={X + 30} cy={944} rx={280} ry={26} fill="#220a05" opacity={0.5} />
        {/* badan jam */}
        <path d={`M${X - 178} 940V860H${X + 178}V940Z`} fill="url(#wd)" /><path d={`M${X - 190} 948H${X + 190}V930H${X - 190}Z`} fill="#4a1c0f" /><rect x={X - 178} y={852} width={356} height={14} fill="#c98a4e" />
        <rect x={X - 140} y={420} width={280} height={436} fill="url(#wd)" /><path d={`M${X - 176} 424H${X + 176}V396H${X - 176}Z`} fill="#c98a4e" /><path d={`M${X - 176} 396V170C${X - 110} 150 ${X - 60} 130 ${X} 66C${X + 60} 130 ${X + 110} 150 ${X + 176} 170V396Z`} fill="url(#wd)" /><path d={`M${X - 188} 176C${X - 116} 154 ${X - 62} 130 ${X} 62C${X + 62} 130 ${X + 116} 154 ${X + 188} 176`} fill="none" stroke="#dda443" strokeWidth={13} strokeLinecap="round" />
        <path d={`M${X + 12} 4A26 26 0 1 0 ${X + 12} 44A20 20 0 1 1 ${X + 12} 4Z`} fill="url(#gd)" /><rect x={X - 5} y={46} width={10} height={24} fill="#dda443" />
        {/* ukiran sisi */}
        {[-1, 1].map((s) => <g key={s}>{Array.from({length: 7}, (_, i) => <path key={i} d={`M${X + s * 121} ${460 + i * 56}l11 24l-11 24l-11 -24Z`} fill="#dda443" opacity={0.85} />)}</g>)}
        {/* muka jam */}
        <circle cx={X} cy={276} r={122} fill="#3f170b" /><circle cx={X} cy={272} r={118} fill="url(#gd)" /><circle cx={X} cy={272} r={102} fill="#fbf0d3" /><path d={Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? 34 : 54; return `${i ? 'L' : 'M'}${X + q * Math.sin(a)} ${272 - q * Math.cos(a)}`; }).join('') + 'Z'} fill="#23595c" opacity={0.9} />
        {Array.from({length: 60}, (_, i) => i % 5 ? <circle key={i} cx={X + 94 * Math.sin((i * TAU) / 60)} cy={272 - 94 * Math.cos((i * TAU) / 60)} r={1.8} fill="#6d2d1a" /> : <path key={i} transform={`translate(${X} 272) rotate(${i * 6})`} d="M0 -98L7 -82L0 -66L-7 -82Z" fill="#a5512f" />)}
        <g transform={`rotate(${t * 360 + 60} ${X} 272)`}><path d={`M${X - 5} 290L${X} 188L${X + 5} 290Z`} fill="#3f170b" /></g><g transform={`rotate(${-48} ${X} 272)`}><path d={`M${X - 7} 284L${X - 8} 230L${X} 210L${X + 8} 230L${X + 7} 284Z`} fill="#3f170b" /></g><circle cx={X} cy={272} r={9} fill="#dda443" stroke="#3f170b" strokeWidth={3} />
        {/* ruang bandul */}
        <path d={`M${X - 96} 830V520C${X - 96} 476 ${X - 26} 470 ${X} 442C${X + 26} 470 ${X + 96} 476 ${X + 96} 520V830Z`} fill="#dda443" /><path d={`M${X - 86} 820V524C${X - 86} 486 ${X - 24} 480 ${X} 456C${X + 24} 480 ${X + 86} 486 ${X + 86} 524V820Z`} fill="#250c06" />
        <clipPath id="pc"><path d={`M${X - 86} 820V524C${X - 86} 486 ${X - 24} 480 ${X} 456C${X + 24} 480 ${X + 86} 486 ${X + 86} 524V820Z`} /></clipPath>
        <g clipPath="url(#pc)">{[-48, 48].map((d, i) => { const y = 640 + (i ? 1 : -1) * wave(t, 1) * 46; return <g key={d}><path d={`M${X + d} 440V${y}`} stroke="#dda443" strokeWidth={3} strokeDasharray="5 3" /><rect x={X + d - 13} y={y} width={26} height={78} rx={8} fill="url(#gd)" /><rect x={X + d - 13} y={y + 14} width={26} height={4} fill="#8a5a17" /></g>; })}
          <g transform={`rotate(${sw} ${X} 400)`}><path d={`M${X - 5} 400H${X + 5}V716H${X - 5}Z`} fill="url(#gd)" /><circle cx={X} cy={736} r={43} fill="url(#gd)" stroke="#8a5a17" strokeWidth={3} /><path d={Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? 19 : 32; return `${i ? 'L' : 'M'}${X + q * Math.sin(a)} ${736 - q * Math.cos(a)}`; }).join('') + 'Z'} fill="#a5512f" /><circle cx={X} cy={736} r={9} fill="#fff0b8" /><ellipse cx={X - 14 + glint * 10} cy={714} rx={15} ry={6} fill="#fff" opacity={0.6} /></g>
          <path d={`M${X - 86 + lx * 0.3} 560L${X - 20 + lx * 0.3} 480H${X + 14 + lx * 0.3}L${X - 86 + lx * 0.3} 620Z`} fill="#fff" opacity={0.1} /></g>
        {/* rehal dengan mushaf tertutup, dan pasu */}
        <g transform="translate(1010 940)"><ellipse cy={6} rx={150} ry={16} fill="#220a05" opacity={0.45} /><path d="M-110 0L60 -96L78 -84L-86 8Z" fill="#6d2d1a" /><path d="M110 0L-60 -96L-78 -84L86 8Z" fill="#a5512f" /><path d="M-76 -92L0 -50L76 -92L90 -116L0 -68L-90 -116Z" fill="#23595c" /><path d="M-84 -122L0 -78L84 -122V-112L0 -66L-84 -112Z" fill="#fbf0d3" /><path d="M-92 -130L0 -84L92 -130L88 -118L0 -74L-88 -118Z" fill="#1b4649" /><path d="M-92 -130L0 -84V-76L-92 -121Z" fill="#dda443" opacity={0.6} /></g>
        <g transform="translate(236 940)"><ellipse cy={4} rx={90} ry={13} fill="#220a05" opacity={0.45} />{[-46, -24, 0, 22, 48].map((a, i) => { const q = a + wave(t, 1, i * 0.2) * 3; return <g key={i} transform={`translate(0 -150) rotate(${q})`}><path d="M0 0C-6 -90 -4 -150 0 -210C4 -150 6 -90 0 0Z" fill="#33502c" />{Array.from({length: 6}, (_, k) => <g key={k}><path d={`M0 ${-50 - k * 27}C24 ${-64 - k * 27} 46 ${-84 - k * 27} 54 ${-108 - k * 26}C28 ${-100 - k * 26} 8 ${-80 - k * 27} 0 ${-50 - k * 27}Z`} fill="#4a6b38" /><path d={`M0 ${-50 - k * 27}C-24 ${-64 - k * 27} -46 ${-84 - k * 27} -54 ${-108 - k * 26}C-28 ${-100 - k * 26} -8 ${-80 - k * 27} 0 ${-50 - k * 27}Z`} fill="#3b5a30" /></g>)}</g>; })}<path d="M-40 -154H40L32 -130C70 -100 70 -40 36 0H-36C-70 -40 -70 -100 -32 -130Z" fill="#23595c" /><path d="M-57 -80H57M-55 -52H55" stroke="#dda443" strokeWidth={6} /></g>
      </svg>
    </AbsoluteFill>
  );
};
