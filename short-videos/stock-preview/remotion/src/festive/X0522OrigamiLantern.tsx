import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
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

export const X0522OrigamiLantern: React.FC = () => {
  const t = useT(), X = 660, k = 0.5 + 0.5 * wave(t, 2), N = 20, M = 9, a0 = t * TAU / N * 4, HH = lerp(420, 640, k), Y = 540 - HH / 2, R = (j: number) => { const v = j / M, b = Math.sin(Math.PI * (0.16 + v * 0.68)); return b * lerp(330, 250, k); }, V = (i: number, j: number) => { const o = (i + j) % 2 ? 1 : 0.86, a = ((i + (j % 2) * 0) / N) * TAU + a0, r = R(j) * o; return [X + Math.sin(a) * r, Y + (j / M) * HH + Math.cos(a) * r * 0.13, Math.cos(a) * r, a]; };
  const F: {z: number; e: React.ReactNode}[] = []; for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const A = V(i, j), B = V(i + 1, j), C = V(i + 1, j + 1), D = V(i, j + 1), sp = (i + j) % 2 === 0, tr = sp ? [[A, B, D], [B, C, D]] : [[A, B, C], [A, C, D]]; tr.forEach((q, m) => { const z = (q[0][2] + q[1][2] + q[2][2]) / 3; if (z < -6) return; const am = (q[0][3] + q[1][3] + q[2][3]) / 3, up = m === (sp ? 0 : 0) ? 1 : -1, li = clamp(0.52 + 0.34 * Math.cos(am + 0.7) + 0.2 * up * (j < M / 2 ? 1 : 0.7)); F.push({z, e: <path key={`${j}-${i}-${m}`} d={poly(q)} fill={mix('#9c1f1c', '#ff8a5a', li)} stroke={mix('#9c1f1c', '#ff8a5a', clamp(li + 0.08))} strokeWidth={1.6} strokeLinejoin="round" />}); }); }
  return (
    <Svg bg="#ffb054">
      <defs><Rg id="bg" a={[0.36, 0.45, 0.9]} s={[[0, '#ffdf9a'], [0.5, '#ffb65c'], [1, '#ee8430']]} /></defs><Full f="url(#bg)" /><path d="M0 930L1920 890V1080H0Z" fill="#e57a2a" opacity={0.5} /><ellipse cx={X + 60} cy={968} rx={lerp(330, 260, k)} ry={40} fill="#8a3a10" opacity={0.28} />
      <ellipse cx={X} cy={f1(Y + HH)} rx={f1(R(M))} ry={f1(R(M) * 0.13)} fill="#7a1614" />{F.sort((a, b) => a.z - b.z).map((f) => f.e)}
      <path d={`M${f1(X - R(0) * 0.98)} ${f1(Y)}C${f1(X - R(0))} ${f1(Y + 34)} ${f1(X + R(0))} ${f1(Y + 34)} ${f1(X + R(0) * 0.98)} ${f1(Y)}V${f1(Y - 30)}H${f1(X - R(0) * 0.98)}Z`} fill="#e8b23c" /><ellipse cx={X} cy={f1(Y - 30)} rx={f1(R(0) * 0.98)} ry={22} fill="#ffe29a" /><ellipse cx={X} cy={f1(Y - 30)} rx={f1(R(0) * 0.72)} ry={14} fill="#a8301c" />
      <path d={`M${f1(X - R(M) * 0.98)} ${f1(Y + HH - 6)}C${f1(X - R(M))} ${f1(Y + HH + 30)} ${f1(X + R(M))} ${f1(Y + HH + 30)} ${f1(X + R(M) * 0.98)} ${f1(Y + HH - 6)}V${f1(Y + HH + 22)}C${f1(X + R(M))} ${f1(Y + HH + 56)} ${f1(X - R(M))} ${f1(Y + HH + 56)} ${f1(X - R(M) * 0.98)} ${f1(Y + HH + 22)}Z`} fill="#e8b23c" />{ar(9, (i) => <path key={i} d={`M${f1(X + (i - 4) * 5)} ${f1(Y + HH + 44)}L${f1(X + (i - 4) * 11 + wave(t, 2, 0.1 + i * 0.02) * 8)} ${f1(Math.min(1060, Y + HH + 150 - Math.abs(i - 4) * 4))}`} stroke={i % 2 ? '#c8302a' : '#8f1c1a'} strokeWidth={7} strokeLinecap="round" />)}
      {[[1180, 250, 0.9, 0.2], [1480, 180, 0.6, 0.5], [1750, 330, 0.8, 0.8], [1260, 860, 0.7, 0.35], [1700, 830, 1, 0.65]].map(([x, y, s, p], i) => { const w = 0.55 + 0.45 * Math.cos(TAU * (t + p)), b = wave(t, 1, p) * 16; return <g key={i} transform={`translate(${x} ${f1(y + b)}) rotate(${f1(-16 + i * 9 + wave(t, 1, p + 0.2) * 8)}) scale(${s})`} opacity={0.95}><path d="M8 14L128 -66L60 50Z" fill="#a8501a" opacity={0.25} transform="translate(14 30)" /><path d={`M0 0L${f1(-60 - 40 * w)} ${f1(-70 * w)}L-16 34Z`} fill="#fff6ea" /><path d={`M0 0L${f1(90 + 30 * w)} ${f1(-80 * w - 10)}L30 40Z`} fill="#f0d6bc" /><path d="M-16 34L30 40L0 0Z" fill="#e0bd9a" /><path d="M-16 34L-84 20L-110 34L-70 42L8 58L30 40Z" fill="#ffffff" /><path d="M-110 34L-132 46L-104 42Z" fill="#e2503a" /><path d="M30 40L96 62L8 58Z" fill="#e9ccb0" /></g>; })}
    </Svg>
  );
};
