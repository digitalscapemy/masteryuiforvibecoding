import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** pinggan pecah di muka pintu Denmark: pinggan jatuh, serpihan melantun. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const PL = [['#ffffff', '#2f6db0'], ['#fbe9d0', '#c9432f'], ['#ffffff', '#e0a02f'], ['#dcebf2', '#1f7a6a']];
const SHD = rnd(17, 64, 6), PILE = rnd(3, 90, 5);
const plate = (c: string[]) => <><circle r={92} fill={lit(c[0], -0.12)} cx={3} cy={5} /><circle r={92} fill={c[0]} /><circle r={80} fill="none" stroke={c[1]} strokeWidth={7} /><circle r={52} fill={lit(c[0], -0.05)} /><g fill={c[1]}>{rep(8, (i) => <path key={i} d="M0 -12C-10 -22 -9 -38 0 -44C9 -38 10 -22 0 -12Z" transform={`rotate(${i * 45})`} />)}</g><circle r={6} fill={c[1]} /></>;

export const N0852SmashedPlates: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#b9cdd8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#c9372e #a82a24" /><LG id="d" s="#1f5a7a #143f58" /><LG id="s" s="#f7fbfd #cfdfe8" /></defs>
<rect {...R(W, H)} fill="url(#w)" />{rep(18, (i) => <path key={i} d={`M0 ${i * 52}H1920`} stroke="#8a1f1b" strokeWidth={5} opacity={0.5} />)}
<path d="M640 860V150H1280V860Z" fill="#f4efe4" /><path d="M690 860V200H1230V860Z" fill="url(#d)" /><path d="M640 150L960 60L1280 150V120L960 24L640 120Z" fill="#f4efe4" /><path d="M640 122L960 26L1280 122L1290 108L960 4L630 108Z" fill="#fff" />
<g fill="none" stroke="#0f3247" strokeWidth={8}><rect x={740} y={250} width={190} height={230} /><rect x={990} y={250} width={190} height={230} /><rect x={740} y={530} width={190} height={270} /><rect x={990} y={530} width={190} height={270} /></g><rect x={744} y={254} width={182} height={222} fill="#ffdf96" opacity={0.9 + 0.1 * wave(t, 3)} /><rect x={994} y={254} width={182} height={222} fill="#ffdf96" opacity={0.9 + 0.1 * wave(t, 3, 0.3)} /><path d="M835 254V476M744 365H926M1085 254V476M994 365H1176" stroke="#0f3247" strokeWidth={7} /><circle cx={958} cy={520} r={15} fill="#e2b34a" />
<g transform="translate(960 250)">{rep(26, (i) => { const a = (i / 26) * TAU; return <g key={i} transform={`translate(${Math.cos(a) * 78} ${Math.sin(a) * 78}) rotate(${i * 50})`}><path d="M-26 0C-10 -14 10 -14 26 0C10 14 -10 14 -26 0Z" fill={i % 2 ? '#2f7a4f' : '#3f9a63'} />{i % 3 === 0 && <circle r={8} fill="#e03c34" />}</g>; })}<path d="M0 74C-40 50 -52 100 -8 84L-26 130M0 74C40 50 52 100 8 84L26 130" stroke="#f2c84b" strokeWidth={12} fill="none" /></g>
{[330, 1590].map((x, k) => <g key={x}><rect x={x - 110} y={250} width={220} height={300} fill="#f4efe4" /><rect x={x - 88} y={272} width={176} height={256} fill="#ffe3a0" /><path d={`M${x} 272V528M${x - 88} 400H${x + 88}`} stroke="#f4efe4" strokeWidth={12} /><path d={`M${x - 124} 548H${x + 124}V570H${x - 124}Z`} fill="#f4efe4" /><path d={`M${x - 120} 548q60 -22 120 -6t120 6z`} fill="#fff" /><g transform={`translate(${x} 480)`}><rect x={-8} y={-50} width={16} height={50} fill="#fff" /><path d="M0 -50C-10 -64 -4 -74 0 -88C6 -74 10 -64 0 -50Z" fill="#ffae2f" transform={`scale(${1 + 0.08 * wave(t, 5, k * 0.3)})`} /></g></g>)}
<path d="M560 860H1360V920H560Z" fill="#8f9aa2" /><path d="M500 920H1420V990H500Z" fill="#7b878f" /><path d="M560 860q120 -18 240 0t240 0t320 0v10H560Z" fill="#fff" /><path d="M0 980C300 930 620 1000 960 970S1600 940 1920 980V1080H0Z" fill="url(#s)" />
{PILE.map((s, i) => { const x = 960 + (s[0] - 0.5) * 760 * (0.5 + s[1] * 0.5), y = 960 + (1 - Math.abs(s[0] - 0.5) * 2) * -58 * s[2] + s[3] * 20, c = PL[i % 4]; return <g key={i} transform={`translate(${x} ${y}) rotate(${s[4] * 360})`}><path d="M-30 14L-16 -24L22 -20L34 12Z" fill={c[0]} stroke="#6b7a84" strokeOpacity={0.35} strokeWidth={2.5} /><path d="M-22 -2L24 -6" stroke={c[1]} strokeWidth={6} /></g>; })}
{rep(4, (i) => { const u = md(t * 2 + i / 4), x = 830 + ((i * 97) % 290), fall = cl(u / 0.45), y = -130 + fall * fall * 1020, c = PL[i]; if (u < 0.45) return <g key={i} transform={`translate(${x} ${y}) rotate(${fall * 300 + i * 60}) scale(1 ${0.55 + 0.45 * Math.cos(fall * 5 + i)})`}>{plate(c)}</g>; const v = (u - 0.45) / 0.55; return <g key={i}>{SHD.slice(i * 16, i * 16 + 16).map((s, q) => { const a = -Math.PI * (0.08 + 0.84 * s[0]), sp = 240 + s[1] * 380; return <g key={q} transform={`translate(${x + Math.cos(a) * sp * v} ${890 + Math.sin(a) * sp * v + 720 * v * v}) rotate(${s[2] * 360 + v * 700 * (s[3] - 0.5)}) scale(${0.5 + s[4] * 0.9})`} opacity={1 - ss(0.72, 1, v)}><path d="M-26 12L-10 -24L24 -14L30 14Z" fill={c[0]} stroke="#6b7a84" strokeOpacity={0.35} strokeWidth={2.5} /><path d="M-18 0L24 -4" stroke={c[1]} strokeWidth={7} /></g>; })}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
