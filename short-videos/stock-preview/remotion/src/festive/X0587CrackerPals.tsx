import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
/** n+1 titik tali melendut antara a dan b. */
const sag = (a: number[], b: number[], d: number, n: number) => ar(n + 1, (i) => { const k = i / n; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * d * k * (1 - k)]; });

export const X0587CrackerPals: React.FC = () => {
  const t = useT(), C = [['#f2555a', '#ff8a8a', '#c8383f'], ['#ffb84c', '#ffd68a', '#e0922c'], ['#f2555a', '#ff8a8a', '#c8383f'], ['#ff8ab0', '#ffb4cc', '#e0648c'], ['#f2555a', '#ff8a8a', '#c8383f']], K = '#5a2c34';
  return (
    <Svg bg="#ffe9dc">
      <defs><Lg id="bg" s={[[0, '#ffe3d8'], [1, '#fff3e4']]} /></defs><Full f="url(#bg)" />{ar(13, (i) => <rect key={i} x={i * 160} y={0} width={80} height={830} fill="#ffd9cc" opacity={0.55} />)}<path d="M0 830H1920V1080H0Z" fill="#ffcfa8" /><path d="M0 830H1920V850H0Z" fill="#fff6ec" /><ellipse cx={960} cy={960} rx={820} ry={80} fill="#ffb98a" opacity={0.6} /><ellipse cx={960} cy={960} rx={740} ry={62} fill="#ffe0c0" />
      {ar(9, (i) => { const p = sag([-40, 60], [1960, 60], 70, 8)[i]; return i < 8 ? <g key={i} transform={`translate(${f1(p[0] + 120)} ${f1(p[1] + 16)}) rotate(${f1(wave(t, 2, i * 0.12) * 6)})`}><path d="M-44 0H44L0 76Z" fill={['#ff8ab0', '#ffb84c', '#8ad0c0', '#f2555a'][i % 4]} /></g> : null; })}<path d={sm(sag([-40, 50], [1960, 50], 75, 10))} stroke="#e8a890" strokeWidth={7} fill="none" />
      {C.map(([a, b, d], i) => { const x = 380 + i * 290, u = mod(t * 4 - i * 0.2), j = u < 0.5 ? Math.sin(Math.PI * u / 0.5) : 0, sq = u >= 0.5 && u < 0.7 ? Math.sin(Math.PI * (u - 0.5) / 0.2) * 0.13 : u > 0.88 ? (u - 0.88) * 0.9 : u < 0.1 ? (0.1 - u) * 1.08 : 0, w = wave(t, 2, i * 0.2), s = [0.96, 1.12, 1.24, 1.08, 0.94][i], bl = Math.max(0, 1 - Math.abs(mod(t * 2 + i * 0.27) - 0.5) * 24), hp = j > 0.35; return <g key={i}><ellipse cx={x} cy={952} rx={f1(96 * s * (1 - j * 0.35))} ry={16} fill="#e08a5c" opacity={0.45} /><g transform={`translate(${x} ${f1(945 - j * 150)}) rotate(${f1(w * 7)}) scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`}>
        <path d={`M0 -330C${f1(-10 + w * 10)} -370 ${f1(40 + w * 20)} -380 ${f1(26 + w * 30)} -420`} stroke={K} strokeWidth={10} fill="none" strokeLinecap="round" /><path d={star(26 + w * 30, -428, 32 + 6 * wave(t, 8, i * 0.2), 8, 0.5, t * 90)} fill="#ffd84c" stroke="#ffa53c" strokeWidth={6} strokeLinejoin="round" />{[-1, 1].map((q) => <g key={q}><path d={`M${q * 84} -160Q${q * (126 + j * 10)} ${f1(-170 - j * 40)} ${q * (136 + j * 8)} ${f1(-130 - j * 120 + (q > 0 ? w : -w) * 14)}`} stroke={d} strokeWidth={24} strokeLinecap="round" fill="none" /><path d={`M${q * 40} -24V${f1(-4 + (hp ? 10 : 0))}`} stroke={d} strokeWidth={28} strokeLinecap="round" /></g>)}
        <rect x={-92} y={-330} width={184} height={316} rx={44} fill={a} /><path d="M-62 -318C-84 -318 -80 -280 -80 -240V-80" stroke={b} strokeWidth={19} strokeLinecap="round" fill="none" opacity={0.85} /><rect x={-92} y={-292} width={184} height={26} fill="#ffe08a" /><rect x={-92} y={-66} width={184} height={26} fill="#ffe08a" />{[-60, -20, 20, 60].map((q) => <circle key={q} cx={q} cy={-53} r={6} fill={d} />)}
        {[-1, 1].map((q) => <g key={q}>{hp ? <path d={`M${q * 38 - 16} -184Q${q * 38} -206 ${q * 38 + 16} -184`} stroke={K} strokeWidth={9} fill="none" strokeLinecap="round" /> : <g><ellipse cx={q * 38} cy={-188} rx={14} ry={f1(Math.max(2, 18 * (1 - bl)))} fill={K} />{bl < 0.5 && <circle cx={q * 38 - 4} cy={-195} r={5.5} fill="#fff" />}</g>}<ellipse cx={q * 62} cy={-154} rx={17} ry={11} fill="#ff9aa8" opacity={a === '#ffb84c' ? 0.9 : 1} /></g>)}<path d={hp ? 'M-19 -162Q0 -116 19 -162Z' : 'M-15 -160Q0 -142 15 -160'} fill={hp ? '#8f2438' : 'none'} stroke={K} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g></g>; })}
      {rng(5, 28, (r, i) => { const k = mod(r() + t), x = r() * W, y = -30 + k * 940; return <g key={i} transform={`translate(${f1(x + wave(t, 1, r()) * 30)} ${f1(y)}) rotate(${f1(k * 360 * (i % 2 ? 1 : -1) + i * 40)})`} opacity={f1(Math.min(1, Math.sin(Math.PI * k) * 3))}>{i % 3 === 0 ? <path d={star(0, 0, 15)} fill="#ffd84c" /> : i % 3 === 1 ? <rect x={-10} y={-6} width={20} height={12} rx={3} fill="#f2555a" /> : <circle r={9} fill="#8ad0c0" />}</g>; })}
    </Svg>
  );
};
