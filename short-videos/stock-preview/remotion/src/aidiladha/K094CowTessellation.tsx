import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Teselasi: muka lembu tegak dan songsang saling mengunci (telinga masuk ke lekuk pipi jiran); baris bergerak dua arah, warna beralun. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const P = 250, B = 270; // jarak pusat, tinggi baris
// sisi kanan simetri putaran 180 pada (125,135): telinga di atas = lekuk pipi di bawah
const SD: Pt[] = [[168, 0], [150, 26], [186, 40], [206, 62], [180, 92], [130, 104], [125, 135], [120, 166], [70, 178], [44, 208], [64, 230], [100, 244], [82, 270]];
const right = curve(SD, false), left = curve([...SD].reverse().map(([x, y]): Pt => [-x, y]), false);
const TILE = right + 'L' + left.slice(1) + 'Z';
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const TE = [16, 118, 120], CR = [255, 241, 218], BR = [208, 82, 50], NV = [20, 46, 72], GO = [255, 196, 112], INK = '#0c2836';
export const K094CowTessellation: React.FC = () => {
  const t = useT();
  const face = (up: boolean, k: number, p: number) => { const ink = up ? INK : '#fff1da', sp = up ? mix(BR, TE, k) : mix(GO, BR, k), mz = up ? mix([255, 178, 160], [255, 214, 190], k) : mix([242, 138, 104], [255, 178, 140], k), b = 1 - 0.92 * Math.max(0, wave(t, 2, p) - 0.94) / 0.06, e = wave(t, 2, p + 0.2) * 5; return <g strokeLinecap="round" strokeLinejoin="round">
    <path d="M-62 4C-104 14 -122 60 -96 108C-76 138 -40 124 -28 90C-20 58 -30 14 -62 4Z" fill={sp} />
    {[-1, 1].map((s) => <g key={s}><path d={`M${s * 56} 3C${s * 70} 34 ${s * 104} 40 ${s * 124} 3Z`} fill={up ? '#ffd27a' : '#ffe2b0'} stroke={INK} strokeWidth={5} /><path d={`M${s * 132} 74C${s * 146} ${54 + e} ${s * 172} ${50 + e} ${s * 190} ${62 + e}C${s * 176} ${80 + e} ${s * 152} 88 ${s * 132} 82Z`} fill={mz} /><g transform={`translate(${s * 62} 104) scale(1 ${b.toFixed(3)})`}><ellipse rx={15} ry={18} fill={ink} /><circle cx={5} cy={-6} r={5} fill={up ? '#fff' : INK} /></g><path d={`M${s * 40} 76Q${s * 62} 66 ${s * 84} 78`} stroke={ink} strokeWidth={6} fill="none" /></g>)}
    <path d="M-26 20Q-14 38 -8 22Q2 44 10 22Q18 38 28 18" stroke={ink} strokeWidth={6} fill="none" />
    <path d="M-52 198C-30 184 30 184 52 198C78 214 92 236 72 254C46 268 -46 268 -72 254C-92 236 -78 214 -52 198Z" fill={mz} />{[-1, 1].map((s) => <ellipse key={s} cx={s * 32} cy={220} rx={9} ry={12} fill={INK} />)}<path d={`M-26 ${246}Q0 ${258 + e * 0.4} 26 246`} stroke={INK} strokeWidth={6} fill="none" /></g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#10706f" />
        <g transform="translate(960 540) rotate(-9) scale(1.06) translate(-960 -540)">
          {Array.from({length: 7}, (_, q) => q - 1).map((j) => { const od = ((j % 2) + 2) % 2, dir = od ? -1 : 1, off = dir * t * P * 4; return <g key={j}>{Array.from({length: 14}, (_, i) => i - 4).map((i) => { const up = i % 2 === 0, x = i * P + (((off % (P * 2)) + P * 2) % (P * 2)) + od * P, y = j * B - 135; if (x < -420 || x > 2340) return null; const w = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - x / 2400 - j * 0.12)), k = w * w * (3 - 2 * w); return <g key={i} transform={up ? `translate(${f1(x)} ${y})` : `translate(${f1(x)} ${y + B}) rotate(180)`}><path d={TILE} fill={up ? mix(CR, GO, k) : mix(TE, NV, k)} stroke={INK} strokeWidth={6} strokeLinejoin="round" />{face(up, k, (((i + 40) % 2) * 0.3 + j * 0.21 + 1))}</g>; })}</g>; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
