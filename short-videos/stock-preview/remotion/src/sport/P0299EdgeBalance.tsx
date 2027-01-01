import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const TRI = (() => { const r = mulberry32(99), nx = 17, ny = 10, g: A = arr(ny + 1, (j: number) => arr(nx + 1, (i: number) => [i * 120 - 60 + (r() - 0.5) * 70, j * 116 - 40 + (r() - 0.5) * 66])), o: A = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = g[j][i], b = g[j][i + 1], c = g[j + 1][i + 1], d = g[j + 1][i]; o.push([[a, b, c], r()], [[a, c, d], r()]); } return o; })();
const ICO = (() => { const o: A = []; const la = 7, lo = 14; for (let j = 0; j < la; j++) for (let i = 0; i < lo; i++) { const p = (q: number, w: number) => { const th = (q / la) * Math.PI, ph = (w / lo) * TAU; return [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)]; }; o.push([p(j, i), p(j, i + 1), p(j + 1, i + 1)], [p(j, i), p(j + 1, i + 1), p(j + 1, i)]); } return o; })();
export const P0299EdgeBalance = () => {
  const t = useT(), lean = 2.6 * wave(t, 2) + 1.2 * wave(t, 3, 0.2), CX = 1180, R0 = 138, rot = t * TAU, V = ([x, y, z]: A) => [x * Math.cos(rot) + z * Math.sin(rot), y, -x * Math.sin(rot) + z * Math.cos(rot)];
  const pp = [[-14, 118], [-74, 78], [-80, 0], [-76, -84], [-44, -112], [0, -118], [44, -112], [76, -84], [80, 0], [74, 78], [14, 118]], top = 620 - 118 * 2.05;
  return <S bg="#f48fb1"><g>{TRI.map(([p, q]: A, i: number) => { const y = (p[0][1] + p[1][1] + p[2][1]) / 3, c = y > 800 ? mix('#1f9d98', '#0f6f75', q) : mix(mix('#ffd0c9', '#f0719f', y / 800), q > 0.5 ? '#ffffff' : '#b04a8a', Math.abs(q - 0.5) * 0.4 + 0.05 * wave(t, 1, q)); return <path key={i} d={pl(p, true)} fill={c} stroke={c} strokeWidth={1} />; })}</g>
    {[[CX, 1.0]].map(([x], i) => <g key={i}><path d={pl([[x - 420, 1000], [x - 250, 930], [x + 250, 930], [x + 420, 1000], [x + 250, 1060], [x - 250, 1060]], true)} fill="#0b4f5a" /><path d={pl([[x - 380, 990], [x - 230, 930], [x + 230, 930], [x + 380, 990], [x + 230, 1034], [x - 230, 1034]], true)} fill="#2fc0b4" /><path d={pl([[x - 380, 990], [x - 230, 930], [x, 985]], true)} fill="#5fe0cf" /><path d={pl([[x + 380, 990], [x + 230, 930], [x, 985]], true)} fill="#1fa59c" /></g>)}
    <ellipse cx={CX} cy={984} rx={96} ry={17} fill="#0b4f5a" opacity={0.6} />
    <g transform={`rotate(${lean} ${CX} 978)`}><g transform={`translate(${CX} 660) scale(1.72)`}>{pp.map((a, i) => { const b = pp[(i + 1) % pp.length], lit = 0.5 + 0.5 * Math.sin(Math.atan2(b[1] - a[1], b[0] - a[0]) + t * TAU); return i < 10 ? <path key={i} d={pl([a, b, [0, -6]], true)} fill={mix('#ff6a4d', lit > 0.5 ? '#ffd2b0' : '#a82a4a', Math.abs(lit - 0.5) * 1.1)} stroke="#ffffff" strokeWidth={0.6} /> : <path key={i} d={pl([a, b, [0, -6]], true)} fill="#d94a4a" />; })}<path d={pl(pp, true)} fill="none" stroke="#5b1638" strokeWidth={6} strokeLinejoin="round" />{arr(4, (i: number) => <g key={i}><path d={pl([[-14, 118 + i * 17], [14, 118 + i * 17], [-14, 135 + i * 17]], true)} fill={i % 2 ? '#3a2450' : '#4b3066'} /><path d={pl([[14, 118 + i * 17], [14, 135 + i * 17], [-14, 135 + i * 17]], true)} fill={i % 2 ? '#2b1a3e' : '#3a2450'} /></g>)}</g>
      <g transform={`translate(${CX} ${660 - 118 * 1.72 - R0 - 4})`}>{ICO.map((T: A, i: number) => { const p = T.map(V), nz = ((p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[0][0])), cz = (p[0][2] + p[1][2] + p[2][2]) / 3; if (cz < 0.02 || Math.abs(nz) < 1e-5) return null; const cx = (p[0][0] + p[1][0] + p[2][0]) / 3, cy = (p[0][1] + p[1][1] + p[2][1]) / 3, l = cl(0.5 + 0.5 * (cy * 0.7 - cx * 0.5 + cz * 0.4)), c = mix('#8a7a10', '#fff9a0', l), q = p.map((v: A) => [v[0] * R0, -v[1] * R0]); return <path key={i} d={pl(q, true)} fill={c} stroke={c} strokeWidth={1} />; })}<path d={holesD(0, 0, R0 * 0.97, -rot, 0, 34, 0.11)} fill="#5b5208" /></g></g>
    {arr(14, (i: number) => { const r0 = mulberry32(i + 31), x = r0() * 1000 + 60, y = fr(r0() - t) * 1160 - 40, s = 10 + r0() * 20; return <path key={i} d={pl([[0, -s], [s * 0.9, s * 0.6], [-s * 0.9, s * 0.6]], true)} fill={i % 2 ? '#ffffff' : '#2fc0b4'} opacity={0.6} transform={`translate(${x} ${y}) rotate(${t * 360 * (i % 2 ? 1 : -1) + i * 40})`} />; })}</S>;
};
