import React from 'react';
import {TAU, useT} from '../lib';
import {cam, fr, LG, mix, pg, RG, Svg} from './N0401Kit';

/** Jalur Mobius parametrik (separuh pusingan): segi empat diisih ikut kedalaman; kereta menjalani dua pusingan (4π) setiap 10 s, garis putus bergerak. */
const N = 120, R = 400, HW = 120;
export const N0450MobiusRoad: React.FC = () => {
  const t = useT(), P = cam(0.5, 0.62, 1120, 560, 1);
  const pt = (u: number, v: number, lift = 0) => { const h = u / 2, x = (R + v * Math.cos(h)) * Math.cos(u), y = v * Math.sin(h), z = (R + v * Math.cos(h)) * Math.sin(u); const nx = -Math.sin(h) * Math.cos(u), ny = Math.cos(h), nz = -Math.sin(h) * Math.sin(u); return P(x + nx * lift, y * 1.5 + ny * lift, z + nz * lift); };
  const nz = (u: number) => { const a = pt(u, 0), b = pt(u + 0.01, 0), c = pt(u, 10); return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); };
  const it: {z: number; e: React.ReactNode}[] = [];
  for (let i = 0; i < N; i++) { const a = (i / N) * TAU, b = ((i + 1.06) / N) * TAU, m = (a + b) / 2, s = Math.cos(m / 2), sh = 0.5 + 0.5 * Math.cos(m - 0.9), c = pt(m, 0), road = mix(Math.abs(nz(m)) > 9 ? '#433d5c' : '#38324f', '#7d759c', sh * 0.7); it.push({z: c[2], e: <g key={i}><polygon points={pg([pt(a, -HW), pt(b, -HW), pt(b, HW), pt(a, HW)])} fill={road} /><polygon points={pg([pt(a, HW - 15), pt(b, HW - 15), pt(b, HW), pt(a, HW)])} fill={Math.floor(i / 3) % 2 ? '#fff' : '#f58a7a'} /><polygon points={pg([pt(a, -HW), pt(b, -HW), pt(b, -HW + 15), pt(a, -HW + 15)])} fill={Math.floor(i / 3) % 2 ? '#fff' : '#f58a7a'} />{i % 5 < 2.5 && <polygon points={pg([pt(a, -5), pt(b, -5), pt(b, 5), pt(a, 5)])} fill="#ffe08a" />}<polygon points={pg([pt(a, -HW), pt(b, -HW), pt(b, HW), pt(a, HW)])} fill="#fff" opacity={0.03 + 0 * s} /></g>}); }
  const car = (ph: number, col: string, dk: string, k: number) => { const q = fr(t + ph) * 2 * TAU, turn = q >= TAU, u = q % TAU, v0 = turn ? 52 : -52, sgn = turn ? -1 : 1, L = 0.125, WD = 32, box = (u0: number, u1: number, w: number, h0: number, h1: number, c: string[], id: string, in0 = 0, in1 = 0) => { const co = (uu: number, vv: number, hh: number) => pt(u + uu, v0 + vv, sgn * hh), p = [co(u0, -w, h0), co(u1, -w, h0), co(u1, w, h0), co(u0, w, h0), co(u0 + in0, -w * 0.9, h1), co(u1 - in1, -w * 0.9, h1), co(u1 - in1, w * 0.9, h1), co(u0 + in0, w * 0.9, h1)]; const F = [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7], [3, 2, 1, 0]].map((f, i) => ({f: f.map((j) => p[j]), i})); return F.sort((a, b) => a.f.reduce((s, x) => s + x[2], 0) - b.f.reduce((s, x) => s + x[2], 0)).map(({f, i}) => <polygon key={id + i} points={pg(f)} fill={c[i === 4 ? 0 : i % 2 ? 1 : 2]} stroke={dk} strokeWidth={1.2} strokeLinejoin="round" />); };
    const c = pt(u, v0, 0), f = pt(u, v0, sgn * 30)[2] > c[2] ? 90 : -90; it.push({z: c[2] + f, e: <g key={`c${k}`}>{[-0.08, 0.075].map((d) => [-WD, WD].map((w) => { const p = pt(u + d, v0 + w, sgn * 9); return <circle key={`${d}${w}`} cx={p[0]} cy={p[1]} r={11} fill="#1c1830" />; }))}{box(-L, L, WD, 8, 30, [col, dk, col], 'b')}{box(-L * 0.7, L * 0.5, WD * 0.9, 30, 54, ['#fff', '#a9dcec', '#cdeaf4'], 'r', 0.02, 0.035)}</g>}); };
  car(0, '#ff6b5a', '#b8352a', 0); car(0.36, '#3fc6c0', '#1b807c', 1); car(0.7, '#ffc94a', '#b88412', 2);
  it.sort((a, b) => a.z - b.z);
  return (
    <Svg bg="#e9e2f6">
      <defs><RG i="bg" s={['#ffffff', '#ece6f8@0.5', '#c6b9e4']} c={[0.58, 0.42, 0.8]} /><RG i="sh" s={['#4a3a7a/0.35', '#4a3a7a/0.12@0.6', '#4a3a7a/0']} /><LG i="l" s={['#fff', '#fff']} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" />{[[260, 190, 120], [1760, 900, 170], [150, 930, 70]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y + 14 * Math.sin(TAU * (t + i * 0.3))} r={r} fill="#fff" opacity={0.45} />)}
      <ellipse cx={1120} cy={960} rx={640} ry={80} fill="url(#sh)" />
      {it.map((x) => x.e)}
    </Svg>
  );
};
