import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** Naik a→b, kekal, turun c→d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => win(t, a, b) * (1 - win(t, c, d));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0232BannerDrop = () => {
  const t = fr(useT() + 0.4), BN = [[150, 330, '#f2e6cf', 0.02], [560, 370, '#ef7a32', 0.07], [1000, 370, '#1f3f77', 0.12], [1440, 330, '#f2e6cf', 0.17]];
  return <S bg="#16243b"><defs><LG id="bg" s={['#0d1729', '#27426b', '#4b75a3']} /><RG id="lp" s={['#fff9df', '#ffe9a6']} o={[0.9, 0]} /></defs><R f="url(#bg)" />
    {arr(9, (i: number) => <path key={i} d={`M${960 + (i - 4) * 150} -20L${960 + (i - 4) * 420} 420`} stroke="#0a1322" strokeWidth={16} />)}{[0, 1, 2, 3].map((k) => { const y = 30 + k * k * 32 + k * 44, h = 26 + k * 12; return <g key={k}><path d={`M-20 ${y}H1940M-20 ${y + h}H1940`} stroke="#3d5f8c" strokeWidth={7 + k * 3} /><path d={arr(34, (i: number) => `M${i * 60 - 40} ${i % 2 ? y : y + h}L${i * 60 + 20} ${i % 2 ? y + h : y}`).join('')} stroke="#2c4870" strokeWidth={4 + k * 2} /></g>; })}
    {[360, 960, 1560].map((x, i) => <g key={i}><circle cx={x} cy={120} r={210} fill="url(#lp)" opacity={0.6} /><path d={`M${x - 52} 88H${x + 52}L${x + 36} 130H${x - 36}Z`} fill="#0a1322" /><ellipse cx={x} cy={131} rx={34} ry={10} fill="#fffdf0" /></g>)}
    {BN.map(([x, w, c, ph]: A, i) => { const o = hold(t, ph, ph + 0.3, 0.72 + ph * 0.6, 0.99), L = 40 + 720 * o, n = 18, f = (k: number, q: number) => { const y = 300 + L * k, a = 20 * k * o; return [x + w * q + a * Math.sin(TAU * (t * 2 - k * 1.1 + i * 0.2)) + (q - 0.5) * 40 * k, y + 10 * k * o * Math.sin(TAU * (t * 2 - k * 1.1 + q * 0.5 + i * 0.2))]; }; return <g key={i}><path d={`M${x + 20} 300V250M${x + w - 20} 300V250`} stroke="#0a1322" strokeWidth={6} /><rect x={x - 16} y={286} width={w + 32} height={22} rx={10} fill="#8fa5c2" />
      {arr(n, (k: number) => { const a = k / n, e = (k + 1) / n, sh = Math.sin(TAU * (t * 2 - a * 1.1 + i * 0.2) + 0.9) * o * (0.3 + a * 0.7); return <path key={k} d={pl([f(a, 0), f(a, 0.5), f(a, 1), f(e, 1), f(e, 0.5), f(e, 0)], true)} fill={mix(c, sh > 0 ? '#ffffff' : '#0a1020', Math.abs(sh) * 0.26)} stroke={mix(c, sh > 0 ? '#ffffff' : '#0a1020', Math.abs(sh) * 0.26)} strokeWidth={1.2} />; })}
      {arr(n, (k: number) => { const a = k / n, e = (k + 1) / n; return a > 0.84 || a < 0.04 ? <path key={k} d={pl([f(a, 0), f(a, 1), f(e, 1), f(e, 0)], true)} fill={i % 2 ? '#f2e6cf' : '#ef7a32'} /> : null; })}<g transform={`translate(${f(1, 0.5)[0]} ${f(1, 0.5)[1]})`}><rect x={-w / 2 - 34} y={-16 - (1 - o) * 60} width={w + 68} height={26 + (1 - o) * 64} rx={13 + (1 - o) * 24} fill={o > 0.97 ? '#8fa5c2' : mix(c, '#000000', 0.18)} /></g></g>; })}
    <path d="M-20 1080L140 1040H1780L1940 1080Z" fill="#1c6a74" /><path d="M0 1040Q960 1016 1920 1040V1052Q960 1030 0 1052Z" fill="#fff" opacity={0.8} /><Vig c="#050b16" o={0.45} /></S>;
};
