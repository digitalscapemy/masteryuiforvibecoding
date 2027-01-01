import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** Naik a→b, kekal, turun c→d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => win(t, a, b) * (1 - win(t, c, d));
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');

const AR: A = (() => { const r = mulberry32(373), o: A = [], C = ['#ff7aa8', '#ffd24a', '#6fd0f0', '#a8e06a', '#ff9a5a', '#c9a0ff']; [[12, 130, 120, 0], [14, 240, 170, 1], [18, 390, 190, 2]].forEach(([n, d, L, q]) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU + q * 0.2; o.push([a, d, L, C[(i + q * 2) % (q === 2 ? 3 : 2) + q], q]); } }); void r; return o; })();
export const P0373StreetMural = () => {
  const t = fr(useT() + 0.45), CX = 660, CY = 560, gk = (q: number) => hold(t, 0.04 + q * 0.1, 0.2 + q * 0.1, 0.78 - q * 0.05, 0.94 - q * 0.05);
  const dust = (d: string, c: string, w: number, key: A, tr?: string, dash?: number) => <g key={key} transform={tr} fill="none" stroke={c} strokeLinecap="round"><path d={d} strokeWidth={w * 2.1} opacity={0.14} pathLength={100} strokeDasharray={dash === undefined ? undefined : `${dash * 100} 200`} /><path d={d} strokeWidth={w} opacity={0.82} pathLength={100} strokeDasharray={dash === undefined ? undefined : `${dash * 100} 200`} /></g>;
  return <S bg="#3a3d42"><defs><RG id="bg" s={['#50545a', '#3c3f45', '#2a2c31']} c={[0.4, 0.5, 0.9]} /></defs><R f="url(#bg)" /><path d={speckD(1, 2600, 1, 3.4)} fill="#6a6e76" opacity={0.55} /><path d={speckD(2, 2000, 1, 3)} fill="#1d1f23" opacity={0.6} /><path d="M1290 0L1180 1080M0 930H1196" stroke="#e8e8e0" strokeWidth={26} opacity={0.5} />
    {[2, 1, 0].map((q) => <g key={q}>{AR.filter((p: A) => p[4] === q).map(([a, d, L, c]: A, i: number) => { const k = gk(q + (i % 3) * 0.12), sw = 5 * wave(t, 2, i * 0.13 + q * 0.3), tr = `translate(${CX} ${CY}) rotate(${(a * 180) / Math.PI + sw + (q - 1) * 6 * wave(t, 1)}) translate(${d} 0) scale(${Math.max(0.001, k)})`, wd = 30 + q * 14; return <g key={i} transform={tr}><path d={`M0 0C${L * 0.25} ${-wd} ${L * 0.75} ${-wd} ${L} 0C${L * 0.75} ${wd} ${L * 0.25} ${wd} 0 0Z`} fill={c} opacity={0.5} /><path d={arr(8, (m: number) => `M${L * 0.14 + m * L * 0.1} ${-wd * 0.6}l${L * 0.07} ${wd * 1.2}`).join('')} stroke={c} strokeWidth={7} opacity={0.5} /><path d={`M0 0C${L * 0.25} ${-wd} ${L * 0.75} ${-wd} ${L} 0C${L * 0.75} ${wd} ${L * 0.25} ${wd} 0 0Z`} fill="none" stroke={c} strokeWidth={8} opacity={0.95} /><path d={`M${L * 0.1} 0H${L * 0.7}`} stroke="#fff" strokeWidth={6} opacity={0.7} strokeLinecap="round" /></g>; })}</g>)}
    {arr(7, (i: number) => { const a = (i / 7) * 360 + 14, k = hold(t, 0.3 + i * 0.015, 0.48 + i * 0.015, 0.6, 0.76); return dust('M590 0C660 -40 720 -20 720 30C720 74 660 76 658 36C658 14 684 10 692 28', ['#fff', '#ffd24a', '#6fd0f0'][i % 3], 9, i, `translate(${CX} ${CY}) rotate(${a + 4 * wave(t, 1, i * 0.1)}) scale(${0.94})`, k); })}
    <g transform={`translate(${CX} ${CY}) scale(${1 + 0.05 * wave(t, 4)})`}><circle r={118} fill="#2a2c31" opacity={0.7} /><circle r={108} fill="#e8f04a" opacity={0.86} /><path d={speckD(5, 500, 1, 3.4, [-108, -108, 216, 216])} fill="#3c3f45" opacity={0.5} /><path d={holesD(0, 0, 104, t * TAU, 0.4, 26, 0.14)} fill="#33363b" /><circle r={110} fill="none" stroke="#fff" strokeWidth={9} opacity={0.9} /><path d="M-76 -36A84 84 0 0 1 -20 -82" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} /></g>
    {[['#ff7aa8', 1420, 930, 20], ['#6fd0f0', 1560, 960, -14], ['#ffd24a', 1690, 900, 44]].map(([c, x, y, r]: A, i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + 5 * wave(t, 1, i / 3)})`}><rect x={-56} y={-6} width={120} height={34} rx={9} fill="#16171a" opacity={0.5} /><rect x={-60} y={-17} width={120} height={34} rx={8} fill={c} /><rect x={-60} y={-17} width={120} height={11} rx={5} fill="#fff" opacity={0.4} /></g>)}<path d={speckD(7, 1800, 1, 2.6)} fill="#2a2c31" opacity={0.55} /><Vig c="#0d0e10" o={0.45} /></S>;
};
