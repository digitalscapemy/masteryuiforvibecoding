import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
/** Titik elips (arah jam). */
const el = (x: number, y: number, a: number, b: number, n = 40, s = 0, e = TAU) => ar(n + 1, (i) => { const q = s + ((e - s) * i) / n; return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });
/** Bulu: gerigi lembut di sebelah luar garisan titik p (arah jam), panjang l, n helai, condong s. */
const tuft = (p: number[][], l: number, n: number, s = 0) => { const at = (u: number) => { const q = Math.min(0.99999, u) * (p.length - 1), m = Math.floor(q); return [lerp(p[m][0], p[m + 1][0], q - m), lerp(p[m][1], p[m + 1][1], q - m)]; }; let d = ''; for (let i = 0; i < n; i++) { const a = at(i / n), b = at((i + 1) / n), dx = b[0] - a[0], dy = b[1] - a[1], h = Math.hypot(dx, dy) || 1, X = dy / h, Y = -dx / h, k = l * (i % 2 ? 0.82 : 1); d += `${i ? '' : `M${f1(a[0])} ${f1(a[1])}`}Q${f1(a[0] + X * k * 0.6)} ${f1(a[1] + Y * k * 0.6)} ${f1((a[0] + b[0]) / 2 + X * k + (dx / h) * s)} ${f1((a[1] + b[1]) / 2 + Y * k + (dy / h) * s)}Q${f1(b[0] + X * k * 0.45)} ${f1(b[1] + Y * k * 0.45)} ${f1(b[0])} ${f1(b[1])}`; } return d + 'Z'; };
/** Kepala naga pandang sisi (hadap kanan), asal di tengkuk; ~300 x 260. */
const DH = {
  skull: 'M-84 44C-112 -30 -70 -84 -6 -88C26 -104 62 -96 82 -66C112 -72 158 -74 180 -48C196 -26 184 0 152 4C118 10 86 6 60 18C20 34 -40 56 -84 44Z',
  jaw: 'M-34 30C10 34 60 24 96 30C118 34 140 30 152 26C158 52 118 72 76 72C30 78 -30 74 -56 42Z',
  mouth: 'M-20 34C20 14 90 6 156 4L150 30C100 36 40 30 -20 34Z',
  horn: 'M-40 -78C-60 -120 -110 -140 -150 -136C-130 -150 -104 -152 -84 -146C-96 -172 -124 -186 -140 -188C-100 -192 -66 -168 -52 -130C-40 -116 -24 -100 -14 -88Z',
  ear: 'M-58 -40C-100 -66 -140 -58 -158 -36C-130 -34 -96 -16 -66 -10Z',
  brow: 'M14 -62C34 -88 76 -84 92 -58C66 -66 40 -60 22 -44Z',
  teeth: 'M150 4l-8 22l-12 -20ZM112 8l-7 15l-11 -14ZM78 12l-7 13l-9 -11ZM128 32l-8 -18l-10 19Z',
  beard: 'M60 70C56 100 30 124 4 130C14 112 8 96 2 76C-20 110 -50 118 -76 112C-56 98 -50 72 -56 44Z',
  nose: 'M150 -58C164 -80 188 -74 186 -52C182 -40 166 -42 160 -50Z',
};
/** c = [kulit, perut, jambul, emas]; wh = ayunan misai. */
const Drag: React.FC<{c: string[]; k?: string; w?: number; jaw?: number; wh?: number}> = ({c, k = 'none', w = 0, jaw = 0, wh = 0}) => { const o = {stroke: k, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const}; return <g><path d={tuft(el(-30, -8, 84, 84, 30, 1.2, 5.2), 74, 15, 10)} fill={c[2]} {...o} /><g transform={`rotate(${f1(jaw)} -40 30)`}><path d={DH.beard} fill={c[2]} {...o} /><path d={DH.jaw} fill={c[1]} {...o} /><path d="M20 44C60 50 100 44 140 40C120 58 60 64 20 44Z" fill="#8a1424" /></g><path d={DH.mouth} fill="#5a0c1a" /><path d={DH.teeth} fill="#fff8e6" {...o} strokeWidth={w * 0.4} /><path d={DH.horn} fill={c[3]} {...o} /><path d={DH.ear} fill={c[1]} {...o} /><path d={DH.skull} fill={c[0]} {...o} /><path d={DH.nose} fill={c[3]} {...o} /><circle cx={52} cy={-42} r={22} fill="#fff8e6" {...o} /><circle cx={59} cy={-40} r={11} fill="#1a0c14" /><circle cx={63} cy={-45} r={4} fill="#fff" /><path d={DH.brow} fill={c[3]} {...o} /><path d="M-20 10q-26 -6 -20 -30q20 -12 30 4q0 14 -14 12M80 -30q20 10 50 4" stroke={c[3]} strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M170 -30C220 ${f1(-50 + wh * 20)} 240 ${f1(20 + wh * 30)} 220 ${f1(60 + wh * 40)}S190 ${f1(140 + wh * 20)} 236 ${f1(170 - wh * 20)}`} stroke={c[3]} strokeWidth={8} fill="none" strokeLinecap="round" /></g>; };

export const X0592DragonKite: React.FC = () => {
  const t = useT(), N = 26, P = ar(N, (i) => { const u = i / (N - 1); return [1420 - u * 1290 + Math.sin(u * 5 - TAU * t) * 26, 330 + Math.sin(u * TAU * 1.35 - TAU * 2 * t) * (40 + u * 86) + u * 70, u]; });
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#2f86c8'], [0.55, '#8fcdea'], [1, '#f6efd0']]} /></defs><Full f="url(#sk)" />{[[300, 620, 1.2, 0], [1000, 90, 0.9, 0.3], [1680, 640, 1.3, 0.6], [1180, 690, 0.8, 0.8]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${f1(x + wave(t, 1, p) * 50)} ${y}) scale(${s})`} fill="#fff8e4"><path d="M-190 40H190A42 42 0 0 0 130 -14A70 70 0 0 0 10 -46A62 62 0 0 0 -96 -24A44 44 0 0 0 -190 40Z" /><path d="M-150 40H150A30 30 0 0 0 100 6A54 54 0 0 0 -10 -8A40 40 0 0 0 -150 40Z" fill="#dcecec" /></g>)}
      <path d="M0 800L220 690L420 770L640 650L900 790L1180 680L1420 770L1660 670L1920 780V1080H0Z" fill="#6aa8b8" />{[[840, '#6fb072', 46, 1.5], [910, '#4f9a5c', 50, 2.2], [990, '#35804c', 40, 1.8]].map(([y, c, a, n]: any, j) => { const Q = ar(17, (i) => [i * 125 - 40, y + Math.sin((i / 16) * TAU * n + j * 2) * a]); return <g key={j}><path d={sm(Q) + 'L2000 1100L-60 1100Z'} fill={c} />{[1, 2].map((m) => <path key={m} d={sm(Q.map((p) => [p[0], p[1] + m * 24]))} stroke="#dff0b0" strokeWidth={5} fill="none" opacity={0.26} />)}</g>; })}{rng(6, 30, (r, i) => { const x = r() * W, y = 900 + r() * 130, s = 0.5 + (y - 880) / 200; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s)})`}><path d="M-5 0V-26H5V0Z" fill="#7a4a2c" /><circle cy={-50} r={34} fill={i % 3 ? '#f2a0b0' : '#2f6a44'} /><circle cx={-12} cy={-58} r={13} fill="#fff" opacity={0.2} /></g>; })}
      {P.slice(2).filter((_, i) => i % 3 === 0).map((p, i) => <path key={i} d={`M${f1(p[0])} ${f1(p[1] + 50)}Q${f1(1100 + (p[0] - 1100) * 0.4)} 700 1540 992`} stroke="#fff8e4" strokeWidth={1.8} fill="none" opacity={0.5} />)}<path d="M1520 984h40v40h-40Z" fill="#7a3a28" /><path d="M1508 984h64M1508 1024h64" stroke="#3a1c18" strokeWidth={8} strokeLinecap="round" />
      {[...P].reverse().map(([x, y, u], j) => { const i = N - 1 - j, r = lerp(66, 30, u), a = wave(t, 3, -i * 0.11) * 14; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})`}><path d={`M${f1(-r * 2)} 0H${f1(r * 2)}`} stroke="#7a3a28" strokeWidth={5} transform="rotate(90)" />{[-1, 1].map((s) => <path key={s} d={`M0 ${f1(s * r * 1.9)}q${f1(-20 + wave(t, 4, i * 0.1) * 6)} ${s * 4} -34 ${f1(wave(t, 4, i * 0.1 + 0.1) * 10)}q12 ${s * 12} 34 ${s * 5}Z`} fill={i % 2 ? '#ffcf4a' : '#e8402f'} />)}<ellipse rx={f1(r * 0.62)} ry={f1(r)} fill={i % 2 ? '#e8402f' : '#fff3d4'} stroke="#1f3a6a" strokeWidth={5} /><ellipse rx={f1(r * 0.4)} ry={f1(r * 0.68)} fill={i % 2 ? '#ffcf4a' : '#2f6fb0'} /><ellipse rx={f1(r * 0.18)} ry={f1(r * 0.32)} fill="#fff3d4" /></g>; })}
      {[-1, 0, 1].map((s) => <path key={s} d={`M${f1(P[N - 1][0])} ${f1(P[N - 1][1])}C${f1(P[N - 1][0] - 40)} ${f1(P[N - 1][1] + s * 20)} ${f1(P[N - 1][0] - 70)} ${f1(P[N - 1][1] + s * 30 + wave(t, 3, 0.1) * 20)} ${f1(P[N - 1][0] - 130)} ${f1(P[N - 1][1] + s * 50 + wave(t, 3, 0.25) * 30)}`} stroke={s ? '#e8402f' : '#ffcf4a'} strokeWidth={13} fill="none" strokeLinecap="round" />)}
      <g transform={`translate(${f1(P[0][0] + 62)} ${f1(P[0][1] - 6)}) rotate(${f1(-7 + wave(t, 2, 0.2) * 7)}) scale(1.3)`}><Drag c={['#e8402f', '#fff3d4', '#2f6fb0', '#ffcf4a']} k="#1f3a6a" w={5} jaw={f1(5 + wave(t, 4) * 4)} wh={wave(t, 3)} /></g>
      <rect x={20} y={20} width={1880} height={1040} fill="none" stroke="#fff8e4" strokeWidth={40} />
    </Svg>
  );
};
