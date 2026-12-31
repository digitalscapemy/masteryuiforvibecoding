import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Makro logam: gari keluli mengunci timbunan kad kredit atas cermin hitam, kilau menyapu, pantulan. */
const CARDS = [{a: -15, c: ['#1f2f55', '#0d1530'], s: '#7fb2ff'}, {a: -7, c: ['#3f7bff', '#173aa8'], s: '#cfe2ff'}, {a: 1, c: ['#dfe6f2', '#8d9ab3'], s: '#ffffff'}, {a: 10, c: ['#0f1420', '#05070c'], s: '#5fa0ff'}];

const Ring: React.FC<{t: number; part: 'b' | 'f'; id: string}> = ({t, part, id}) => {
  const R = 172, n = 26; // cincin senget: belakang/hadapan mengapit kad
  const arc = part === 'b' ? `M${-R} 0A${R} ${R * 0.98} 0 0 1 ${R} 0` : `M${-R} 0A${R} ${R * 0.98} 0 0 0 ${R} 0`;
  return (
    <g fill="none" strokeLinecap="butt">
      <path d={arc} stroke="#07090f" strokeWidth={66} transform="translate(0 6)" /><path d={arc} stroke={`url(#${id})`} strokeWidth={54} /><path d={arc} stroke="#fff" strokeWidth={5} opacity={0.75} transform="scale(1.115)" /><path d={arc} stroke="#0b0f1a" strokeWidth={6} opacity={0.7} transform="scale(.875)" />
      {part === 'f' && Array.from({length: n}, (_, i) => { const a = Math.PI * (0.12 + (i / n) * 0.5); return <path key={i} d={`M${Math.cos(a) * (R - 34)} ${Math.sin(a) * (R - 34)}L${Math.cos(a + 0.03) * (R - 16)} ${Math.sin(a + 0.03) * (R - 16)}`} stroke="#0b0f1a" strokeWidth={6} />; })}
      {(() => { const g = ((t * 2) % 1) * TAU, vis = part === 'b' ? Math.sin(g) < 0 : Math.sin(g) >= 0; return vis ? <g transform={`translate(${Math.cos(g) * R} ${Math.sin(g) * R * 0.98})`}><circle r={46} fill="url(#gl)" /><path d="M-60 0H60M0 -60V60" stroke="#fff" strokeWidth={4} opacity={0.7} /></g> : null; })()}
    </g>
  );
};

export const W129CuffedCards: React.FC = () => {
  const t = useT(), br = wave(t, 1), sw = wave(t, 2) * 3.5;
  const scene = (refl: boolean) => (
    <g>
      <g transform="translate(700 560) rotate(-8)"><g transform={`rotate(${sw * 0.4})`}><Ring t={t} part="b" id="s1" /></g></g>
      <g transform="translate(1110 575) rotate(14)"><g transform={`rotate(${-sw * 0.4})`}><Ring t={t + 0.25} part="b" id="s2" /></g></g>
      {CARDS.map((c, i) => <g key={i} transform={`translate(${905 + i * 5} ${560 - i * 9}) rotate(${c.a + br * (i - 1.5) * 0.9})`}>
        <rect x={-312} y={-190} width={640} height={398} rx={34} fill="#000" opacity={0.45} transform="translate(8 14)" /><rect x={-320} y={-200} width={640} height={400} rx={34} fill={`url(#c${i})`} /><rect x={-318} y={-198} width={636} height={396} rx={33} fill="none" stroke={c.s} strokeWidth={3} opacity={0.65} />
        {i === 3 && <><path d="M-320 -40C-120 -140 60 60 320 -80V166A34 34 0 0 1 286 200H-286A34 34 0 0 1 -320 166Z" fill="#2f6bff" opacity={0.2} /><path d="M-320 20C-100 -80 100 120 320 -10" stroke="#5fa0ff" strokeWidth={4} fill="none" opacity={0.7} /><rect x={-262} y={-82} width={92} height={70} rx={12} fill="url(#chip)" /><path d="M-262 -47H-170M-232 -82V-12M-200 -82V-12" stroke="#5d6675" strokeWidth={4} /><path d="M-140 -72q24 25 0 50M-120 -84q36 37 0 74M-100 -96q48 49 0 98" stroke="#cfe2ff" strokeWidth={6} fill="none" strokeLinecap="round" />{[0, 1, 2, 3].map((k) => <rect key={k} x={-262 + k * 118} y={42} width={90} height={18} rx={9} fill="#d9e6ff" opacity={0.85} />)}<rect x={-262} y={112} width={190} height={14} rx={7} fill="#d9e6ff" opacity={0.5} /><circle cx={214} cy={128} r={38} fill="#5fa0ff" opacity={0.85} /><circle cx={256} cy={128} r={38} fill="#d9e6ff" opacity={0.7} />
          <g clipPath="url(#cc)"><path d={`M${-900 + ((t * 2) % 1) * 1800} -260l150 0L${-1020 + ((t * 2) % 1) * 1800 + 150} 260h-150Z`} fill="#fff" opacity={0.16} /></g></>}
      </g>)}
      {/* rantai penghubung */}
      {[0, 1, 2, 3, 4].map((i) => { const u = (i + 0.5) / 5, x = 858 + u * 100, y = 726 + Math.sin(Math.PI * u) * (38 + br * 6); return <g key={i} transform={`translate(${x} ${y}) rotate(${(u - 0.5) * -70 + (i % 2) * 90})`}><rect x={-22} y={-14} width={44} height={28} rx={14} fill="none" stroke="#07090f" strokeWidth={18} /><rect x={-22} y={-14} width={44} height={28} rx={14} fill="none" stroke="url(#s1)" strokeWidth={12} /></g>; })}
      <g transform="translate(700 560) rotate(-8)"><g transform={`rotate(${sw * 0.4})`}><Ring t={t} part="f" id="s1" /><g transform="rotate(18)"><rect x={132} y={-52} width={84} height={108} rx={16} fill="#07090f" /><rect x={136} y={-52} width={76} height={100} rx={14} fill="url(#s3)" /><circle cx={174} cy={-8} r={13} fill="#07090f" /><path d="M170 -4L166 26H182L178 -4Z" fill="#07090f" /><circle cx={174} cy={-38} r={5} fill="#5b6780" /></g></g></g>
      <g transform="translate(1110 575) rotate(14)"><g transform={`rotate(${-sw * 0.4})`}><Ring t={t + 0.25} part="f" id="s2" /><g transform="rotate(158)"><rect x={132} y={-52} width={84} height={108} rx={16} fill="#07090f" /><rect x={136} y={-52} width={76} height={100} rx={14} fill="url(#s3)" /><circle cx={174} cy={0} r={13} fill="#07090f" /><path d="M170 -4L166 -30H182L178 -4Z" fill="#07090f" /></g></g></g>
      {refl && null}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#05070d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".46" cy=".42" r=".75"><stop offset="0" stopColor="#1c3f9c" /><stop offset=".4" stopColor="#0d1d4d" /><stop offset="1" stopColor="#04060c" /></radialGradient>
          <linearGradient id="s1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7faff" /><stop offset=".22" stopColor="#8f9cb5" /><stop offset=".42" stopColor="#e6edf9" /><stop offset=".62" stopColor="#4a566e" /><stop offset=".8" stopColor="#9fc1ff" /><stop offset="1" stopColor="#2b3448" /></linearGradient>
          <linearGradient id="s2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7faff" /><stop offset=".25" stopColor="#7e8ba6" /><stop offset=".45" stopColor="#dfe8f8" /><stop offset=".7" stopColor="#3f4a61" /><stop offset="1" stopColor="#7fb2ff" /></linearGradient>
          <linearGradient id="s3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5d6a84" /><stop offset=".4" stopColor="#eef3fc" /><stop offset="1" stopColor="#4b566d" /></linearGradient>
          <linearGradient id="chip" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f7fc" /><stop offset="1" stopColor="#97a2b6" /></linearGradient>
          {CARDS.map((c, i) => <linearGradient key={i} id={`c${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c.c[0]} /><stop offset="1" stopColor={c.c[1]} /></linearGradient>)}
          <radialGradient id="gl"><stop offset="0" stopColor="#fff" /><stop offset=".3" stopColor="#cfe2ff" stopOpacity=".7" /><stop offset="1" stopColor="#7fb2ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b16" stopOpacity=".72" /><stop offset=".6" stopColor="#04060c" stopOpacity=".97" /></linearGradient><clipPath id="cc"><rect x={-320} y={-200} width={640} height={400} rx={34} /></clipPath><clipPath id="low"><rect y={852} width={W} height={228} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={`M${1400 + br * 60} 0H${1560 + br * 60}L1100 852H700Z`} fill="#6ea0ff" opacity={0.07} /><path d={`M${300 - br * 60} 0H${380 - br * 60}L900 852H640Z`} fill="#6ea0ff" opacity={0.06} />
        <rect y={852} width={W} height={228} fill="#070b16" />
        <g clipPath="url(#low)"><g transform="translate(0 1690) scale(1 -1)">{scene(true)}</g></g><rect y={852} width={W} height={228} fill="url(#fl)" /><rect y={850} width={W} height={3} fill="#5fa0ff" opacity={0.35} />
        {scene(false)}
      </svg>
    </AbsoluteFill>
  );
};
