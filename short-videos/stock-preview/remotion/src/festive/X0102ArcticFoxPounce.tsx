import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const TAIL = 'M0 0C-40 -30 -110 -50 -170 -20C-200 0 -190 40 -150 46C-90 54 -30 36 0 22Z';
const Fox: React.FC<{run: number; ph: number; tw: number}> = ({run, ph, tw}) => { const L = (k: number) => Math.sin(TAU * (ph + k)), leg = (x: number, k: number, c: string, b: number) => { const a = run * L(k) * 42 + (1 - run) * b, e = run * Math.max(0, Math.cos(TAU * (ph + k))) * 46; return <g transform={`translate(${x} 34) rotate(${-a})`}><path d="M-15 -14L-11 46Q0 56 11 46L15 -14Z" fill={c} /><g transform={`translate(0 46) rotate(${e})`}><path d="M-10 -6L-8 40Q-8 52 6 52H18Q20 44 10 40L10 -6Z" fill={c} /></g></g>; }; return <g>
  {leg(-64, 0.12, '#b9cbe0', 46)}{leg(84, 0.62, '#b9cbe0', -62)}<g transform={`translate(-84 -6) rotate(${12 * tw - 8 * run})`}><path d={TAIL} fill="#eaf2fb" /><path d="M-60 30C-110 50 -160 40 -176 14C-196 40 -170 60 -130 50C-90 50 -40 36 -6 22Z" fill="#c3d4e8" /></g>
  <path d="M-96 -14C-80 -52 -20 -56 30 -52C70 -54 110 -62 122 -30C130 0 112 34 76 40C30 48 -40 52 -80 40C-104 30 -106 6 -96 -14Z" fill="#f7fbff" /><path d="M-90 24C-40 44 40 36 112 8C104 34 90 40 76 40C30 48 -40 52 -80 40C-88 36 -92 30 -90 24Z" fill="#c9d9ec" />
  {leg(-78, 0, '#eef5fd', 52)}{leg(98, 0.5, '#eef5fd', -70)}
  <g transform="translate(120 -46) rotate(6)"><path d="M-22 -26L-20 -78L14 -44ZM16 -42L44 -76L46 -28Z" fill="#dfeaf7" /><path d="M-15 -34L-14 -62L6 -42ZM24 -40L40 -62L42 -34Z" fill="#a9bdd6" /><path d="M-38 6C-36 -34 -4 -48 24 -44C52 -40 62 -18 78 -4L108 10Q112 20 98 22C70 30 40 40 8 38C-20 36 -38 26 -38 6Z" fill="#fbfdff" /><path d="M0 36C30 38 66 30 98 22Q112 20 108 10C80 22 30 24 0 36Z" fill="#cfdeef" /><ellipse cx={104} cy={11} rx={10} ry={8} fill="#26324a" /><path d="M38 -10Q48 -18 58 -8" stroke="#26324a" strokeWidth={6} fill="none" strokeLinecap="round" /></g></g>; };
const Hill: React.FC<{y: number; a: number; k: number; p: number; c: string}> = ({y, a, k, p, c}) => <path d={`M0 1090${seq(49).map((i) => `L${i * 40} ${(y + a * Math.sin(i / k + p)).toFixed(1)}`).join('')}L1920 1090Z`} fill={c} />;
export const X0102ArcticFoxPounce: React.FC = () => {
  const t = useT();

  const u = mod(t + 0.42), JX = 760, DX = 1290, GY = 812, run = 1 - ss(0.27, 0.33, u), x = u < 0.3 ? -260 + (JX + 260) * (u / 0.3) : u < 0.36 ? JX : JX + (DX - JX) * ((u - 0.36) / 0.2), v = (u - 0.36) / 0.2, air = v > 0 && v < 1.25, y = air ? GY - 1480 * v * (1 - v) : GY + (u > 0.3 && u < 0.36 ? 22 * Math.sin(((u - 0.3) / 0.06) * Math.PI) : -Math.abs(Math.sin(TAU * u * 22)) * 20 * run), rot = air ? (Math.atan2(-1480 * (1 - 2 * v), DX - JX) * 180) / Math.PI * 0.95 : 0, bu = (u - 0.545) / 0.22, pop = ss(0.68, 0.72, u) - ss(0.86, 0.9, u);
  return (
    <Svg bg="#cfe6f4">
      <defs><LG id="s" c={['#8fc3e3', '#cfe8f3 .6', '#fbe9d8']} /><LG id="sn" c={['#ffffff', '#d3e4f4']} /><clipPath id="c"><rect width={W} height={902} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={1480} cy={300} r={80} fill="#fff6df" /><circle cx={1480} cy={300} r={130} fill="#fff6df" opacity={0.3} />
      <path d="M0 640L200 520L330 590L520 430L700 600L900 500L1080 610L1300 470L1520 610L1700 520L1920 620V1080H0Z" fill="#a9cbe2" /><path d="M520 430L460 484L500 480L530 510L560 474L600 504ZM1300 470L1240 512L1290 506L1320 530L1350 500L1400 536ZM200 520L150 552L196 548L230 566L260 552Z" fill="#fff" />
      <Hill y={690} a={22} k={6} p={1} c="#c5dcee" /><Hill y={760} a={20} k={8} p={3} c="#dcebf7" />
      {[[140, 740, 0.7], [1750, 730, 0.9], [1610, 745, 0.5], [60, 760, 0.5]].map(([a, b, s], i) => <g key={i} transform={`translate(${a} ${b}) scale(${s})`}><path d="M0 -150L50 -60H26L66 0H-66L-26 -60H-50Z" fill="#6f9fbd" /><path d="M0 -150L50 -60L16 -76L0 -66L-18 -78L-50 -60Z" fill="#fff" /></g>)}
      <g clipPath="url(#c)">{u < 0.62 && <><ellipse cx={x} cy={894} rx={110 * (air ? 0.6 + 0.4 * Math.abs(1 - 2 * cl(v)) : 1)} ry={12} fill="#9dbbd8" opacity={v > 1 ? 0 : 0.55} /><g transform={`translate(${x} ${y}) rotate(${rot})`}><Fox run={run} ph={u * 22} tw={air ? 1.6 - 3 * v : wave(t, 6)} /></g></>}
      {pop > 0.01 && <g transform={`translate(${DX + 70} ${980 - 130 * pop})`}><g transform={`rotate(${-8 + 7 * wave(t, 8)}) translate(-120 30)`}><Fox run={0} ph={0} tw={0} /></g></g>}</g>
      <path d={`M0 1090V905${seq(49).map((i) => `L${i * 40} ${(900 + 7 * Math.sin(i / 3)).toFixed(1)}`).join('')}V1090Z`} fill="url(#sn)" />
      {u > 0.5 && <path d={`M${DX - 130} 906Q${DX - 50} ${906 - 34 * ss(0.54, 0.6, u) * (1 - ss(0.92, 0.99, u))} ${DX + 50} 900Q${DX + 130} ${904 - 42 * ss(0.54, 0.6, u) * (1 - ss(0.92, 0.99, u))} ${DX + 210} 906Z`} fill="#fff" />}
      {seq(7).map((i) => { const fx = 60 + i * 108, k = ss((fx + 260) / (JX + 260) * 0.3, (fx + 260) / (JX + 260) * 0.3 + 0.01, u) * (1 - ss(0.9, 0.98, u)); return <g key={i} opacity={k * 0.8} fill="#b3cbe3"><ellipse cx={fx} cy={930} rx={13} ry={6} /><ellipse cx={fx + 40} cy={944} rx={13} ry={6} /></g>; })}
      {bu > 0 && bu < 1 && rg(7, 60, (r, i) => { const a = -Math.PI * (0.1 + r() * 0.8), sp = 200 + r() * 420, X = DX + 40 + Math.cos(a) * sp * bu, Y = 900 + Math.sin(a) * sp * bu + 620 * bu * bu; return Y < 960 && <circle key={i} cx={X} cy={Y} r={(5 + r() * 16) * (1 - bu * 0.6)} fill={i % 4 ? '#fff' : '#d9e8f6'} />; })}
      <Snow t={t} n={80} s={4} r={[2, 6]} />
    </Svg>
  );
};
