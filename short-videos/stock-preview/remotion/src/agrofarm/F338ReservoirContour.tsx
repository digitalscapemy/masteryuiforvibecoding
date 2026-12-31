import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Peta topografi: garis kontur lembah dijana dengan marching squares, takungan terisi dan surut di belakang empangan. */
const GX = 98, GY = 56, S = 20;
const g = (x: number, y: number, cx: number, cy: number, sx: number, sy: number, a = 0) => { const c = Math.cos(a), s = Math.sin(a), dx = x - cx, dy = y - cy, u = dx * c + dy * s, v = -dx * s + dy * c; return Math.exp(-((u / sx) ** 2) - (v / sy) ** 2); };
const height = (x: number, y: number) => 0.62 + 0.42 * g(x, y, 330, 330, 330, 250) + 0.34 * g(x, y, 1690, 150, 330, 220) + 0.38 * g(x, y, 1700, 950, 300, 230) + 0.2 * g(x, y, 420, 960, 330, 190) + 0.1 * g(x, y, 960, 120, 200, 130)
  - 0.62 * g(x, y, 1180, 560, 330, 165, 0.12) - 0.4 * g(x, y, 1010, 850, 130, 270, 0.32) - 0.34 * g(x, y, 1290, 260, 120, 260, -0.34) - 0.24 * g(x, y, 1560, 560, 330, 60, 0.05) - 0.1 * g(x, y, 700, 620, 240, 90, -0.2) + 0.03 * Math.sin(x / 90) * Math.cos(y / 74);
const F = Array.from({length: GY}, (_, j) => Array.from({length: GX}, (_, i) => height(i * S - 10, j * S - 10)));
type P = [number, number];
/** Segmen kontur bersambung menjadi polyline. */
const contour = (l: number): string => {
  const seg: [string, string][] = [], pos: Record<string, P> = {};
  for (let j = 0; j < GY - 1; j++) for (let i = 0; i < GX - 1; i++) {
    const a = F[j][i], b = F[j][i + 1], c = F[j + 1][i + 1], d = F[j + 1][i], e: string[] = [];
    const put = (k: string, x: number, y: number) => { pos[k] = [x * S - 10, y * S - 10]; e.push(k); };
    if ((a > l) !== (b > l)) put(`h${i},${j}`, i + (l - a) / (b - a), j); if ((b > l) !== (c > l)) put(`v${i + 1},${j}`, i + 1, j + (l - b) / (c - b)); if ((d > l) !== (c > l)) put(`h${i},${j + 1}`, i + (l - d) / (c - d), j + 1); if ((a > l) !== (d > l)) put(`v${i},${j}`, i, j + (l - a) / (d - a));
    for (let k = 0; k + 1 < e.length; k += 2) seg.push([e[k], e[k + 1]]);
  }
  const adj: Record<string, string[]> = {}; seg.forEach(([p, q]) => { (adj[p] ??= []).push(q); (adj[q] ??= []).push(p); });
  const seen = new Set<string>(), out: string[] = [];
  const walk = (s0: string) => { const pts: P[] = []; let k: string | undefined = s0; while (k && !seen.has(k)) { seen.add(k); pts.push(pos[k]); k = adj[k].find((n) => !seen.has(n)); } const closed = adj[pts.length ? s0 : s0].length === 2; if (pts.length < 3) return; const m = pts.map((q, i) => { const n = pts[(i + 1) % pts.length]; return [(q[0] + n[0]) / 2, (q[1] + n[1]) / 2] as P; }); let d = closed ? `M${m[m.length - 1].map((v) => v.toFixed(1))}` : `M${pts[0].map((v) => v.toFixed(1))}`; pts.forEach((q, i) => { if (!closed && i === pts.length - 1) d += `L${q.map((v) => v.toFixed(1))}`; else d += `Q${q.map((v) => v.toFixed(1))} ${m[i].map((v) => v.toFixed(1))}`; }); out.push(d + (closed ? 'Z' : '')); };
  Object.keys(adj).filter((k) => adj[k].length === 1).forEach((k) => !seen.has(k) && walk(k)); Object.keys(adj).forEach((k) => !seen.has(k) && walk(k));
  return out.join('');
};
const LAND = Array.from({length: 19}, (_, i) => 0.22 + i * 0.048).map((l) => ({l, d: contour(l)}));
const cache: Record<string, string> = {};
const water = (l: number) => (cache[l.toFixed(4)] ??= contour(l));
const DX = 1492;
export const F338ReservoirContour: React.FC = () => {
  const t = useT();
  const s = 0.5 - 0.5 * Math.cos(TAU * t), lv = 0.17 + 0.25 * s;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f3ead4'}}>
      <defs>
        <pattern id="gd" width="160" height="160" patternUnits="userSpaceOnUse"><path d="M160 0H0V160" fill="none" stroke="#c7b48c" strokeWidth="1.6" opacity="0.6" /></pattern>
        <clipPath id="up"><path d={`M-40 -40H${DX - 6}V420Q${DX - 66} 560 ${DX - 6} 706V1120H-40Z`} /></clipPath>
        <linearGradient id="wg" gradientUnits="userSpaceOnUse" x1="800" y1="300" x2="1500" y2="800"><stop offset="0" stopColor="#7cc8d6" /><stop offset="1" stopColor="#2478a3" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="#f3ead4" />
      {/* warna ketinggian */}
      {LAND.filter((_, i) => i % 3 === 0).map((c, i) => <path key={i} d={c.d} fill="none" stroke={['#8fb36a', '#a5bd74', '#c9c67f', '#dcc083', '#d6a873', '#c98f66', '#b97a5a'][i]} strokeWidth={34} opacity={0.16} />)}
      {/* aliran sungai masuk + keluar */}
      <path d="M1390 -20C1360 80 1330 140 1310 230C1290 330 1230 420 1200 520M880 1100C920 1000 960 900 1010 820C1050 740 1090 660 1140 600" stroke="#4fa3bd" strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M1390 -20C1360 80 1330 140 1310 230C1290 330 1230 420 1200 520M880 1100C920 1000 960 900 1010 820C1050 740 1090 660 1140 600" stroke="#eefafa" strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="18 26" strokeDashoffset={-((t * 10) % 1) * 44} />
      <path d={`M${DX + 20} 566C1600 570 1660 600 1740 590C1820 580 1870 610 1940 600`} stroke="#4fa3bd" strokeWidth={15} fill="none" /><path d={`M${DX + 20} 566C1600 570 1660 600 1740 590C1820 580 1870 610 1940 600`} stroke="#eefafa" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="18 26" strokeDashoffset={-((t * 14) % 1) * 44} />
      {/* air takungan: kontur pada paras semasa + lapisan kedalaman */}
      <g clipPath="url(#up)">
        <path d={water(lv + 0.012)} fill="#eefafa" /><path d={water(lv)} fill="url(#wg)" />
        {[0.045, 0.09, 0.14, 0.19].map((o, i) => <path key={o} d={water(lv - o)} fill="#0f5a86" opacity={0.17 + i * 0.02} />)}
        {[0, 1, 2].map((i) => { const u = (t * 4 + i / 3) % 1; return <path key={i} d={water(lv - 0.005 - u * 0.1)} fill="none" stroke="#eefafa" strokeWidth={3.4} opacity={0.65 * Math.sin(Math.PI * u)} />; })}
      </g>
      {/* kontur tanah */}
      {LAND.map((c, i) => <path key={i} d={c.d} fill="none" stroke={c.l < lv ? '#0d4f78' : '#8a5f3a'} strokeWidth={i % 4 === 0 ? 5 : 2.4} opacity={c.l < lv ? 0.28 : 0.72} />)}
      <rect width={W} height={H} fill="url(#gd)" />
      {/* tembok empangan */}
      <path d={`M${DX - 6} 420Q${DX - 66} 560 ${DX - 6} 706`} stroke="#5a3420" strokeWidth={36} fill="none" strokeLinecap="round" /><path d={`M${DX - 6} 420Q${DX - 66} 560 ${DX - 6} 706`} stroke="#e2553a" strokeWidth={24} fill="none" strokeLinecap="round" /><path d={`M${DX - 6} 420Q${DX - 66} 560 ${DX - 6} 706`} stroke="#fff3dc" strokeWidth={5} fill="none" strokeDasharray="4 17" strokeLinecap="round" />
      {/* petak ladang hilir yang menghijau bila air dilepaskan */}
      {Array.from({length: 8}, (_, i) => { const x = 1590 + (i % 4) * 78, y = 652 + Math.floor(i / 4) * 70 + (i % 4) * 4, k = 0.5 + 0.5 * wave(t, 1, -0.45 - i * 0.03); return <g key={i} transform={`translate(${x} ${y}) rotate(4)`}><rect width={68} height={58} rx={5} fill={`rgb(${Math.round(214 - 90 * k)},${Math.round(190 - 14 * k)},${Math.round(120 - 40 * k)})`} stroke="#8a5f3a" strokeWidth={3} />{[14, 29, 44].map((q) => <path key={q} d={`M6 ${q}H62`} stroke="#6f8a3a" strokeWidth={5} strokeDasharray="8 7" strokeLinecap="round" opacity={0.4 + 0.6 * k} />)}</g>; })}
      {/* tanda puncak + mata angin tanpa huruf */}
      {[[330, 330], [1690, 150], [1710, 950]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 20}L${x + 18} ${y + 13}H${x - 18}Z`} fill="#5a3420" />)}
      <g transform={`translate(180 900) rotate(${wave(t, 1) * 7})`}><circle r={86} fill="#f3ead4" stroke="#5a3420" strokeWidth={5} /><circle r={70} fill="none" stroke="#5a3420" strokeWidth={2} strokeDasharray="3 9" />{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -98L15 -15L0 0Z" fill={a ? '#8a5f3a' : '#e2553a'} /><path d="M0 -98L-15 -15L0 0Z" fill={a ? '#d9c094' : '#ff9a7a'} /></g>)}{[45, 135, 225, 315].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -56L8 -9H-8Z" fill="#b99a68" />)}<circle r={9} fill="#5a3420" /></g>
    </svg>
  );
};
