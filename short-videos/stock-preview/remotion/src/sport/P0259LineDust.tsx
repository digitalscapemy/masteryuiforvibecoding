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

const TX = [speckD(31, 5000, 1.5, 5, [0, 420, W, 660]), speckD(32, 5000, 1.5, 4.5, [0, 420, W, 660])];
const DS = (() => { const r = mulberry32(6); return arr(150, () => [r() * TAU, 0.45 + r() * 0.75, r(), 3 + r() * 9]); })();
export const P0259LineDust = () => {
  const t = useT(), u = fr(t * 2 + 0.16), hit = 0.16, X0 = 1120, GY = 760, ba = u < hit ? (hit - u) / hit : 0, fly = u >= hit ? (u - hit) / (1 - hit) : 0, x = u < hit ? X0 - 560 * ba : X0 + 980 * fly, y = GY - 118 - (u < hit ? 760 * ba * (0.6 + 0.4 * ba) : 4 * 560 * fly * (1.25 - fly) * 0.9), sq = 0.16 * Math.exp(-(((u - hit) / 0.02) ** 2)), k = cl((u - hit) / 0.7);
  return <S bg="#8fbfae"><defs><LG id="bg" s={['#5f9f8d', '#b9dccb']} /><LG id="fl" s={['#4fae8c', '#1f7a5c', '#115240']} /><RG id="ds" s={['#ffffff', '#ffffff']} o={[0.55, 0]} /></defs><R f="url(#bg)" /><g opacity={0.45}>{arr(9, (i: number) => <rect key={i} x={i * 230 - 40} y={180 + (i % 3) * 30} width={150} height={250} rx={40} fill={i % 2 ? '#3f8270' : '#7db8a2'} />)}</g><rect y={420} width={W} height={660} fill="url(#fl)" /><path d={TX[0]} fill="#7fd6b2" opacity={0.3} /><path d={TX[1]} fill="#0b3a2c" opacity={0.35} />
    <path d="M700 1080L1010 420H1130L1440 1080Z" fill="#fbfdf8" /><path d={speckD(33, 900, 2, 6, [700, 420, 740, 660])} fill="#1f7a5c" opacity={0.25} /><ellipse cx={X0} cy={GY + 6} rx={120} ry={34} fill="#1f7a5c" opacity={0.2} />
    <ellipse cx={X0} cy={GY} rx={80 + 640 * ease(k)} ry={22 + 190 * ease(k)} fill="url(#ds)" opacity={u > hit ? (1 - k) * 0.85 : 0} /><ellipse cx={X0} cy={GY} rx={60 + 620 * ease(k)} ry={18 + 180 * ease(k)} fill="none" stroke="#fff" strokeWidth={16 * (1 - k)} opacity={u > hit ? (1 - k) * 0.6 : 0} />
    {u > hit && DS.map((q: A, i: number) => { const e = 1 - (1 - k) ** 2, r = q[1] * 560 * e, h = 4 * 150 * q[2] * k * (1 - k); return <circle key={i} cx={X0 + Math.cos(q[0]) * r} cy={GY + Math.sin(q[0]) * r * 0.3 - h} r={q[3] * (0.6 + k)} fill="#fff" opacity={(1 - k) * 0.75} />; })}
    <ellipse cx={x + 30} cy={GY + 12} rx={lerp(118, 60, cl((GY - 118 - y) / 700))} ry={26} fill="#06281e" opacity={0.5 * (1 - cl((GY - 118 - y) / 900))} /><g transform={`translate(${x} ${y + 118}) scale(${1 + sq} ${1 - sq}) translate(0 -118)`}><Ball r={122} c="#ffe52e" a={t * TAU * 4} b={t * TAU * 2} /></g></S>;
};
