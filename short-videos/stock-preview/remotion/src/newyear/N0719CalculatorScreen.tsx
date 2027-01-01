import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const YR = [2, 0, 2, 8];
const SG: Record<number, string> = {2: 'abged', 0: 'abcdef', 8: 'abcdefg'};
const PA: Record<string, string> = {a: 'M12 0H88L74 16H26Z', b: 'M100 10V76L90 84L82 76V26Z', c: 'M100 96V162L82 146V96L90 88Z', d: 'M12 172H88L74 156H26Z', e: 'M0 96V162L18 146V96L10 88Z', f: 'M0 10V76L10 84L18 76V26Z', g: 'M16 86L28 78H72L84 86L72 94H28Z'};
const SEQ = [13, 4, 13, 9, 15, 6, 2, 11];
/** Kalkulator meja retro dengan paparan segmen 2028 dan kekunci menekan sendiri. */
export const N0719CalculatorScreen: React.FC = () => {
  const t = useT();
  const q = md(t) * 8, s = Math.floor(q), v = q - s, pr = pulse(v, 0.25, 0.12);
  return (
    <AbsoluteFill style={{background: '#f6c177'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe8c4" /><stop offset="1" stopColor="#b9c798" /></linearGradient><pattern id="p" width="90" height="90" patternUnits="userSpaceOnUse" patternTransform={`translate(${t * 90} ${-t * 180})`}><rect width="90" height="90" fill="#f6c177" /><path d="M0 90A45 45 0 0 1 90 90M15 90A30 30 0 0 1 75 90M30 90A15 15 0 0 1 60 90" stroke="#eda552" strokeWidth="6" fill="none" /></pattern></defs>
<rect width={W} height={H} fill="url(#p)" /><g transform="translate(960 545)"><rect x={-780} y={-480} width={1560} height={970} rx={70} fill="#a8582a" opacity={0.4} transform="translate(20 30)" /><rect x={-780} y={-480} width={1560} height={960} rx={70} fill="#c9b48c" /><rect x={-780} y={-492} width={1560} height={950} rx={70} fill="#fbf0d8" /><rect x={-716} y={-430} width={1432} height={440} rx={34} fill="#3a2c24" />
  <rect x={-676} y={-392} width={1100} height={364} rx={18} fill="url(#s)" /><path d="M-676 -374Q-676 -392 -658 -392H406Q424 -392 424 -374V-360H-676Z" fill="#8a966c" opacity={0.5} />{YR.map((d, n) => <g key={n} transform={`translate(${-560 + n * 244} -348) skewX(-6) scale(1.72 1.62)`}>{Object.keys(PA).map((k) => { const on = SG[d].includes(k), f = n === s % 4 && v > 0.25 && v < 0.33; return <g key={k}>{on && <path d={PA[k]} fill="#6b7850" opacity={0.35} transform="translate(3 3)" />}<path d={PA[k]} fill="#1f2a1c" opacity={on ? (f ? 0.35 : 0.95) : 0.07} /></g>; })}</g>)}<path d="M-660 -380L-420 -380L-620 -40H-660Z" fill="#fff" opacity={0.16} />
  <g transform="translate(570 -300)"><rect x={-104} y={-90} width={208} height={100} rx={14} fill="#5a463a" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-92 + i * 47} y={-78} width={42} height={76} rx={5} fill="#24313c" />)}<path d="M-92 -40L92 -76M-92 -4L92 -40" stroke="#4a6070" strokeWidth={6} opacity={0.6} /><rect x={-60} y={70} width={120} height={44} rx={22} fill="#24180f" /><circle cx={32} cy={92} r={24} fill="#f0803c" /><circle cx={-70} cy={160} r={13} fill={v < 0.5 ? '#ff6a4a' : '#8a3a24'} /></g>
  {Array.from({length: 16}, (_, i) => { const c = i % 8, r = Math.floor(i / 8), op = c > 5, on = SEQ[s] === i, y = on ? pr * 14 : 0, x = -668 + c * 171; return <g key={i} transform={`translate(${x} ${56 + r * 190})`}><rect y={18} width={138} height={142} rx={30} fill="#a8926a" /><g transform={`translate(0 ${y})`}><rect width={138} height={142} rx={30} fill={op ? '#c9552a' : c === 5 ? '#8f7a5c' : '#d9c8a4'} /><rect x={6} y={4} width={126} height={118} rx={26} fill={op ? '#f0803c' : c === 5 ? '#a8957a' : '#fffaf0'} />{i === 7 ? <path d="M44 62H94M69 37V87" stroke="#fff" strokeWidth={13} strokeLinecap="round" /> : i === 6 ? <path d="M44 62H94" stroke="#fff" strokeWidth={13} strokeLinecap="round" /> : i === 14 ? <path d="M50 44L88 82M88 44L50 82" stroke="#fff" strokeWidth={13} strokeLinecap="round" /> : i === 15 ? <path d="M44 50H94M44 76H94" stroke="#fff" strokeWidth={13} strokeLinecap="round" /> : <g fill={c === 5 ? '#fffaf0' : '#5a463a'}>{Array.from({length: (c % 5) + 1}, (_, k) => <circle key={k} cx={69 + (k % 3 - Math.min(c % 5, 2) / 2) * 24} cy={63 + (Math.floor(k / 3) - ((c % 5) > 2 ? 0.5 : 0)) * 26} r={8} />)}</g>}</g></g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
