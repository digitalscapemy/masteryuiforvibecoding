import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** pasu dicelup ke dalam glasir dan naik berwarna | turun naik, titis */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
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
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const k = trap(t, 0.06, 0.36, 0.46, 0.78), vy = -10 + 570 * k, CX = 660, LV = 640, wet = t < 0.4 ? ss(0.2, 0.36, t) : 1 - ss(0.9, 0.995, t), VP = 'M-52 0C-44 40 -40 60 -48 96C-130 130 -176 200 -170 290C-164 380 -110 430 -74 440H74C110 430 164 380 170 290C176 200 130 130 48 96C40 60 44 40 52 0Z', rp = mod(t * 4);
return <>
  <Bg c={['#f6eee2', '#e9d8c2', '#d9bf9f']} /><Gl x={560} y={260} r={760} c="#ffffff" o={0.8} /><rect y={930} width={W} height={160} fill="#a8744a" /><path d="M0 938H1920" stroke="#c9946a" strokeWidth={12} />
  {[[1230, 640], [1430, 640], [1640, 640], [1290, 330], [1560, 330]].map(([x, y], i) => <g key={i} opacity={0.6}>{i < 2 && <rect x={1120} y={y * 0 + (i ? 330 : 640)} width={660} height={20} fill="#b58a62" />}<path d={[`M${x - 40} ${y}C${x - 70} ${y - 60} ${x - 50} ${y - 110} ${x - 18} ${y - 126}V${y - 160}H${x + 18}V${y - 126}C${x + 50} ${y - 110} ${x + 70} ${y - 60} ${x + 40} ${y}Z`, `M${x - 56} ${y}L${x - 66} ${y - 90}H${x + 66}L${x + 56} ${y}Z`][i % 2]} fill={['#8fc2b8', '#f2e3cc', '#7fa9c0', '#f2e3cc', '#8fc2b8'][i]} /></g>)}
  <Sd x={CX + 20} y={952} rx={470} ry={40} c="#3a2010" o={0.6} />
  <defs><linearGradient id="by" x1={0} y1={0} x2={1} y2={0}><stop offset={0} stopColor="#f7eadb" /><stop offset={0.35} stopColor="#fffaf2" /><stop offset={1} stopColor="#b9977a" /></linearGradient><linearGradient id="gz" x1={0} y1={0} x2={1} y2={0}><stop offset={0} stopColor="#7fc4b8" /><stop offset={0.3} stopColor="#c9efe4" /><stop offset={0.6} stopColor="#62b0a8" /><stop offset={1} stopColor="#24606a" /></linearGradient><linearGradient id="tk" x1={0} y1={0} x2={1} y2={0}><stop offset={0} stopColor="#8f9aa6" /><stop offset={0.25} stopColor="#dfe6ec" /><stop offset={1} stopColor="#56626e" /></linearGradient><clipPath id="up"><rect x={200} y={-400} width={920} height={400 + LV + 6} /></clipPath><clipPath id="gl"><path d={VP} /></clipPath></defs>
  <ellipse cx={CX} cy={LV} rx={330} ry={62} fill="#3f8f8a" /><ellipse cx={CX} cy={LV + 4} rx={314} ry={54} fill="#7fc9bd" />{k > 0.3 && N(2).map((i) => { const u = mod(rp + i / 2); return <ellipse key={i} cx={CX} cy={LV + 4} rx={150 + u * 160} ry={26 + u * 27} fill="none" stroke="#d6f5ec" strokeWidth={5} opacity={(1 - u) * Math.min(1, (k - 0.3) * 4)} />; })}
  <g clipPath="url(#up)"><path d={`M${CX} -10V${vy - 40}`} stroke="#56626e" strokeWidth={30} /><path d={`M${CX - 7} -10V${vy - 40}`} stroke="#b9c4ce" strokeWidth={8} /><g transform={`translate(${CX} ${vy})`}><rect x={-70} y={-60} width={140} height={44} rx={12} fill="#e8703f" /><path d="M-60 -22L-58 24M60 -22L58 24" stroke="#56626e" strokeWidth={17} strokeLinecap="round" />
    <path d={VP} fill="url(#by)" /><g clipPath="url(#gl)"><path d={`M-200 ${450 - 372 * wet}Q-150 ${432 - 372 * wet} -100 ${450 - 372 * wet}T0 ${450 - 372 * wet}T100 ${450 - 372 * wet}T200 ${450 - 372 * wet}V470H-200Z`} fill="url(#gz)" /><path d="M-120 210C-146 260 -142 330 -116 372" stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.45 + 0.4 * wet} /><path d="M-26 20V86" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} /></g><ellipse rx={52} ry={12} fill="#8a6a50" />
    {t > 0.5 && t < 0.95 && N(6).map((i) => { const u = mod(t * 6 + i / 6), x = -66 + i * 26; return <path key={i} d={`M${x} ${438 + u * u * Math.max(0, LV - vy - 440)}c8 13 8 21 0 23c-8 -2 -8 -10 0 -23Z`} fill="#7fc9bd" opacity={Math.min(1, (0.95 - t) * 8, (t - 0.5) * 10) * (1 - u * 0.3)} />; })}</g></g>
  <path d={`M${CX - 314} ${LV + 4}A314 54 0 0 0 ${CX + 314} ${LV + 4}V${LV + 8}H${CX - 314}Z`} fill="#7fc9bd" opacity={0.0} /><path d={`M${CX - 340} ${LV}A340 66 0 0 0 ${CX + 340} ${LV}V900Q${CX + 340} 960 ${CX} 966Q${CX - 340} 960 ${CX - 340} 900Z`} fill="url(#tk)" /><path d={`M${CX - 340} ${LV}A340 66 0 0 0 ${CX + 340} ${LV}`} stroke="#f2f6f9" strokeWidth={11} fill="none" /><path d={`M${CX - 250} 850V920`} stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.5} />
</>;
};

export const Z0724GlazeDip: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
