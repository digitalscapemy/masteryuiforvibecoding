import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;

/** Banjaran gunung berbentuk garis denyut; matahari bernafas, kabus dan burung bergerak antara lapisan. */
const pk = (x: number, s: number) => { const p = mod(x), g = (c: number, w: number, a: number) => a * Math.exp(-(((p - c) / w) ** 2)); return g(0.2, 0.05, 0.16) + g(0.41, 0.022, -0.12) + Math.max(0, 1 - Math.abs(p - 0.47) / 0.055) * s + -Math.max(0, 1 - Math.abs(p - 0.565) / 0.045) * 0.3 + g(0.76, 0.06, 0.28); };
export const D094PulseMountains: React.FC = () => {
  const t = useT(), LY = [[470, 210, 960, 0.05, 1, '#e58a8e'], [600, 280, 1920, 0.12, 1, '#b8597f'], [740, 250, 960, 0.6, 2, '#7a3a72'], [900, 200, 1920, 0.35, 2, '#40235a']] as [number, number, number, number, number, string][], br = 0.5 + 0.5 * wave(t, 5);
  return (
    <Sv bg="#ffd2a0">
      <defs><G id="sk" v s="0 #5a3a86, .3 #b85a94, .6 #ff9a86, .85 #ffd9a0, 1 #ffecc0" /><R id="sn" s="0 #fffbe8, .3 #fff1c4, .32 #ffdf9a .55, 1 #ffcb80 0" /><G id="ms" v s="0 #ffe9cc 0, 1 #ffe9cc .55" /></defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={905} cy={470} r={430 + 20 * br} fill="url(#sn)" />{[0, 1, 2].map((i) => { const p = mod(i / 3 + t * 5 / 1 * 0.6 * 0 + t * 3); return <circle key={i} cx={905} cy={470} r={135 + p * 420} fill="none" stroke="#fff4d0" strokeWidth={5 * (1 - p)} opacity={0.55 * (1 - p)} />; })}
      {[[200, 170, 380], [1000, 120, 300], [1600, 230, 460]].map(([x, y, w], i) => <g key={i}><rect x={mod(x / 2500 + t) * 2500 - 480} y={y} width={w} height={17} rx={8} fill="#ffe3d5" opacity={0.45} /><rect x={mod(x / 2500 + t) * 2500 - 400} y={y + 28} width={w * 0.6} height={11} rx={5} fill="#ffe3d5" opacity={0.3} /></g>)}
      {LY.map(([y, a, wl, ph, k, c], j) => { const f = (x: number) => y - a * pk((x + t * k * 1920 * 0 + ph * wl) / wl, 1) - 12 * Math.sin((TAU * x) / 480 + j), pts = N(241).map((i) => `${i ? 'L' : 'M'}${i * 8} ${f(i * 8).toFixed(1)}`).join(''), sp = mod(t * (k === 1 ? 2 : 3) + j * 0.27) * 1.2 - 0.1; return (
        <g key={j}><path d={pts + `V${H}H0Z`} fill={c} />{N(Math.ceil(W / wl) + 1).map((q) => { const cx0 = (q + 0.47 - ph) * wl; return <path key={q} d={`M${cx0} ${f(cx0) + 3}L${cx0 + wl * 0.0275} ${y - a * 0.5 + 6}L${cx0 + wl * 0.012} ${y - a * 0.6}L${cx0} ${y - a * 0.44}L${cx0 - wl * 0.013} ${y - a * 0.6}L${cx0 - wl * 0.0275} ${y - a * 0.5 + 6}Z`} fill="#fff1e0" opacity={0.75 - j * 0.12} />; })}
          <path d={pts} stroke="#fff1e0" strokeWidth={3} fill="none" opacity={0.4} /><path d={N(29).map((i) => { const x = sp * W - 220 + i * 8; return `${i ? 'L' : 'M'}${x} ${f(x)}`; }).join('')} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.9} /><circle cx={sp * W} cy={f(sp * W)} r={12} fill="#fff" /><circle cx={sp * W} cy={f(sp * W)} r={34} fill="#fff4d0" opacity={0.4} />
          <rect y={y - 10} width={W} height={150} fill="url(#ms)" opacity={(0.55 - j * 0.12) * (0.9 + 0.1 * wave(t, 1, j / 4))} /></g>); })}
      <path d="M0 1080V1010Q300 960 700 1000T1920 980V1080Z" fill="#251340" />{N(30).map((i) => { const x = i * 66 + ((i * 37) % 30), h = 60 + ((i * 53) % 80), s = 1.8 * wave(t, 2, i * 0.11); return <path key={i} transform={`rotate(${s} ${x} 1020)`} d={`M${x} ${1016 - h}L${x + h * 0.24} 1030H${x - h * 0.24}Z`} fill="#251340" />; })}
      {[0, 1, 2, 3].map((i) => { const x = mod(i * 0.04 + t + 0.4) * 2200 - 140, y = 300 + i * 26 + 16 * wave(t, 2, i / 4), f = 12 * wave(t, 8, i / 4); return <path key={i} d={`M${x - 28} ${y - f}Q${x - 10} ${y - 8} ${x} ${y}Q${x + 10} ${y - 8} ${x + 28} ${y - f}`} stroke="#4a2560" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
    </Sv>
  );
};
