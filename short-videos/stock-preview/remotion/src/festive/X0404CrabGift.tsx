import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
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
const Ball: React.FC<{x: number; y: number; r: number; c: string; ry?: number}> = ({x, y, r, c, ry}) => <g>{[c, 'url(#sh)', 'url(#hi)'].map((f) => <ellipse key={f} cx={x} cy={y} rx={r} ry={ry ?? r} fill={f} />)}</g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0404CrabGift: React.FC = () => {
  const t = useT(), bob = Math.abs(wave(t, 5)) * 12, tl = wave(t, 5) * 2;
  const clay = (d: string, c: string) => <g><path d={d} fill={c} /><path d={d} fill="url(#cs)" /></g>;
  const ground = (sp: number) => mod(t * sp) * W;
  return (
    <Svg>
      <defs><Lg id="bg" s={[[0, '#8fe0dc'], [0.7, '#c9f1e6'], [1, '#e9f8ea']]} /><Lg id="sa" s={[[0, '#f6d79c'], [1, '#d9a663']]} /><Lg id="cs" a={[0.2, 0, 0.7, 1]} s={[[0, '#fff', 0.42], [0.4, '#fff', 0], [0.6, '#3a0f22', 0], [1, '#3a0f22', 0.42]]} /></defs>
      <Full f="url(#bg)" />
      {[0, 1].map((c) => <g key={c} transform={`translate(${f1(ground(1) - c * W)} 0)`}>{[[160, 330, '#7ccfc9'], [620, 250, '#96dcd4'], [1060, 360, '#7ccfc9'], [1500, 280, '#96dcd4']].map(([x, h, f], i) => <path key={i} d={`M${+x - 280} 780C${+x - 200} ${780 - +h} ${+x - 60} ${740 - +h} ${+x + 30} ${770 - +h}C${+x + 180} ${800 - +h} ${+x + 240} 700 ${+x + 300} 780Z`} fill={f as string} />)}</g>)}
      <path d="M0 740C500 722 1200 752 1920 736L1920 1080L0 1080Z" fill="url(#sa)" />
      {[0, 1].map((c) => <g key={c} transform={`translate(${f1(ground(2) - c * W)} 0)`}>
        {rng(14, 90, (r, i) => <ellipse key={i} cx={f1(r() * W)} cy={f1(765 + r() * 300)} rx={f1(4 + r() * 13)} ry={f1(3 + r() * 6)} fill={r() > 0.5 ? '#c48d4d' : '#ffeaba'} opacity={0.75} />)}
        {[[300, 800, '#ff7f79'], [1130, 790, '#ff9d5c'], [1700, 815, '#e86fa3']].map(([x, y, f], i) => <T key={i} x={+x} y={+y}><Shade x={6} y={4} w={90} h={14} />{[-34, -10, 14, 38].map((a, j) => clay(`M${-14 + j * 7} 0C${-20 + a} -40 ${a * 1.5 - 12} -80 ${a * 2 - 14} ${-110 - (j % 2) * 34}C${a * 2} ${-132 - (j % 2) * 34} ${a * 2 + 18} ${-112 - (j % 2) * 34} ${a * 1.6 + 12} -76C${a + 16} -40 ${8 + j * 6} -20 ${10 + j * 5} 0Z`, f as string))}</T>)}
        {[[720, 1000], [1480, 960], [90, 985]].map(([x, y], i) => <T key={i} x={x} y={y} r={i * 30}>{clay(star(0, 0, 52, 5, 0.5), ['#ffcf4d', '#ff8b6a', '#fff3dc'][i])}</T>)}
      </g>)}
      <Shade x={1010} y={935} w={430} h={46} />
      <T x={1000} y={900 - bob} r={tl}>
        {ar(4, (i) => { const p = mod(t * 5 + i * 0.25) * TAU, fx = -230 + i * 78 + Math.cos(p) * 42, fy = 28 + bob - Math.max(0, Math.sin(p)) * 42, kx = -130 + i * 46 + Math.cos(p) * 16; return <g key={i}><path d={`M${-60 + i * 30} -70Q${f1(kx - 30)} -120 ${f1(fx)} ${f1(fy)}`} stroke="#b93a2e" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${-62 + i * 30} -76Q${f1(kx - 34)} -128 ${f1(fx - 3)} ${f1(fy - 8)}`} stroke="#f4664b" strokeWidth={17} fill="none" strokeLinecap="round" /></g>; })}
        {clay('M-176 -78C-190 -150 -110 -184 -40 -176C40 -170 60 -60 20 -36C-50 -14 -160 -18 -176 -78Z', '#f0563f')}
        {[[-150, -250, 0], [-88, -268, 0.3]].map(([x, y, p], i) => { const e = wave(t, 2, p) * 12; return <g key={i}><path d={`M${-120 + i * 42} -150Q${-130 + i * 40} -210 ${f1(x + e)} ${y}`} stroke="#e04c38" strokeWidth={17} fill="none" strokeLinecap="round" /><Ball x={x + e} y={y - 16} r={34} c="#fffdf5" /><circle cx={f1(x + e - 12)} cy={y - 14} r={16} fill="#2a1726" /><circle cx={f1(x + e - 17)} cy={y - 21} r={5} fill="#fff" /></g>; })}
        <path d="M-150 -84Q-116 -58 -84 -80" stroke="#7d1f1f" strokeWidth={8} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${f1(wave(t, 5, 0.2) * 6)} -170 -90)`}><path d="M-160 -96Q-230 -80 -262 -120" stroke="#e04c38" strokeWidth={34} fill="none" strokeLinecap="round" />{clay('M-236 -112C-262 -190 -330 -226 -372 -200C-340 -190 -326 -176 -318 -158C-352 -176 -388 -160 -392 -128C-360 -84 -280 -72 -236 -112Z', '#f4664b')}</g>
        <T x={120} y={-50} r={10 + wave(t, 5, 0.1) * 2}>{clay('M-150 -260C-60 -272 80 -272 170 -258C182 -170 182 -80 168 6C70 20 -50 20 -146 6C-160 -80 -160 -170 -150 -260Z', '#2b9fb3')}{rng(5, 15, (r, i) => <circle key={i} cx={f1(-130 + r() * 280)} cy={f1(-240 + r() * 225)} r={f1(9 + r() * 7)} fill="#fff6dc" />)}{clay('M-14 -268L34 -268L36 16L-16 16Z', '#f23d5c')}{clay('M-170 -292C-60 -306 90 -306 190 -290C198 -270 196 -248 188 -232C80 -222 -60 -222 -168 -232C-178 -250 -178 -274 -170 -292Z', '#39b8c9')}{clay('M-16 -302L36 -302L38 -226L-18 -226Z', '#f23d5c')}{clay('M10 -296C-50 -400 -150 -388 -128 -324C-112 -284 -40 -288 10 -296Z', '#ff5a74')}{clay('M10 -296C60 -404 170 -388 148 -322C130 -284 60 -288 10 -296Z', '#ff5a74')}<Ball x={10} y={-304} r={28} c="#f23d5c" /></T>
      </T>
      <ellipse cx={1010} cy={948} rx={520} ry={16} fill="#8fd6cf" opacity={0.25} />
    </Svg>
  );
};
