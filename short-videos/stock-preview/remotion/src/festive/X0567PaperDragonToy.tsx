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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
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

export const X0567PaperDragonToy: React.FC = () => {
  const t = useT(), k = 0.5 + 0.5 * wave(t, 2), N = 26, L = lerp(560, 1040, k), hx = 960 + L / 2, tx = 960 - L / 2, P = ar(N + 1, (i) => { const u = i / N; return [lerp(hx, tx, u), 560 + Math.sin(u * TAU * 1.25 + TAU * t) * lerp(70, 26, k) + Math.sin(Math.PI * u) * lerp(-30, 60, k)]; }), C = ['#e8382f', '#ffc23c'], h = 74, hy = P[0][1], ty = P[N][1];
  const stick = (x: number, y: number, r: number, i: any) => <g key={i} transform={`rotate(${f1(r)} ${f1(x)} ${f1(y)})`}><path d={`M${f1(x - 9)} ${f1(y)}V1100H${f1(x + 9)}V${f1(y)}Z`} fill="#d9a45c" /><path d={`M${f1(x + 2)} ${f1(y)}V1100H${f1(x + 9)}V${f1(y)}Z`} fill="#b07a3c" /></g>;
  return (
    <Svg bg="#ffe9a8">
      <defs><Rg id="bg" a={[0.5, 0.45, 0.8]} s={[[0, '#fff6cf'], [0.6, '#ffe28a'], [1, '#f6bc54']]} /></defs><Full f="url(#bg)" />{rng(3, 26, (r, i) => <g key={i} transform={`translate(${f1(r() * W)} ${f1(r() * 800)}) rotate(${f1(r() * 90 + wave(t, 1, r()) * 20)})`} opacity={0.4}>{i % 3 === 0 ? <circle r={13} fill="#ff9a5c" /> : i % 3 === 1 ? <path d={star(0, 0, 19)} fill="#fff" /> : <rect x={-12} y={-12} width={24} height={24} fill="#ffc23c" />}</g>)}
      <path d="M0 900H1920V1080H0Z" fill="#e88a4c" /><path d="M0 900H1920V914H0Z" fill="#ffb478" /><g transform="translate(300 980) rotate(-14)"><path d="M-130 -40H130V40H-130Z" fill="#3fa8a0" /><path d="M-130 -40L130 40H-130Z" fill="#2f8a84" /></g><g transform="translate(1660 990)"><circle cx={-50} cy={0} r={32} fill="none" stroke="#3a5c9c" strokeWidth={14} /><circle cx={-50} cy={-62} r={32} fill="none" stroke="#3a5c9c" strokeWidth={14} /><path d="M-22 -14L140 -60L60 -30ZM-22 -48L140 0L60 -34Z" fill="#c8ced8" /></g>
      {stick(hx - 24, hy + 30, 3 + wave(t, 2) * 2, 'a')}{stick(tx + 20, ty + 30, -3 - wave(t, 2) * 2, 'b')}
      <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(wave(t, 2, 0.2) * 10)})`}>{[[-26, '#2f9c84'], [0, '#ffc23c'], [26, '#2f9c84']].map(([r, c]: any, i) => <path key={i} d="M10 0C-40 -44 -100 -40 -170 -6C-100 10 -50 40 10 20Z" fill={c} transform={`rotate(${f1(r + wave(t, 2, i * 0.1) * 5)})`} />)}</g>
      {ar(N, (j) => { const i = N - 1 - j, a = P[i], b = P[i + 1], o = i % 2, s0 = i > N - 7 ? lerp(1, 0.62, (i - N + 7) / 6) : 1, hh = h * s0, za = o ? 15 : -15; return <g key={i}><path d={poly([[a[0], a[1] - hh + za], [b[0], b[1] - hh - za], [b[0], b[1] + hh - za], [a[0], a[1] + hh + za]])} fill={mix(C[o], '#5a0c14', o ? 0.02 : 0.18)} /><path d={poly([[a[0], a[1] - hh + za], [b[0], b[1] - hh - za], [b[0], b[1] - hh * 0.62 - za], [a[0], a[1] - hh * 0.62 + za]])} fill={o ? '#2f9c84' : '#24786a'} /><path d={poly([[a[0], a[1] + hh * 0.56 + za], [b[0], b[1] + hh * 0.56 - za], [b[0], b[1] + hh - za], [a[0], a[1] + hh + za]])} fill={o ? '#ffe7a8' : '#e8bc6a'} /><circle cx={f1((a[0] + b[0]) / 2)} cy={f1((a[1] + b[1]) / 2)} r={f1(Math.min(15, (a[0] - b[0]) * 0.36))} fill={o ? '#e8382f' : '#ffc23c'} />{o ? <path d={poly([[a[0], a[1] - hh + za], [(a[0] + b[0]) / 2 - 10, (a[1] + b[1]) / 2 - hh - 38], [b[0], b[1] - hh - za]])} fill="#ff8a3c" /> : null}</g>; })}
      <g transform={`translate(${f1(hx + 50)} ${f1(hy - 14)}) rotate(${f1(wave(t, 2, 0.1) * 7)}) scale(1.22)`}><path d="M14 20C18 24 24 28 30 30L20 60L-20 70L-70 40Z" fill="#000" opacity={0} /><g transform="translate(6 10)" opacity={0.2}><path d={DH.skull} fill="#5a2000" /></g><Drag c={['#e8382f', '#ffe7a8', '#2f9c84', '#ffc23c']} jaw={f1(7 + 7 * wave(t, 4))} wh={wave(t, 2, 0.3)} /></g>
    </Svg>
  );
};
