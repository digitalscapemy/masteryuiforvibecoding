import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kotak kitab kayu bertatah gewang: penutup terbuka, cahaya emas dan habuk naik dari dalam. */
type V = [number, number, number];
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (c * 6 - 15) + 10); };
const YA = 0.46, CA = Math.cos(YA), SA = Math.sin(YA), PT = 0.5, CP = Math.cos(PT), SP = Math.sin(PT);
const cam = ([x, y, z]: V): [number, number] => { const X = x * CA + z * SA, Z = -x * SA + z * CA, Yy = y * CP + Z * SP, D = Z * CP - y * SP, k = 2100 / (2100 + D); return [980 + X * k, 830 - Yy * k]; };
const pd = (q: V[]) => 'M' + q.map((v) => cam(v).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const A = 390, B = 250, HT = 250, LH = 74; // separuh panjang, separuh lebar, tinggi, tinggi penutup
const R = mulberry32(88);
const DUST = Array.from({length: 70}, () => ({x: (R() - 0.5) * 640, z: (R() - 0.5) * 380, p: R(), k: 1 + Math.floor(R() * 2), a: 16 + R() * 60, s: 2 + R() * 5, h: 380 + R() * 420}));
const star = (n: number, a: number, b: number, rot = 0): [number, number][] => Array.from({length: n * 2}, (_, i) => { const q = (i * Math.PI) / n + rot, r = i % 2 ? b : a; return [Math.cos(q) * r, Math.sin(q) * r]; });
const PEARL = ['#f7f3ea', '#e6efe9', '#f6e6e8', '#e2e8f3'];
export const M434JuzBoxOpen: React.FC = () => {
  const t = (useT() + 0.5) % 1, o = ss((t - 0.06) / 0.32) * (1 - ss((t - 0.66) / 0.3)), th = o * 1.95, sh = (k: number) => PEARL[Math.floor(k) % 4];
  // pemetaan permukaan (u,v) -> 3D
  type M = (u: number, v: number) => V;
  const front: M = (u, v) => [u, v, -B], side: M = (u, v) => [A, v, u], lidP = (y: number, z: number): [number, number] => { const dz = z - B, dy = y - HT; return [HT + dy * Math.cos(th) - dz * Math.sin(th), B + dz * Math.cos(th) + dy * Math.sin(th)]; };
  const lid = (x: number, y: number, z: number): V => { const [Yy, Z] = lidP(y, z); return [x, Yy, Z]; };
  const top: M = (u, v) => lid(u, HT + LH, v), lf: M = (u, v) => lid(u, HT + v, -B), ls: M = (u, v) => lid(A, HT + v, u), under: M = (u, v) => lid(u, HT + 8, v);
  const quad = (m: M, u0: number, v0: number, u1: number, v1: number) => pd([m(u0, v0), m(u1, v0), m(u1, v1), m(u0, v1)]);
  const poly = (m: M, c: [number, number], q: [number, number][]) => pd(q.map(([x, y]) => m(c[0] + x, c[1] + y)));
  const strip = (m: M, u0: number, v0: number, u1: number, v1: number, n: number, key: string, vert = false) => Array.from({length: n}, (_, i) => { const f = (i + 0.5) / n, c: [number, number] = vert ? [(u0 + u1) / 2, v0 + (v1 - v0) * f] : [u0 + (u1 - u0) * f, (v0 + v1) / 2], s = (vert ? (v1 - v0) / n : (u1 - u0) / n) * 0.5, w = (vert ? u1 - u0 : v1 - v0) * 0.5; return <g key={key + i}><path d={poly(m, c, vert ? [[-w, 0], [0, -s], [w, 0], [0, s]] : [[-s, 0], [0, -w], [s, 0], [0, w]])} fill={sh(i * 7 + key.length)} /></g>; });
  const big = (m: M, c: [number, number], r: number, key: string, sy = 1) => { const S = (q: [number, number][]) => q.map(([x, y]) => [x, y * sy] as [number, number]); return <g key={key}><path d={poly(m, c, S(star(12, r, r * 0.8)))} fill="#d8a848" /><path d={poly(m, c, S(star(12, r * 0.93, r * 0.74)))} fill="#2b130c" />{Array.from({length: 12}, (_, i) => { const a = (i * TAU) / 12; return <path key={i} d={poly(m, c, S([[Math.cos(a) * r * 0.84, Math.sin(a) * r * 0.84], [Math.cos(a + 0.2) * r * 0.62, Math.sin(a + 0.2) * r * 0.62], [Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.4], [Math.cos(a - 0.2) * r * 0.62, Math.sin(a - 0.2) * r * 0.62]]))} fill={sh(i + 1)} />; })}<path d={poly(m, c, S(star(6, r * 0.36, r * 0.21)))} fill="#b3342c" /><path d={poly(m, c, S(star(6, r * 0.19, r * 0.1)))} fill="#f7f3ea" /></g>; };
  const g = o;
  const lidUp = th > 0.62; // bahagian dalam penutup kelihatan
  const lidEl = (
    <g strokeLinejoin="round">
      {lidUp ? <g><path d={quad(under, -A, -B, A, B)} fill="#5a2a1a" stroke="#d8a848" strokeWidth={5} /><path d={quad(under, -A + 34, -B + 34, A - 34, B - 34)} fill="#7c1f2b" />{big(under, [0, 0], 150, 'u')}{[[-250, 0], [250, 0]].map(([x, y], i) => big(under, [x, y], 78, 'v' + i))}<path d={quad(under, -A, -B, A, B)} fill="#ffcf6b" opacity={0.3 * g} /></g> : null}
      {!lidUp && <g><path d={quad(top, -A - 12, -B - 12, A + 12, B + 12)} fill="#6d3820" stroke="#d8a848" strokeWidth={4} /><path d={quad(top, -A + 30, -B + 30, A - 30, B - 30)} fill="#3a1a10" />{strip(top, -A + 14, -B - 4, A - 14, -B + 24, 26, 'ta')}{strip(top, -A + 14, B - 24, A - 14, B + 4, 26, 'tb')}{big(top, [0, 0], 170, 't')}{[-265, 265].map((x) => big(top, [x, 0], 88, 'tt' + x))}</g>}
      <path d={quad(ls, -B - 12, 0, B + 12, LH)} fill="#3d1d12" stroke="#d8a848" strokeWidth={3} />{strip(ls, -B + 12, 20, B - 12, LH - 20, 12, 'ls')}
      <path d={quad(lf, -A - 12, 0, A + 12, LH)} fill="#7a4125" stroke="#d8a848" strokeWidth={4} />{!lidUp || th < 1.4 ? strip(lf, -A + 12, 18, A - 12, LH - 18, 20, 'lf') : null}
    </g>
  );
  const mid = cam([0, HT, 0]);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.51" cy="0.6" r="0.75"><stop offset="0" stopColor="#3b2a30" /><stop offset="0.6" stopColor="#1c151c" /><stop offset="1" stopColor="#0c090d" /></radialGradient>
          <radialGradient id="gl" gradientUnits="userSpaceOnUse" cx={mid[0]} cy={mid[1]} r={760}><stop offset="0" stopColor="#fff1b8" stopOpacity={0.95} /><stop offset="0.25" stopColor="#ffc65a" stopOpacity={0.5} /><stop offset="1" stopColor="#ff9d3c" stopOpacity={0} /></radialGradient>
          <linearGradient id="ry" gradientUnits="userSpaceOnUse" x1={mid[0]} y1={mid[1]} x2={mid[0]} y2={mid[1] - 640}><stop offset="0" stopColor="#ffe9a6" stopOpacity={0.75} /><stop offset="1" stopColor="#ffe9a6" stopOpacity={0} /></linearGradient>
          <linearGradient id="ft" gradientUnits="userSpaceOnUse" x1={520} y1={0} x2={1300} y2={0}><stop offset="0" stopColor="#8a4b2a" /><stop offset="1" stopColor="#5a2c19" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1d22" /><stop offset="1" stopColor="#100b0f" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={`M0 720H${W}V${H}H0Z`} fill="url(#tb)" /><path d={`M0 721H${W}`} stroke="#6d5560" strokeWidth={2.5} opacity={0.5} />
        <circle cx={mid[0]} cy={mid[1]} r={760} fill="url(#gl)" opacity={0.75 * g} />
        <path d={pd([[-A - 40, 0, -B - 60], [A + 120, 0, -B - 60], [A + 120, 0, B + 40], [-A - 40, 0, B + 40]])} fill="#050306" opacity={0.6} />
        {/* penutup di belakang bila terbuka */}
        {lidUp && lidEl}
        {/* dalam kotak */}
        <path d={pd([[-A, HT, -B], [A, HT, -B], [A, HT, B], [-A, HT, B]])} fill="#2a120b" /><path d={pd([[-A + 24, HT, -B + 24], [A - 24, HT, -B + 24], [A - 24, HT, B - 24], [-A + 24, HT, B - 24]])} fill="#5c1320" />
        {/* kitab */}
        <g><path d={pd([[-270, HT - 24, -160], [270, HT - 24, -160], [270, HT - 24, 160], [-270, HT - 24, 160]])} fill="#2a0a10" /><path d={pd([[-262, HT - 8, -152], [262, HT - 8, -152], [262, HT - 8, 152], [-262, HT - 8, 152]])} fill="#14634a" stroke="#e6bb5a" strokeWidth={5} strokeLinejoin="round" /><path d={pd([[-228, HT - 8, -120], [228, HT - 8, -120], [228, HT - 8, 120], [-228, HT - 8, 120]])} fill="none" stroke="#e6bb5a" strokeWidth={4} /><path d={poly((u, v) => [u, HT - 8, v], [0, 0], star(8, 96, 70))} fill="#e6bb5a" /><path d={poly((u, v) => [u, HT - 8, v], [0, 0], star(8, 70, 48))} fill="#a3283a" /><path d={poly((u, v) => [u, HT - 8, v], [0, 0], star(8, 34, 20))} fill="#f7e2a0" />{[[-190, -86], [190, -86], [190, 86], [-190, 86]].map((c, i) => <path key={i} d={poly((u, v) => [u, HT - 8, v], c as [number, number], star(4, 34, 14))} fill="#e6bb5a" />)}</g>
        {/* sinar */}
        <g style={{mixBlendMode: 'screen'}}>{Array.from({length: 9}, (_, i) => { const a = -Math.PI / 2 + (i - 4) * 0.19 + 0.03 * wave(t, 2, i * 0.13), w = 0.045 + 0.02 * wave(t, 2, i * 0.29), L = 620; return <path key={i} d={`M${mid[0] + (i - 4) * 52 - 18} ${mid[1]}L${mid[0] + (i - 4) * 52 + Math.cos(a - w) * L} ${mid[1] + Math.sin(a - w) * L}L${mid[0] + (i - 4) * 52 + Math.cos(a + w) * L} ${mid[1] + Math.sin(a + w) * L}L${mid[0] + (i - 4) * 52 + 18} ${mid[1]}Z`} fill="url(#ry)" opacity={g * (0.28 + 0.14 * wave(t, 3, i * 0.21))} />; })}</g>
        {/* badan */}
        <path d={quad(side, -B, 0, B, HT)} fill="#40200f" stroke="#d8a848" strokeWidth={4} strokeLinejoin="round" /><path d={quad(side, -B + 40, 42, B - 40, HT - 42)} fill="#2a120b" stroke="#d8a848" strokeWidth={2.5} />{strip(side, -B + 14, HT - 34, B - 14, HT - 10, 14, 's1')}{strip(side, -B + 14, 10, B - 14, 34, 14, 's2')}{big(side, [0, HT / 2], 74, 's3')}{[-130, 130].map((x) => big(side, [x, HT / 2], 46, 's4' + x))}
        <path d={quad(front, -A, 0, A, HT)} fill="url(#ft)" stroke="#d8a848" strokeWidth={5} strokeLinejoin="round" /><path d={quad(front, -A + 42, 42, A - 42, HT - 42)} fill="#3a1a10" stroke="#d8a848" strokeWidth={3} />{strip(front, -A + 14, HT - 34, A - 14, HT - 10, 24, 'f1')}{strip(front, -A + 14, 10, A - 14, 34, 24, 'f2')}{strip(front, -A + 10, 44, -A + 34, HT - 44, 6, 'f3', true)}{strip(front, A - 34, 44, A - 10, HT - 44, 6, 'f4', true)}
        {[-240, 0, 240].map((x) => big(front, [x, HT / 2], x ? 70 : 76, 'fb' + x))}{[-122, 122].map((x) => <g key={x}><path d={poly(front, [x, HT / 2], [[-34, 0], [0, -66], [34, 0], [0, 66]])} fill="#f7f3ea" /><path d={poly(front, [x, HT / 2], [[-20, 0], [0, -40], [20, 0], [0, 40]])} fill="#b3342c" /></g>)}
        {!lidUp && lidEl}
        <path d={poly(front, [0, HT - 16], [[-26, 16], [26, 16], [20, -22], [0, -34], [-20, -22]])} fill="#e6bb5a" stroke="#7a5216" strokeWidth={3} />
        {DUST.map((d, i) => { const p = (t * d.k + d.p) % 1, b = cam([d.x * 0.7, HT, d.z * 0.6]), x = b[0] + wave(t, 1 + (i % 2), d.p) * d.a, y = b[1] - p * d.h; return <circle key={i} cx={x} cy={y} r={d.s * (1 - 0.4 * p)} fill={i % 3 ? '#ffe3a0' : '#fffbe8'} opacity={g * Math.min(1, p * 6) * (1 - p) * 0.95} />; })}
      </svg>
    </AbsoluteFill>
  );
};
