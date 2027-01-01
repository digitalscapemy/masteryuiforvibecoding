import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Ball: React.FC<{x: number; y: number; r: number; c: string; ry?: number}> = ({x, y, r, c, ry}) => <g>{[c, 'url(#sh)', 'url(#hi)'].map((f) => <ellipse key={f} cx={x} cy={y} rx={r} ry={ry ?? r} fill={f} />)}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0438Firebird: React.FC = () => {
  const t = useT(), G = '#ffc23c';
  const flower = (x: number, y: number, s: number, c: string, d: string, k: number) => <T key={k} x={x} y={y} s={s} r={wave(t, 1, k * 0.17) * 5}>{ar(6, (i) => <path key={i} d="M0 0C-34 -26 -30 -72 0 -78C30 -72 34 -26 0 0Z" fill={i % 2 ? c : d} transform={`rotate(${i * 60})`} />)}{ar(6, (i) => <path key={i} d="M0 -20V-56" stroke={G} strokeWidth={4} strokeLinecap="round" transform={`rotate(${i * 60})`} />)}<circle r={19} fill={G} />{ar(8, (i) => <circle key={i} cx={f1(Math.cos(i * 0.785) * 11)} cy={f1(Math.sin(i * 0.785) * 11)} r={3.4} fill="#a51c26" />)}</T>;
  const vine = (d: string, k: number) => <path key={k} d={d} stroke="#3f8f5a" strokeWidth={6} fill="none" strokeLinecap="round" />;
  const feather = (a: number, l: number, i: number) => { const sw = wave(t, 1, i * 0.06) * 7 + wave(t, 2, i * 0.09) * 2, on = 0.5 + 0.5 * wave(t, 3, -i * 0.12), c = ['#e2322f', '#ff7a2a', '#d3203a'][i % 3]; return <g key={i} transform={`rotate(${f1(a + sw)})`}><path d={`M0 0C${l * 0.3} ${-46} ${l * 0.7} ${-30} ${l} 0C${l * 0.7} 30 ${l * 0.3} 46 0 0Z`} fill={c} opacity={0.5} /><path d={`M0 0Q${l * 0.5} ${-18} ${l} 0`} stroke={G} strokeWidth={6} fill="none" />{ar(13, (j) => { const k = 0.16 + j * 0.055, h = 44 * Math.sin(Math.PI * k); return <path key={j} d={`M${l * k} ${-8 * Math.sin(Math.PI * k)}q16 ${-h * 0.7} 40 ${-h}M${l * k} ${-8 * Math.sin(Math.PI * k)}q16 ${h * 0.7} 40 ${h}`} stroke={j % 2 ? G : '#ff9a3c'} strokeWidth={4} fill="none" strokeLinecap="round" />; })}<g transform={`translate(${l} 0)`}><circle r={74} fill={G} opacity={0.14 + 0.16 * on} /><path d="M-54 0C-40 -50 30 -56 64 0C30 56 -40 50 -54 0Z" fill={G} /><path d="M-38 0C-26 -36 22 -40 46 0C22 40 -26 36 -38 0Z" fill="#b3182c" /><circle cx={4} r={21} fill={['#2fb5a0', '#3f7fe0', '#2fb5a0'][i % 3]} /><circle cx={0} cy={-6} r={6} fill="#fff" opacity={0.9} />{ar(7, (j) => <circle key={j} cx={f1(-20 + j * 13)} cy={f1(-38 + Math.abs(j - 3) * 4.5)} r={4} fill="#fff3c4" />)}</g></g>; };
  return (
    <Svg bg="#0d0709">
      <defs><Rg id="bg" a={[0.62, 0.55, 0.75]} s={[[0, '#3a0f14'], [0.5, '#1a080c'], [1, '#080405']]} /><Rg id="bd" a={[0.4, 0.3, 0.8]} s={[[0, '#ffb13c'], [0.5, '#e8412b'], [1, '#8f1023']]} /></defs><Full f="url(#bg)" /><Glow x={1180} y={560} r={700} c="#ff6a2a" o={0.3 + 0.06 * wave(t, 2)} />
      {vine('M0 1040C260 960 420 1060 640 990C760 950 800 900 780 850', 1)}{vine('M1920 1030C1700 970 1560 1050 1400 1010', 2)}{vine('M1920 40C1800 90 1700 40 1600 80', 3)}{vine('M0 30C90 80 170 40 260 90C300 120 300 160 280 190', 4)}
      {ar(18, (i) => { const u = [[90, 1016], [190, 1000], [330, 1010], [460, 1030], [590, 1006], [700, 966], [1880, 1018], [1780, 1000], [1640, 1016], [1500, 1030], [1860, 62], [1760, 62], [60, 52], [150, 56], [240, 82], [780, 880], [380, 1020], [1700, 60]][i]; return <T key={i} x={u[0]} y={u[1]} r={(i % 2 ? -70 : 60) + wave(t, 1, i * 0.1) * 6}><path d={leaf(66, 20)} fill={['#3f8f5a', '#6fbf6a'][i % 2]} /><path d="M6 0H56" stroke={G} strokeWidth={3} /></T>; })}
      {flower(130, 950, 1, '#e2322f', '#ff6f5a', 1)}{flower(520, 970, 1.1, '#f4e3c0', '#ffc8a0', 2)}{flower(1800, 950, 1.2, '#e2322f', '#ff6f5a', 3)}{flower(1830, 110, 0.9, '#f4e3c0', '#ffc8a0', 4)}{flower(150, 120, 0.9, '#e2322f', '#ff6f5a', 5)}
      <path d="M700 905C860 850 1100 880 1500 800" stroke="#6b3a1c" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M700 900C860 845 1100 872 1500 794" stroke="#c98a3c" strokeWidth={6} fill="none" strokeLinecap="round" />
      <g transform={`translate(1130 690) rotate(${f1(wave(t, 1) * 2)})`}>
        <g transform="translate(70 -10)">{ar(9, (i) => feather(-112 + i * 17, 430 + 60 * Math.sin(i * 1.3), i))}</g>
        <path d="M-20 110L-40 176M30 110L40 166" stroke={G} strokeWidth={11} strokeLinecap="round" /><path d="M-72 180l32 -6l20 14M10 172l30 -8l24 10" stroke={G} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M130 10C110 100 20 140 -60 110C-140 76 -160 0 -150 -70C-146 -130 -170 -180 -200 -230C-180 -290 -110 -290 -86 -236C-60 -170 -30 -130 40 -110C100 -90 140 -50 130 10Z" fill="url(#bd)" stroke={G} strokeWidth={5} />
        {ar(4, (r) => ar(5 - (r > 2 ? 1 : 0), (i) => <path key={r + '' + i} d={`M${-120 + i * 34 + (r % 2) * 16} ${-50 + r * 34}q17 26 34 0`} stroke={G} strokeWidth={4.5} fill="none" strokeLinecap="round" />))}
        <g transform={`rotate(${f1(wave(t, 2, 0.1) * 7)} -40 -60)`}><path d="M-60 -80C0 -130 130 -130 230 -70C190 -60 170 -50 150 -30C120 -20 100 0 60 10C0 20 -50 -20 -60 -80Z" fill="#b3182c" stroke={G} strokeWidth={5} />{ar(5, (i) => <path key={i} d={`M${-30 + i * 24} ${-76 + i * 8}C${30 + i * 24} ${-96 + i * 10} ${80 + i * 22} ${-90 + i * 14} ${120 + i * 16} ${-70 + i * 14}`} stroke={i % 2 ? G : '#ff9a3c'} strokeWidth={6} fill="none" strokeLinecap="round" />)}<circle cx={-20} cy={-62} r={17} fill="#2fb5a0" stroke={G} strokeWidth={5} /></g>
        <path d="M-196 -244L-262 -226L-200 -214Z" fill={G} /><circle cx={-154} cy={-244} r={13} fill="#fff3c4" /><circle cx={-156} cy={-244} r={7} fill="#1a080c" />{[-34, -8, 18].map((a, i) => <g key={i} transform={`rotate(${f1(a + wave(t, 2, i * 0.15) * 7)} -140 -276)`}><path d="M-140 -276V-346" stroke={G} strokeWidth={5} /><circle cx={-140} cy={-354} r={12} fill={['#e2322f', '#2fb5a0', '#e2322f'][i]} stroke={G} strokeWidth={4} /></g>)}
        <path d={`M-246 -222V${-170}`} stroke={G} strokeWidth={4} /><g transform={`rotate(${f1(wave(t, 2, 0.25) * 9)} -246 -222)`}><path d="M-246 -222V-176" stroke={G} strokeWidth={4} /><rect x={-256} y={-182} width={20} height={14} fill={G} /><Ball x={-246} y={-134} r={36} c="#d3203a" /><path d="M-280 -138Q-246 -120 -212 -138" stroke={G} strokeWidth={5} fill="none" /></g>
      </g>
      {rng(7, 50, (r, i) => { const k = mod(r() + t * (1 + (i % 2))), a = r() * 800; return <circle key={i} cx={f1(760 + a + wave(t, 2, r()) * 30)} cy={f1(960 - k * 900)} r={f1(2 + r() * 5)} fill={['#ffd76a', '#ff8a3c'][i % 2]} opacity={f1(Math.sin(Math.PI * k) * 0.9)} />; })}
      <rect x={24} y={24} width={W - 48} height={H - 48} rx={26} stroke={G} strokeWidth={5} fill="none" opacity={0.8} />
    </Svg>
  );
};
