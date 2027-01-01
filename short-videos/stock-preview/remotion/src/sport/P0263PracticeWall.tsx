import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
const Ball = ({x = 0, y = 0, r = 40, c = '#d9f03a', a = 0, b = 0, n = 40, hole, flat, line, o}: A) => { const id = 'bl' + c.slice(1), d = holesD(x, y, r, a, b, n); return (
  <g opacity={o}>{!flat && <RG id={id} s={[mix(c, '#ffffff', 0.75), mix(c, '#ffffff', 0.15), c, mix(c, '#1a1408', 0.45)]} c={[0.36, 0.3, 0.75]} />}
    <circle cx={x} cy={y} r={r} fill={flat ? c : `url(#${id})`} stroke={line} strokeWidth={line ? r * 0.07 : 0} />
    {!flat && <path d={d} fill={mix(c, '#ffffff', 0.55)} transform={`translate(${r * 0.014} ${r * 0.02})`} />}
    <path d={d} fill={hole ?? mix(c, '#1c1a08', 0.72)} /></g>); };

const SP = [speckD(61, 3200, 1, 4, [0, 0, W, 850]), speckD(62, 3000, 1, 4, [0, 0, W, 850])];
const MK = (() => { const r = mulberry32(12); return arr(34, () => [980 + (r() - 0.5) * 760, 420 + (r() - 0.5) * 420, 24 + r() * 14, r()]); })();
export const P0263PracticeWall = () => {
  const t = useT(), H4 = [[1240, 330], [1430, 470], [1120, 500], [1330, 260]], k = Math.floor(fr(t) * 4), u = fr(t * 4), sz = (z: number) => 1 / (1 + z * 1.15), tg = H4[k], st = H4[(k + 3) % 4], V = [1000, 1010], f = (q: number, [a, b]: A, h: number) => { const s = sz(q), R1 = 120 * s; return [lerp(V[0], a, (1 - s) / (1 - sz(1))), lerp(V[1], b, (1 - s) / (1 - sz(1))) - h * 4 * q * (1 - q), R1]; }, b = u < 0.45 ? f(u / 0.45, tg, 130) : f(1 - (u - 0.45) / 0.55, tg, 60);
  return <S bg="#c96f4f"><defs><LG id="wl" s={['#d98562', '#c4674a']} x={0.3} /><LG id="fl" s={['#2f6f86', '#1d4b60']} /></defs><R f="url(#wl)" height={860} /><circle cx={1290} cy={400} r={330} fill="#f2b76c" /><circle cx={1290} cy={400} r={236} fill="#f7e3c2" /><circle cx={1290} cy={400} r={142} fill="#2f8fa3" /><circle cx={1290} cy={400} r={58} fill="#f7e3c2" /><path d="M0 860V560Q260 420 520 560T1000 860Z" fill="#2f8fa3" /><path d="M0 860V680Q220 560 460 680T860 860Z" fill="#1f6377" /><path d="M0 200Q220 120 400 200T1000 200Q700 290 400 240T0 240Z" fill="#f2b76c" opacity={0.8} />
    <path d="M0 600H1920" stroke="#fff6e6" strokeWidth={16} opacity={0.9} /><path d={arr(7, (j: number) => `M0 ${j * 125 + 60}H1920`).join('') + arr(7, (j: number) => arr(11, (i: number) => `M${i * 190 + (j % 2) * 95} ${j * 125 - 65}v125`).join('')).join('')} stroke="#7a3220" strokeWidth={4} opacity={0.2} /><path d={SP[0]} fill="#fff1dc" opacity={0.28} /><path d={SP[1]} fill="#5b2416" opacity={0.25} />
    {MK.map((m: A, i: number) => <circle key={i} cx={m[0] + 260} cy={m[1] - 20} r={m[2]} fill="none" stroke="#e9f58a" strokeWidth={6} opacity={0.14 + m[3] * 0.16} strokeDasharray={`${20 + m[3] * 60} ${10 + m[3] * 20}`} />)}
    {H4.map((h, i) => { const a = fr(t - (i + 0.45) / 4) * 4, r = 40 + 130 * ease(a / 1.4); return <g key={i}><circle cx={h[0]} cy={h[1]} r={52} fill="#eaff5a" opacity={0.5 * Math.exp(-a * 1.3)} /><circle cx={h[0]} cy={h[1]} r={r} fill="none" stroke="#f6ffb0" strokeWidth={10 * Math.max(0, 1 - a / 1.4)} opacity={cl(1 - a / 1.4)} /></g>; })}
    <rect y={855} width={W} height={225} fill="url(#fl)" /><path d="M0 855H1920V872H0Z" fill="#12323f" opacity={0.5} /><path d="M0 905H1920V920H0Z" fill="#fff" opacity={0.9} /><path d="M420 1080L560 855" stroke="#fff" strokeWidth={13} />
    <ellipse cx={b[0]} cy={lerp(1060, 880, (1 - b[2] / 120) / (1 - sz(1)))} rx={b[2] * 0.9} ry={b[2] * 0.16} fill="#08202a" opacity={0.4} /><Ball x={b[0]} y={b[1]} r={b[2]} c="#e6fb3c" a={t * 40} b={t * TAU * 4} /></S>;
};
