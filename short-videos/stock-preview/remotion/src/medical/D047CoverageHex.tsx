import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Peta heksagon 3D: denyut liputan merebak dari tiga stesen, ketinggian prisma ikut gelombang. */
const HX = (() => { const o: {q: number; r: number; x: number; y: number}[] = []; for (let r = -9; r <= 9; r++) for (let q = -13; q <= 13; q++) o.push({q, r, x: (q + (Math.abs(r) % 2) * 0.5) * 118, y: r * 102}); return o; })();
const STN = [{x: -354, y: 0, k: 0}, {x: 413, y: -306, k: 0.35}, {x: 354, y: 306, k: 0.65}];
const NS = L(HX.length, 5, (r) => r());
export const D047CoverageHex: React.FC = () => {
  const t = useT(), pr = (x: number, y: number, z: number): [number, number] => [960 + (x - y * 0.32) * 0.96, 590 + (y + x * 0.16) * 0.55 - z];
  const cn = N(6).map((i) => { const a = (i / 6) * TAU + TAU / 12; return [Math.cos(a) * 63, Math.sin(a) * 63]; });
  const cells = HX.map((h, i) => { let e = 0; STN.forEach((s) => { const d = Math.hypot(h.x - s.x, h.y - s.y), u = d / 640, p = mod(t * 2 - u + s.k); if (u < 1) e += Math.exp(-(((p < 0.5 ? p : p - 1) / 0.13) ** 2)) * (1 - u) ** 0.7; }); const st = STN.some((s) => Math.hypot(h.x - s.x, h.y - s.y) < 40), z = st ? 96 : 14 + NS[i] * 14 + e * 88; return {...h, e: Math.min(1, e), z, st, n: NS[i], s: pr(h.x, h.y, 0)}; }).filter((c) => c.s[0] > -90 && c.s[0] < 2010 && c.s[1] > -40 && c.s[1] < 1240).sort((a, b) => a.s[1] - b.s[1]);
  return (
    <Sv bg="#10123a">
      <defs><R id="v" r={0.78} s=".4 #0a0b28 0, 1 #0a0b28 .85" /><G id="pk" v s="0 #9ff5d8 0, 1 #9ff5d8 .75" /></defs>
      {cells.map((c) => { const T0 = mix(c.n > 0.86 ? '#2a5a72' : '#2c2f78', '#6ff0c4', c.e), sd = mix('#1a1c55', '#23997f', c.e), s2 = mix('#141645', '#187260', c.e), p = (i: number, z: number) => pr(c.x + cn[i][0] * 0.95, c.y + cn[i][1] * 0.95, z), top = c.st ? '#fdfefe' : T0;
        return <g key={`${c.q}_${c.r}`}><path d={P([p(1, c.z), p(2, c.z), p(2, -30), p(1, -30)])} fill={c.st ? '#b9d8d8' : sd} /><path d={P([p(0, c.z), p(1, c.z), p(1, -30), p(0, -30)])} fill={c.st ? '#8fb8bc' : s2} /><path d={P([p(2, c.z), p(3, c.z), p(3, -30), p(2, -30)])} fill={c.st ? '#d5eaea' : sd} /><path d={P(N(6).map((i) => p(i, c.z)))} fill={top} stroke={mix('#5a5fc0', '#e8fff6', c.e)} strokeWidth={1.6} />
          {c.st && (() => { const [a, b] = pr(c.x, c.y, c.z), u = 0.5 + 0.5 * wave(t, 6, c.q / 7); return <g><path d={`M${a - 26} ${b}L${a - 60} ${b - 330}H${a + 60}L${a + 26} ${b}Z`} fill="url(#pk)" opacity={0.35 + 0.25 * u} /><g transform={`translate(${a} ${b - 88 - 12 * u})`}><path d="M0 74C-44 20 -58 0 -58 -26A58 58 0 0 1 58 -26C58 0 44 20 0 74Z" fill="#ff7a5c" /><circle cy={-26} r={41} fill="#fff" /><path d={plus(0, -26, 26)} fill="#1f9d76" /></g></g>; })()}
          {!c.st && c.n > 0.93 && (() => { const [a, b] = pr(c.x, c.y, c.z); return <g><path d={P([[a - 17, b - 4], [a, b + 5], [a, b - 42], [a - 17, b - 51]])} fill="#8f94e8" /><path d={P([[a + 17, b - 4], [a, b + 5], [a, b - 42], [a + 17, b - 51]])} fill="#6266c4" /><path d={P([[a, b - 42], [a + 17, b - 51], [a, b - 60], [a - 17, b - 51]])} fill="#c9ccff" /></g>; })()}</g>; })}
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
