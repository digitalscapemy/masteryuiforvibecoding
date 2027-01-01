import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** teksi udara berotor mendarat atas menara | turun naik */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const k = trap(t, 0.02, 0.36, 0.6, 0.96), x = mix(1130, 1420, ss(0, 1, k)) - 300 * Math.sin(Math.PI * k) * 0.5, y = mix(210, 548, k), sp = 1 - 0.75 * ss(0.96, 1, k), ro = Math.cos(TAU * t * 60);
const sd = (d: string, f: string, tr = '', o = 0.2) => <g transform={tr}><path d={d} fill="#1d3a5c" opacity={o} transform="translate(8 13)" /><path d={d} fill={f} /></g>;
const cl = (cx: number, cy: number, s: number, f: string, i: number) => <g key={i}>{sd('M-170 30C-190 -10 -140 -44 -104 -30C-92 -84 -20 -96 4 -54C34 -86 92 -68 92 -28C134 -38 172 -6 156 30Z', f, `translate(${cx} ${cy}) scale(${s})`)}</g>;
return <>
  <Bg c={['#7fc0e0', '#c9e4ea', '#ffe3cc', '#ffcfae']} /><circle cx={360} cy={300} r={170} fill="#ffe9c4" /><circle cx={360} cy={300} r={116} fill="#fff6e2" />
  {[0, 1].map((i) => cl(mod(300 + i * 1180 + 2240 * t, 2240) - 160, 210 + i * 190, 0.8 + i * 0.3, '#ffffff', i))}
  {[[120, 760, 120], [270, 820, 150], [930, 790, 130], [1740, 700, 150], [1060, 860, 120]].map(([a, b, w], i) => <g key={i}>{sd(`M${a} 1100V${b}L${a + w / 2} ${b - 50}L${a + w} ${b}V1100Z`, i % 2 ? '#8fb9d4' : '#a7cadd')}</g>)}
  {sd('M1290 1100V690H1550V1100Z', '#2f5f8f')}{N(20).map((i) => <rect key={i} x={1318 + (i % 4) * 54} y={740 + Math.floor(i / 4) * 66} width={36} height={42} rx={4} fill={pulse(mod(t * 2 + (i * 7 % 20) / 20), 0.5, 0.25) > 0.4 ? '#ffd98a' : '#5f92c0'} />)}
  {sd('M1200 690Q1200 650 1240 650H1600Q1640 650 1640 690Z', '#f2855e')}{sd('M1170 650Q1170 628 1196 628H1644Q1670 628 1670 650Z', '#fff3e4')}
  {N(7).map((i) => <circle key={i} cx={1210 + i * 70} cy={639} r={7} fill={cm('#f2855e', '#ffe08a', pulse(mod(t * 6 - i / 7), 0.5, 0.2))} />)}
  <ellipse cx={1420} cy={628} rx={140 * (0.45 + 0.55 * k)} ry={8} fill="#1d3a5c" opacity={0.3 * k} />
  <g transform={`translate(${x} ${y}) rotate(${-7 * Math.sin(Math.PI * 2 * k) * 0.8})`}>
    {sd('M-210 -62H210V-46H-210Z', '#3f78a8')}{[-200, -70, 70, 200].map((q, i) => <g key={i}><rect x={q - 7} y={-92} width={14} height={40} fill="#234a70" /><ellipse cx={q} cy={-96} rx={84} ry={7} fill="#ffffff" opacity={0.55 * sp} /><path d={`M${q - 80 * ro * (i % 2 ? 1 : -1)} -97H${q + 80 * ro * (i % 2 ? 1 : -1)}`} stroke="#fff6ea" strokeWidth={10} strokeLinecap="round" /></g>)}
    {sd('M-150 -10C-150 -50 -90 -66 0 -66C100 -66 160 -40 176 0C182 26 150 44 110 44H-96C-136 44 -150 20 -150 -10Z', '#fffaf1')}<path d="M20 -50C90 -48 138 -26 150 2H20Z" fill="#2f5f8f" /><path d="M-106 -40H2V2H-122Q-124 -26 -106 -40Z" fill="#5f92c0" /><path d="M-148 16H172" stroke="#f2855e" strokeWidth={12} />{sd('M-176 -40L-214 -116H-182L-130 -40Z', '#f2855e')}<path d="M-80 44V74M90 44V74M-120 78H-40M50 78H130" stroke="#234a70" strokeWidth={9} strokeLinecap="round" />
  </g>
  {[0, 1, 2].map((i) => cl(mod(100 + i * 860 + 2600 * t, 2600) - 330, 940 + (i % 2) * 60, 1.7, i % 2 ? '#ffffff' : '#eef6f8', i))}
  {N(2).map((j) => <g key={j}>{sd(sm([[-40, 1100], [-40, 980 + j * 46], ...N(13).map((i) => [i * 165, 985 + j * 46 + 26 * Math.sin(i * 1.7 + j + TAU * t)]), [1980, 980 + j * 46], [1980, 1100]]), j ? '#ffffff' : '#dcebf0')}</g>)}
  <Gr c="#1d3a5c" o={0.07} n={500} />
</>;
};

export const Z0653SkyTaxiPad: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
