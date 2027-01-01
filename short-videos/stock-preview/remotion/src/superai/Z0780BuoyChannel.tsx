import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** kapal autonomi melalui lorong pelampung | kapal maju, pelampung angguk */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const off = 1300 * t, cx = (y: number) => 960 + 210 * Math.sin((y - off) / 1300 * TAU), Y = 620, X = cx(Y), an = -Math.atan2(cx(Y - 30) - cx(Y + 30), 60) * -180 / Math.PI;
return <>
  <Bg c={['#1f9db5', '#178aa6', '#1076940'.slice(0, 7)]} a={0.3} />{R(5, 26, (r) => [r() * 1920, r() * 1300, 110 + r() * 190, r()]).map((q, i) => <path key={i} d={blob(q[0], mod(q[1] + off, 1300) - 110, q[2], q[2] * 0.55, i + 3, 0.25, 0, 10)} fill={q[3] > 0.5 ? '#3fb9c9' : '#0f7f9c'} opacity={0.32} />)}
  {N(70).map((i) => { const y = mod(i * 18.57 + off, 1300) - 110, x = (i * 389) % 1900; return <path key={i} d={`M${x} ${y}q18 ${-9 - 4 * wave(t, 2, i * 0.1)} 36 0t36 0`} stroke="#c9f2f2" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />; })}
  <path d={pl([...N(67).map((i) => [cx(i * 20 - 120) - 190, i * 20 - 120]), ...N(67).map((i) => [cx(1220 - i * 20) + 190, 1220 - i * 20])])} fill="#0c6f8c" opacity={0.5} />
  {[-1, 1].map((s) => <g key={s}><path d={pl([...N(67).map((i) => { const y = i * 20 - 120; return [960 + s * (720 + 90 * Math.sin((y - off) / 650 * TAU + s) + 30 * Math.sin((y - off) / 325 * TAU)), y]; }), [960 + s * 1100, 1220], [960 + s * 1100, -120]])} fill="#bdebe4" opacity={0.6} /><path d={pl([...N(67).map((i) => { const y = i * 20 - 120; return [960 + s * (760 + 90 * Math.sin((y - off) / 650 * TAU + s) + 30 * Math.sin((y - off) / 325 * TAU)), y]; }), [960 + s * 1100, 1220], [960 + s * 1100, -120]])} fill="#f2dfae" /><path d={pl([...N(67).map((i) => { const y = i * 20 - 120; return [960 + s * (820 + 84 * Math.sin((y - off) / 650 * TAU + s) + 24 * Math.sin((y - off) / 325 * TAU)), y]; }), [960 + s * 1100, 1220], [960 + s * 1100, -120]])} fill="#6fae62" />{N(13).map((i) => { const y = mod(i * 100 + off, 1300) - 110, x = 960 + s * (905 + (i % 3) * 20); return <g key={i}><circle cx={x + 7} cy={y + 9} r={33} fill="#2f5f36" opacity={0.4} /><circle cx={x} cy={y} r={33} fill="#4f9350" /><circle cx={x - 8} cy={y - 9} r={17} fill="#7cbd6c" /></g>; })}</g>)}
  {N(5).flatMap((i) => [-1, 1].map((s) => { const y = mod(i * 260 + off, 1300) - 110, x = cx(y) + s * 190 + 5 * wave(t, 3, i * 0.2), c = s < 0 ? '#e8453a' : '#2fb56a', f = pulse(mod(t * 5 + i * 0.2), 0.5, 0.14); return <g key={`${i}${s}`}><circle cx={x} cy={y} r={34 + 24 * mod(t * 5 + i * 0.2)} fill="none" stroke="#dff7f7" strokeWidth={4} opacity={0.5 * (1 - mod(t * 5 + i * 0.2))} /><circle cx={x + 7} cy={y + 10} r={30} fill="#064a60" opacity={0.45} /><circle cx={x} cy={y} r={30} fill={c} /><circle cx={x} cy={y} r={18} fill={sh(c, 0.35)} /><Gl x={x} y={y} r={80} c={s < 0 ? '#ff9a8a' : '#9affc4'} o={f} /><circle cx={x} cy={y} r={9} fill={f > 0.4 ? '#fff' : sh(c, -0.3)} /></g>; }))}
  {N(16).map((i) => { const d = i * 32 + 90, y = Y + d, x = cx(y), w = 34 + i * 9; return <path key={i} d={`M${x - w} ${y + 16}Q${x} ${y - 14} ${x + w} ${y + 16}`} stroke="#f2fdfd" strokeWidth={11 - i * 0.5} fill="none" strokeLinecap="round" opacity={0.75 * (1 - i / 16)} />; })}
  <g transform={`translate(${X} ${Y}) rotate(${an})`}><path d="M10 -160C64 -110 74 -40 70 120H-50C-56 -40 -44 -110 10 -160Z" fill="#064a60" opacity={0.4} /><path d="M0 -180C58 -120 66 -40 60 120Q0 136 -60 120C-66 -40 -58 -120 0 -180Z" fill="#fff" /><path d="M0 -156C42 -108 50 -40 46 104H-46C-50 -40 -42 -108 0 -156Z" fill="#e8eef2" />{N(6).map((i) => <rect key={i} x={-38 + (i % 2) * 40} y={-64 + Math.floor(i / 2) * 42} width={36} height={38} rx={3} fill={['#f2803a', '#2f7fb5', '#ffc94a', '#e8453a', '#4fb58a', '#2f7fb5'][i]} />)}<rect x={-38} y={66} width={76} height={38} rx={8} fill="#26475a" /><g transform={`translate(0 84) rotate(${360 * 4 * t})`}><path d="M-22 0H22" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g><path d="M-14 -96L0 -118L14 -96Z" fill="#f2803a" /></g>{N(3).map((i) => { const u = mod(t * 3 + i / 3); return <path key={i} d={`M${X - 60 - u * 70} ${Y - 190 - u * 90}Q${X} ${Y - 260 - u * 110} ${X + 60 + u * 70} ${Y - 190 - u * 90}`} stroke="#bff7ef" strokeWidth={6} fill="none" opacity={0.7 * (1 - u) * Math.min(1, u * 6)} strokeLinecap="round" />; })}
</>;
};

export const Z0780BuoyChannel: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
