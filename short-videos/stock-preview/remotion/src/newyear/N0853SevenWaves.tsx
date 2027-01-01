import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** tujuh ombak dengan bunga putih Brazil: ombak bergulung, bunga terapung. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const FW = rnd(8, 15, 6);

export const N0853SevenWaves: React.FC = () => {
  const t = useT();
const yy = (i: number, x: number) => 420 + i * 88 + (12 + i * 5) * Math.sin(TAU * ((x / W) * (2 + (i % 3)) - t * (i % 2 ? 1 : 2) + i * 0.23)) + 5 * Math.sin(TAU * ((x / W) * 7 + t * 2 + i * 0.4));
  return (
    <AbsoluteFill style={{background: '#06182f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#050f24 #0f2f55 #2d6a86" /><RG id="m" s="#fffdf0 #fff6d8:0.6 #e9dcb0" cx={0.4} cy={0.35} r={0.7} />{rep(7, (i) => <LG key={i} id={`w${i}`} s={`${mix('#3f8fa8', '#0c3556', i / 7)} ${mix('#1b5f80', '#041327', i / 7)}`} />)}</defs>
<rect {...R(W, H)} fill="url(#s)" />{rnd(4, 120).map((s, i) => <circle key={i} cx={s[0] * W} cy={s[1] * 380} r={1 + s[2] * 1.8} fill="#fff" opacity={0.35 + 0.5 * pulse(t, s[3], 0.1)} />)}
<Gw x={1400} y={190} r={420} c="#cfe3ff" o={0.5} /><circle cx={1400} cy={190} r={74} fill="url(#m)" /><path d="M0 410C100 380 160 300 250 250C300 222 330 300 380 340C440 384 560 390 660 408L700 430H0Z" fill="#0a2340" /><path d="M1560 424C1640 400 1700 360 1780 352C1850 346 1890 380 1920 390V440H1560Z" fill="#0a2340" />
{rep(7, (i) => { const P = rep(65, (k) => `${k * 30} ${yy(i, k * 30).toFixed(1)}`).join('L'); return <g key={i}><path d={`M0 1100L${P}L1920 1100Z`} fill={`url(#w${i})`} /><path d={`M${P}`} stroke="#e9f7ff" strokeWidth={4 + i * 1.6} fill="none" strokeLinecap="round" opacity={0.85} /><path d={`M${P}`} stroke="#bfe6f2" strokeWidth={3} fill="none" strokeDasharray={`${40 + i * 14} ${26 + i * 8} ${12 + i * 3} 30`} transform={`translate(0 ${16 + i * 4})`} opacity={0.55} />{rep(9, (q) => <path key={q} d={`M${1400 - 60 - i * 12 + ((q * 71) % (120 + i * 24))} ${yy(i, 1400) + 26 + (q % 3) * 14}h${20 + (q % 4) * 14}`} stroke="#fff6d8" strokeWidth={4} strokeLinecap="round" opacity={0.25 + 0.5 * pulse(t * 3, q / 9 + i * 0.13, 0.1)} />)}
{FW.filter((_, q) => (q % 7 === i && i > 0) || ((q + 3) % 7 === i && i > 1)).map((f, q) => { const x = 160 + md(f[0] + q * 0.37) * 1600 + 20 * wave(t, 1, f[1]), y = yy(i, x), a = (Math.atan2(yy(i, x + 20) - yy(i, x - 20), 40) * 180) / Math.PI, s = 0.45 + i * 0.13; return <g key={q} transform={`translate(${x} ${y - 6}) rotate(${a}) scale(${s})`}><ellipse cy={22} rx={80} ry={16} fill="#031326" opacity={0.4} />{[-64, -38, -14, 14, 38, 64].map((r, k) => <path key={k} d="M0 18C-24 -6 -22 -56 0 -78C22 -56 24 -6 0 18Z" transform={`rotate(${r})`} fill={k % 2 ? '#ffffff' : '#e3edf5'} />)}<path d="M0 18C-16 0 -14 -34 0 -50C14 -34 16 0 0 18Z" fill="#fff6e0" /><circle cy={2} r={10} fill="#f6cf5a" /></g>; })}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
