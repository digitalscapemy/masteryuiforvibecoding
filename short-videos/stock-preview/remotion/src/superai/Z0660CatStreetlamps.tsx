import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** lampu jalan menyala ikut kucing berjalan | kucing berjalan, lampu hidup */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const SK = R(9, 90, (r) => [r() * W, r() * 520, r() * 2 + 0.6, r()]), BL = R(14, 14, (r) => [r(), r(), r()]);
const S0: React.FC = () => {
  const t = useT();
const SPC = 640, off = SPC * 3 * t, CX = 980, GY = 930, leg = (ph: number) => { const u = mod(t * 9 + ph), st = u < 0.6 ? mix(46, -46, u / 0.6) : mix(-46, 46, ss(0.6, 1, u)), l = u < 0.6 ? 0 : Math.sin((u - 0.6) / 0.4 * Math.PI) * 24; return [st, l]; };
const LG = (x: number, y: number, ph: number, c: string, b: number, i: number) => { const [s, l] = leg(ph); return <path key={i} d={`M${x} ${y}Q${x + s * 0.35 + b} ${(y + GY) / 2 - l * 0.3} ${x + s} ${GY - 8 - l}h${13}`} stroke={c} strokeWidth={25} fill="none" strokeLinecap="round" strokeLinejoin="round" />; };
return <>
  <Bg c={['#0c0f33', '#1f2160', '#4a3578']} />{SK.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#fff" opacity={0.35 + 0.35 * wave(t, 2, s[3])} />)}<circle cx={330} cy={230} r={84} fill="#f6ecd2" /><circle cx={366} cy={208} r={76} fill="#14163f" />
  {[0, 1].map((L) => <g key={L}>{N(3).map((c) => <g key={c} transform={`translate(${c * 1540 - mod(1540 * (L + 1) * t, 1540) - 100} 0)`}>{BL.slice(L * 7, L * 7 + 7).map((b, i) => <g key={i}><rect x={i * 220} y={(L ? 560 : 430) + b[0] * 180} width={170 + b[1] * 50} height={520} fill={L ? '#12143d' : '#1a1c52'} />{N(8).map((j) => <rect key={j} x={i * 220 + 24 + (j % 4) * 38} y={(L ? 600 : 470) + b[0] * 180 + Math.floor(j / 4) * 60} width={16} height={24} fill="#ffcf70" opacity={(j * 3 + i * 5) % 7 < 2 ? 0.55 : 0.06} />)}</g>)}</g>)}</g>)}
  <rect y={GY} width={W} height={160} fill="#06071c" />
  {N(6).map((i) => { const x = i * SPC - mod(off, SPC) - 340, k = Math.exp(-(((x + 110 - CX) / 400) ** 2)); return <g key={i}><path d={`M${x + 64} 384L${x - 170} ${GY}H${x + 430}L${x + 156} 384Z`} fill="#ffd27a" opacity={0.3 * k} /><Gl x={x + 110} y={384} r={250} c="#ffd98a" o={0.1 + 0.85 * k} /><ellipse cx={x + 130} cy={GY + 8} rx={320} ry={20} fill="#ffd27a" opacity={0.6 * k} /><path d={`M${x} ${GY}V400Q${x} 350 ${x + 50} 350H${x + 100}`} stroke="#05061a" strokeWidth={15} fill="none" /><path d={`M${x - 18} ${GY}h36l-6 -60h-24Z`} fill="#05061a" /><path d={`M${x + 60} 352H${x + 160}L${x + 150} 382H${x + 70}Z`} fill="#05061a" /><rect x={x + 72} y={378} width={76} height={12} rx={6} fill={cm('#4a4470', '#fff6d8', k)} /></g>; })}
  {(() => { const b = Math.abs(wave(t, 9)) * 5, C = '#04040f', Y = GY - 128 - b; return <g><ellipse cx={CX} cy={GY + 12} rx={200} ry={12} fill="#000" opacity={0.5} />{LG(CX - 110, Y + 30, 0.5, '#0d0d26', 14, 0)}{LG(CX + 104, Y + 34, 0.0, '#0d0d26', -12, 1)}<path d={`M${CX - 138} ${Y + 4}C${CX - 214} ${Y - 10} ${CX - 232} ${Y - 86} ${CX - 204 + 16 * wave(t, 3)} ${Y - 150}`} stroke={C} strokeWidth={23} fill="none" strokeLinecap="round" /><path d={`M${CX - 150} ${Y + 16}C${CX - 150} ${Y - 46} ${CX - 60} ${Y - 46} ${CX} ${Y - 36}C${CX + 60} ${Y - 28} ${CX + 100} ${Y - 60} ${CX + 138} ${Y - 62}L${CX + 148} ${Y + 20}C${CX + 130} ${Y + 62} ${CX + 70} ${Y + 48} ${CX} ${Y + 44}C${CX - 60} ${Y + 42} ${CX - 140} ${Y + 66} ${CX - 150} ${Y + 16}Z`} fill={C} /><g transform={`translate(${CX + 158} ${Y - 74 + b * 0.6})`}><ellipse rx={54} ry={45} fill={C} /><path d="M-42 -24L-38 -76L-6 -42ZM8 -42L34 -78L44 -26Z" fill={C} /><ellipse cx={36} cy={12} rx={27} ry={19} fill={C} /><ellipse cx={24} cy={-6} rx={7} ry={9 * (1 - pulse(t * 2, 0.5, 0.03))} fill="#ffe08a" /></g>{LG(CX - 120, Y + 30, 0.0, C, 14, 2)}{LG(CX + 116, Y + 34, 0.5, C, -12, 3)}</g>; })()}
</>;
};

export const Z0660CatStreetlamps: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
