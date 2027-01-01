import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** roti panettone Itali | doh naik dalam acuan kertas hingga berkubah | dapur Milan pagi | keratan sisi | keratan rentas | kuning telur, biru | kanan */
export const X0207PanettoneRise: React.FC = () => {
  const t = useT();
  const k = win(t, 0.05, 0.5, 0.74, 0.97), top = lp(720, 420, k), dome = lp(20, 190, k), cx = 680, w = 300, gold = seg(k, 0.6, 1);
  const br = 1 + 0.006 * wave(t, 6), d = `M${cx - w} 880V${top}C${cx - w * (1 + 0.16 * k)} ${top - dome * 0.9} ${cx - w * 0.5} ${top - dome * 1.35} ${cx} ${top - dome * 1.35 * br}C${cx + w * 0.5} ${top - dome * 1.35} ${cx + w * (1 + 0.16 * k)} ${top - dome * 0.9} ${cx + w} ${top}V880Z`;
  const bits = rnd(21, 64, 5);
  return <Sv bg="#9cc6dc"><defs><G id="b" v s="0 #a9d3e6, .8 #86b6d0, 1 #7aa9c4" /><G id="cr" v s="0 #ffe08a, 1 #f6c65c" /><G id="pp" s="0 #7a4424, .2 #a76338, .8 #8d5230, 1 #5f3319" /><clipPath id="c"><path d={d} /></clipPath></defs>
    <rect width={W} height={H} fill="url(#b)" />
    {N(8).map((i) => N(4).map((j) => <rect key={`${i}${j}`} x={i * 260 + (j % 2) * 130 - 130} y={j * 130} width={252} height={122} rx={8} fill="#fff" opacity={0.07 + ((i * 3 + j * 5) % 4) * 0.018} />))}
    <path d="M1130 120L1920 520V900H780Z" fill="#fff6d0" opacity={0.18 + 0.04 * wave(t, 1)} />
    <rect y={890} width={W} height={190} fill="#f4efe6" /><rect y={890} width={W} height={14} fill="#fffdf8" />{N(6).map((i) => <path key={i} d={S([[i * 340, 1080], [i * 340 + 120, 1000], [i * 340 + 160, 950], [i * 340 + 330, 905]], false)} stroke="#cfc6b8" strokeWidth={4} fill="none" opacity={0.7} />)}
    <ellipse cx={cx + 40} cy={904} rx={400} ry={26} fill="#7e8f99" opacity={0.45} />
    <path d={d} fill="url(#cr)" />
    <g clipPath="url(#c)">{bits.map((b, i) => { const y = 870 - b[1] * (870 - top + dome * 0.9), x = cx + (b[0] - 0.5) * 2 * (w - 34) * (y < top ? 0.78 : 1), s = lp(0.35, 1, k); return i < 34 ? <ellipse key={i} cx={x} cy={y} rx={(9 + b[2] * 22) * s} ry={(6 + b[3] * 13) * s} fill="#e6a93c" opacity={0.75} transform={rot(b[4] * 90 - 45, x, y)} /> : i < 50 ? <g key={i} transform={tr(x, y, 1, b[4] * 180)}><ellipse rx={20} ry={14} fill="#57260f" /><path d="M-10 -4q10 -6 18 0" stroke="#8d4a25" strokeWidth={4} fill="none" /></g> : <rect key={i} x={x} y={y} width={28} height={24} rx={6} fill={i % 2 ? '#ef7e2c' : '#59a84b'} transform={rot(b[4] * 90, x, y)} />; })}
      <path d={d} fill="none" stroke={mix('#f8dc96', '#8f4312', gold)} strokeWidth={44} /><path d={d} fill="none" stroke={mix('#f2cf7c', '#c8752a', gold)} strokeWidth={76} opacity={0.35} /></g>
    <g transform={`translate(${cx} ${top - dome * 1.34})`} opacity={gold}><path d="M-120 34Q0 -14 120 34M0 -4V70" stroke="#ffe9b0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />{N(15).map((i) => <rect key={i} x={-170 + i * 24} y={18 + 34 * ((i - 7) / 7) ** 2 + (i % 3) * 14} width={13} height={13} rx={3} fill="#fff" transform={rot(i * 37, -170 + i * 24, 30)} />)}</g>
    <path d={`M${cx - w - 14} 620H${cx - w + 12}V872H${cx + w - 12}V620H${cx + w + 14}V${890}H${cx - w - 14}Z`} fill="url(#pp)" />{N(13).map((i) => <path key={i} d={`M${cx - w - 14 + i * 2} 620v268`} stroke="#00000000" />)}
    {[-1, 1].map((s) => <g key={s}>{N(6).map((i) => <circle key={i} cx={cx + s * (w + 1)} cy={650 + i * 42} r={6} fill="#f3c271" />)}</g>)}
    <path d={`M${cx - w - 60} ${620 - 200 * k}v${200 * k + 40}m-16 0h32m-32 ${-200 * k - 40}h32`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.75} strokeLinecap="round" />
    <g transform={tr(1160, 870)}><path d="M0 0Q-10 -70 50 -74Q120 -70 110 0Q60 18 0 0Z" fill="#f08a2c" /><path d="M20 -44q24 -22 52 -14" stroke="#ffd093" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M54 -74q4 -20 24 -26q4 20 -24 26z" fill="#4e9a45" /><path d="M150 10q10 -26 38 -20t24 22q-34 18 -62 -2z" fill="#57260f" /><path d="M214 14q10 -22 34 -16t18 18q-26 14 -52 -2z" fill="#6b3216" /></g>
  </Sv>;
};
