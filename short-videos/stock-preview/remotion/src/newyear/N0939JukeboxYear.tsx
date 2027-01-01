import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** peti muzik berbuih cahaya dengan 2028: buih naik dalam tiub, warna berputar. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(620, 480, 60, 108, 26, 2.2), AR = (r: number, y = 420) => `M${620 - r} 980V${y}A${r} ${r} 0 0 1 ${620 + r} ${y}V980`;
const BB = rnd(21, 60, 4);

export const N0939JukeboxYear: React.FC = () => {
  const t = useT();
const hue = (p: number) => `hsl(${(md(t + p) * 360).toFixed(0)} 95% 60%)`;
  return (
    <AbsoluteFill style={{background: '#1d1030'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#2a1846 #120a22" /><LG id="c" s="#6d7280 #f4f6fa #8a90a0 #eef1f6 #60646f" a={0} /><LG id="d" s="#8c2331 #c43a48 #6e1722" a={0} /><LG id="g" s="#fff@0.35 #fff@0" a={60} /></defs>
<rect {...R(W, H)} fill="url(#w)" />{rep(24, (i) => <rect key={i} x={i * 80} y={720} width={78} height={260} fill={i % 2 ? '#2b1a48' : '#341f57'} />)}<path d="M0 720H1920" stroke="#ff4f8b" strokeWidth={7} /><path d="M0 735H1920" stroke="#3ee0e6" strokeWidth={4} />
<rect y={980} width={W} height={100} fill="#0d0718" />{rep(13, (i) => <path key={i} d={`M${i * 160} 980h80l${(i - 6) * 8} 100h-90z`} fill="#2a1d44" opacity={0.7} />)}
<Gw x={620} y={600} r={800} c="#ff6ac1" o={0.34 + 0.08 * wave(t, 2)} />
<path d={AR(330)} fill="#3a1016" /><path d={AR(312)} fill="url(#c)" /><path d={AR(296)} fill="url(#d)" />
{[268, 222].map((r, k) => <g key={r} fill="none"><path d={AR(r)} stroke="#1a0c14" strokeWidth={42} /><path d={AR(r)} stroke={hue(k * 0.3)} strokeWidth={32} opacity={0.85} /><path d={AR(r)} stroke={hue(k * 0.3 + 0.18)} strokeWidth={32} strokeDasharray="120 200" strokeDashoffset={-320 * md(t * 3)} opacity={0.75} /><path d={AR(r)} stroke="#fff" strokeWidth={6} opacity={0.55} transform="translate(-7 -6)" /></g>)}
{BB.map((b, i) => { const r = i % 2 ? 268 : 222, L1 = 560, arc = Math.PI * r, T = L1 * 2 + arc, s = md(b[0] + t * (1 + (i % 3))) * (T / 2), side = b[1] > 0.5 ? 1 : -1; let x, y; if (s < L1) { x = 620 + side * r; y = 980 - s; } else { const a = (s - L1) / r; x = 620 + side * r * Math.cos(a); y = 420 - r * Math.sin(a); } return <circle key={i} cx={x + (b[2] - 0.5) * 14} cy={y} r={2.5 + b[3] * 4} fill="#fff" opacity={0.85} />; })}
<path d={AR(194)} fill="#1a0c14" /><path d={AR(184)} fill="#2b0f3d" /><path d="M436 620H804V420A184 184 0 0 0 436 420Z" fill="#ffe9b8" /><path d="M436 620H804V420A184 184 0 0 0 436 420Z" fill={hue(0.5)} opacity={0.25} />
<g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={dp(Y.flat())} stroke="#7a1030" strokeWidth={25} transform="translate(4 5)" /><path d={dp(Y.flat())} stroke="#e02a56" strokeWidth={22} /><path d={dp(Y.flat())} stroke="#fff" strokeWidth={4} opacity={0.7} transform="translate(-5 -6)" /></g>
<rect x={436} y={620} width={368} height={22} fill="url(#c)" />{rep(3 * 7, (i) => <rect key={i} x={448 + (i % 7) * 51} y={656 + Math.floor(i / 7) * 30} width={42} height={20} rx={4} fill={pulse(t * 3, i / 21, 0.05) > 0.4 ? '#ffe066' : '#f3ead6'} />)}
<rect x={436} y={752} width={368} height={228} fill="#3a1016" />{rep(13, (i) => <path key={i} d={`M${450 + i * 28} 766V970`} stroke="url(#c)" strokeWidth={9} />)}<path d="M620 776L648 846H722L662 890L684 960L620 916L556 960L578 890L518 846H592Z" fill="url(#c)" stroke="#5b0f1c" strokeWidth={5} />
<path d={AR(296)} fill="url(#g)" opacity={0.5} /><rect x={276} y={966} width={688} height={26} rx={8} fill="url(#c)" />
{rep(5, (i) => { const k = md(t + i / 5), x = 1050 + k * 620, y = 560 - k * 260 + 40 * Math.sin(TAU * (k * 2 + i * 0.2)), o = Math.sin(Math.PI * k); return <g key={i} transform={`translate(${x} ${y}) rotate(${12 * wave(t, 2, i * 0.2)}) scale(${0.8 + k * 0.7})`} opacity={o} fill={['#ffe066', '#3ee0e6', '#ff6ac1', '#fff', '#9b7bff'][i]}><ellipse cx={0} cy={0} rx={22} ry={16} transform="rotate(-20)" />{i % 2 ? <path d="M16 -6V-96H24C30 -70 56 -66 50 -30C46 -50 30 -54 24 -56V-4Z" /> : <><path d="M16 -6V-100L92 -116V-22H84V-88L24 -76V-4Z" /><ellipse cx={70} cy={-18} rx={22} ry={16} transform="rotate(-20 70 -18)" /></>}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
