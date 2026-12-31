import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dalaman masjid moden Melbourne: lampu bumbung segi tiga berwarna, tompok cahaya warna merayap di lantai dan dinding mengikut matahari. */
const F = 1050, CXX = 960, HY = 520; // titik lenyap
const CE = 330, FLR = -330, HWX = 1150, ZN = 620, ZF = 3600; // siling, lantai, dinding sisi, dekat, jauh
const P = (x: number, y: number, z: number): [number, number] => [CXX + (x * F) / z, HY - (y * F) / z];
const s = (p: [number, number]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const poly = (...p: [number, number][]) => 'M' + p.map(s).join('L') + 'Z';
const COL = ['#ffc23d', '#ff6b4a', '#2fb58a', '#3f8be0', '#ffc23d', '#f04f86', '#7ad0e8'];
const r = mulberry32(202);
type L = {x: number; z: number; c: string; up: boolean; k: number};
const LS: L[] = []; const NX = 8, NZ = 8, SX = 268, SZ = 340;
for (let j = NZ - 1; j >= -3; j--) for (let i = 0; i < NX; i++) LS.push({x: (i - (NX - 1) / 2) * SX, z: 860 + j * SZ, c: COL[Math.floor(r() * COL.length)], up: (i + j + 8) % 2 === 0, k: r()});
const tri = (l: L, a: number, dx = 0, dz = 0, y = CE): [number, number, number][] => { const q = l.up ? 1 : -1; return [[l.x + dx - a, y, l.z + dz - q * a * 0.62], [l.x + dx + a, y, l.z + dz - q * a * 0.62], [l.x + dx, y, l.z + dz + q * a * 0.92]]; };
/** Potong poligon pada satah z >= ZN dan |x| <= HWX. */
const clip = (p: number[][], f: (q: number[]) => number) => { const o: number[][] = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], fa = f(a), fb = f(b); if (fa >= 0) o.push(a); if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); o.push(a.map((v, j) => v + (b[j] - v) * k)); } }); return o; };

export const M144LanternRoof: React.FC = () => {
  const t = useT(), sun = wave(t, 1), sun2 = wave(t, 1, 0.25);
  const dx = sun * 420, dz = 120 + sun2 * 240, day = 0.82 + 0.18 * wave(t, 1, 0.1);
  const pt = (p: number[][]) => (p.length > 2 ? poly(...p.map((q) => P(q[0], q[1], q[2]))) : '');
  const flo = (l: L, a: number, ox = 0) => { let p: number[][] = tri(l, a, dx + ox, dz, FLR); p = clip(p, (q) => q[2] - ZN); p = clip(p, (q) => ZF - q[2]); p = clip(p, (q) => HWX - q[0]); p = clip(p, (q) => q[0] + HWX); return pt(p); };
  return (
    <AbsoluteFill style={{background: '#f2efe9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="ce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f8a99" /><stop offset="1" stopColor="#dcd6d2" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4eee4" /><stop offset="1" stopColor="#cfc6bd" /></linearGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#aaa4ae" /><stop offset="1" stopColor="#e6e1dc" /></linearGradient><linearGradient id="wr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#8f8a9a" /><stop offset="1" stopColor="#d3cdce" /></linearGradient>
          <radialGradient id="bw" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#efe9df" /></radialGradient>
        </defs>
        <path d={poly(P(-HWX, CE, 420), P(HWX, CE, 420), P(HWX, CE, ZF), P(-HWX, CE, ZF))} fill="url(#ce)" /><path d={poly(P(-HWX, FLR, 420), P(HWX, FLR, 420), P(HWX, FLR, ZF), P(-HWX, FLR, ZF))} fill="url(#fl)" />
        <path d={poly(P(-HWX, CE, 420), P(-HWX, FLR, 420), P(-HWX, FLR, ZF), P(-HWX, CE, ZF))} fill="url(#wl)" /><path d={poly(P(HWX, CE, 420), P(HWX, FLR, 420), P(HWX, FLR, ZF), P(HWX, CE, ZF))} fill="url(#wr)" />
        <path d={poly(P(-HWX, CE, ZF), P(HWX, CE, ZF), P(HWX, FLR, ZF), P(-HWX, FLR, ZF))} fill="url(#bw)" />
        {/* mihrab lekuk mudah di dinding jauh */}
        {(() => { const m = (x: number, y: number) => s(P(x, y, ZF)); return <g><path d={`M${m(-150, FLR)}L${m(-150, 80)}L${m(0, 210)}L${m(150, 80)}L${m(150, FLR)}Z`} fill="#e2a93b" opacity={0.9} /><path d={`M${m(-118, FLR)}L${m(-118, 66)}L${m(0, 168)}L${m(118, 66)}L${m(118, FLR)}Z`} fill="#fff4d2" /><path d={`M${m(0, FLR)}L${m(0, 168)}L${m(118, 66)}L${m(118, FLR)}Z`} fill="#e9cf96" /></g>; })()}
        {/* jubin lantai */}
        <g stroke="#a79e98" strokeWidth={2} opacity={0.42}>{Array.from({length: 13}, (_, i) => { const x = -HWX + (i * HWX) / 6; return <path key={i} d={`M${s(P(x, FLR, 420))}L${s(P(x, FLR, ZF))}`} />; })}{Array.from({length: 15}, (_, i) => { const z = 620 + i * 213; return <path key={i} d={`M${s(P(-HWX, FLR, z))}L${s(P(HWX, FLR, z))}`} />; })}</g>
        {/* tompok cahaya warna */}
        <g style={{mixBlendMode: 'multiply'}}>{LS.map((l, i) => { const o = day * (0.62 + 0.3 * l.k); return <g key={i} opacity={o}><path d={flo(l, 156)} fill={l.c} opacity={0.24} /><path d={flo(l, 118)} fill={l.c} opacity={0.86} /></g>; })}</g>
        <g>{LS.map((l, i) => <path key={i} d={flo(l, 52)} fill="#fff" opacity={0.3 * day} />)}</g>
        {/* tompok naik ke dinding sisi */}
        {[-1, 1].map((q) => LS.filter((_, i) => i % NX === (q < 0 ? 0 : NX - 1)).map((l, i) => { const lift = Math.max(0, q * dx - 60) / 420, z0 = l.z + dz, y0 = FLR + 60 + lift * 200, a = 100; if (z0 - a < ZN || z0 + a > ZF || lift <= 0.01) return null; return <path key={`${q}${i}`} d={poly(P(q * HWX, y0, z0 - a), P(q * HWX, y0, z0 + a), P(q * HWX, y0 + 190, z0 + (l.up ? 30 : -30)))} fill={l.c} opacity={0.62 * Math.min(1, lift * 2.2) * day} />; }))}
        {/* bangku panjang + tiang nipis */}
        {[-1, 1].map((q) => [1100, 1900, 2700].map((z) => <path key={`${q}${z}`} d={poly(P(q * 1000 - 16, CE, z), P(q * 1000 + 16, CE, z), P(q * 1000 + 16, FLR, z), P(q * 1000 - 16, FLR, z))} fill={q < 0 ? '#fff' : '#d3d0d6'} stroke="#a9a5ad" strokeWidth={1.5} />))}
        {/* lampu bumbung: kotak segi tiga berlekuk */}
        {LS.map((l, i) => { const a = 112, b = tri(l, a), up = tri(l, a * 0.9, 0, 0, CE + 120), v = b.map((q) => P(q[0], q[1], q[2])), w = up.map((q) => P(q[0], q[1], q[2])), g = 0.72 + 0.28 * wave(t, 1, -l.x / 2600 - l.z / 5200 + 0.1); if (l.z - a < 640 || v.some((q) => q[0] < -20 || q[0] > W + 20)) return null; return (
          <g key={i}><clipPath id={`c${i}`}><path d={poly(...v)} /></clipPath><path d={poly(...v)} fill={l.c} /><path d={poly(...v)} fill="#fff" opacity={0.04 + 0.14 * g} />{[0, 1, 2].map((k) => { const n = (k + 1) % 3; return <path key={k} d={poly(v[k], v[n], w[n], w[k])} fill={['#2a1838', l.c, '#ffffff'][k]} clipPath={`url(#c${i})`} opacity={[0.24, 0.5, 0.2][k]} />; })}<path d={poly(...w)} fill="#fffbe8" opacity={0.25 + 0.4 * g} clipPath={`url(#c${i})`} /><path d={poly(...v)} fill="none" stroke="#fff" strokeWidth={Math.max(2, 5200 / l.z)} strokeLinejoin="round" /></g>); })}
        {/* jalur cahaya halus */}
        {LS.filter((l, i) => l.z > 1100 && l.z < 2700 && i % 3 === 0).map((l, i) => { const a = tri(l, 96).map((q) => P(q[0], q[1], q[2])), b = tri(l, 118, dx, dz, FLR).map((q) => P(q[0], q[1], Math.max(ZN, q[2]))); return <path key={i} d={poly(a[0], a[1], b[1], b[0])} fill={l.c} opacity={0.075 * day} />; })}
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={200 + ((i * 263) % 1560) + wave(t, 1, i * 0.17) * 26} cy={330 + ((i * 97) % 420) + wave(t, 1, i * 0.31) * 30} r={1.6 + (i % 3)} fill="#fff" opacity={0.45 + 0.4 * Math.sin(TAU * (2 * t + i * 0.29))} />)}
      </svg>
    </AbsoluteFill>
  );
};
