import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0411OrbitWindow: React.FC = () => {
  const t = useT(), C = ['#ff5a5a', '#ffd35a', '#5ad1ff', '#7dffa6'];
  return (
    <Svg>
      <defs><Lg id="wl" a={[0, 0, 1, 1]} s={[[0, '#59657c'], [0.5, '#3a445a'], [1, '#1c2233']]} /><Lg id="ri" a={[0, 0, 1, 1]} s={[[0, '#dfe7f2'], [0.5, '#8591a8'], [1, '#3e475c']]} /><Rg id="ea" a={[900, 900, 620]} u s={[[0, '#2f86d8'], [0.75, '#155aa8'], [0.93, '#0b2f66'], [1, '#6fc3ff']]} /><Rg id="at" a={[820, 1000, 800]} u s={[[0.76, '#7fd0ff', 0.9], [0.85, '#4aa0ff', 0.3], [1, '#4aa0ff', 0]]} /><Lg id="ns" a={[0, 0, 1, 0.5]} s={[[0.35, '#020616', 0], [0.9, '#020616', 0.85]]} /><clipPath id="w"><circle cx={760} cy={540} r={410} /></clipPath><clipPath id="e"><circle cx={820} cy={1000} r={610} /></clipPath><Lg id="tr" a={[0, 0, 1, 0]} s={[[0, '#4fc487'], [0.5, '#2b8d5e'], [1, '#12503d']]} /></defs>
      <Full f="url(#wl)" />
      {[[40, 60, 240, 300], [40, 400, 240, 270], [40, 710, 240, 310], [1260, 40, 620, 150], [1260, 860, 620, 180]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} rx={22} fill="#fff" opacity={0.06} /><rect x={x} y={y} width={w} height={h} rx={22} stroke="#0e1422" strokeWidth={5} fill="none" opacity={0.6} />{[[16, 16], [w - 16, 16], [16, h - 16], [w - 16, h - 16]].map(([a, b], j) => <circle key={j} cx={x + a} cy={y + b} r={5.5} fill="#98a4ba" />)}</g>)}
      {ar(8, (i) => <rect key={i} x={1300 + i * 46} y={900} width={30} height={30} rx={6} fill={C[i % 4]} opacity={f1(0.3 + 0.6 * (wave(t, 1 + (i % 3), i * 0.17) > 0 ? 1 : 0.1))} />)}{ar(3, (i) => <rect key={i} x={1300} y={956 + i * 22} width={f1(180 + 130 * (0.5 + 0.5 * wave(t, 1 + i, i * 0.3)))} height={9} rx={4} fill="#7fd0ff" opacity={0.6} />)}
      <circle cx={768} cy={556} r={494} fill="#0c111d" opacity={0.5} /><circle cx={760} cy={540} r={486} fill="url(#ri)" /><circle cx={760} cy={540} r={438} fill="#222a3b" />{ar(20, (i) => <g key={i}><circle cx={f1(760 + 462 * Math.cos(i * TAU / 20))} cy={f1(540 + 462 * Math.sin(i * TAU / 20))} r={12} fill="#5a667d" /><circle cx={f1(758 + 462 * Math.cos(i * TAU / 20))} cy={f1(538 + 462 * Math.sin(i * TAU / 20))} r={7} fill="#c9d3e4" /></g>)}
      <g clipPath="url(#w)"><rect x={300} y={80} width={960} height={960} fill="#050817" /><Stars t={t} n={260} seed={4} /><circle cx={820} cy={1000} r={800} fill="url(#at)" />
        <g clipPath="url(#e)"><circle cx={820} cy={1000} r={610} fill="url(#ea)" />
          <g transform={`rotate(${f1(t * 60)} 820 1000)`}>{ar(6, (s) => <g key={s} transform={`rotate(${s * 60} 820 1000)`}>{rng(3, 5, (r, i) => { const a = (-90 + (r() - 0.5) * 56) * Math.PI / 180, d = 420 + r() * 150, x = 820 + Math.cos(a) * d, y = 1000 + Math.sin(a) * d; return <path key={i} d={sm(ar(9, (j) => { const q = j / 9 * TAU, m = 34 + r() * 62; return [x + Math.cos(q) * m * 1.5, y + Math.sin(q) * m * 0.7]; }), true)} fill={['#3f9b62', '#7aa85a', '#b9a368'][i % 3]} />; })}{rng(8, 13, (r, i) => { const a = (-90 + (r() - 0.5) * 58) * Math.PI / 180, d = 380 + r() * 215, x = 820 + Math.cos(a) * d, y = 1000 + Math.sin(a) * d, l = 40 + r() * 110; return <path key={i} d={`M${f1(x - l)} ${f1(y + 8)}Q${f1(x)} ${f1(y - 26)} ${f1(x + l)} ${f1(y + 4)}Q${f1(x)} ${f1(y - 4)} ${f1(x - l)} ${f1(y + 8)}Z`} fill="#fff" opacity={f1(0.5 + r() * 0.4)} transform={`rotate(${f1((a * 180) / Math.PI + 90)} ${f1(x)} ${f1(y)})`} />; })}</g>)}</g>
          <rect x={200} y={380} width={1240} height={700} fill="url(#ns)" /></g>
        <path d="M420 330L640 140L760 130L450 520Z" fill="#fff" opacity={0.06} /><path d="M480 640L900 140L930 148L500 690Z" fill="#fff" opacity={0.05} /></g>
      <circle cx={760} cy={540} r={411} stroke="#0c111d" strokeWidth={10} fill="none" />
      <T x={1190} y={930} s={1.16}>
        <path d="M-60 -6L60 -6L46 66L-46 66Z" fill="#c9303f" /><path d="M10 -6L60 -6L46 66L10 66Z" fill="#8c1c30" />
        {[[0, 130, 120], [-78, 108, 116], [-152, 84, 106], [-218, 58, 92]].map(([y, w, h], i) => <path key={i} d={`M0 ${y - h}C${w * 0.3} ${y - h * 0.5} ${w * 0.7} ${y - 22} ${w} ${y}C${w * 0.6} ${y + 20} ${w * 0.3} ${y + 6} 0 ${y + 18}C${-w * 0.3} ${y + 6} ${-w * 0.6} ${y + 20} ${-w} ${y}C${-w * 0.7} ${y - 22} ${-w * 0.3} ${y - h * 0.5} 0 ${y - h}Z`} fill="url(#tr)" stroke="#0e4232" strokeWidth={3} />)}
        {rng(9, 24, (r, i) => { const k = r(), y = -300 + k * 300, x = (r() - 0.5) * 2 * (16 + k * 98), on = 0.5 + 0.5 * wave(t, 2 + (i % 3), r()); return <g key={i}><Glow x={x} y={y} r={30} c={C[i % 4]} o={on} /><circle cx={f1(x)} cy={f1(y)} r={6} fill={mix(C[i % 4], '#ffffff', on * 0.8)} /></g>; })}
        <Glow x={0} y={-322} r={80} c="#ffe38a" /><path d={star(0, -322, 30)} fill="#ffe38a" /></T>
      {[[1420, 420, 92, '#d8364a', '#ffe7b0', 0], [1680, 620, 70, '#2f8fc9', '#fff', 0.35], [1560, 250, 54, '#3aa873', '#ffd35a', 0.7]].map(([x, y, s, c, b, p]: any, i) => <T key={i} x={x + wave(t, 1, p) * 20} y={y + wave(t, 1, p + 0.25) * 26} r={wave(t, 1, p + 0.1) * 24}><rect x={-s} y={-s * 0.72} width={s * 2} height={s * 1.44} rx={6} fill={c} /><rect x={s * 0.3} y={-s * 0.72} width={s * 0.7} height={s * 1.44} fill="#060818" opacity={0.25} /><rect x={-s * 0.18} y={-s * 0.72} width={s * 0.36} height={s * 1.44} fill={b} /><rect x={-s} y={-s * 0.16} width={s * 2} height={s * 0.32} fill={b} /><path d={`M0 ${-s * 0.72}C${-s} ${-s * 1.3} ${-s * 0.8} ${-s * 1.7} 0 ${-s * 0.76}C${s * 0.8} ${-s * 1.7} ${s} ${-s * 1.3} 0 ${-s * 0.72}Z`} fill={b} stroke="#00000030" strokeWidth={3} /></T>)}
    </Svg>
  );
};
