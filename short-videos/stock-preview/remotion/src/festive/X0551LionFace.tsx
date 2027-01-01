import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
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

export const X0551LionFace: React.FC = () => {
  const t = useT(), bl = Math.max(0, 1 - Math.abs(mod(t * 3 + 0.4) - 0.5) * 11), jaw = 26 + 24 * wave(t, 4), ear = wave(t, 4, 0.2) * 9, X = 620, r = wave(t, 2) * 3, K = '#3a0a14', o = {stroke: K, strokeWidth: 8, strokeLinejoin: 'round' as const};
  return (
    <Svg bg="#c81e28">
      <defs><Rg id="bg" a={[0.32, 0.5, 0.8]} s={[[0, '#ee4038'], [0.6, '#c41c28'], [1, '#8a101e']]} /></defs><Full f="url(#bg)" />{ar(20, (i) => <path key={i} d={poly([[X, 540], ...[0, 0.5].map((k) => { const a = ((i + k) / 20) * TAU + (t * TAU) / 20; return [X + Math.cos(a) * 1900, 540 + Math.sin(a) * 1900]; })])} fill="#ffb43c" opacity={0.1} />)}
      {[[1300, 180, 1, 0], [1700, 330, 0.8, 0.4], [1420, 900, 0.9, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${f1(x + wave(t, 1, p) * 26)} ${y}) scale(${s})`} fill="none" stroke="#ffc85c" strokeWidth={9} strokeLinecap="round" opacity={0.5}><path d="M-120 40C-170 40 -170 -30 -116 -28C-110 -84 -30 -90 -14 -40C20 -66 70 -44 64 0C100 -6 116 40 80 40Z" /><path d="M-80 10c0 -30 44 -30 44 0c0 20 -28 20 -26 2M10 14c0 -24 34 -24 34 0" /></g>)}
      <g transform={`translate(${X} ${f1(560 + Math.abs(wave(t, 2)) * -14)}) rotate(${f1(r)})`}>
        <path d={tuft(el(0, 20, 330, 350), 110, 40, wave(t, 2) * 14)} fill="#f6b03c" {...o} /><path d={tuft(el(0, 20, 300, 316), 84, 36, wave(t, 2, 0.15) * 12)} fill="#fff6e6" {...o} />
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1) translate(236 -190) rotate(${f1(ear)})`}><path d="M0 50C0 -60 90 -130 170 -110C190 -20 130 70 30 90Z" fill="#e2302f" {...o} /><path d="M34 44C40 -20 90 -66 138 -74C140 -14 100 40 44 60Z" fill="#ffc23c" /><path d={tuft([[170, -110], [186, -20], [110, 70]], 34, 7)} fill="#fff6e6" {...o} /></g>)}
        <g transform={`translate(0 ${f1(jaw)})`}><path d={tuft(el(0, 196, 190, 96, 30, 0, Math.PI), 100, 15, wave(t, 2, 0.1) * 16)} fill="#fff6e6" {...o} /><path d="M-214 130C-210 260 -110 306 0 306C110 306 210 260 214 130Z" fill="#e2302f" {...o} /><path d="M-176 130C-170 230 -90 262 0 262C90 262 170 230 176 130Z" fill="#5a0c1c" /><path d={`M-96 236C-90 190 90 190 96 236C60 262 -60 262 -96 236Z`} fill="#ff7a8a" />{[-1, 1].map((s) => <path key={s} d={`M${s * 140} 206l${s * -36} -34l${s * -18} 54Z`} fill="#fff" />)}</g>
        <path d="M-286 40C-300 -170 -170 -300 0 -300C170 -300 300 -170 286 40C280 130 200 176 100 168C60 164 30 150 0 150C-30 150 -60 164 -100 168C-200 176 -280 130 -286 40Z" fill="#e2302f" {...o} />
        <path d="M-60 -288C-40 -210 -50 -150 0 -120C50 -150 40 -210 60 -288Z" fill="#ffc23c" {...o} /><path d="M-38 -290C-64 -370 -20 -420 30 -440C16 -400 50 -360 38 -290Z" fill="#2f9c74" {...o} /><path d={tuft(el(0, -284, 56, 22), 34, 14)} fill="#fff6e6" {...o} /><circle cy={-206} r={37} fill="#fff6e6" {...o} /><circle cy={-206} r={25} fill="#a8e0f0" /><path d="M-14 -214l20 -12M-6 -198l24 -14" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M210 64q50 -10 44 -56q-34 -26 -56 4q0 30 30 24" stroke="#ffc23c" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M96 120q60 20 120 -10" stroke="#ffc23c" strokeWidth={11} fill="none" strokeLinecap="round" /><circle cx={128} cy={-58} r={96} fill="#ffc23c" {...o} /><circle cx={124} cy={-54} r={75} fill="#fff" {...o} /><circle cx={f1(112 + wave(t, 1) * 12 * s)} cy={-48} r={43} fill="#1a0c14" /><circle cx={f1(112 + wave(t, 1) * 12 * s - 15 * s)} cy={-66} r={14} fill="#fff" /><circle cx={f1(112 + wave(t, 1) * 12 * s + 14 * s)} cy={-32} r={7} fill="#fff" />{bl > 0.02 && <path d={`M49 -54A75 75 0 0 1 199 -54Q124 ${f1(lerp(-150, 64, bl))} 49 -54Z`} fill="#2f9c74" {...o} />}<path d={tuft([[30, -116], [90, -168], [170, -160], [226, -96]], 74, 11, wave(t, 4, 0.1) * 8)} fill="#fff6e6" {...o} /></g>)}
        <path d={tuft([[196, 150], [100, 156], [0, 138], [-100, 156], [-196, 150]], 40, 17)} fill="#fff6e6" {...o} /><path d="M-78 84C-100 30 -50 10 0 6C50 10 100 30 78 84C50 116 -50 116 -78 84Z" fill="#2f9c74" {...o} /><circle cx={-30} cy={80} r={11} fill={K} /><circle cx={30} cy={80} r={11} fill={K} /><path d="M-40 34q20 -12 44 -8" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} fill="none" />{[-1, 1].map((s) => <g key={s}><path d={`M${s * 84} 100Q${f1(s * 130)} 120 ${f1(s * (150 + wave(t, 4, 0.3) * 6))} ${f1(118 + wave(t, 4) * 8)}`} stroke={K} strokeWidth={6} fill="none" /><circle cx={f1(s * (158 + wave(t, 4, 0.3) * 6))} cy={f1(120 + wave(t, 4) * 8)} r={22} fill="#ff8a3c" {...o} /></g>)}
      </g>
    </Svg>
  );
};
