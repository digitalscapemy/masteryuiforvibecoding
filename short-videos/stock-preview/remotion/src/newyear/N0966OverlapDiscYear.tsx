import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** cakera lutsinar bertindih membentuk 2028: cakera membesar mengecil. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
/** Titik sama jarak sepanjang garis: [x, y, sudut]. */
const along = (l: Pt[], step: number, off = 0): [number, number, number][] => {
  const o: [number, number, number][] = []; let need = off;
  for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], [bx, by] = l[i], L = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax);
    while (need <= L) { o.push([ax + ((bx - ax) * need) / (L || 1), ay + ((by - ay) * need) / (L || 1), a]); need += step; }
    need -= L;
  }
  return o;
};
const R = (a: number, b = a) => ({width: a, height: b});
const L = yr(960, 330, 250, 420, 130, 2.1);
const C = ['#1f6fe5', '#f0403c', '#f9b90a'];
const D = L.flatMap((g, j) => g.flatMap((l) => along(l, 44).map((p, i) => ({x: p[0], y: p[1], i: i + j * 3}))));

export const N0966OverlapDiscYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#fbfaf5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#fbfaf5" /><circle cx={1690} cy={180} r={110 + 16 * wave(t, 1)} fill="#f9b90a" opacity={0.25} /><circle cx={1600} cy={240} r={70 + 12 * wave(t, 1, 0.5)} fill="#f0403c" opacity={0.22} /><circle cx={190} cy={900} r={130 + 16 * wave(t, 1, 0.3)} fill="#1f6fe5" opacity={0.18} />
{[0, 1, 2].map((k) => <g key={k} fill={C[k]} fillOpacity={0.62}>{D.filter((d) => d.i % 3 === k).map((d, i) => { const r = 37 + 15 * wave(t, 2, -d.x / 1700 + d.i * 0.11); return <circle key={i} cx={d.x + 4 * wave(t, 1, i * 0.2)} cy={d.y + 4 * wave(t, 1, i * 0.27)} r={r} />; })}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
