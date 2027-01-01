import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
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
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

const arm = (x: number, y: number, w: number, d: string) => ({x, y, w, d});
export const X0407CactusHat: React.FC = () => {
  const t = useT(), C = ['#ff5340', '#ffc845', '#47d6a0', '#ff8b3d'];
  const A = [arm(0, 0, 150, 'M620 930L620 330'), arm(0, 0, 96, 'M620 760C480 770 420 740 420 650L420 520'), arm(0, 0, 90, 'M620 690C760 700 812 660 812 590L812 430')];
  const ribs = (o: number, k: string) => A.map((a, i) => <path key={k + i} d={a.d} transform={`translate(${o * a.w} 0)`} stroke={k} strokeWidth={a.w * 0.1} fill="none" strokeLinecap="round" strokeLinejoin="round" />);
  const S = [[545, 940, 695, 900], [545, 850, 695, 810], [545, 700, 695, 640], [545, 590, 695, 540], [545, 480, 695, 430], [372, 660, 468, 640], [372, 570, 468, 560], [767, 600, 857, 590], [767, 510, 857, 490]];
  return (
    <Svg bg="#14254a">
      <defs><Lg id="sk" s={[[0, '#0d1738'], [0.6, '#1f3a6e'], [1, '#e2703a']]} /></defs><Full f="url(#sk)" />
      {ar(64, (i) => { const y = 24 + i * 12.5, r = mulberry32(i + 5); let d = ''; for (let x = -60 + r() * 90; x < W; ) { const l = 50 + r() * 210; d += `M${f1(x)} ${f1(y + Math.sin(x / 190 + i) * 4)}q${f1(l / 2)} ${f1(-5 + r() * 10)} ${f1(l)} 0`; x += l + 24 + r() * 90; } return <path key={i} d={d} stroke={i < 42 ? '#35558f' : '#f39a55'} strokeWidth={f1(2 + r() * 3)} opacity={0.5} fill="none" />; })}
      {rng(8, 40, (r, i) => { const x = r() * W, y = r() * 520, s = 5 + r() * 15; return <path key={i} d={star(x, y, s * (0.75 + 0.3 * wave(t, 1 + (i % 3), r())), 4, 0.24, i * 20)} fill="#ffe9b0" />; })}
      <circle cx={1490} cy={250} r={112} fill="#ffe9b0" />{ar(13, (i) => <path key={i} d={`M${1490 + 112 * Math.cos(-0.9 + i * 0.15)} ${f1(250 + 112 * Math.sin(-0.9 + i * 0.15))}L${f1(1490 + (40 + (i % 3) * 16) * Math.cos(-0.9 + i * 0.15))} ${f1(250 + (40 + (i % 3) * 16) * Math.sin(-0.9 + i * 0.15))}`} stroke="#e0913f" strokeWidth={6} strokeLinecap="round" />)}
      <path d="M980 860L1050 660L1090 640L1290 640L1330 672L1370 690L1410 860ZM1460 860L1500 740L1530 722L1700 722L1740 760L1780 860Z" fill="#8c2f2b" />{ar(22, (i) => <path key={i} d={`M${1060 + i * 15 + (i > 20 ? 0 : 0)} ${664 + (i % 4) * 14}L${1052 + i * 16} ${790 + (i % 3) * 22}`} stroke="#d9603a" strokeWidth={5} strokeLinecap="round" />)}{ar(12, (i) => <path key={i} d={`M${1520 + i * 17} ${744 + (i % 3) * 12}L${1516 + i * 18} ${830 + (i % 2) * 16}`} stroke="#d9603a" strokeWidth={5} strokeLinecap="round" />)}
      <path d="M0 850C300 810 700 870 1060 845C1400 825 1700 860 1920 835L1920 1080L0 1080Z" fill="#c4552f" />
      {ar(20, (i) => { const y = 872 + i * 11, r = mulberry32(i + 90); let d = ''; for (let x = -60 + r() * 120; x < W; ) { const l = 60 + r() * 260; d += `M${f1(x)} ${f1(y)}q${f1(l / 2)} ${f1(-12 + r() * 8)} ${f1(l)} 0`; x += l + 30 + r() * 150; } return <path key={i} d={d} stroke={i % 3 ? '#7c2a24' : '#f0a055'} strokeWidth={f1(3 + r() * 4)} fill="none" strokeLinecap="round" />; })}
      <ellipse cx={700} cy={1004} rx={260} ry={22} fill="#4a1720" />
      {A.map((a, i) => <path key={i} d={a.d} stroke="#08131f" strokeWidth={a.w + 16} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}{A.map((a, i) => <path key={i} d={a.d} stroke="#1c6a50" strokeWidth={a.w} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
      {ribs(-0.36, '#6fce8c')}{ribs(-0.18, '#44a673')}{ribs(0.02, '#0b2f2c')}{ribs(0.2, '#0b2f2c')}{ribs(0.37, '#08211f')}
      {S.map(([a, b, c, d], i) => <g key={i}><path d={`M${a} ${b}Q${(a + c) / 2} ${(b + d) / 2 + 40} ${c} ${d}`} stroke="#08131f" strokeWidth={6} fill="none" />{ar(i < 5 ? 5 : 3, (j) => { const n = i < 5 ? 4 : 2, k = 0.06 + (j / n) * 0.88, x = lerp(a, c, k), y = lerp(b, d, k) + 80 * k * (1 - k) + 12, on = 0.5 + 0.5 * wave(t, 4, (i * 5 + j) * 0.21), f = C[(i + j) % 4]; return <g key={j}><circle cx={x} cy={y} r={f1(24 + 15 * on)} fill={f} opacity={f1(0.12 + on * 0.28)} /><ellipse cx={x} cy={y} rx={10} ry={13} fill={mix(f, '#fff6d8', on * 0.75)} stroke="#08131f" strokeWidth={4} /></g>; })}</g>)}
      <g transform={`rotate(${f1(wave(t, 1) * 2.5)} 620 330)`}><path d="M520 300C520 170 590 96 690 90C790 90 822 150 836 214C800 176 770 168 744 180C734 220 728 260 724 300Z" fill="#08131f" stroke="#08131f" strokeWidth={14} strokeLinejoin="round" /><path d="M526 300C526 176 594 104 690 98C780 98 812 150 826 200C794 168 764 160 738 172C728 216 722 260 718 300Z" fill="#e23a2e" />{ar(7, (i) => <path key={i} d={`M${706 - i * 14} ${168 + i * 7}C${680 - i * 15} ${190 + i * 6} ${690 - i * 15} 240 ${700 - i * 15} 284`} stroke="#8a1620" strokeWidth={5} fill="none" strokeLinecap="round" opacity={i < 5 ? 1 : 0.5} />)}<circle cx={838} cy={224} r={34} fill="#fff3d8" stroke="#08131f" strokeWidth={8} /><path d="M494 276L746 276C768 290 766 326 744 336L498 336C474 326 474 288 494 276Z" fill="#fff3d8" stroke="#08131f" strokeWidth={8} />{ar(13, (i) => <path key={i} d={`M${508 + i * 19} ${296 + (i % 2) * 16}l10 12`} stroke="#b08d68" strokeWidth={4} strokeLinecap="round" />)}</g>
      <T x={190} y={960}><path d="M-60 40L-52 -20L-30 20L-16 -50L2 16L30 -30L34 20L62 -10L58 40Z" fill="#14503f" stroke="#08131f" strokeWidth={7} strokeLinejoin="round" /></T>
    </Svg>
  );
};
