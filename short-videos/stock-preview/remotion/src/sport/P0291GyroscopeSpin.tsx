import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
const Sh = ({x, y, rx, ry = rx * 0.25, o = 0.5, c = '#000'}: A) => <><RG id={`sh${c.slice(1)}`} s={[[0.1, c, 1], [1, c, 0]]} /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#sh${c.slice(1)})`} opacity={o} /></>;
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
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0291GyroscopeSpin = () => {
  const t = useT(), CX = 1180, CY = 490, ring = (R0: number, w: number, ax: number, ay: number, c: A, k: number) => { const n = 72, F = 1500, pt = (a: number, r: number) => { let x = Math.cos(a) * r, y = Math.sin(a) * r, z = 0; const y1 = y * Math.cos(ax) - z * Math.sin(ax), z1 = y * Math.sin(ax) + z * Math.cos(ax), x2 = x * Math.cos(ay) + z1 * Math.sin(ay), z2 = -x * Math.sin(ay) + z1 * Math.cos(ay), s = F / (F + z2); return [CX + x2 * s, CY + y1 * s, z2]; }; return arr(n, (i: number) => { const a = (i / n) * TAU, b = ((i + 1.05) / n) * TAU, p = [pt(a, R0), pt(b, R0), pt(b, R0 - w), pt(a, R0 - w)], sh = 0.5 + 0.5 * Math.sin(a * 2 + ay * 2 + ax); return {z: (p[0][2] + p[2][2]) / 2, e: <path key={`${k}${i}`} d={pl(p, true)} fill={mix(c[0], c[1], sh ** 2)} stroke={mix(c[0], c[1], sh ** 2)} strokeWidth={1.2} />}; }); };
  const G = [['#6b4416', '#ffe2a0'], ['#7a3f1c', '#ffc79a'], ['#5f4a1c', '#fff0c0']], S3 = [...ring(330, 34, 0.35, t * TAU, G[0], 0), ...ring(278, 30, Math.PI / 2 + t * TAU, 0.3, G[1], 1), ...ring(230, 26, t * TAU * 2, 0.9 - t * TAU, G[2], 2)].sort((a, b) => b.z - a.z);
  return <S bg="#0c0e14"><defs><RG id="bg" s={['#2c3346', '#141823', '#08090e']} c={[0.62, 0.44, 0.65]} /><LG id="ps" s={['#3a3f4f', '#12141c', '#2a2e3b', '#0c0d13']} x={1} y={0} /><LG id="br" s={['#6b4416', '#ffe2a0', '#9a6a26', '#ffd98c', '#5b3a12']} x={1} y={0} /></defs><R f="url(#bg)" /><rect y={905} width={W} height={175} fill="#07080c" /><Sh x={CX} y={930} rx={520} ry={60} o={0.9} />
    <path d={`M${CX - 220} 930L${CX - 180} 880H${CX + 180}L${CX + 220} 930V960H${CX - 220}Z`} fill="url(#ps)" /><path d={`M${CX - 180} 880H${CX + 180}V868H${CX - 180}Z`} fill="url(#br)" /><path d={`M${CX - 20} 868V${CY + 330}H${CX + 20}V868Z`} fill="url(#br)" /><ellipse cx={CX} cy={868} rx={74} ry={14} fill="url(#br)" />
    {S3.filter((q) => q.z > 0).map((q) => q.e)}<Ball x={CX} y={CY} r={150} c="#f2e236" a={t * TAU * 3} b={0.4} />{S3.filter((q) => q.z <= 0).map((q) => q.e)}
    {arr(26, (i: number) => { const r0 = mulberry32(i + 3), x = CX - 500 + r0() * 1000, y = fr(r0() - t) * 900; return <circle key={i} cx={x} cy={y} r={1.5 + r0() * 2} fill="#ffe2a0" opacity={0.4 * Math.sin((Math.PI * y) / 900)} />; })}<Vig c="#000" o={0.5} /></S>;
};
