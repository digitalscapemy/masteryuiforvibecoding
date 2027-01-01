import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Titik pada kurva Bezier kubik. */
const bez = (p: A, u: number) => { const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u; return [a * p[0] + b * p[2] + c * p[4] + d * p[6], a * p[1] + b * p[3] + c * p[5] + d * p[7]]; };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const jt = (p: A, sd: number, j = 4) => { const r = mulberry32(sd), o: A = []; for (let i = 0; i < p.length - 1; i++) { const n = Math.max(1, Math.round(Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) / 22)); for (let k = 0; k < n; k++) o.push([lerp(p[i][0], p[i + 1][0], k / n) + (r() - 0.5) * j, lerp(p[i][1], p[i + 1][1], k / n) + (r() - 0.5) * j]); } o.push(p[p.length - 1]); return pl(o); };
const cv = (b: A) => arr(25, (i: number) => bez(b, i / 24));
const CT: A = [[[640, 210], [1640, 210]], [[1640, 210], [1640, 820]], [[1640, 820], [640, 820]], [[640, 820], [640, 210]], [[980, 210], [980, 820]], [[1300, 210], [1300, 820]], [[640, 515], [980, 515]], [[1300, 515], [1640, 515]]].map((p, i) => jt(p, i + 1));
const SH: A = [[[720, 690, 900, 480, 1100, 480, 1240, 640], '#ffd95c'], [[1230, 660, 1120, 560, 1080, 430, 900, 330], '#7fe0ff'], [[880, 330, 1050, 120, 1400, 130, 1570, 300], '#ff9ab0'], [[1560, 320, 1480, 560, 1420, 680, 1360, 760], '#a8f08a']].map(([b, c]: A, i) => { const e = bez(b, 1), q = bez(b, 0.93), a = Math.atan2(e[1] - q[1], e[0] - q[0]); return {d: jt(cv(b), i + 30), d2: jt(cv(b), i + 50), c, h: jt([[e[0] - 36 * Math.cos(a - 0.55), e[1] - 36 * Math.sin(a - 0.55)], e, [e[0] - 36 * Math.cos(a + 0.55), e[1] - 36 * Math.sin(a + 0.55)]], i + 9, 2)}; });
export const P0260CoachChalkboard = () => {
  const t = fr(useT() + 0.66), out = 1 - win(t, 0.88, 0.99), mk = [[720, 715, 0], [1235, 665, 1], [870, 305, 0], [1575, 290, 1]];
  return <S bg="#1f4a3c"><defs><RG id="bg" s={['#2f6a55', '#235243', '#173a30']} c={[0.45, 0.45, 0.8]} /></defs><R f="url(#bg)" />{arr(14, (i: number) => { const r0 = mulberry32(i + 3); return <path key={i} d={`M${r0() * 1700} ${r0() * 1000}q${200 + r0() * 200} ${-80 + r0() * 160} ${420 + r0() * 200} ${r0() * 60}`} stroke="#dff0e4" strokeWidth={60 + r0() * 70} opacity={0.025} fill="none" strokeLinecap="round" />; })}<path d={speckD(9, 2600, 1, 3)} fill="#eaf6ec" opacity={0.1} />
    <g stroke="#f4f8ef" fill="none" strokeLinecap="round">{CT.map((d: A, i: number) => <g key={i}><path d={d} strokeWidth={8} opacity={0.85} /><path d={d} strokeWidth={14} opacity={0.1} /></g>)}<path d={jt([[1140, 160], [1140, 870]], 20)} strokeWidth={13} opacity={0.9} /><path d={arr(20, (i: number) => `M1128 ${180 + i * 35}l24 24M1152 ${180 + i * 35}l-24 24`).join('')} strokeWidth={2.5} opacity={0.6} /></g>
    <g opacity={out} fill="none" strokeLinecap="round">{SH.map((s: A, i: number) => { const k = win(t, 0.04 + i * 0.19, 0.18 + i * 0.19), h = win(t, 0.17 + i * 0.19, 0.2 + i * 0.19), m = win(t, 0.02 + i * 0.19, 0.06 + i * 0.19), [x, y, g] = mk[i]; return <g key={i} stroke={s.c}><path d={s.d} strokeWidth={11} pathLength={1} strokeDasharray={`${k} 2`} opacity={k > 0.01 ? 0.9 : 0} /><path d={s.d2} strokeWidth={5} pathLength={1} strokeDasharray={`${k} 2`} opacity={k > 0.01 ? 0.6 : 0} /><path d={s.h} strokeWidth={11} opacity={h} />{g ? <path d={jt([[x - 24, y - 24], [x + 24, y + 24]], i + 60) + jt([[x + 24, y - 24], [x - 24, y + 24]], i + 61)} strokeWidth={10} opacity={m} /> : <path d={jt(arr(19, (j: number) => [x + 27 * Math.cos(j / 2.85), y + 27 * Math.sin(j / 2.85)]), i + 62, 3)} strokeWidth={9} opacity={m} />}</g>; })}</g>
    <g stroke="#f4f8ef" fill="none" strokeWidth={7} opacity={0.8} strokeLinecap="round"><path d={jt(arr(31, (i: number) => [300 + 90 * Math.cos(i / 4.77), 330 + 90 * Math.sin(i / 4.77)]), 70)} /><path d={holesD(300, 330, 84, 0.4 + wave(t, 1) * 0.5, 0.4, 26, 0.13)} strokeWidth={3} /><path d={jt([[300, 560], [360, 590], [372, 680], [340, 740], [320, 760], [320, 850], [280, 850], [280, 760], [260, 740], [228, 680], [240, 590], [300, 560]], 71)} /><path d={jt([[250, 690], [350, 640]], 72)} /></g>
    <path d="M0 1000H1920V1080H0Z" fill="#8a5a34" /><path d="M0 1000H1920V1014H0Z" fill="#b98250" /><path d="M0 0H1920V26H0Z" fill="#8a5a34" />{[['#ffd95c', 860], ['#7fe0ff', 960], ['#ff9ab0', 1050], ['#ffffff', 1160]].map(([c, x]: A, i) => <rect key={i} x={x} y={984} width={74} height={17} rx={8} fill={c} />)}<g transform="translate(1420 960)"><rect width={190} height={42} rx={8} fill="#5b4a8a" /><rect y={28} width={190} height={14} fill="#e9e4da" /></g></S>;
};
