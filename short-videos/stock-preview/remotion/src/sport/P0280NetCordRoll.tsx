import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0280NetCordRoll = () => {
  const t = useT(), q = 0.5 - 0.5 * Math.cos(TAU * t), L = 190, R1 = 1730, K = '#16181c', bx = lerp(L + 135, R1 - 135, q), cy = (x: number) => { const a = (x - L) / (R1 - L), b = (bx - L) / (R1 - L), base = 38 * 4 * a * (1 - a), v = 46 * (a < b ? a / b : (1 - a) / (1 - b)) * Math.min(1, 4 * b * (1 - b) + 0.3); return 470 + base + v; }, XS = arr(78, (i: number) => L + ((R1 - L) * i) / 77), ty = cy(bx), r = 84;
  return <S bg="#fbfbf8"><path d="M0 930H1920V1080H0Z" fill="#eef0ea" /><path d="M60 930H1860" stroke={K} strokeWidth={7} strokeLinecap="round" /><path d={arr(7, (i: number) => `M${160 + i * 260} ${970 + (i % 2) * 34}h${90 + (i % 3) * 40}`).join('')} stroke={K} strokeWidth={4} opacity={0.3} strokeLinecap="round" /><ellipse cx={bx} cy={930} rx={88} ry={9} fill={K} opacity={0.14} />
    <path d={XS.map((x: number) => `M${x} ${cy(x) + 30}L${x + (x - bx) * 0.004} 905`).join('') + arr(11, (j: number) => pl(XS.filter((_: A, i: number) => i % 3 === 0 || i === 77).map((x: number) => [x, lerp(cy(x) + 30, 905, j / 10)]))).join('')} stroke={K} strokeWidth={2.3} fill="none" opacity={0.75} />
    <path d={pl([...XS.map((x: number) => [x, cy(x)]), ...XS.slice().reverse().map((x: number) => [x, cy(x) + 32])], true)} fill="#fff" stroke={K} strokeWidth={6} strokeLinejoin="round" /><path d={pl(XS.map((x: number) => [x, cy(x) + 16]))} stroke={K} strokeWidth={2.5} strokeDasharray="14 10" fill="none" />
    {[L, R1].map((x, i) => <g key={i}><path d={`M${x - 15} 930V446Q${x - 15} 430 ${x} 430T${x + 15} 446V930Z`} fill="#fff" stroke={K} strokeWidth={7} /><path d={`M${x - 46} 930H${x + 46}`} stroke={K} strokeWidth={15} strokeLinecap="round" /><circle cx={x} cy={418} r={15} fill="#c9f23a" stroke={K} strokeWidth={6} /></g>)}
    <g transform={`translate(${bx} ${ty - r + 2}) rotate(${((bx - L) / r) * 57.3})`}><circle r={r} fill="#c9f23a" stroke={K} strokeWidth={7} /><path d={holesD(0, 0, r * 0.97, 0.4, 0.5, 34, 0.12)} fill={K} /></g><path d={`M${bx - 52} ${ty - r - 40}A78 78 0 0 1 ${bx - 8} ${ty - r - 64}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" />
    {(() => { const v = Math.sin(TAU * t); return [0, 1, 2].map((i) => <path key={i} d={`M${bx - Math.sign(v) * (110 + i * 12)} ${ty - 40 - i * 44}h${-Math.sign(v) * (60 - i * 10) * Math.abs(v)}`} stroke={K} strokeWidth={6} strokeLinecap="round" opacity={Math.abs(v)} />); })()}</S>;
};
