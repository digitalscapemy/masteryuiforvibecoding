import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W} from '../lib';

/** guli undian jatuh ke balang telus pelbagai warna | jatuh, paras naik */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const JC = ['#ff8a7a', '#ffc457', '#7fcf9a', '#6fb6f0', '#b794f0'], TK = JC.map((_, j) => R(j + 11, 42, (r, i) => ({x: ((i % 7) - 3) * 29 + (r() - 0.5) * 8 + (Math.floor(i / 7) % 2 ? 9 : -6), y: Math.floor(i / 7) * 27, a: (r() - 0.5) * 60, c: Math.floor(r() * 5)})));
const S0: React.FC = () => {
  const t = useT();
const mx = [0.62, 0.9, 0.74, 1, 0.56];
return <>
  <Bg c={['#f4effc', '#fdf2ec']} />{N(7).map((i) => <circle key={i} cx={140 + i * 280} cy={210 + (i % 2) * 120} r={120 + (i % 3) * 30} fill={JC[i % 5]} opacity={0.1} />)}<rect y={930} width={W} height={160} fill="#d9a877" /><rect y={930} width={W} height={14} fill="#f0c79a" />
  {JC.map((c, j) => { const X = 240 + j * 360, n = 42 * mx[j], g = trap(t, 0.02, 0.72, 0.84, 0.985), cnt = n * g, dr = t > 0.02 && t < 0.72; return <g key={j}><Sd x={X + 8} y={940} rx={170} ry={20} c="#5a3418" o={0.5} /><path d={`M${X - 128} 560Q${X - 128} 520 ${X - 92} 512V480H${X + 92}V512Q${X + 128} 520 ${X + 128} 560V890Q${X + 128} 930 ${X + 90} 930H${X - 90}Q${X - 128} 930 ${X - 128} 890Z`} fill="#ffffff" opacity={0.65} />
    {TK[j].map((k, i) => { const e = cnt - i; if (e <= 0) return null; const f = Math.min(1, e), dn = t > 0.8, y1 = 910 - k.y - 6, y = dn ? y1 : mix(y1 - 560 * 0 - 480, y1, f * f), op = dn ? f : 1; return <g key={i} transform={`translate(${X + k.x * Math.min(1, 0.3 + f)} ${y}) rotate(${k.a + (1 - f) * 260})`} opacity={op}><ellipse rx={23} ry={15} fill={sh(JC[k.c], -0.22)} cy={4} /><ellipse rx={23} ry={15} fill={JC[k.c]} /><ellipse rx={12} ry={7} fill={sh(JC[k.c], 0.4)} /></g>; })}
    <path d={`M${X - 128} 560Q${X - 128} 520 ${X - 92} 512V480H${X + 92}V512Q${X + 128} 520 ${X + 128} 560V890Q${X + 128} 930 ${X + 90} 930H${X - 90}Q${X - 128} 930 ${X - 128} 890Z`} fill="none" stroke="#a9b6d0" strokeWidth={7} /><path d={`M${X - 104} 570V850`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.9} /><rect x={X - 104} y={462} width={208} height={28} rx={12} fill={c} /><rect x={X - 104} y={462} width={208} height={10} rx={5} fill={sh(c, 0.35)} />
    <path d={`M${X + 138} ${910 - cnt / 7 * 27}l26 -14v28Z`} fill={c} />{dr && <path d={`M${X - 70} 440L${X} 458L${X + 70} 440`} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.3 + 0.6 * pulse(mod(t * 20 + j * 0.2), 0.5, 0.2)} />}</g>; })}
</>;
};

export const Z0776TokenJars: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
