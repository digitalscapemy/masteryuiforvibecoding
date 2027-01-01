import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, lerp, seq, sm, Sv} from './P0601StartCorral';

const K = '#17130f', O = '#d08a2c', r = mulberry32(721), SPT = seq(90, () => [r(), r(), 4 + r() * 7]), SPL = seq(70, () => [r() * W, r() * H, 2 + r() ** 3 * 13, r()]), GS = seq(40, () => [r(), r(), r()]);
type P = [number, number];
const brush = (p: P[], w0: number, w1: number, n = 14) => { const q = seq(n, (i) => { const u = i / (n - 1) * (p.length - 1), k = Math.min(p.length - 2, Math.floor(u)), f = u - k, g = (j: number) => p[Math.max(0, Math.min(p.length - 1, j))], a = g(k - 1), b = g(k), c = g(k + 1), d = g(k + 2); return [0, 1].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * f + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * f * f + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * f ** 3)); }); const L: number[][] = [], R: number[][] = []; q.forEach((c, i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = lerp(w0, w1, i / (n - 1)) / 2; L.push([c[0] - ((b[1] - a[1]) / l) * w, c[1] + ((b[0] - a[0]) / l) * w]); R.unshift([c[0] + ((b[1] - a[1]) / l) * w, c[1] - ((b[0] - a[0]) / l) * w]); }); return sm([...L, ...R], true); };
/** Cheetah memecut: kitaran lari sapuan dakwat di atas kertas. */
export const P0718CheetahSprint: React.FC = () => {
  const t = useT(), ph = TAU * 10 * t, c = Math.cos(ph), s = Math.sin(ph), ext = 0.5 + 0.5 * c; // 1 = regang, 0 = himpun
  const hx = -210 - 50 * ext, hy = -30 + 26 * (1 - ext) * 0.4, sx = 190 + 50 * ext, sy = -34 + 8 * s, bow = lerp(-96, 8, ext), bob = -26 * Math.sin(ph + 0.6);
  const mid: P = [(hx + sx) / 2, (hy + sy) / 2 + bow], hd: P = [sx + 150, sy - 64 + 10 * s];
  const leg = (x: number, y: number, a: number, front: boolean, l1: number, l2: number, l3: number, fold: number): P[] => { const k: P = [x + Math.sin(a) * l1, y + Math.cos(a) * l1], b = a + (front ? -1 : 1) * 0 + (front ? -fold : -fold * 1.1 + 0.35), h: P = [k[0] + Math.sin(b) * l2, k[1] + Math.cos(b) * l2], q = front ? b - fold * 0.3 : b + 0.9 - fold * 0.3, f: P = [h[0] + Math.sin(q) * l3, h[1] + Math.cos(q) * l3]; return [[x, y], k, h, f]; };
  const fa = lerp(-0.75, 1.15, ext), ha = lerp(0.95, -1.1, ext), L = [leg(sx - 10, sy + 20, fa - 0.16, true, 104, 112, 44, 0.9 * (1 - ext) + 0.05), leg(hx + 6, hy + 20, ha + 0.18, false, 118, 112, 66, 0.75 * ext * 0.4 + 0.5 * (1 - ext))], N = [leg(sx, sy + 24, fa + 0.1, true, 106, 114, 46, 0.8 * (1 - ext) + 0.02), leg(hx, hy + 22, ha - 0.1, false, 120, 114, 68, 0.7 * ext * 0.4 + 0.45 * (1 - ext))];
  const drawLeg = (q: P[], col: string, k: number, w: number) => <g key={k}><path d={brush(q.slice(0, 3), w, w * 0.36)} fill={col} /><path d={brush(q.slice(2), w * 0.38, w * 0.3, 6)} fill={col} /><ellipse cx={q[3][0] + 9} cy={q[3][1]} rx={19} ry={9} fill={col} /></g>;
  const body = sm([[hx - 56, hy - 6], [hx - 20, hy - 58], [mid[0] - 30, mid[1] - 46], [sx - 40, sy - 62], [sx + 40, sy - 52], [sx + 70, sy - 4], [sx + 20, sy + 62], [mid[0] + 40, mid[1] + 44], [hx + 40, hy + 50], [hx - 40, hy + 42]], true);
  return (
    <Sv bg="#f5eddb">
      {seq(50, (i) => <path key={i} d={`M${fr(i * 0.618) * W} ${fr(i * 0.377) * H}q30 6 70 0`} stroke="#e4d8bd" strokeWidth={3} fill="none" />)}
      <circle cx={1490} cy={330} r={150} fill={O} opacity={0.9} /><path d="M1352 300C1420 180 1590 190 1632 330C1650 430 1550 490 1470 478" stroke={O} strokeWidth={30} fill="none" opacity={0.4} strokeLinecap="round" />
      {/* akasia sapuan */}
      <g transform={`translate(${-fr(t * 2) * 1280} 0)`}>{seq(4, (q) => <g key={q} transform={`translate(${q * 1280 + 200} 740)`} opacity={0.5}><path d="M0 0C10 -60 -6 -110 20 -170M8 -90C40 -120 70 -140 90 -170M6 -100C-30 -130 -50 -150 -70 -176" stroke={K} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M-150 -180C-60 -250 90 -250 170 -178C90 -160 -70 -160 -150 -180Z" fill={K} /></g>)}</g>
      <path d="M-20 752C300 738 700 760 1100 746S1700 756 1940 744V764C1600 772 1200 762 800 772S200 764 -20 772Z" fill={K} opacity={0.85} />
      {GS.map(([x, y, q], i) => { const X = 2050 - fr(x + t * (4 + Math.floor(q * 3))) * 2200; return <path key={i} d={`M${X} ${775 + y * 220}q${-60 - q * 120} ${-6} ${-130 - q * 200} 4`} stroke={q > 0.6 ? O : K} strokeWidth={4 + q * 11} strokeLinecap="round" fill="none" opacity={0.22 + q * 0.3} />; })}
      <g transform={`translate(860 ${560 + bob}) scale(1.18)`}>
        {seq(3, (i) => <path key={i} d={`M${hx - 160 - i * 60} ${-60 + i * 56}h${-150 - i * 50}`} stroke={K} strokeWidth={9 - i * 2} strokeLinecap="round" opacity={0.35} />)}
        {L.map((q, i) => drawLeg(q, '#6f4a1c', i, i ? 66 : 50))}
        <path d={brush([[hx - 40, hy - 16], [hx - 120, hy - 50 - 20 * s], [hx - 210, hy - 30 + 34 * s], [hx - 300, hy - 84 + 44 * s]], 24, 15)} fill={O} /><path d={brush([[hx - 250, hy - 55 + 40 * s], [hx - 276, hy - 71 + 43 * s], [hx - 300, hy - 84 + 44 * s]], 17, 17, 5)} fill={K} />
        <path d={body} fill={O} /><path d={brush([[sx + 20, sy - 30], [sx + 90, sy - 62], [hd[0] - 10, hd[1] + 4]], 84, 52)} fill={O} />
        <path d={brush([[hx - 20, hy + 34], [mid[0], mid[1] + 34], [sx + 20, sy + 50]], 20, 26)} fill="#f0cf94" />
        {SPT.map(([u, v, q], i) => { const x = lerp(hx - 34, sx + 46, u), b = 4 * u * (1 - u), y = lerp(hy, sy, u) + bow * b - 46 + v * 76; return <ellipse key={i} cx={x} cy={y} rx={q} ry={q * 0.75} fill={K} />; })}
        {/* kepala */}
        <g transform={`translate(${hd[0]} ${hd[1]}) rotate(${6 * s})`}><path d="M-44 -22C-30 -50 20 -50 44 -24C66 -18 84 -4 82 10C78 24 50 28 26 26C-10 30 -44 16 -44 -22Z" fill={O} /><path d="M44 2C64 0 80 2 82 10C78 24 50 28 30 25Z" fill="#f0cf94" /><path d="M-30 -36C-36 -58 -14 -62 -8 -44Z" fill={K} /><circle cx={28} cy={-12} r={6.5} fill={K} /><path d="M32 -6C44 4 42 16 36 24" stroke={K} strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={79} cy={0} rx={8} ry={6} fill={K} />{[[-20, -14], [-6, -26], [-26, 2], [-8, -4], [8, -32]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.5} fill={K} />)}</g>
        {N.map((q, i) => drawLeg(q, O, i + 4, i ? 72 : 54))}{N.map((q, i) => seq(4, (j) => <circle key={`${i}${j}`} cx={lerp(q[0][0], q[1][0], 0.3 + j * 0.22)} cy={lerp(q[0][1], q[1][1], 0.3 + j * 0.22) + (j % 2 ? 8 : -6)} r={7 - j} fill={K} />))}
        <path d={sm([[hx - 20, hy - 60], [mid[0] - 30, mid[1] - 48], [sx - 30, sy - 64], [sx + 90, sy - 92]])} stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75} strokeDasharray="120 12 60 8" />
      </g>
      {/* debu dakwat */}
      {seq(20, (i) => { const u = fr(t * 5 + i / 20), x = 560 - u * (340 + (i % 5) * 60), y = 772 - u * (60 + (i % 7) * 26); return <circle key={i} cx={x} cy={y} r={(8 + (i % 4) * 8) * (0.4 + u)} fill={i % 3 ? K : O} opacity={(1 - u) * 0.3} />; })}
      {SPL.map(([x, y, q, a], i) => <circle key={i} cx={x} cy={y} r={q} fill={a > 0.7 ? O : K} opacity={0.25} />)}<path d={`M0 0`} opacity={wave(t, 1) * 0} />
    </Sv>
  );
};
