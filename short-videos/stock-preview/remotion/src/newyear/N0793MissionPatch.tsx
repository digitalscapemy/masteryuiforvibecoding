import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Titik sama jarak di sepanjang garis tengah digit (kotak 100×160). */
const dig = (d: number, n: number): number[][] => {
  const P: number[][] = [], N = 160;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    if (d === 0) P.push([50 + 44 * Math.sin(u * TAU), 80 - 80 * Math.cos(u * TAU)]);
    else if (d === 8) { const a = u * TAU * 2; P.push(u < 0.5 ? [50 + 37 * Math.sin(a), 37 + 37 * Math.cos(a)] : [50 - 44 * Math.sin(a), 117 - 43 * Math.cos(a)]); }
    else if (u < 0.5) { const a = -2.9 + (u / 0.5) * 3.75; P.push([50 + 42 * Math.cos(a), 44 + 44 * Math.sin(a)]); }
    else if (u < 0.78) { const v = (u - 0.5) / 0.28; P.push([77.7 - 71.7 * v, 77 + 83 * v]); }
    else P.push([6 + 90 * ((u - 0.78) / 0.22), 160]);
  }
  const L = [0]; for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const m = d === 2 ? n - 1 : n;
  return Array.from({length: n}, (_, k) => { const q = (L[N] * k) / m; let i = 1; while (i < N && L[i] < q) i++; const v = Math.min(1, (q - L[i - 1]) / (L[i] - L[i - 1] || 1)); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * v, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * v]; });
};
const YR = [2, 0, 2, 8];
const r = mulberry32(793); const SR = Array.from({length: 46}, () => { const a = r() * 6.28, q = Math.sqrt(r()) * 420; return [960 + Math.cos(a) * q, 540 + Math.sin(a) * q, 5 + r() * 9, r()]; }).filter(([x, y]) => Math.abs(y - 560) > 130);
const sat = (x0: number, y0: number, x1: number, y1: number, hw: (u: number) => number, n: number) => { let s = ''; const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L; for (let i = 0; i <= n; i++) { const u = i / n, w = hw(u), x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; s += `M${(x + nx * w).toFixed(1)} ${(y + ny * w).toFixed(1)}L${(x - nx * w).toFixed(1)} ${(y - ny * w).toFixed(1)}`; } return s; };
const DS = YR.map((d, n) => { const P = dig(d, 84); return P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(83, i + 1)], X = (b[0] - a[0]) * 1.45, Y = (b[1] - a[1]) * 1.55, l = Math.hypot(X, Y) || 1, x = 570 + n * 212 + p[0] * 1.45, y = 440 + p[1] * 1.55, w = 20; return `M${(x - Y / l * w).toFixed(1)} ${(y + X / l * w).toFixed(1)}L${(x + Y / l * w).toFixed(1)} ${(y - X / l * w).toFixed(1)}`; }).join(''); });
const RM = (R: number, w: number, n: number, k: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, b = a + k; return `M${(960 + Math.cos(a) * R).toFixed(1)} ${(540 + Math.sin(a) * R).toFixed(1)}L${(960 + Math.cos(b) * (R + w)).toFixed(1)} ${(540 + Math.sin(b) * (R + w)).toFixed(1)}`; }).join('');
const R1 = RM(446, 46, 420, 0.02), FL = Array.from({length: 150}, (_, j) => { const y = 94 + j * 6, w = Math.sqrt(Math.max(0, 446 ** 2 - (y - 540) ** 2)); return `M${960 - w} ${y}H${960 + w}`; }).join('');
/** Tampalan misi angkasa bersulam dengan 2028 dan roket mengorbit. */
export const N0793MissionPatch: React.FC = () => {
  const t = useT();
  const a = TAU * (t + 0.1), ex = Math.cos(a) * 560, ey = Math.sin(a) * 150, tl = -0.32, ct = Math.cos(tl), st = Math.sin(tl), px = 960 + ex * ct - ey * st, py = 540 + ex * st + ey * ct, dx = -Math.sin(a) * 560, dy = Math.cos(a) * 150, an = Math.atan2(dx * st + dy * ct, dx * ct - dy * st) * 57.3 + 90, bk = Math.sin(a) < 0;
  const orb = (f: number, e: number) => Array.from({length: 120}, (_, i) => { const q = f + ((e - f) * i) / 119, x = Math.cos(q) * 560, y = Math.sin(q) * 150, x2 = Math.cos(q + 0.012) * 572, y2 = Math.sin(q + 0.012) * 166; return `M${(960 + x * ct - y * st).toFixed(1)} ${(540 + x * st + y * ct).toFixed(1)}L${(960 + x2 * ct - y2 * st).toFixed(1)} ${(540 + x2 * st + y2 * ct).toFixed(1)}`; }).join('');
  const Rk = <g transform={`translate(${px} ${py}) rotate(${an})`}><path d="M0 -82Q50 -20 38 56H-38Q-50 -20 0 -82Z" fill="#8a929e" /><path d={Array.from({length: 24}, (_, i) => { const y = -74 + i * 5.6, w = y < -20 ? 44 * Math.sin(((y + 82) / 62) * 1.3) : 43 - Math.max(0, y) * 0.08; return `M${-w} ${y + 3}L${w} ${y - 3}`; }).join('')} stroke="#f7f5ee" strokeWidth={5.4} strokeLinecap="round" /><path d={sat(-38, 20, -72, 78, () => 16, 12) + sat(38, 20, 72, 78, () => 16, 12)} stroke="#e23d4a" strokeWidth={5.4} strokeLinecap="round" /><path d={sat(0, -32, 0, 0, (u) => 17 * Math.sin(Math.PI * (0.12 + u * 0.76)), 8)} stroke="#4ab4f0" strokeWidth={5} strokeLinecap="round" /><path d={sat(0, 62, 0, 118 + 12 * wave(t, 10), (u) => 21 * (1 - u), 11)} stroke="#ffb52c" strokeWidth={5.4} strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#2a3040'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="c" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#4b5568" /><path d="M0 0L6 6L0 12M6 0L12 6L6 12" stroke="#3a4254" strokeWidth={3} fill="none" /></pattern></defs><rect width={W} height={H} fill="url(#c)" /><path d="M-20 200Q500 120 960 190T1940 160M-20 960Q560 1010 1000 950T1940 980" stroke="#2c3344" strokeWidth={26} opacity={0.5} fill="none" /><path d="M-20 200Q500 120 960 190T1940 160M-20 960Q560 1010 1000 950T1940 980" stroke="#d9a04a" strokeWidth={6} strokeDasharray="26 14" fill="none" />
<circle cx={974} cy={562} r={496} fill="#12161f" opacity={0.5} /><circle cx={960} cy={540} r={492} fill="#15213f" /><path d={FL} stroke="#223763" strokeWidth={4.4} /><path d={FL} stroke="#2d4a80" strokeWidth={2.4} strokeDasharray="26 22" />
<path d={Array.from({length: 74}, (_, i) => { const y = 730 + i * 3.5, w = Math.sqrt(Math.max(0, 440 ** 2 - (y - 540) ** 2)), q = Math.sqrt(Math.max(0, 1 - ((y - 1220) / 490) ** 2)) * 700; const m = Math.min(w, q); return m > 4 ? `M${960 - m} ${y}H${960 + m}` : ''; }).join('')} stroke="#2e7fd0" strokeWidth={3.8} /><path d={sat(700, 850, 900, 800, (u) => 30 * Math.sin(Math.PI * u), 46) + sat(1010, 810, 1180, 880, (u) => 36 * Math.sin(Math.PI * u), 42)} stroke="#4cc08a" strokeWidth={5} strokeLinecap="round" />
<path d={SR.map(([x, y, R, p]) => { const q = R * (1 + 0.28 * wave(t, 2, p)); return `M${x - q} ${y}H${x + q}M${x} ${y - q}V${y + q}M${x - q * 0.6} ${y - q * 0.6}L${x + q * 0.6} ${y + q * 0.6}M${x + q * 0.6} ${y - q * 0.6}L${x - q * 0.6} ${y + q * 0.6}`; }).join('')} stroke="#fff3c4" strokeWidth={3.4} strokeLinecap="round" />
<path d={orb(Math.PI, TAU)} stroke="#e23d4a" strokeWidth={6} strokeLinecap="round" />{bk && Rk}{DS.map((d, n) => <g key={n}><path d={d} stroke="#0c1428" strokeWidth={9} strokeLinecap="round" transform="translate(5 7)" opacity={0.7} /><path d={d} stroke="#f4f1e6" strokeWidth={6.6} strokeLinecap="round" /><path d={d} stroke="#c9c4b2" strokeWidth={1.6} strokeLinecap="round" transform="translate(2 2)" /></g>)}<path d={orb(0, Math.PI)} stroke="#e23d4a" strokeWidth={6} strokeLinecap="round" />
<path d={R1} stroke="#a82434" strokeWidth={8} /><path d={R1} stroke="#ee4a58" strokeWidth={4.6} />{!bk && Rk}<circle cx={960} cy={540} r={470} fill="none" stroke="#fff" strokeWidth={30} strokeDasharray="300 2653" strokeDashoffset={-t * 2953} opacity={0.14} />
      </svg>
    </AbsoluteFill>
  );
};
