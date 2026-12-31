import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Lengkung Hilbert tahap 5 (1024 titik) dalam segi empat; tiga denyut cahaya mengalir di sepanjang satu garis tak putus. */
const OD = 5, N = 1 << OD, SZ = 900, X0 = 930, Y0 = 90, G = SZ / N;
const PT: [number, number][] = Array.from({length: N * N}, (_, d) => { let rx, ry, t = d, x = 0, y = 0; for (let s = 1; s < N; s *= 2) { rx = 1 & (t >> 1); ry = 1 & (t ^ rx); if (!ry) { if (rx) { x = s - 1 - x; y = s - 1 - y; } [x, y] = [y, x]; } x += s * rx; y += s * ry; t >>= 2; } return [X0 + (x + 0.5) * G, Y0 + (y + 0.5) * G]; });
const D = 'M' + PT.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L'), LEN = (N * N - 1) * G, SEG = 64;
const hue = (u: number) => { const c = [[64, 224, 208], [90, 140, 255], [170, 96, 240], [255, 196, 84], [64, 224, 208]], k = (((u % 1) + 1) % 1) * 4, i = Math.floor(k), f = k - i; return c[i].map((v, n) => Math.round(v + (c[i + 1][n] - v) * f)); };
export const Y496HilbertCurve: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#10123a'}}>
      <defs><radialGradient id="bg" cx="0.72" cy="0.5" r="0.9"><stop offset="0" stopColor="#2a2f78" /><stop offset="0.5" stopColor="#171a4a" /><stop offset="1" stopColor="#0a0b24" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff6d8" /><stop offset="0.25" stopColor="#ffd98a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffc45a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* petak kuadran bersarang */}
      {[[X0, Y0, SZ], ...[0, 1, 2, 3].map((i) => [X0 + (i % 2) * (SZ / 2), Y0 + Math.floor(i / 2) * (SZ / 2), SZ / 2])].map(([x, y, s], i) => <rect key={i} x={x - (i ? 0 : 26)} y={y - (i ? 0 : 26)} width={s + (i ? 0 : 52)} height={s + (i ? 0 : 52)} rx={i ? 14 : 34} fill={i ? '#fff' : 'none'} fillOpacity={i ? 0.016 + 0.018 * (0.5 + 0.5 * wave(t, 1, i * 0.25)) : 0} stroke="#8f9cf0" strokeOpacity={i ? 0.14 : 0.45} strokeWidth={i ? 2 : 4} />)}
      <path d={D} stroke="#05061a" strokeWidth={19} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.6} transform="translate(3 6)" />
      {Array.from({length: SEG}, (_, i) => { const a = Math.floor((i * PT.length) / SEG), b = Math.min(PT.length - 1, Math.floor(((i + 1) * PT.length) / SEG)), u = i / SEG, k = 0.5 + 0.5 * Math.cos(TAU * (u * 3 - t * 3)), h = hue(u * 1 - t).map((v) => Math.round(v * (0.42 + 0.58 * k ** 2))); return <path key={i} d={'M' + PT.slice(a, b + 1).map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')} stroke={`rgb(${h})`} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" />; })}
      <path d={D} stroke="#fff" strokeOpacity={0.22} strokeWidth={3} fill="none" strokeLinejoin="round" />
      <path d={D} stroke="#fff6d8" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${LEN * 0.02} ${LEN / 3 - LEN * 0.02}`} strokeDashoffset={-LEN * t + LEN * 0.02} />
      {[0, 1, 2].map((i) => { const u = (t + i / 3) % 1, k = u * (PT.length - 1), j = Math.min(PT.length - 2, Math.floor(k)), f = k - j, x = PT[j][0] + (PT[j + 1][0] - PT[j][0]) * f, y = PT[j][1] + (PT[j + 1][1] - PT[j][1]) * f, o = Math.min(1, u * 40, (1 - u) * 40); return <g key={i} opacity={o}><circle cx={x} cy={y} r={92} fill="url(#gl)" /><circle cx={x} cy={y} r={11} fill="#fff" /></g>; })}
      {[PT[0], PT[PT.length - 1]].map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r={22 + 5 * wave(t, 3, i * 0.5)} fill="none" stroke={i ? '#ffd98a' : '#7ff5e2'} strokeWidth={5} /><circle cx={p[0]} cy={p[1]} r={9} fill="#fff" /></g>)}
      {/* tahap 1-3 kecil di kiri sebagai motif */}
      {[1, 2, 3].map((o, k) => { const n = 1 << o, s = 150, x0 = 150 + k * 210, y0 = 830, p = Array.from({length: n * n}, (_, d) => { let rx, ry, q = d, x = 0, y = 0; for (let m = 1; m < n; m *= 2) { rx = 1 & (q >> 1); ry = 1 & (q ^ rx); if (!ry) { if (rx) { x = m - 1 - x; y = m - 1 - y; } [x, y] = [y, x]; } x += m * rx; y += m * ry; q >>= 2; } return `${x0 + ((x + 0.5) * s) / n} ${y0 + ((y + 0.5) * s) / n}`; }), L = (n * n - 1) * (s / n), h = hue(k * 0.25 - t); return <g key={o}><rect x={x0 - 12} y={y0 - 12} width={s + 24} height={s + 24} rx={18} fill="#fff" fillOpacity={0.04} stroke="#8f9cf0" strokeOpacity={0.35} strokeWidth={2.5} /><path d={'M' + p.join('L')} stroke={`rgb(${h})`} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={'M' + p.join('L')} stroke="#fff" strokeWidth={4} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${L * 0.16} ${L}`} strokeDashoffset={L * 0.16 - L * 1.16 * ((t * 3 + k / 3) % 1)} /></g>; })}
    </svg>
  );
};
