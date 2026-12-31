import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Wad terbuka waktu pagi: barisan katil kosong, langsir tingkap berkembang, jalur cahaya di lantai, kipas siling. */
const VX = 960, VY = 430, F = 900;
const P = (x: number, y: number, z: number): [number, number] => [VX + (x * F) / z, VY + (y * F) / z];
const pt = (...a: [number, number][]) => 'M' + a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const FL = 1.75, CE = -2.1, WX = 4.1, BZ = 15;
const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: [string, string, string], k: React.Key) => (
  <g key={k}>{x0 < 0 ? <path d={pt(P(x1, y0, z0), P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0))} fill={c[2]} /> : <path d={pt(P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1), P(x0, y1, z0))} fill={c[2]} />}<path d={pt(P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1))} fill={c[0]} /><path d={pt(P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0))} fill={c[1]} /></g>
);
const Bed: React.FC<{s: number; z: number}> = ({s, z}) => {
  const X = (a: number, b: number) => (s < 0 ? [-WX + a, -WX + b] : [WX - b, WX - a]), [h0, h1] = X(0.06, 0.14), [m0, m1] = X(0.14, 2.25), [p0, p1] = X(0.2, 0.78), [b0, b1] = X(0.95, 2.28), [f0, f1] = X(2.25, 2.33), [n0, n1] = X(0.05, 0.55);
  const sh = pt(P(m0, FL, z - 0.08), P(m1 + (s < 0 ? 0.5 : 0), FL, z - 0.08), P(m1 + (s < 0 ? 0.5 : 0), FL, z + 1.15), P(m0, FL, z + 1.15));
  return <g><path d={sh} fill="#4f8d86" opacity={0.35} />
    {box(n0, n1, 0.95, FL, z + 1.3, z + 1.75, ['#fff', '#d9e6dc', '#b9d2c8'], 'n')}
    {(() => { const [a, b] = P((n0 + n1) / 2, 0.95, z + 1.5), k = F / z; return <g><path d={`M${a - 0.07 * k} ${b}L${a - 0.05 * k} ${b - 0.2 * k}H${a + 0.05 * k}L${a + 0.07 * k} ${b}Z`} fill="#6fb7c9" />{[-0.09, 0, 0.09].map((q, i) => <g key={i}><path d={`M${a} ${b - 0.18 * k}L${a + q * k} ${b - 0.42 * k}`} stroke="#4b9a63" strokeWidth={0.018 * k} /><circle cx={a + q * k} cy={b - 0.43 * k} r={0.055 * k} fill={['#ff9f7a', '#ffd166', '#f78fa7'][i]} /></g>)}</g>; })()}
    {box(h0, h1, 0.45, FL, z, z + 1, ['#fff', '#8fb9b4', '#a9ccc6'], 'h')}
    {[[m0 + 0.06, z + 0.05], [m1 - 0.12, z + 0.05], [m1 - 0.12, z + 0.9]].map(([a, q], i) => box(a, a + 0.06, 1.15, FL, q, q + 0.06, ['#9bb', '#7fa8a4', '#6c9792'], i))}
    {box(m0, m1, 0.98, 1.18, z, z + 1, ['#fff', '#e6efe9', '#cfe0da'], 'm')}{box(p0, p1, 0.84, 1, z + 0.14, z + 0.86, ['#fff', '#eef4f0', '#d5e3dd'], 'p')}
    {box(b0, b1, 0.94, 1.26, z - 0.02, z + 1.02, ['#8fd6c4', '#5fb8a4', '#4aa28f'], 'b')}{box(b0 + (s < 0 ? 0 : 1.13), b0 + (s < 0 ? 0.2 : 1.33), 0.93, 1.26, z - 0.03, z + 1.02, ['#fff', '#e8f4ef', '#d5e8e0'], 'c')}
    {box(f0, f1, 0.7, FL, z, z + 1, ['#fff', '#8fb9b4', '#a9ccc6'], 'f')}</g>;
};
const ZS = [12.6, 10.2, 7.8, 5.4, 3.0];
export const D403WardMorning: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe7dc" /><stop offset="1" stopColor="#7fb8ab" /></linearGradient>
        <linearGradient id="ce" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fffdf3" /><stop offset="1" stopColor="#d5e9e2" /></linearGradient>
        <linearGradient id="lw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a9d3c6" /><stop offset="1" stopColor="#eaf6ee" /></linearGradient>
        <linearGradient id="rw" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#dcefe2" /><stop offset="1" stopColor="#f6fbf1" /></linearGradient>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe8ff" /><stop offset="0.6" stopColor="#fff1c9" /><stop offset="1" stopColor="#cbe8b8" /></linearGradient>
      </defs>
      <path d={pt(P(-WX, FL, 1.4), P(WX, FL, 1.4), P(WX, FL, BZ), P(-WX, FL, BZ))} fill="url(#fl)" />
      {Array.from({length: 15}, (_, i) => { const z = 1.6 + i * 0.95; return <path key={i} d={`M${P(-WX, FL, z).join(' ')}L${P(WX, FL, z).join(' ')}`} stroke="#6aa99c" strokeWidth={2} opacity={0.35} />; })}
      {[-3, -2, -1, 0, 1, 2, 3].map((x) => <path key={x} d={`M${P(x, FL, 1.4).join(' ')}L${P(x, FL, BZ).join(' ')}`} stroke="#6aa99c" strokeWidth={2} opacity={0.3} />)}
      <path d={pt(P(-WX, CE, 1.2), P(WX, CE, 1.2), P(WX, CE, BZ), P(-WX, CE, BZ))} fill="url(#ce)" />
      <path d={pt(P(-WX, CE, 1.2), P(-WX, CE, BZ), P(-WX, FL, BZ), P(-WX, FL, 1.2))} fill="url(#lw)" /><path d={pt(P(WX, CE, 1.2), P(WX, CE, BZ), P(WX, FL, BZ), P(WX, FL, 1.2))} fill="url(#rw)" />
      <path d={pt(P(-WX, 0.55, 1.2), P(-WX, 0.55, BZ), P(-WX, FL, BZ), P(-WX, FL, 1.2))} fill="#5fae9d" opacity={0.35} /><path d={pt(P(WX, 0.55, 1.2), P(WX, 0.55, BZ), P(WX, FL, BZ), P(WX, FL, 1.2))} fill="#8ecbb6" opacity={0.4} />
      <path d={pt(P(-WX, CE, BZ), P(WX, CE, BZ), P(WX, FL, BZ), P(-WX, FL, BZ))} fill="#e4f2e6" /><path d={pt(P(-1.1, -0.7, BZ), P(1.1, -0.7, BZ), P(1.1, FL, BZ), P(-1.1, FL, BZ))} fill="#4aa28f" />
      {[-1, 0.06].map((x) => <path key={x} d={pt(P(x, -0.6, BZ), P(x + 0.94, -0.6, BZ), P(x + 0.94, FL, BZ), P(x, FL, BZ))} fill="#bfe5da" />)}
      {[-0.55, 0.52].map((x) => <circle key={x} cx={P(x, 0, BZ)[0]} cy={P(0, 0.1, BZ)[1]} r={14} fill="#fff6d8" />)}
      {ZS.map((z, i) => { const o = 0.42 + 0.22 * wave(t, 1, i * 0.18), sl = 0.5 + wave(t, 1) * 0.35; return <path key={i} d={pt(P(-3.4 + sl, FL, z + 0.1), P(0.9 + sl, FL, z + 0.5), P(0.9 + sl, FL, z + 1.7), P(-3.4 + sl, FL, z + 1.3))} fill="#fff6cf" opacity={o} />; })}
      {ZS.map((z, i) => { const a = z + 0.15, b = z + 1.5, y0 = -1.5, y1 = 0.25; return <g key={i}><path d={pt(P(-WX, y0 - 0.08, a - 0.1), P(-WX, y0 - 0.08, b + 0.1), P(-WX, y1 + 0.08, b + 0.1), P(-WX, y1 + 0.08, a - 0.1))} fill="#fff" /><path d={pt(P(-WX, y0, a), P(-WX, y0, b), P(-WX, y1, b), P(-WX, y1, a))} fill="url(#sk)" /><path d={`M${P(-WX, y0, (a + b) / 2).join(' ')}L${P(-WX, y1, (a + b) / 2).join(' ')}M${P(-WX, -0.8, a).join(' ')}L${P(-WX, -0.8, b).join(' ')}`} stroke="#fff" strokeWidth={60 / z} />
        {[0, 1].map((k) => { const n = 9, z0 = k ? b + 0.15 : a - 0.2, dir = k ? -1 : 1, wd = 0.52, top: [number, number][] = [], bot: [number, number][] = [], fold: string[] = []; for (let j = 0; j <= n; j++) { const u = j / n, bil = (0.26 + 0.24 * wave(t, 2, i * 0.13 + k * 0.2)) * Math.sin(u * Math.PI * 0.6) + 0.05 * wave(t, 3, u + i * 0.2), zz = z0 + dir * u * wd; top.push(P(-WX, y0 - 0.12, zz)); const q = P(-WX + Math.max(0.02, bil + 0.05 * Math.sin(j * 2.2)), y1 + 0.42, zz + dir * bil * 0.3); bot.push(q); if (j % 2) fold.push(`M${top[j].join(' ')}L${q.join(' ')}`); } return <g key={k}><path d={pt(...top, ...bot.reverse())} fill="#fffdf2" opacity={0.93} /><path d={fold.join('')} stroke="#bcd9cb" strokeWidth={26 / z} opacity={0.7} /></g>; })}</g>; })}
      {ZS.slice(0, 5).map((z, i) => <g key={i}><path d={pt(P(WX, -1.2, z + 0.3), P(WX, -1.2, z + 1.3), P(WX, -0.35, z + 1.3), P(WX, -0.35, z + 0.3))} fill="#fff" /><path d={pt(P(WX, -1.12, z + 0.38), P(WX, -1.12, z + 1.22), P(WX, -0.43, z + 1.22), P(WX, -0.43, z + 0.38))} fill={['#ffd9a0', '#bfe3f2', '#ffc9b5', '#cfe9b9', '#ffe39a'][i]} /></g>)}
      {[11, 7.4, 4.4].map((z, i) => { const [a, b] = P(0, CE + 0.42, z), k = F / z; return <g key={i}><path d={`M${a} ${P(0, CE, z)[1]}V${b}`} stroke="#8fb9b4" strokeWidth={0.05 * k} />{[0, 1, 2, 3].map((j) => { const an = TAU * (j / 4 + t * 3) + i, q = (r: number, o: number): [number, number] => [a + Math.cos(an + o) * r * k, b + Math.sin(an + o) * r * k * 0.24]; return <path key={j} d={pt(q(0.1, -0.5), q(1.05, -0.09), q(1.05, 0.09), q(0.1, 0.5))} fill={j % 2 ? '#86b8ae' : '#a5cfc5'} />; })}<ellipse cx={a} cy={b} rx={0.14 * k} ry={0.07 * k} fill="#4aa28f" /></g>; })}
      {ZS.map((z, i) => <g key={i}><Bed s={-1} z={z} /><Bed s={1} z={z} /></g>)}
      {ZS.slice(1).map((z, i) => <path key={i} d={pt(P(-WX, -1.4, z + 0.2), P(-WX, -1.4, z + 1.4), P(0.9, FL, z + 1.5), P(0.9, FL, z + 0.4))} fill="#fff4c4" opacity={0.1 + 0.04 * wave(t, 1, i * 0.18)} />)}
      {Array.from({length: 46}, (_, i) => { const r = mulberry32(i + 9), u = (r() + t) % 1; return <circle key={i} cx={200 + r() * 1100 + wave(t, 1, r()) * 30} cy={760 - u * 560} r={1.4 + r() * 2.4} fill="#fff" opacity={0.75 * Math.sin(Math.PI * u)} />; })}
    </svg></AbsoluteFill>
  );
};
