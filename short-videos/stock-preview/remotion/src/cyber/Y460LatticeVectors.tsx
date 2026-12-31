import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Line art: kekisi condong; titik sasaran mencari titik kekisi terdekat, vektor asas dan petak asas bergerak. */
const A = [128, -34], B = [46, 118], O = [700, 560], P = (i: number, j: number): [number, number] => [O[0] + i * A[0] + j * B[0], O[1] + i * A[1] + j * B[1]];
const PTS: [number, number][] = []; for (let i = -9; i <= 11; i++) for (let j = -9; j <= 9; j++) { const p = P(i, j); if (p[0] > -60 && p[0] < W + 60 && p[1] > -60 && p[1] < H + 60) PTS.push([i, j]); }
const HOP: [number, number][] = [[0, 0], [2, -1], [3, 1], [1, 2], [-1, 3], [-3, 2], [-3, 0], [-1, -2]], INK = '#1d2433', RD = '#d9432f';
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
export const Y460LatticeVectors: React.FC = () => {
  const t = (useT() + 0.03) % 1, e = t * 8, n = Math.floor(e), f = e - n, a = P(...HOP[n % 8]), b = P(...HOP[(n + 1) % 8]), m = sm(f / 0.6), lock = sm((f - 0.6) / 0.12) * (1 - sm((f - 0.92) / 0.08));
  const tg = [b[0] + 34 * Math.cos(n * 2.1 + 1) * (1 - sm((f - 0.62) / 0.2)), b[1] + 34 * Math.sin(n * 2.1 + 1) * (1 - sm((f - 0.62) / 0.2))], x = a[0] + (tg[0] - a[0]) * m, y = a[1] + (tg[1] - a[1]) * m, len = Math.hypot(tg[0] - a[0], tg[1] - a[1]);
  const arrow = (p: number[], q: number[], c: string, w: number) => { const an = Math.atan2(q[1] - p[1], q[0] - p[0]); return <g stroke={c} fill={c} strokeWidth={w} strokeLinecap="round"><path d={`M${p[0]} ${p[1]}L${q[0] - 16 * Math.cos(an)} ${q[1] - 16 * Math.sin(an)}`} /><path d={`M${q[0] - 6 * Math.cos(an)} ${q[1] - 6 * Math.sin(an)}L${q[0] - 28 * Math.cos(an - 0.42)} ${q[1] - 28 * Math.sin(an - 0.42)}L${q[0] - 28 * Math.cos(an + 0.42)} ${q[1] - 28 * Math.sin(an + 0.42)}Z`} strokeWidth={2} /></g>; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f6efe0'}}>
      <defs><linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0.55" stopColor="#f6efe0" stopOpacity="0" /><stop offset="0.86" stopColor="#f6efe0" stopOpacity="0.93" /></linearGradient><radialGradient id="pp" cx="0.35" cy="0.4" r="0.9"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#eadfc6" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#pp)" />
      <g stroke={INK} strokeWidth={1.6} opacity={0.24}>{Array.from({length: 23}, (_, k) => { const p = P(-12, k - 11), q = P(13, k - 11), r = P(k - 11, -11), s = P(k - 11, 11); return <path key={k} d={`M${p}L${q}M${r}L${s}`} />; })}</g>
      {/* petak asas berpindah */}
      {(() => { const c = [a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m]; return <g><path d={`M${c[0]} ${c[1]}l${A[0]} ${A[1]}l${B[0]} ${B[1]}l${-A[0]} ${-A[1]}Z`} fill={RD} opacity={0.1 + 0.12 * lock} />{Array.from({length: 7}, (_, k) => { const u = (k + 0.5) / 7; return <path key={k} d={`M${c[0] + A[0] * u} ${c[1] + A[1] * u}l${B[0]} ${B[1]}`} stroke={RD} strokeWidth={1.6} opacity={0.5} />; })}<path d={`M${c[0]} ${c[1]}l${A[0]} ${A[1]}l${B[0]} ${B[1]}l${-A[0]} ${-A[1]}Z`} fill="none" stroke={RD} strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={-18 * 8 * t} /></g>; })()}
      {/* titik kekisi: beralun lembut */}
      {PTS.map(([i, j], k) => { const p = P(i, j), d = Math.hypot(p[0] - x, p[1] - y), g = Math.max(0, 1 - d / 210), w = 0.5 + 0.5 * wave(t, 2, -(i + j) * 0.06), hot = HOP.some((h) => h[0] === i && h[1] === j); return <g key={k}>{hot && <circle cx={p[0]} cy={p[1]} r={17} fill="none" stroke={INK} strokeWidth={2.4} opacity={0.6} />}<circle cx={p[0]} cy={p[1]} r={5.5 + 2.4 * w + 5 * g} fill={hot ? INK : g > 0.2 ? INK : '#f6efe0'} stroke={INK} strokeWidth={3} /></g>; })}
      {/* poligon laluan */}
      <path d={'M' + HOP.map((h) => P(...h).join(' ')).join('L') + 'Z'} fill="none" stroke={INK} strokeWidth={2.6} strokeDasharray="3 11" strokeLinecap="round" />
      {arrow(P(0, 0), P(1, 0), INK, 6)}{arrow(P(0, 0), P(0, 1), INK, 6)}
      {len * m > 34 && arrow(a, [x, y], RD, 8)}
      {/* bulatan carian */}
      <circle cx={b[0]} cy={b[1]} r={70 - 30 * lock} fill="none" stroke={RD} strokeWidth={3.5} strokeDasharray="14 10" opacity={sm((f - 0.3) / 0.2)} transform={`rotate(${360 * t * 2} ${b[0]} ${b[1]})`} />{lock > 0 && [0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const q = (k / 8) * Math.PI * 2, r0 = 52, r1 = 52 + 30 * lock; return <path key={k} d={`M${b[0] + r0 * Math.cos(q)} ${b[1] + r0 * Math.sin(q)}L${b[0] + r1 * Math.cos(q)} ${b[1] + r1 * Math.sin(q)}`} stroke={RD} strokeWidth={5} strokeLinecap="round" opacity={lock} />; })}
      <circle cx={x} cy={y} r={15} fill={RD} /><circle cx={x} cy={y} r={5} fill="#fff" />
      <rect width={W} height={H} fill="url(#fd)" />
      <g stroke={INK} fill="none" strokeWidth={3} opacity={0.8}><path d="M1660 930H1800M1660 930V800" strokeLinecap="round" /><path d="M1788 922L1804 930L1788 938M1652 812L1660 796L1668 812" /><circle cx={1660} cy={930} r={7} fill={INK} /></g>
    </svg>
  );
};
