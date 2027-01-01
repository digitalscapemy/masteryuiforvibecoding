import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** jam tangan digital 80an menunjuk 2028: segmen hidup mati, kilau kaca. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const SG: Record<string, string> = {2: 'abged', 0: 'abcdef', 8: 'abcdefg'};
const SP: Record<string, string> = {a: 'M10 0H80L68 14H22Z', g: 'M14 76L22 69H68L76 76L68 83H22Z', d: 'M22 138H68L80 152H10Z', f: 'M6 6L20 20V64L12 72L6 68Z', b: 'M84 6L70 20V64L78 72L84 68Z', e: 'M6 146L20 132V88L12 80L6 84Z', c: 'M84 146L70 132V88L78 80L84 84Z'};

export const N0910QuartzWristYear: React.FC = () => {
  const t = useT();
const bl = md(t * 5) < 0.55;
  return (
    <AbsoluteFill style={{background: '#ff8fb1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#3a3d4a #1d1f28 #343743" a={0} /><LG id="l" s="#c9d6b4 #aebd98" a={60} /><LG id="k" s="#fff@0 #fff@0.5 #fff@0" a={0} /><LG id="c" s="#50546a #23252f" /><clipPath id="u"><rect x={-188} y={-150} width={376} height={250} rx={12} /></clipPath><pattern id="p" width={90} height={90} patternUnits="userSpaceOnUse" patternTransform={`translate(${t * 90} ${t * 90})`}><rect width={90} height={90} fill="#ff8fb1" /><path d="M0 0H90M0 0V90" stroke="#ffd3df" strokeWidth={4} /></pattern></defs>
<rect {...R(W, H)} fill="url(#p)" /><circle cx={1560} cy={250} r={120} fill="#ffe066" /><path d="M1420 860L1700 860L1560 620Z" fill="#35c9c3" transform={`rotate(${8 * wave(t, 1)} 1560 780)`} /><path d="M1250 480q40 -60 80 0t80 0t80 0t80 0" stroke="#5b3bd1" strokeWidth={20} fill="none" strokeLinecap="round" transform={`translate(0 ${12 * wave(t, 2)})`} />
<g transform={`translate(660 540) rotate(${-12 + 1.5 * wave(t, 1)}) scale(1.22)`}>
<g transform="translate(26 30)" opacity={0.2}><rect x={-120} y={-620} width={240} height={1240} rx={20} fill="#6b1237" /><rect x={-250} y={-240} width={500} height={450} rx={50} fill="#6b1237" /></g>
<rect x={-120} y={-620} width={240} height={1240} fill="url(#s)" />{rep(16, (i) => <rect key={i} x={-120} y={i < 8 ? -600 + i * 46 : 236 + (i - 8) * 46} width={240} height={6} fill="#0f1016" />)}{rep(5, (i) => <rect key={i} x={-12} y={260 + i * 60} width={24} height={34} rx={12} fill="#0f1016" />)}
<path d="M-210 -240H210L250 -190V170L210 220H-210L-250 170V-190Z" fill="url(#c)" stroke="#6a6f88" strokeWidth={5} />{[-130, 110].map((y) => [-264, 244].map((x) => <rect key={`${x}${y}`} x={x} y={y - 24} width={20} height={56} rx={6} fill="#8b90a8" />))}
<rect x={-206} y={-184} width={412} height={318} rx={18} fill="#12131a" /><rect x={-206} y={-184} width={412} height={318} rx={18} fill="none" stroke="#ff5d8f" strokeWidth={5} /><rect x={-188} y={-150} width={376} height={250} rx={12} fill="url(#l)" />
<g fill="#20281a">{['2', '0', '2', '8'].map((d, i) => <g key={i} transform={`translate(${-176 + i * 88 + (i > 1 ? 6 : 0)} ${-76}) scale(0.88 0.98) skewX(-5)`}>{'abcdefg'.split('').map((s) => { const on = SG[d].includes(s); const k = env(t + 0.5, 0.01 + i * 0.02, 0.01, 0.95, 0.01); return <path key={s} d={SP[s]} opacity={on ? 0.07 + 0.9 * k : 0.07} />; })}</g>)}
{rep(20, (i) => <rect key={i} x={-176 + i * 17.8} y={-132} width={13} height={20} opacity={i < md(t * 2) * 21 ? 0.95 : 0.1} />)}<circle cx={-160} cy={86} r={6} opacity={bl ? 0.95 : 0.1} /><path d="M-130 92L-118 76L-106 92Z" opacity={0.9} /></g>
<g clipPath="url(#u)"><rect x={-600 + md(t * 2) * 1400} y={-200} width={120} height={400} fill="url(#k)" transform="skewX(-25)" /></g><path d="M-188 -166H188" stroke="#ffe066" strokeWidth={6} strokeDasharray="60 18" /><path d="M-188 118H-60M60 118H188" stroke="#35c9c3" strokeWidth={6} /></g>
      </svg>
    </AbsoluteFill>
  );
};
