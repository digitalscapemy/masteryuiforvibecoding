import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {along, cl, ez, fr, LG, P2, row, Svg} from './N0401Kit';

/** Seni gores: kertas hitam; kayu runcing menggores 2028 (coretan berbulu) + letupan, mendedahkan kecerunan pelangi di bawah; kemudian lapisan hitam menyapu semula. */
const rg = mulberry32(12), J = (a: number) => (rg() - 0.5) * a;
const DG = row('R', '2028', 1180, 360, 200, 340, 92);
type S = {d: string; w: number; a: number; b: number; pts: P2[]};
const ST: S[] = [];
const add = (pts: P2[], w: number, a: number, b: number) => ST.push({d: pts.map((p, i) => `${i ? 'L' : 'M'}${(p[0] + J(4)).toFixed(1)} ${(p[1] + J(4)).toFixed(1)}`).join(''), w, a, b, pts});
DG.forEach((g, i) => { const p = along(g.d, 70), zz: P2[] = []; for (let j = 0; j < 70; j++) { const q = p[Math.min(69, j + 1)], o = p[Math.max(0, j - 1)], n = Math.atan2(q[1] - o[1], q[0] - o[0]) + Math.PI / 2, s = (j % 2 ? 1 : -1) * 23; zz.push([p[j][0] + s * Math.cos(n), p[j][1] + s * Math.sin(n)]); } add(zz, 13, 0.04 + i * 0.09, 0.12 + i * 0.09); });
[[350, 400, 205], [520, 850, 110], [240, 800, 105]].forEach(([x, y, R], k) => { const n = k ? 18 : 26, a0 = 0.42 + [0, 0.13, 0.19][k], dd = [0.12, 0.06, 0.045][k]; for (let i = 0; i < n; i++) { const a = (i * TAU) / n, r = R * (i % 2 ? 1 : 0.7) * (0.92 + 0.16 * rg()); add([[x + 0.18 * R * Math.cos(a), y + 0.18 * R * Math.sin(a)], [x + 0.6 * r * Math.cos(a) + J(6), y + 0.6 * r * Math.sin(a) + J(6)], [x + r * Math.cos(a), y + r * Math.sin(a)]], i % 2 ? 9 : 7, a0 + (i / n) * dd, a0 + ((i + 0.9) / n) * dd); } });
[[820, 170], [1660, 250], [1500, 880], [980, 900], [150, 620], [1760, 800], [180, 170]].forEach(([x, y], k) => { for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4 + 0.2, r = 30 + 8 * (k % 3); add([[x - r * Math.cos(a), y - r * Math.sin(a)], [x + r * Math.cos(a), y + r * Math.sin(a)]], 6, 0.67 + k * 0.009 + i * 0.002, 0.672 + k * 0.009 + i * 0.002); } });
ST.sort((p, q) => p.a - q.a);
export const N0518ScratchArtYear: React.FC = () => {
  const t = fr(useT() + 0.76), wipe = ez(t, 0.86, 0.975), act = ST.filter((s) => s.a <= t), cur = act[act.length - 1], on = t > 0.03 && t < 0.755 && cur;
  const tip: P2 = on ? cur.pts[Math.min(cur.pts.length - 1, Math.floor(cl((t - cur.a) / (cur.b - cur.a)) * cur.pts.length))] : t >= 0.755 ? [1000 + 1400 * ez(t, 0.755, 0.82), 900 + 300 * ez(t, 0.755, 0.82)] : [2100 - 1200 * ez(t, 0, 0.03), 900];
  return (
    <Svg bg="#151318">
      <defs><LG i="rb" s={['#ff3f6a', '#ff9a2a@0.18', '#ffe63a@0.34', '#4fe08a@0.5', '#35c8ff@0.68', '#7a6aff@0.84', '#ff5ad0']} v={[60, 0, 1860, 1080]} u /><LG i="wd" s={['#f2cf96', '#c8975a@0.6', '#8f6234']} v={[0, 0, 0, 1]} /><pattern id="gn" width={9} height={9} patternUnits="userSpaceOnUse"><circle cx={2} cy={3} r={0.9} fill="#fff" opacity={0.09} /><circle cx={7} cy={7} r={0.8} fill="#000" opacity={0.5} /></pattern></defs>
      <rect width={1920} height={1080} fill="#d9cfc2" /><rect x={34} y={34} width={1852} height={1012} rx={10} fill="url(#rb)" /><rect x={50} y={50} width={1820} height={980} fill="#17151b" /><rect x={50} y={50} width={1820} height={980} fill="url(#gn)" />
      <g fill="none" stroke="url(#rb)" strokeLinecap="round" strokeLinejoin="round">{act.map((s, i) => { const u = cl((t - s.a) / (s.b - s.a)); return <path key={i} d={s.d} strokeWidth={s.w} pathLength={1} strokeDasharray={`${u} 2`} opacity={u > 0 ? 0.92 + 0.08 * wave(t, 6, i * 0.13) : 0} />; })}</g>
      {t > 0.7 && t < 0.97 && <g fill="#fff">{act.slice(0, 120).map((s, i) => { const k = Math.max(0, wave(t, 10, i * 0.31) - 0.72) * 3, p = s.pts[i % s.pts.length]; return k > 0 && <path key={i} d="M0 -14L3 -3L14 0L3 3L0 14L-3 3L-14 0L-3 -3Z" transform={`translate(${p[0]} ${p[1]}) scale(${k})`} />; })}</g>}
      {wipe > 0 && <g><path d={`M50 50H${50 + 1900 * wipe}${Array.from({length: 14}, (_, i) => `L${50 + 1900 * wipe + (i % 2 ? 40 : -26)} ${50 + i * 75.4}`).join('')}V1030H50Z`} fill="#17151b" clipPath="inset(0)" /><rect x={1870} y={34} width={16} height={1012} fill="url(#rb)" /><rect x={1886} y={0} width={60} height={1080} fill="#d9cfc2" /></g>}
      {act.slice(-46).map((s, i) => { const v = cl((t - s.a) / 0.05); return v < 1 && Array.from({length: 4}, (_, j) => <path key={`${i}${j}`} d="M-7 0q4 -7 9 -2q4 4 -2 6" stroke="#0a090c" strokeWidth={4} fill="none" transform={`translate(${s.pts[s.pts.length - 1][0] + (j - 1.5) * 26 * v} ${s.pts[s.pts.length - 1][1] + 70 * v * v + 8}) rotate(${300 * v + j * 80})`} opacity={1 - v} />); })}
      {t < 0.83 && <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${34 + 2 * wave(t, 30)})`}><path d="M6 22L30 34L560 34V-2L30 -2Z" fill="#000" opacity={0.35} /><path d="M0 0L60 -17H640V17H60Z" fill="url(#wd)" stroke="#6f4a26" strokeWidth={3} /><path d="M0 0L60 -17V17Z" fill="#f8e2b8" /><path d="M110 -6H600M150 6H520" stroke="#8f6234" strokeWidth={2} opacity={0.5} /></g>}
    </Svg>
  );
};
