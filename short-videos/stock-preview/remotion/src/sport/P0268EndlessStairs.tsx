import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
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

const ST = (() => { const o: A = [], a = 92, h = 21, D = [[0, 1, 4], [1, 0, 3], [0, -1, 5], [-1, 0, 4]]; return [o, a, h, D]; })();
export const P0268EndlessStairs = () => {
  const t = useT(), U = 80; // tangga Penrose: beza panjang larian = jumlah turun, jadi hujung bertemu pada skrin
  const iso = (x: number, y: number, z: number) => [1000 + (x - z) * 0.866 * U, 440 + (x + z) * 0.5 * U - y * U];
  const S4: A = []; let x = 0, z = 0; const go = (dx: number, dz: number, n: number) => { for (let i = 0; i < n; i++) { S4.push([x, z]); x += dx; z += dz; } }; go(1, 0, 5); go(0, 1, 3); go(-1, 0, 7); go(0, -1, 5);
  const n = S4.length, hg = (i: number) => 2 - (2 / n) * (i % n), ord = S4.map((p: A, i: number) => ({p, i, d: p[0] + p[1]})).sort((a: A, b: A) => a.d - b.d);
  const top = (i: number, dx = 0.5, dz = 0.5, dy = 0) => { const p = S4[((i % n) + n) % n]; return iso(p[0] + dx - 3, hg(((i % n) + n) % n) + dy, p[1] + dz - 1); };
  const q = t * n, i0 = Math.floor(q), u = q - i0, A1 = top(i0), B1 = top(i0 + 1), bx = lerp(A1[0], B1[0], u), by = lerp(A1[1], B1[1], u) - 4 * 64 * u * (1 - u) - 30;
  const ball = <g><ellipse cx={bx} cy={lerp(A1[1], B1[1], u)} rx={26 - 20 * u * (1 - u)} ry={13} fill="#4b2f7a" opacity={0.35} /><Ball x={bx} y={by} r={30} c="#d9f23a" a={t * 40} b={0.4} /></g>, cur = (u > 0.5 ? i0 + 1 : i0) % n;
  return <S bg="#d9c8f2"><defs><LG id="bg" s={['#efe2ff', '#cbb6ee', '#a98fd8']} /></defs><R f="url(#bg)" /><circle cx={980} cy={500} r={430} fill="#fff" opacity={0.16} />{[[250, 250, 60], [1650, 760, 84], [380, 860, 40], [1600, 210, 34]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b + wave(t, 1, i * 0.3) * 14} r={r} fill={i % 2 ? '#ffd9a8' : '#ffb8cf'} opacity={0.75} />)}
    <ellipse cx={980} cy={900} rx={560} ry={120} fill="#6a4aa8" opacity={0.25} />
    {ord.map(({p, i}: A) => { const X = p[0] - 3, Z = p[1] - 1, y = hg(i), b = -1.9 + (p[0] + p[1] < 3 && i > 14 ? 0 : 0), f = (a: number, c: number, e: number) => iso(X + a, e, Z + c), K = i % 2 ? ['#fff4e6', '#f09ab8', '#b56fc4'] : ['#ffe9d2', '#e98cb0', '#a863ba']; return <g key={i}><path d={pl([f(0, 1, y), f(1, 1, y), f(1, 1, b), f(0, 1, b)], true)} fill={K[1]} /><path d={pl([f(1, 0, y), f(1, 1, y), f(1, 1, b), f(1, 0, b)], true)} fill={K[2]} /><path d={pl([f(0, 0, y), f(1, 0, y), f(1, 1, y), f(0, 1, y)], true)} fill={i === cur ? mix(K[0], '#d9f23a', 0.55 * Math.exp(-((Math.min(u, 1 - u) / 0.16) ** 2))) : K[0]} stroke="#fff" strokeWidth={2} />{i === cur && ball}</g>; })}{ball}</S>;
};
