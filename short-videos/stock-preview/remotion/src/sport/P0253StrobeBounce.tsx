import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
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

const PT = (() => { const o: A = []; let x = 90, h = 620; const g = 1500; for (let b = 0; b < 4; b++) { const T = Math.sqrt((8 * h) / g), n = Math.round(T / 0.12), st = b === 0 ? Math.floor(n * 0.32) : 0; for (let i = st; i < n; i++) { const q = i / n; o.push([x + (i - st) * 34, 4 * h * q * (1 - q), q]); } x += (n - st) * 34; h *= 0.6; } return o.filter((p: A) => p[0] < 1980); })();
export const P0253StrobeBounce = () => {
  const t = useT(), n = PT.length, hd = fr(t + 0.5) * (n + 14) - 4;
  return <S bg="#050506"><defs><LG id="fl" s={['#17171b', '#050506']} /><RG id="gw" s={['#fff3a0', '#ffd23f']} o={[0.35, 0]} /></defs><rect y={850} width={W} height={230} fill="url(#fl)" /><path d="M0 850H1920" stroke="#3a3a44" strokeWidth={2} />
    <path d={pl(PT.map((p: A) => [p[0], 812 - p[1]]))} stroke="#ffffff" strokeWidth={1.5} fill="none" strokeDasharray="2 10" opacity={0.25} />
    {PT.map((p: A, i: number) => { const d = hd - i, lit = d < 0 ? 0 : Math.exp(-d / 11), fl = Math.exp(-((d / 0.9) ** 2)), o = 0.22 + 0.78 * Math.max(lit, fl), y = 812 - p[1]; return <g key={i}>{fl > 0.05 && <circle cx={p[0]} cy={y} r={150} fill="url(#gw)" opacity={fl} />}<Ball x={p[0]} y={y} r={38} c={mix('#8f7a1c', '#ffe634', Math.max(lit, fl))} a={i * 0.42} b={i * 0.3} o={o} /><Ball x={p[0]} y={888 + p[1] * 0.28} r={38} c="#8f7a1c" a={i * 0.42} b={-i * 0.3} o={o * 0.16 * Math.exp(-p[1] / 260)} />{p[1] < 60 && <ellipse cx={p[0]} cy={852} rx={46} ry={6} fill="#ffe634" opacity={0.45 * Math.max(lit, fl)} />}</g>; })}
    <path d={arr(20, (i: number) => `M${i * 100 + 10} 1010v${i % 5 ? 14 : 28}`).join('')} stroke="#ffffff" strokeWidth={2} opacity={0.3} /></S>;
};
