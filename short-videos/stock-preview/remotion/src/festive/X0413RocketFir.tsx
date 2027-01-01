import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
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
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0413RocketFir: React.FC = () => {
  const t = useT(), b = wave(t, 2) * 12, C = ['#ffd24a', '#ff6f59', '#f7ead0'];
  return (
    <Svg bg="#0f4c5c">
      <path d="M0 0H1920V1080H0Z" fill="#0f4c5c" /><circle cx={1290} cy={520} r={560} fill="#136274" /><circle cx={1290} cy={520} r={410} fill="#197a8a" />
      {rng(6, 54, (r, i) => { const x = r() * W, y = mod(r() + t * (1 + (i % 2))) * 1200 - 60, s = 5 + r() * 15; return i % 3 ? <path key={i} d={`M${f1(x)} ${f1(y)}v${f1(30 + s * 7)}`} stroke="#f7ead0" strokeWidth={3.5} opacity={0.4} strokeLinecap="round" /> : <path key={i} d={star(x, y, s + 6, 4, 0.2)} fill={C[i % 2]} />; })}
      <T x={330} y={790}><circle r={190} fill="#ff6f59" /><path d="M-190 0A190 190 0 0 1 -60 -180C-120 -60 -100 90 60 180A190 190 0 0 1 -190 0Z" fill="#d94f45" /><path d={`M-290 60C-340 110 -120 110 90 10C270 -76 330 -130 270 -140`} stroke="#ffd24a" strokeWidth={17} fill="none" strokeLinecap="round" /><circle cx={70} cy={-70} r={24} fill="#ffa08a" /><circle cx={10} cy={80} r={34} fill="#ffa08a" /></T>
      <T x={1720} y={210}><circle r={74} fill="#f7ead0" /><circle cx={-20} cy={-14} r={15} fill="#dcc8a2" /><circle cx={24} cy={20} r={22} fill="#dcc8a2" /></T>
      <path d={sm(ar(9, (i) => [1290 + Math.sin(i * 1.1 - t * TAU * 2) * i * 4, 900 + i * 32]))} stroke="#f7ead0" strokeWidth={0} fill="none" />
      <g transform={`translate(1290 ${f1(500 + b)}) rotate(${f1(8 + wave(t, 1) * 2)})`}>
        {[[118, 300, '#ff6f59'], [80, 235, '#ffa23e'], [44, 160, '#ffe9a0']].map(([w, l, c]: any, i) => { const f = l * (1 + 0.1 * wave(t, 10, i * 0.2) + 0.05 * wave(t, 17, i * 0.3)), s = wave(t, 8, i * 0.15) * 12; return <path key={i} d={`M${-w / 1.4} 336C${-w} ${336 + f * 0.45} ${-w * 0.35 + s} ${336 + f * 0.66} ${s} ${336 + f}C${w * 0.35 + s} ${336 + f * 0.66} ${w} ${336 + f * 0.45} ${w / 1.4} 336Z`} fill={c} />; })}
        {ar(7, (i) => { const k = mod(t * 3 + i / 7); return <circle key={i} cx={f1(Math.sin(i * 2.4) * (40 + k * 120))} cy={f1(470 + k * 260)} r={f1((14 + (i % 3) * 8) * (1 - k))} fill={C[i % 3]} />; })}
        <path d="M-90 190C-230 250 -250 340 -236 420C-190 350 -130 330 -60 320ZM90 190C230 250 250 340 236 420C190 350 130 330 60 320Z" fill="#ff6f59" /><path d="M90 190C230 250 250 340 236 420C226 350 170 290 90 260Z" fill="#c23f3c" />
        <rect x={-62} y={290} width={124} height={56} rx={10} fill="#f7ead0" /><rect x={14} y={290} width={48} height={56} rx={10} fill="#d2bd94" /><path d="M-62 310H62M-62 326H62" stroke="#0f4c5c" strokeWidth={5} />
        {[[300, 218, 210], [170, 182, 210], [40, 146, 200], [-80, 108, 190], [-190, 70, 160]].map(([y, w, h], i) => <g key={i}><path d={`M0 ${y - h}C${w * 0.42} ${y - h * 0.5} ${w * 0.84} ${y - 50} ${w} ${y - 12}C${w * 0.66} ${y + 20} ${w * 0.33} ${y - 12} 0 ${y + 10}C${-w * 0.33} ${y - 12} ${-w * 0.66} ${y + 20} ${-w} ${y - 12}C${-w * 0.84} ${y - 50} ${-w * 0.42} ${y - h * 0.5} 0 ${y - h}Z`} fill={i % 2 ? '#2f9e6e' : '#23855c'} /><path d={`M0 ${y - h}C${w * 0.42} ${y - h * 0.5} ${w * 0.84} ${y - 50} ${w} ${y - 12}C${w * 0.66} ${y + 20} ${w * 0.33} ${y - 12} 0 ${y + 10}C${w * 0.3} ${y - 50} ${w * 0.3} ${y - 110} 0 ${y - h}Z`} fill="#0b4a44" opacity={0.45} />{ar(5 - (i > 3 ? 2 : 0), (j) => { const n = i > 3 ? 2 : 4, q = j / n - 0.5, x = q * w * 1.64, yy = y - 20 - Math.abs(q) * 12 + 8, on = wave(t, 3, (i + j) * 0.2) > 0; return <circle key={j} cx={f1(x)} cy={f1(yy)} r={13} fill={on ? C[(i + j) % 3] : '#e9b43f'} stroke="#0b3a44" strokeWidth={3} />; })}</g>)}
        <circle cy={70} r={56} fill="#f7ead0" /><circle cy={70} r={41} fill="#103f5c" /><path d="M-28 58A32 32 0 0 1 10 40" stroke="#9fe0e8" strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d={star(0, -372, 58, 5, 0.44, -90 + wave(t, 2) * 8)} fill="#ffd24a" /><path d="M0 -330V-300" stroke="#ffd24a" strokeWidth={10} />
      </g>
      {ar(60, (i) => <rect key={i} x={0} y={i * 18} width={W} height={2} fill="#000" opacity={0.045} />)}
    </Svg>
  );
};
