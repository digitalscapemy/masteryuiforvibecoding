import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Batik: badan mengikut laluan sinus bergerak; isen sisik mengalir; rumpun padi roset berganda garis emas. */
const GO = '#e6b84f', r = mulberry32(76), DT = R(420, () => [r() * W, r() * H, r()]), CL: number[][] = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) CL.push([i * 250 + (j % 2) * 125 - 60, j * 216 + 10, (i * 3 + j * 5) % 7]);
export const G0776RiceSnake: React.FC = () => {
  const t = useT();
  const LN = 2050, X0 = -40, q = (u: number) => { const x = X0 + 190 + u * 1560, k = 0.35 + 0.65 * ss(1, 0.84, u) * 1, A = 205 * (0.5 + 0.5 * ss(0, 0.2, u)) * (1 - 0.72 * ss(0.84, 1, u)); return [x + 20 * wave(t, 1), 560 + A * k * 1.4 * Math.sin(TAU * (u * 2.05 - 2 * t * 0.5 * 1) ) ]; }; void LN;
  const S = R(141, (i) => q(i / 140)), nm = (i: number) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(140, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }, wd = (i: number) => { const u = i / 140; return 5 + 50 * Math.sin(Math.PI * Math.min(0.5, u * 0.9)) ** 0.9 * (1 - 0.42 * ss(0.84, 0.955, u)); };
  const sd = (k: number) => S.map((p, i) => { const n = nm(i); return [p[0] + n[0] * wd(i) * k, p[1] + n[1] * wd(i) * k]; }), bd = pa([...sd(1), ...sd(-1).reverse()]), H1 = S[140], n1 = nm(139), ha = Math.atan2(-n1[0], n1[1]) * 57.3;
  const Sq = R(34, (i) => { const f = ((i + fr(t * 4)) / 34) * 138 + 1, i0 = Math.floor(f), m = f - i0, a = S[i0], b = S[Math.min(140, i0 + 1)], n = nm(i0); return {p: [mix(a[0], b[0], m), mix(a[1], b[1], m)], a: Math.atan2(-n[0], n[1]) * 57.3, w: wd(f), i}; });
  return (
    <Sv bg="#14204f">
      <defs><G id="b" r c={['#2c3f8a', '#1a2a66 1 .6', '#0e1740']} /><G id="sn" c={['#8a5a24', '#e6b84f']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{DT.map((d, i) => <circle key={i} cx={d[0]} cy={d[1]} r={2.5 + d[2] * 2.5} fill={i % 3 ? '#8fa6e8' : GO} opacity={0.35 + 0.3 * wave(t, 1, d[2])} />)}{R(6, (k) => <path key={k} d={wl(-10, W + 10, 90, (x) => 120 + k * 190 + 24 * Math.sin(TAU * (x / 640 + (k % 2 ? 1 : -1) * t) + k))} stroke="#5f7ad0" strokeWidth={4} strokeDasharray="3 13" strokeLinecap="round" fill="none" opacity={0.7} />)}
      <path d={bd} fill="#060b24" opacity={0.5} transform="translate(17 24)" />
      {CL.map(([x, y, k], n) => { const near = Math.abs(y - 560) < 330 && x > 60 && x < 1840; const s = near ? 0.62 : 0.94; return <g key={n} transform={`translate(${x} ${y}) rotate(${k * 17 + 4 * wave(t, 1, n * 0.13)}) scale(${s})`}>{R(10, (i) => <g key={i} transform={`rotate(${i * 36})`}><path d="M0 -12C-20 -50 -13 -96 0 -124C13 -96 20 -50 0 -12Z" fill={i % 2 ? '#3f5fc4' : '#24388a'} stroke={GO} strokeWidth={4.5} /><path d="M0 -28V-100" stroke="#f6e7c0" strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" /></g>)}<circle r={19} fill={GO} /><circle r={10} fill="#14204f" />{R(10, (i) => <circle key={`d${i}`} cx={Math.sin((i + 0.5) * 0.628) * 92} cy={-Math.cos((i + 0.5) * 0.628) * 92} r={5} fill="#f6e7c0" />)}</g>; })}
      <path d={bd} fill="#8a5a24" stroke="#f6e7c0" strokeWidth={17} strokeLinejoin="round" /><path d={bd} fill="#c98f34" stroke="#3a2410" strokeWidth={6} strokeLinejoin="round" />
      {Sq.map((s) => <g key={s.i} transform={`translate(${s.p[0]} ${s.p[1]}) rotate(${s.a}) scale(${s.w / 50})`} opacity={Math.min(1, (s.i + fr(t * 4)) * 0.5)}><path d="M-24 0L0 -44L24 0L0 44Z" fill="#14204f" stroke="#f6e7c0" strokeWidth={5} /><path d="M-11 0L0 -20L11 0L0 20Z" fill={GO} />{[-1, 1].map((d) => <circle key={d} cx={22} cy={d * 31} r={6} fill="#f6e7c0" />)}</g>)}
      <g transform={`translate(${H1[0]} ${H1[1]}) rotate(${ha})`}><path d={`M84 0h${40 + 34 * Math.max(0, wave(t, 5))}l21 -12M${124 + 34 * Math.max(0, wave(t, 5))} 0l21 12`} stroke="#e8503c" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.max(0, wave(t, 5))} /><path d="M-30 -29C10 -56 64 -46 92 -12Q98 0 92 12C64 46 10 56 -30 29Z" fill="#c98f34" stroke="#f6e7c0" strokeWidth={15} /><path d="M-30 -29C10 -56 64 -46 92 -12Q98 0 92 12C64 46 10 56 -30 29Z" fill="#e0a840" stroke="#3a2410" strokeWidth={6} /><path d="M-16 0L20 -21L52 0L20 21Z" fill="#14204f" stroke="#f6e7c0" strokeWidth={5} />{[-1, 1].map((d) => <g key={d}><circle cx={46} cy={d * 30} r={11} fill="#f6e7c0" stroke="#3a2410" strokeWidth={4} /><circle cx={48} cy={d * 30} r={5} fill="#14140a" /></g>)}</g>
      <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={GO} strokeWidth={10} /><rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke="#f6e7c0" strokeWidth={6} strokeDasharray="2 20" strokeLinecap="round" />
    </Sv>
  );
};
