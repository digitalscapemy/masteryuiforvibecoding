import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
/** Hablur salji enam lengan (garis). */
const flake = (x: number, y: number, r: number, a = 0) => ar(6, (i) => { const q = a + (i * TAU) / 6, c = Math.cos(q), s = Math.sin(q), P = (u: number, v: number) => `${f1(x + (c * u - s * v) * r)} ${f1(y + (s * u + c * v) * r)}`; return `M${P(0, 0)}L${P(1, 0)}M${P(0.45, 0)}L${P(0.68, 0.2)}M${P(0.45, 0)}L${P(0.68, -0.2)}M${P(0.7, 0)}L${P(0.88, 0.15)}M${P(0.7, 0)}L${P(0.88, -0.15)}`; }).join('');
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Ball: React.FC<{x: number; y: number; r: number; c: string; ry?: number}> = ({x, y, r, c, ry}) => <g>{[c, 'url(#sh)', 'url(#hi)'].map((f) => <ellipse key={f} cx={x} cy={y} rx={r} ry={ry ?? r} fill={f} />)}</g>;

export const X0454EnamelPins: React.FC = () => {
  const t = useT(), E = '#e9b95a';
  const M: React.ReactNode[] = [
    <g><path d="M-70 -50H50V20C50 62 -70 62 -70 20Z" fill="#d6404a" /><path d="M50 -34C96 -34 96 26 50 26V8C72 8 72 -16 50 -16Z" fill="#d6404a" /><path d="M-78 -52C-78 -84 58 -84 58 -52C58 -36 30 -44 20 -30C10 -40 -20 -22 -30 -38C-50 -26 -78 -34 -78 -52Z" fill="#fff6ea" /><path d="M-40 -74h26v-18h-26ZM0 -78h24v-18H0Z" fill="#fff" /><path d="M-70 10H50" stroke="#fff6ea" strokeWidth={10} strokeDasharray="14 10" /></g>,
    <g><circle cy={34} r={54} fill="#f4faff" /><circle cy={-38} r={38} fill="#f4faff" /><path d="M-38 -14C-10 6 10 6 38 -14L40 6C10 26 -10 26 -40 6Z" fill="#2f8f6a" /><path d="M-34 -64H34V-76H-34ZM-22 -76V-112H22V-76Z" fill="#2b3350" /><circle cx={-13} cy={-42} r={5} fill="#2b3350" /><circle cx={13} cy={-42} r={5} fill="#2b3350" /><path d="M0 -34L26 -26L0 -24Z" fill="#ff8a3c" /><circle cy={30} r={6} fill="#2b3350" /><circle cy={54} r={6} fill="#2b3350" /></g>,
    <g><path d="M-44 70H40V34C74 30 84 -14 64 -28C50 -36 40 -22 40 -10V-44C40 -92 -44 -92 -44 -44Z" fill="#3f86d6" /><path d="M-54 92H50V58H-54Z" fill="#fff" /><path d={flake(-2, -14, 34)} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>,
    <g><path d="M0 -100L44 -40H24L64 16H36L80 74H-80L-36 16H-64L-24 -40H-44Z" fill="#2f8f6a" /><path d="M-14 74H14V98H-14Z" fill="#8a5a34" />{[[-10, -34], [20, 2], [-26, 20], [34, 50], [-10, 54], [-48, 58]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill={['#ffd257', '#ff6a6a', '#fff'][i % 3]} />)}<path d={star(0, -100, 24)} fill="#ffd257" /></g>,
    <g><path d="M-62 -30C-62 -100 62 -100 62 -30C62 30 30 40 30 70H-30C-30 40 -62 30 -62 -30Z" fill="#ffd257" /><path d="M-76 72C-76 54 76 54 76 72C76 88 -76 88 -76 72Z" fill="#ffc02e" /><circle cy={96} r={15} fill="#b5742a" /><path d="M-14 -92C-50 -130 -60 -84 0 -86C60 -84 50 -130 14 -92Z" fill="#d6404a" /></g>,
    <g><path d="M-70 -20C-70 -74 -20 -84 0 -50C20 -84 70 -74 70 -20C70 30 20 60 0 86C-20 60 -70 30 -70 -20Z" fill="#c98a4f" /><path d="M-54 -20C-54 -56 -18 -64 0 -34C18 -64 54 -56 54 -20C54 18 16 40 0 62C-16 40 -54 18 -54 -20Z" stroke="#fff" strokeWidth={7} strokeDasharray="3 14" strokeLinecap="round" fill="none" /><circle cx={-20} cy={-6} r={6} fill="#4a2a1c" /><circle cx={20} cy={-6} r={6} fill="#4a2a1c" /><path d="M-16 14Q0 28 16 14" stroke="#4a2a1c" strokeWidth={6} fill="none" strokeLinecap="round" /></g>,
    <g><path d="M-44 -90H20V20C20 40 78 36 78 66C78 92 20 92 -14 90C-52 88 -48 40 -44 20Z" fill="#d6404a" /><path d="M-54 -98H30V-60H-54Z" fill="#fff" /><path d="M36 42C60 44 78 48 78 66C78 82 50 90 30 90Z" fill="#fff" /><path d="M-44 44C-20 44 -14 70 -14 90C-52 88 -48 60 -44 44Z" fill="#fff" /><path d={star(-12, -14, 20)} fill="#ffd257" /></g>,
    <g><circle r={82} fill="#27406e" /><circle cx={28} cy={-26} r={22} fill="#fff3c4" /><path d="M-82 10C-50 -10 -10 20 20 6C50 -6 70 10 81 14A82 82 0 0 1 -81 14Z" fill="#fff" /><path d="M-40 16L-18 -28L4 16ZM-12 22L14 -38L40 22Z" fill="#2f8f6a" /></g>,
    <g><path d="M-16 90V-40C-16 -104 74 -104 74 -40V-26H42V-40C42 -66 16 -66 16 -40V90Z" fill="#fff" />{[-10, 24, 58].map((y) => <path key={y} d={`M-16 ${y + 22}L16 ${y}V${y + 18}L-16 ${y + 40}Z`} fill="#d6404a" />)}<path d="M-8 -78L14 -58M46 -88L36 -60M74 -52L44 -42" stroke="#d6404a" strokeWidth={15} /></g>,
    <g><path d="M-74 60C-74 -10 -40 -46 0 -46C40 -46 74 -10 74 60Z" fill="#a66a42" /><path d="M-38 -30C-70 -50 -80 -90 -60 -112M-58 -66L-84 -70M38 -30C70 -50 80 -90 60 -112M58 -66L84 -70" stroke="#6b4026" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={-26} cy={-2} r={9} fill="#2b1a1c" /><circle cx={26} cy={-2} r={9} fill="#2b1a1c" /><circle cy={28} r={21} fill="#e2303c" /><circle cx={-6} cy={21} r={6} fill="#fff" /><path d="M-74 60C-74 78 74 78 74 60Z" fill="#2f8f6a" /></g>];
  const P = [[1000, 210], [1260, 190], [1530, 230], [1790, 190], [1110, 500], [1390, 480], [1670, 510], [960, 800], [1240, 810], [1520, 800], [1790, 820]];
  return (
    <Svg bg="#d2a06c">
      <defs>{M.map((m, i) => <g key={i} id={'p' + i}>{m}</g>)}<Lg id="gl" a={[0, 0, 1, 0]} s={[[0, '#fff', 0], [0.5, '#fff', 0.75], [1, '#fff', 0]]} /><Lg id="wd" s={[[0, '#a9703f'], [1, '#6f4223']]} /></defs>
      {rng(3, 900, (r, i) => <ellipse key={i} cx={f1(r() * W)} cy={f1(r() * H)} rx={f1(3 + r() * 9)} ry={f1(2 + r() * 6)} fill={['#b98450', '#e6bd8a', '#9c6a3a', '#c8925c'][i % 4]} opacity={0.65} />)}
      <path d="M0 0H1920V1080H0Z M34 34V1046H1886V34Z" fillRule="evenodd" fill="url(#wd)" /><path d="M34 34H1886V1046H34Z" stroke="#4a2a16" strokeWidth={5} fill="none" opacity={0.5} />
      {P.map(([x, y], i) => { const k = i % M.length, a = wave(t, 1 + (i % 2), i * 0.13) * 7, g = mod(t * 2 - i * 0.09) * 620 - 310; return <g key={i} transform={`translate(${x} ${y}) rotate(${f1(a)}) scale(1.2)`}><g transform="translate(10 15)" opacity={0.32}><use href={`#p${k}`} stroke="#2a1508" strokeWidth={17} strokeLinejoin="round" style={{filter: 'brightness(0)'}} /></g><g stroke={E} strokeWidth={13} strokeLinejoin="round"><use href={`#p${k}`} /></g><g stroke="#fff2c4" strokeWidth={3} strokeLinejoin="round" transform="translate(-4 -5)" opacity={0.9}><use href={`#p${k}`} /></g><use href={`#p${k}`} /><clipPath id={'k' + i}><circle r={104} /></clipPath><g clipPath={`url(#k${i})`}><path d={`M${f1(g - 24)} -130L${f1(g + 24)} -130L${f1(g - 40)} 130L${f1(g - 88)} 130Z`} fill="url(#gl)" opacity={0.7} /></g></g>; })}
      {[[90, 90, '#d6404a'], [1830, 90, '#3f86d6'], [90, 990, '#ffd257'], [820, 990, '#2f8f6a']].map(([x, y, c]: any, i) => <g key={i}><ellipse cx={x + 12} cy={y + 16} rx={26} ry={20} fill="#3a1e0c" opacity={0.35} /><Ball x={x} y={y} r={24} c={c} /></g>)}
    </Svg>
  );
};
