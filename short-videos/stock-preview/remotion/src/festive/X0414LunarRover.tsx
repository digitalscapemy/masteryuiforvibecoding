import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: sudut (x,y,z), saiz (a,b,h). c = [atas, kiri, kanan]. */
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => { const P = (i: number, j: number, k: number) => iso(x + i * a, y + j * b, z + k * h); return <g><path d={poly([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)])} fill={c[0]} stroke={c[0]} /><path d={poly([P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0)])} fill={c[1]} stroke={c[1]} /><path d={poly([P(1, 1, 1), P(1, 0, 1), P(1, 0, 0), P(1, 1, 0)])} fill={c[2]} stroke={c[2]} /></g>; };
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0414LunarRover: React.FC = () => {
  const t = useT(), G = 320, off = mod(t * 2) * G * 3, bp = (p: number) => wave(t, 6, p) * 4, cols = [['#ff6b75', '#b32540', '#8a1834'], ['#58c792', '#2b8a60', '#1c6348'], ['#7fc2ff', '#3a7fd0', '#285ba0'], ['#ffd873', '#d99a2e', '#aa7220']];
  const crater = (x: number, y: number, r: number, k: number) => { const p = iso(x, y); return <g key={k} transform={`translate(${f1(p[0])} ${f1(p[1])})`}><ellipse rx={r * 1.18} ry={r * 0.66} fill="#c8ccdc" /><ellipse rx={r} ry={r * 0.54} fill="#767c98" /><path d={`M${-r} 0A${r} ${r * 0.54} 0 0 0 ${r} 0A${r} ${r * 0.34} 0 0 1 ${-r} 0Z`} fill="#a9aec6" /></g>; };
  const wheel = (x: number, y: number, k: string) => { const p = iso(x, y, 40); return <g key={k} transform={`translate(${f1(p[0])} ${f1(p[1])}) skewY(30)`}><ellipse cx={-16} cy={-8} rx={46} ry={50} fill="#171b30" /><ellipse rx={46} ry={50} fill="#343b5c" /><g transform={`scale(1 1.08) rotate(${f1(t * 360 * 7)})`}>{ar(12, (i) => <path key={i} d="M0 -45V-36" stroke="#9aa4c8" strokeWidth={8} transform={`rotate(${i * 30})`} />)}<circle r={25} fill="#dfe5f7" />{ar(5, (i) => <path key={i} d="M0 0V-22" stroke="#59628a" strokeWidth={6} transform={`rotate(${i * 72})`} />)}<circle r={8} fill="#ff6b75" /></g></g>; };
  const gift = (x: number, y: number, z: number, a: number, b: number, h: number, c: string[]) => <g><Box x={x} y={y} z={z} a={a} b={b} h={h} c={c} /><Box x={x + a * 0.4} y={y} z={z} a={a * 0.2} b={b} h={h + 0.5} c={['#fff6da', '#fff6da', 'none']} /><Box x={x} y={y + b * 0.4} z={z} a={a} b={b * 0.2} h={h + 0.6} c={['#fff6da', 'none', '#e4d3a6']} /></g>;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#0a0d2a'], [1, '#232a5e']]} /><Lg id="mo" s={[[0, '#9ba1bc'], [1, '#686e8c']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={150} seed={9} h={560} />
      <Glow x={330} y={210} r={300} c="#6fc0ff" /><circle cx={330} cy={210} r={112} fill="#3186d6" /><path d="M250 150C290 110 350 110 370 140C350 190 300 180 280 210C250 220 236 180 250 150ZM330 240C380 210 430 230 430 256C410 300 370 320 340 310C350 280 320 262 330 240Z" fill="#59b27a" /><path d="M442 210A112 112 0 0 1 250 290A130 130 0 0 0 400 124A112 112 0 0 1 442 210Z" fill="#06102e" opacity={0.55} />
      <path d="M0 560C400 480 700 540 1000 500C1400 450 1700 520 1920 480V1080H0Z" fill="#4a5074" /><path d="M0 640C500 580 900 640 1920 560V1080H0Z" fill="url(#mo)" />
      <clipPath id="gr"><path d="M0 660C500 600 900 660 1920 580V1080H0Z" /></clipPath><g clipPath="url(#gr)"><g transform="translate(1180 690)">{ar(5, (j) => ar(1, () => { const o = (j - 3) * G * 3; return <g key={j}>{[[0, 380, 74], [500, 250, 40], [230, -330, 46], [640, -250, 30], [780, 470, 54], [150, 640, 34]].map(([x, y, r], i) => crater(x + o + off * 1, y, r, i))}</g>; }))}</g></g>
      <g transform="translate(1180 690)">
        {[-86, 86].map((y) => { const a = iso(160, y), b = iso(1900, y); return <path key={y} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#4d5373" strokeWidth={28} strokeDasharray="12 20" strokeDashoffset={f1(-mod(t * 60) * 32)} opacity={0.6} />; })}
        <ellipse cx={0} cy={32} rx={330} ry={140} fill="#1a1e3a" opacity={0.42} />
        {[-130, 10, 150].map((x) => wheel(x, -110, 'b' + x))}
        <g transform={`translate(0 ${f1(bp(0))})`}><Box x={-210} y={-100} z={62} a={420} b={200} h={34} c={['#eef1fb', '#b6bedb', '#8a93b8']} /><Box x={-200} y={-90} z={96} a={110} b={180} h={84} c={['#f6f8ff', '#8fd4ff', '#5fa9e0']} />
          {[[-180, 40], [-180, -40]].map(([x, y], i) => { const p = iso(x - 24, y + 50, 82); return <g key={i}><Glow x={p[0]} y={p[1]} r={70} c="#fff0a0" /><circle cx={p[0]} cy={p[1]} r={13} fill="#fffbe0" /></g>; })}
          <g transform={`translate(0 ${f1(bp(0.2))})`}>{gift(-60, -90, 96, 110, 96, 84, cols[1])}{gift(70, -92, 96, 120, 90, 60, cols[3])}</g>
          <g transform={`translate(0 ${f1(bp(0.35) * 1.4)})`}>{gift(64, 12, 96, 124, 82, 100, cols[0])}{gift(-66, 20, 96, 100, 74, 56, cols[2])}{gift(-50, -80, 181, 84, 72, 50, cols[0])}</g>
          {(() => { const p = iso(128, -48, 158 + bp(0.3)); return <T x={p[0]} y={p[1]} r={wave(t, 6, 0.1) * 2}><rect x={-9} y={-24} width={18} height={30} fill="#7a4a2c" />{[[-20, 76, 86], [-72, 58, 78], [-118, 40, 66]].map(([y, w, h], i) => <g key={i}><path d={`M0 ${y - h}L${w} ${y}Q0 ${y + 26} ${-w} ${y}Z`} fill="#3bb07a" /><path d={`M0 ${y - h}L${w} ${y}Q${w * 0.5} ${y + 15} 0 ${y + 13}Z`} fill="#1f7a5a" /></g>)}<path d={star(0, -194, 24)} fill="#ffe07a" />{ar(7, (i) => <circle key={i} cx={[-36, 22, 44, -14, -26, 18, 2][i]} cy={[-24, -16, -30, -64, -84, -90, -122][i]} r={6.5} fill={wave(t, 4, i * 0.3) > 0 ? '#ffe9a0' : '#ff6b75'} />)}</T>; })()}
          {(() => { const p = iso(-150, -60, 180); return <g><path d={`M${p[0]} ${p[1]}V${p[1] - 110}`} stroke="#dfe5f7" strokeWidth={7} /><g transform={`rotate(${f1(wave(t, 1) * 24)} ${p[0]} ${p[1] - 110})`}><path d={`M${p[0] - 54} ${p[1] - 130}Q${p[0]} ${p[1] - 74} ${p[0] + 54} ${p[1] - 130}Q${p[0]} ${p[1] - 112} ${p[0] - 54} ${p[1] - 130}Z`} fill="#f6f8ff" /><path d={`M${p[0]} ${p[1] - 108}v-46`} stroke="#ff6b75" strokeWidth={5} /><circle cx={p[0]} cy={p[1] - 156} r={8} fill="#ff6b75" /></g></g>; })()}
        </g>
        {[-130, 10, 150].map((x) => wheel(x, 110, 'f' + x))}
        {rng(5, 16, (r, i) => { const k = mod(t * 6 + r()), p = iso(190 + k * 260, r() > 0.5 ? 100 : -100, Math.sin(k * Math.PI) * 70 * r()); return <circle key={i} cx={f1(p[0])} cy={f1(p[1])} r={f1(4 + 13 * k)} fill="#c8ccdc" opacity={f1(0.5 * (1 - k))} />; })}
      </g>
    </Svg>
  );
};
