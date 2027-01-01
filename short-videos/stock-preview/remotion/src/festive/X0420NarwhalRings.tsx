import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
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
/** Topi merah berbulu putih; asas di (0,0), lebar ~100. */
const Hat: React.FC<{x: number; y: number; s?: number; r?: number; w?: number; c?: string}> = ({x, y, s = 1, r = 0, w = 0, c = '#d3222f'}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
    <path d={`M-50 -6C-46 -60 -12 -98 26 -96C58 -92 ${78 + w} -66 ${82 + w} -32C64 -52 50 -56 40 -52C48 -36 50 -20 50 -6Z`} fill={c} />
    <path d={`M40 -52C22 -62 4 -58 -8 -44C10 -52 26 -44 34 -6L50 -6C50 -20 48 -36 40 -52Z`} fill="#000" opacity={0.18} />
    <circle cx={82 + w} cy={-26} r={15} fill="#fff" /><circle cx={85 + w} cy={-22} r={11} fill="#dfe6f2" />
    <rect x={-60} y={-18} width={120} height={28} rx={14} fill="#fff" /><rect x={-52} y={-2} width={106} height={10} rx={5} fill="#d9e1ee" />
  </g>
);

export const X0420NarwhalRings: React.FC = () => {
  const t = useT(), b = wave(t, 2) * 16, r = wave(t, 2, 0.15) * 3, bl = pulse(t, 0.4, 0.014) + pulse(t, 0.85, 0.014);
  const wv = (y: number, a: number, L: number, sp: number, k: number) => sm(ar(28, (i) => [i * 80 - 80, y + Math.sin(TAU * ((i * 80) / L - sp * t) + k) * a])) + 'L2100 1100L-80 1100Z';
  const ring = (k: number, back: boolean) => { const d = [0, 1, 2][k], u = 130 + d * 88, ph = t * TAU * (3 + d) + d, w = 104 - d * 14, n = 20; return ar(n, (i) => { const a = (i / n) * TAU + ph, z = Math.sin(a); if ((z < 0) !== back) return null; const x = Math.cos(a) * w, y = z * w * 0.3; return <g key={k + '-' + i} transform={`translate(${f1(u)} 0) rotate(90) translate(${f1(x)} ${f1(y)})`}><circle r={f1(19 + z * 4)} fill={['#1faa78', '#158a6a'][i % 2]} /><circle cx={-5} cy={-6} r={7} fill="#57d69a" />{i % 5 === 0 && <circle r={11} fill={['#ffd54a', '#ff5964', '#fff'][k]} />}</g>; }); };
  return (
    <Svg bg="#ff5d8f">
      <rect width={W} height={H} fill="#ff5d8f" /><circle cx={1350} cy={640} r={520} fill="#ff7fa6" /><circle cx={1350} cy={640} r={360} fill="#ffa3bd" />
      {rng(4, 46, (q, i) => { const s = 7 + q() * 15; return <path key={i} d={flake(q() * W, mod(q() + t) * 1160 - 40, s, t * TAU / 6 * (i % 2 ? 1 : -1))} stroke="#fff" strokeWidth={3.4} strokeLinecap="round" opacity={0.85} />; })}
      <path d="M-20 760L110 560L190 640L300 470L420 660L500 620L620 760Z" fill="#fff" /><path d="M110 560L190 640L160 760L-20 760ZM300 470L420 660L360 760L280 640Z" fill="#c9d8ff" /><path d="M1640 760L1740 600L1810 680L1900 560L1980 760Z" fill="#fff" /><path d="M1740 600L1810 680L1780 760L1700 760Z" fill="#c9d8ff" />
      <path d={wv(740, 14, 640, 1, 0)} fill="#4a4fc4" />
      <g transform={`translate(1290 ${f1(720 + b)}) rotate(${f1(r)})`}>
        <g transform={`rotate(${f1(wave(t, 2, 0.3) * 8)} 360 30)`}><path d="M300 -10C420 0 470 -70 480 -150C500 -190 540 -190 590 -230C600 -170 580 -130 550 -112C590 -110 630 -90 650 -50C600 -40 560 -50 530 -70C500 30 420 110 300 120Z" fill="#3538a0" /></g>
        <path d="M-330 40C-330 -140 -160 -220 20 -210C220 -200 380 -110 400 40C390 190 200 250 -20 240C-220 230 -330 170 -330 40Z" fill="#4348b8" /><path d="M-318 90C-250 130 -100 150 60 140C220 130 340 90 396 60C380 190 200 250 -20 240C-200 232 -306 184 -318 90Z" fill="#e9ecff" />
        {rng(6, 17, (q, i) => <ellipse key={i} cx={f1(-120 + q() * 440)} cy={f1(-170 + q() * 170)} rx={f1(9 + q() * 17)} ry={f1(6 + q() * 10)} fill="#2b2e86" opacity={0.75} />)}
        <path d={`M-40 150C-40 230 -110 290 -170 ${f1(300 + b)}C-170 240 -150 170 -110 130Z`} fill="#3538a0" />
        <ellipse cx={-206} cy={-6} rx={24} ry={f1(Math.max(4, 28 * (1 - bl)))} fill="#14154a" />{bl < 0.5 && <circle cx={-214} cy={-16} r={9} fill="#fff" />}<ellipse cx={-170} cy={52} rx={28} ry={17} fill="#ff8fb0" opacity={0.85} /><path d="M-316 66Q-270 104 -222 76" stroke="#14154a" strokeWidth={9} fill="none" strokeLinecap="round" />
        <g transform="translate(-282 -100) rotate(-142)">{[0, 1, 2].map((k) => ring(k, true))}<path d="M-20 -25L400 -2L400 4L-20 25Z" fill="#fff1cf" />{ar(11, (i) => <path key={i} d={`M${i * 35} ${f1(-23 + i * 2)}L${i * 35 + 24} ${f1(22 - i * 2)}`} stroke="#e0bd84" strokeWidth={8} strokeLinecap="round" />)}{[0, 1, 2].map((k) => ring(k, false))}</g>
        <Hat x={-60} y={-196} s={1.7} r={4} w={wave(t, 2, 0.4) * 5} />
      </g>
      <path d={wv(850, 20, 480, 2, 1)} fill="#3a3fb0" /><path d={wv(846, 20, 480, 2, 1).split('L2100')[0]} stroke="#8f9bff" strokeWidth={9} fill="none" /><path d={wv(950, 22, 720, 1, 3)} fill="#2a2d8c" /><path d={wv(944, 22, 720, 1, 3).split('L2100')[0]} stroke="#6a74e0" strokeWidth={7} strokeDasharray="110 46" fill="none" />
    </Svg>
  );
};
