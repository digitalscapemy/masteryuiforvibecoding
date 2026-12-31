import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tangki koi bulat dari atas: kawanan ikan berenang satu pusingan, lantai batu kosong di kiri. */
const C = {x: 1235, y: 545, r: 640};
type Koi = {R: number; a: number; len: number; w: number; base: string; pat: string; seed: number; k: number};
const HALF: Koi[] = [
  {R: 505, a: 0.02, len: 300, w: 46, base: '#fdf6ea', pat: '#e8481f', seed: 3, k: 7},
  {R: 480, a: 0.19, len: 260, w: 39, base: '#f59a23', pat: '#ffd27a', seed: 8, k: 8},
  {R: 520, a: 0.35, len: 280, w: 43, base: '#fbf4e6', pat: '#23262e', seed: 14, k: 6},
  {R: 315, a: 0.12, len: 240, w: 37, base: '#2b2f38', pat: '#f28a2a', seed: 52, k: 6},
  {R: 300, a: 0.36, len: 215, w: 34, base: '#ffffff', pat: '#de3d1d', seed: 41, k: 8},
];
/** Setiap ikan ada kembar bertentangan, jadi separuh pusingan sudah menutup loop. */
const KOI: Koi[] = HALF.flatMap((f) => [f, {...f, a: f.a + 0.5, seed: f.seed + 1000}]);
const N = 22;
const prof = (u: number) => (u < 0.12 ? 0.62 + 0.38 * Math.sin((u / 0.12) * Math.PI / 2) : Math.pow(Math.cos(((u - 0.12) / 0.88) * Math.PI / 2), 0.75) * 0.93 + 0.07) * (u < 0.02 ? 0.72 : 1);
const smooth = (p: number[][]) => p.map((q, i) => (i ? `L${q[0].toFixed(1)} ${q[1].toFixed(1)}` : `M${q[0].toFixed(1)} ${q[1].toFixed(1)}`)).join('');

const Fish: React.FC<{f: Koi; t: number; shadow?: boolean}> = ({f, t, shadow}) => {
  const head = TAU * (t / 2 + f.a);
  const at = (u: number, off: number) => {
    const an = head - (u * f.len) / f.R;
    const sway = Math.sin(TAU * (f.k * t - u * 0.95 + (f.a % 0.5))) * (4 + 24 * u * u) * (f.len / 280);
    const r = f.R + sway + off;
    return [C.x + Math.cos(an) * r, C.y + Math.sin(an) * r];
  };
  const L: number[][] = [], R: number[][] = [];
  for (let i = 0; i <= N; i++) { const u = i / N; L.push(at(u, f.w * prof(u))); R.push(at(u, -f.w * prof(u))); }
  const body = smooth([...L, ...R.reverse()]) + 'Z';
  const flap = Math.sin(TAU * (f.k * t + (f.a % 0.5))) * 0.05;
  const fin = (s: number, u0: number, l: number, back: number) => {
    const a = at(u0, s * f.w * 0.85), b = at(u0 + back + flap, s * (f.w + l)), c = at(u0 + back + 0.12 + flap, s * (f.w + l * 0.7)), d = at(u0 + 0.13, s * f.w * 0.8);
    return `M${a}Q${at(u0 + 0.02, s * (f.w + l * 0.75))} ${b}Q${at(u0 + back + 0.1, s * (f.w + l))} ${c}Q${at(u0 + 0.16, s * (f.w + 6))} ${d}Z`;
  };
  const tail = `M${at(0.95, 3)}Q${at(1.1, 22)} ${at(1.27, 40)}Q${at(1.2, 12)} ${at(1.14, 0)}Q${at(1.2, -12)} ${at(1.25, -40)}Q${at(1.1, -22)} ${at(0.95, -3)}Z`;
  if (shadow) return <g fill="#0b2e2c" opacity={0.36} transform="translate(-34 46)"><path d={body} /><path d={tail} /><path d={fin(1, 0.2, 44, 0.16)} /><path d={fin(-1, 0.2, 44, 0.16)} /></g>;
  const r = mulberry32(f.seed % 1000), id = `k${f.seed}`;
  const spots = Array.from({length: 5}, (_, i) => ({u: 0.05 + i * 0.18 + r() * 0.05, o: (r() - 0.5) * f.w * 0.9, a: 0.07 + r() * 0.06, b: 0.35 + r() * 0.45}));
  return (
    <g>
      <clipPath id={id}><path d={body} /></clipPath>
      <g fill={f.base} opacity={0.78} stroke="#fff" strokeOpacity={0.35} strokeWidth={1.5}>
        <path d={fin(1, 0.2, 44, 0.16)} /><path d={fin(-1, 0.2, 44, 0.16)} /><path d={fin(1, 0.56, 20, 0.1)} /><path d={fin(-1, 0.56, 20, 0.1)} /><path d={tail} />
      </g>
      <path d={body} fill={f.base} />
      <g clipPath={`url(#${id})`}>
        {spots.map((s, i) => {
          const p: number[][] = [];
          for (let k = 0; k < 14; k++) { const q = (k / 14) * TAU, j = 1 + 0.22 * Math.sin(q * 3 + i * 2); p.push(at(s.u + Math.cos(q) * s.a * j, s.o + Math.sin(q) * f.w * s.b * j)); }
          return <path key={i} d={smooth(p) + 'Z'} fill={f.pat} stroke={f.pat} strokeWidth={6} strokeLinejoin="round" />;
        })}
        <path d={smooth(L)} fill="none" stroke="#12363a" strokeOpacity={0.3} strokeWidth={16} transform="translate(-3 3)" />
        <path d={smooth(Array.from({length: 15}, (_, i) => at(0.14 + i * 0.055, -f.w * 0.12)))} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={9} strokeLinecap="round" />
      </g>
      <path d={smooth(Array.from({length: 9}, (_, i) => at(0.3 + i * 0.045, Math.sin(i / 8 * Math.PI) * 5)))} fill="none" stroke={f.base === '#2b2f38' ? '#59606e' : '#d9c8ac'} strokeWidth={5} strokeLinecap="round" />
      {[1, -1].map((s) => <circle key={s} cx={at(0.075, s * f.w * 0.62)[0]} cy={at(0.075, s * f.w * 0.62)[1]} r={5} fill="#14181d" />)}
      {[1, -1].map((s) => <path key={s} d={`M${at(0.0, s * f.w * 0.35)}Q${at(-0.03, s * f.w * 0.7)} ${at(-0.02, s * f.w * 0.95)}`} stroke={f.base} strokeWidth={3} fill="none" strokeLinecap="round" />)}
    </g>
  );
};

const Pad: React.FC<{x: number; y: number; r: number; a: number; t: number; ph: number}> = ({x, y, r, a, t, ph}) => (
  <g transform={`translate(${x + wave(t, 1, ph) * 9} ${y + wave(t, 1, ph + 0.25) * 7}) rotate(${a + wave(t, 1, ph) * 5})`}>
    <path d={`M0 0L${r * 0.97} ${-r * 0.2}A${r} ${r} 0 1 0 ${r * 0.97} ${r * 0.2}Z`} fill="#0b2e2c" opacity={0.35} transform="translate(-14 20)" />
    <path d={`M0 0L${r * 0.97} ${-r * 0.2}A${r} ${r} 0 1 0 ${r * 0.97} ${r * 0.2}Z`} fill="#5f9b4e" stroke="#9cc56b" strokeWidth={4} />
    {Array.from({length: 11}, (_, i) => { const q = 0.45 + (i / 10) * (TAU - 0.9); return <path key={i} d={`M0 0L${Math.cos(q) * r * 0.9} ${Math.sin(q) * r * 0.9}`} stroke="#86b862" strokeWidth={2.4} />; })}
  </g>
);

export const F301KoiTank: React.FC = () => {
  const t = useT();
  const r = mulberry32(9);
  const stones: React.ReactNode[] = [];
  for (let y = -1; y < 8; y++) for (let x = -1; x < 14; x++) {
    const ox = (y % 2) * 80, w = 156, c = ['#cbc8b8', '#c2c0b1', '#d3d0c1', '#c7c3b2'][Math.floor(r() * 4)];
    stones.push(<rect key={`${x}-${y}`} x={x * 160 + ox} y={y * 150 + 6} width={w} height={146} rx={9} fill={c} />);
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#a9a797'}}>
      <defs>
        <radialGradient id="wa" cx="0.6" cy="0.36" r="0.75"><stop offset="0" stopColor="#63b3a2" /><stop offset="0.55" stopColor="#2f8580" /><stop offset="1" stopColor="#14535a" /></radialGradient>
        <linearGradient id="rim" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3efe2" /><stop offset="1" stopColor="#97917f" /></linearGradient>
        <linearGradient id="lt" x1="1" y1="0" x2="0" y2="0.6"><stop offset="0" stopColor="#fff7dc" stopOpacity="0.45" /><stop offset="1" stopColor="#5b6a60" stopOpacity="0.12" /></linearGradient>
        <clipPath id="tank"><circle cx={C.x} cy={C.y} r={C.r} /></clipPath>
      </defs>
      {stones}
      <rect width={W} height={H} fill="url(#lt)" />
      <circle cx={C.x - 46} cy={C.y + 58} r={C.r + 74} fill="#4d5248" opacity={0.32} />
      <circle cx={C.x} cy={C.y} r={C.r + 62} fill="url(#rim)" />
      <circle cx={C.x} cy={C.y} r={C.r + 8} fill="#6d6b5c" />
      <circle cx={C.x} cy={C.y} r={C.r} fill="url(#wa)" />
      <g clipPath="url(#tank)">
        {Array.from({length: 7}, (_, i) => <circle key={i} cx={C.x} cy={C.y} r={110 + i * 92} fill="none" stroke="#0f474c" strokeOpacity={0.24} strokeWidth={3} />)}
        <circle cx={C.x} cy={C.y} r={54} fill="#123f45" /><circle cx={C.x} cy={C.y} r={54} fill="none" stroke="#7fb8a8" strokeWidth={5} opacity={0.6} />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={C.x + Math.cos(i / 12 * TAU) * 34} cy={C.y + Math.sin(i / 12 * TAU) * 34} r={5} fill="#061f24" />)}
        {KOI.map((f) => <Fish key={f.seed} f={f} t={t} shadow />)}
        {KOI.map((f) => <Fish key={f.seed} f={f} t={t} />)}
        {/* aliran air berpusar */}
        {Array.from({length: 16}, (_, i) => {
          const R = 130 + (i % 8) * 64, a = i / 16 + (i * 0.37) % 1;
          return <circle key={i} cx={C.x} cy={C.y} r={R} fill="none" stroke="#dffaf0" strokeOpacity={0.26} strokeWidth={4} strokeLinecap="round" pathLength={360} strokeDasharray="34 326" transform={`rotate(${(a + t) * 360} ${C.x} ${C.y})`} />;
        })}
        {[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1; return <circle key={i} cx={C.x + 180} cy={C.y - 330} r={16 + u * 190} fill="none" stroke="#f1fff8" strokeWidth={6 * (1 - u)} opacity={(1 - u) * 0.55 * Math.min(1, u * 8)} />; })}
        <Pad x={C.x - 490} y={C.y + 330} r={96} a={30} t={t} ph={0.1} /><Pad x={C.x - 375} y={C.y + 460} r={74} a={200} t={t} ph={0.5} /><Pad x={C.x + 455} y={C.y - 380} r={84} a={120} t={t} ph={0.3} />
        <circle cx={C.x} cy={C.y} r={C.r - 12} fill="none" stroke="#072d33" strokeOpacity={0.35} strokeWidth={26} />
        <path d={`M${C.x + 230} ${C.y - 575}A620 620 0 0 1 ${C.x + 560} ${C.y - 260}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={12} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};
