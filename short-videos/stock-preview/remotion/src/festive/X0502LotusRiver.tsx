import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0502LotusRiver: React.FC = () => {
  const t = useT(), lot = (x: number, y: number, s: number, c: string[], p: number, k: any) => { const b = wave(t, 2, p) * 5 * s, g = 0.8 + 0.12 * wave(t, 5, p) + 0.08 * wave(t, 9, p); return <g key={k} transform={`translate(${f1(x)} ${f1(y + b)}) scale(${f1(s)})`}>
    <ellipse cy={34} rx={250} ry={54} fill={c[2]} opacity={0.2 * g} />{ar(7, (i) => <ellipse key={i} cx={f1(wave(t, 2, i * 0.17 + p) * 10)} cy={60 + i * 26} rx={f1(110 - i * 11)} ry={7} fill={i % 2 ? '#ffd9a0' : c[1]} opacity={f1(0.5 - i * 0.06)} />)}
    <path d="M-170 20C-120 60 120 60 170 20C120 44 -120 44 -170 20Z" fill="#2f7a62" /><path d="M-190 14C-140 -6 -60 20 0 24C60 20 140 -6 190 14C140 52 -140 52 -190 14Z" fill="#3f9a78" />
    {[[-62, 150], [-38, 158], [38, 158], [62, 150]].map(([a, l], i) => <path key={'o' + i} d={`M0 20C${-l * 0.34} ${-l * 0.2} ${-l * 0.26} ${-l * 0.8} 0 ${-l}C${l * 0.26} ${-l * 0.8} ${l * 0.34} ${-l * 0.2} 0 20Z`} fill={c[0]} transform={`rotate(${a * 1.14} 0 14)`} />)}<Glow x={0} y={-54} r={190} c="#ffd98a" o={g} />
    {[[-44, 138], [-22, 148], [0, 152], [22, 148], [44, 138]].map(([a, l], i) => <g key={i} transform={`rotate(${a} 0 14)`}><path d={`M0 22C${-l * 0.36} ${-l * 0.16} ${-l * 0.28} ${-l * 0.76} 0 ${-l}C${l * 0.28} ${-l * 0.76} ${l * 0.36} ${-l * 0.16} 0 22Z`} fill="url(#pe)" opacity={0.8} /><path d={`M0 10V${-l * 0.86}`} stroke="#fff" strokeWidth={2} opacity={0.4} /></g>)}
    <path d={`M0 -14C-13 -30 ${f1(-9 + wave(t, 7, p) * 4)} -56 ${f1(wave(t, 6, p) * 5)} -74C${f1(10 + wave(t, 7, p) * 4)} -54 13 -30 0 -14Z`} fill="#fffbe0" />
    {[[-66, 104], [-34, 110], [0, 112], [34, 110], [66, 104]].map(([a, l], i) => <g key={'f' + i} transform={`translate(0 8) rotate(${a} 0 14)`}><path d={`M0 22C${-l * 0.42} ${-l * 0.1} ${-l * 0.32} ${-l * 0.72} 0 ${-l}C${l * 0.32} ${-l * 0.72} ${l * 0.42} ${-l * 0.1} 0 22Z`} fill={i % 2 ? c[1] : c[0]} opacity={0.94} /><path d={`M0 10V${-l * 0.8}M-9 4Q-20 ${-l * 0.4} -9 ${-l * 0.72}M9 4Q20 ${-l * 0.4} 9 ${-l * 0.72}`} stroke="#fff" strokeWidth={2} opacity={0.45} fill="none" /></g>)}</g>; };
  const K = [['#f25f8f', '#ff9ab8', '#ff8fb4'], ['#ff8a5c', '#ffc09a', '#ffb07a'], ['#c46fe0', '#e0a8f5', '#d89af0']], L = [[0, 452, 0.16, 1, 0], [0.35, 462, 0.18, 1, 1], [0.7, 456, 0.17, 1, 2], [0.15, 520, 0.3, 1, 0], [0.6, 540, 0.34, 1, 1], [0.9, 510, 0.28, 1, 2], [0.3, 640, 0.56, 1, 2], [0.8, 680, 0.62, 1, 0], [0.5, 850, 1.05, 1, 0], [0.02, 880, 1.1, 1, 1]];
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#0a0f36'], [0.7, '#2b2c6e'], [1, '#5f4a8f']]} /><Lg id="wa" s={[[0, '#3a3a78'], [0.3, '#1c2458'], [1, '#080c2a']]} /><Lg id="pe" s={[[0, '#ff9ab8'], [0.5, '#ffd0c0'], [1, '#fff2c8']]} /></defs><rect width={W} height={430} fill="url(#sk)" /><Stars t={t} n={120} seed={4} h={330} />
      <circle cx={1500} cy={150} r={64} fill="#fff2d2" /><Glow x={1500} y={150} r={260} c="#fff2d2" o={0.5} /><path d="M0 430C160 330 300 350 430 300C560 340 700 400 860 380C1040 300 1200 330 1330 260C1480 320 1660 370 1920 330V440H0Z" fill="#26295f" /><path d="M0 436C240 390 520 420 760 400C1060 420 1400 380 1920 410V450H0Z" fill="#14173f" />
      {[[240, 1], [330, 0.7], [1690, 1.1]].map(([x, s], i) => <T key={i} x={x} y={428} s={s}><path d="M-60 0V-46H60V0Z" fill="#0c0e2c" /><path d="M-92 -40C-60 -52 -40 -76 0 -84C40 -76 60 -52 92 -40Z" fill="#0c0e2c" />{[-30, 0, 30].map((u) => <rect key={u} x={u - 8} y={-32} width={16} height={18} fill="#ffcf7a" opacity={0.9} />)}</T>)}
      <rect y={430} width={W} height={650} fill="url(#wa)" /><ellipse cx={1500} cy={470} rx={60} ry={9} fill="#fff2d2" opacity={0.5} />{rng(9, 110, (r, i) => { const k = r(), y = 440 + 620 * k ** 1.5, l = 20 + 130 * k; return <path key={i} d={`M${f1(mod(r() * W + t * (W + 200), W + 200) - 100)} ${f1(y)}q${f1(l / 2)} ${f1(-3 - 6 * k)} ${f1(l)} 0`} stroke="#8f9ae0" strokeWidth={f1(1 + 3 * k)} fill="none" opacity={f1(0.14 + 0.18 * r())} strokeLinecap="round" />; })}
      {L.map(([u, y, s, k, c], i) => { const wd = W + 560 * s + 60, x = mod(u + t * k) * wd - 280 * s - 30; return lot(x, y + Math.sin(u * 9 + 0) * 4, s, K[c], u, i); })}
      <path d="M-20 1100C40 960 20 880 60 780C80 880 70 980 90 1100ZM80 1100C130 1000 130 940 180 870C180 950 150 1010 150 1100ZM1940 1100C1880 970 1890 900 1850 800C1830 900 1840 1000 1820 1100Z" fill="#050820" />
    </Svg>
  );
};
