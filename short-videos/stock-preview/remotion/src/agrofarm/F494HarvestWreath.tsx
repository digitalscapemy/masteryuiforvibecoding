import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bordir benang atas linen: kalungan hasil tuai berputar perlahan, reben tersulam beralun di bawah. */
const CX = 960, CY = 480, R = 320, SY = 6;
type S = {d: string; c: string; w: number};
const mix = (a: string, b: string, k: number) => { const h = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), A = h(a), B = h(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
const rn = mulberry32(494);
/** Satin stitch: daun dipenuhi benang condong dari urat ke tepi. */
const leaf = (x: number, y: number, a: number, L: number, Wd: number, c0: string, c1: string): S[] => { const o: S[] = [], n = Math.round(L / 3.4), ca = Math.cos(a), sa = Math.sin(a), p = (u: number, v: number) => `${(x + ca * u - sa * v).toFixed(1)} ${(y + sa * u + ca * v).toFixed(1)}`; for (let i = 0; i < n; i++) { const u = i / n, w = Wd * Math.sin(Math.PI * Math.min(1, u * 0.96 + 0.04)) ** 0.8; for (const d of [-1, 1]) o.push({d: `M${p(u * L, 0)}L${p(u * L + w * 0.7 + rn() * 2, d * w)}`, c: mix(c0, c1, (d < 0 ? 0.15 : 0.7) + rn() * 0.25), w: 3.7}); } o.push({d: `M${p(0, 0)}L${p(L, 0)}`, c: mix(c0, '#ffffff', 0.35), w: 3}); return o; };
const disc = (x: number, y: number, r: number, c0: string, c1: string): S[] => { const o: S[] = [], n = Math.round((r * 2) / 3.3); for (let i = 0; i <= n; i++) { const v = -r + (i / n) * 2 * r, h = Math.sqrt(Math.max(0, r * r - v * v)), sl = v * 0.25; o.push({d: `M${(x - h + rn()).toFixed(1)} ${(y + v - sl * 0.2).toFixed(1)}Q${x} ${(y + v + h * 0.2).toFixed(1)} ${(x + h - rn()).toFixed(1)} ${(y + v + sl * 0.2).toFixed(1)}`, c: mix(c0, c1, i / n * 0.9 + rn() * 0.12), w: 3.8}); } o.push({d: `M${x - r * 0.5} ${y - r * 0.42}Q${x - r * 0.2} ${y - r * 0.62} ${x + r * 0.05} ${y - r * 0.56}`, c: '#ffffff', w: 3.4}); return o; };
const wheat = (x: number, y: number, a: number): S[] => { const o: S[] = [], ca = Math.cos(a), sa = Math.sin(a), P = (u: number, v: number): [number, number] => [x + ca * u - sa * v, y + sa * u + ca * v]; o.push({d: `M${P(-60, 0).join(' ')}L${P(20, 0).join(' ')}`, c: '#b8862f', w: 5}); for (let i = 0; i < 6; i++) for (const d of [-1, 1]) { const [px, py] = P(10 + i * 15, d * 4); o.push(...leaf(px, py, a + d * 0.55, 27, 7, '#f3cb62', '#b9791f')); const [qx, qy] = P(34 + i * 15, d * 20), [ex, ey] = P(66 + i * 15, d * 34); o.push({d: `M${qx} ${qy}L${ex} ${ey}`, c: '#d9a63e', w: 2.2}); } return o; };
const UNIT: S[] = (() => { // satu daripada 6 ulangan (60°), koordinat relatif pusat
  const o: S[] = [], at = (deg: number, r: number): [number, number, number] => { const a = (deg / 360) * TAU; return [Math.cos(a) * r, Math.sin(a) * r, a + Math.PI / 2]; };
  for (const [d, r, da, L, w, c0, c1] of [[2, R - 14, -0.6, 92, 21, '#7ea35a', '#3c6238'], [10, R + 14, 0.7, 96, 22, '#5f8f58', '#2d5236'], [24, R - 18, -0.75, 90, 20, '#a3b45a', '#5f7a33'], [36, R + 16, 0.62, 98, 22, '#7ea35a', '#3c6238'], [48, R - 12, -0.55, 88, 20, '#c98a3a', '#8a4a22'], [56, R + 10, 0.8, 84, 19, '#5f8f58', '#2d5236']] as const) { const [x, y, a] = at(d, r); o.push(...leaf(x, y, a + da, L, w, c0, c1)); }
  { const [x, y, a] = at(14, R + 6); o.push(...wheat(x, y, a - 0.35)); } { const [x, y, a] = at(42, R - 22); o.push(...wheat(x, y, a + 0.5)); }
  { const [x, y] = at(30, R + 4); o.push(...disc(x, y, 39, '#ff8f5a', '#b8391f')); o.push({d: `M${x} ${y - 36}Q${x + 5} ${y - 48} ${x + 14} ${y - 54}`, c: '#6b4326', w: 5}); }
  { const [x, y] = at(0, R); for (const [dx, dy] of [[-15, -8], [13, -14], [0, 11], [22, 11], [-24, 15], [6, 31]]) o.push(...disc(x + dx, y + dy, 13.5, '#b06a9a', '#5a2448')); }
  { const [x, y] = at(50, R + 34); for (const [dx, dy] of [[-10, -4], [10, -8], [2, 12]]) o.push(...disc(x + dx, y + dy, 11, '#e2445a', '#8a1a30')); }
  return o;
})();
const Rib: React.FC<{x: number; s: number; t: number; p: number; c: [string, string]; L: number}> = ({x, s, t, p, c, L}) => <g>{Array.from({length: Math.round(L / 6.4)}, (_, i) => { const u = i / (L / 6.4), sway = (v: number) => s * (24 * v + 46 * v * v) + 34 * v * wave(t, 2, p - v * 0.75), y = CY + R + 46 + u * L, a = x + sway(u), w = 25 - 5 * u, tw = Math.cos(TAU * (u * 0.9 - t * 2 + p)); return <path key={i} d={`M${a - w} ${y - 4 * tw}L${a + w} ${y + 5 * tw}`} stroke={mix(c[0], c[1], 0.45 - 0.42 * tw)} strokeWidth={5.6} strokeLinecap="round" />; })}</g>;
const LIN = (() => { const r = mulberry32(3); return Array.from({length: 150}, () => [r(), r(), r(), r()] as const); })();

export const F494HarvestWreath: React.FC = () => {
  const t = useT(), rot = t * 60;
  return (
    <AbsoluteFill style={{background: '#efe4cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#efe4cf" /><path d="M0 3H12M0 9H12" stroke="#d6c6a6" strokeWidth="2.6" opacity="0.75" /><path d="M3 0V6M9 6V12" stroke="#fffaf0" strokeWidth="3" opacity="0.8" /><path d="M3 6V12M9 0V6" stroke="#c9b690" strokeWidth="2.4" opacity="0.45" /></pattern>
          <radialGradient id="vg" cx="0.42" cy="0.36" r="0.85"><stop offset="0.3" stopColor="#fff" stopOpacity="0.03" /><stop offset="1" stopColor="#6b4a26" stopOpacity="0.42" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#ln)" />
        {LIN.map(([a, b, c, d], i) => <path key={i} d={i % 2 ? `M${a * W} ${b * H}h${40 + c * 160}` : `M${a * W} ${b * H}v${40 + c * 120}`} stroke={d > 0.5 ? '#fffaf0' : '#b8a27a'} strokeWidth={2 + c * 1.6} opacity={0.38} />)}
        {/* jahitan tepi */}
        <rect x={62} y={62} width={W - 124} height={H - 124} rx={20} fill="none" stroke="#a8322f" strokeWidth={6} strokeDasharray="24 15" strokeLinecap="round" /><rect x={86} y={86} width={W - 172} height={H - 172} rx={12} fill="none" stroke="#5f8f58" strokeWidth={4.4} strokeDasharray="9 13" strokeLinecap="round" />
        {[[190, 190], [W - 190, 190], [190, H - 190], [W - 190, H - 190]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${45 * (i % 2 ? 1 : -1) + 5 * wave(t, 1, i * 0.25)})`}>{[0, 60, 120, 180, 240, 300].map((a) => <g key={a} transform={`rotate(${a})`}>{[-3, -2, -1, 0, 1, 2, 3].map((k) => <path key={k} d={`M${k * 1.2} -13L${k * 4.2} ${-46 + Math.abs(k) * 4}`} stroke={k < 0 ? '#e2445a' : '#a8322f'} strokeWidth={4} strokeLinecap="round" />)}</g>)}{Array.from({length: 7}, (_, k) => <circle key={k} cx={k ? 7 * Math.cos(k) : 0} cy={k ? 7 * Math.sin(k) : 0} r={4.6} fill="#f3cb62" />)}</g>)}
        {/* reben */}
        <g transform="translate(9 13)" opacity={0.13}><circle cx={CX} cy={CY} r={R} fill="none" stroke="#3a2410" strokeWidth={50} /></g>
        <Rib x={CX - 34} s={-1.5} t={t} p={0} c={['#d9484a', '#7a1a26']} L={300} /><Rib x={CX + 34} s={1.5} t={t} p={0.3} c={['#d9484a', '#7a1a26']} L={300} /><Rib x={CX - 12} s={-0.4} t={t} p={0.55} c={['#f3cb62', '#b9791f']} L={250} /><Rib x={CX + 14} s={0.5} t={t} p={0.8} c={['#f3cb62', '#b9791f']} L={236} />
        <g transform={`translate(${CX} ${CY}) rotate(${rot})`} fill="none" strokeLinecap="round">
          <circle r={R} stroke="#8a5a30" strokeWidth={13} /><circle r={R + 3} stroke="#c98f52" strokeWidth={5} strokeDasharray="15 9" />
          {Array.from({length: SY}, (_, k) => <g key={k} transform={`rotate(${k * 60})`}>{UNIT.map((s, i) => <path key={i} d={s.d} stroke={s.c} strokeWidth={s.w} />)}</g>)}
        </g>
        {/* simpulan reben */}
        <g transform={`translate(${CX} ${CY + R + 22}) scale(${1 + 0.02 * wave(t, 2)})`} strokeLinecap="round">{[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1) rotate(${4 * wave(t, 2, 0.1)})`}>{Array.from({length: 27}, (_, i) => { const u = i / 26, h = 48 * Math.sin(Math.PI * (0.14 + 0.72 * u)) + 6; return <path key={i} d={`M${14 + u * 124} ${-h * 0.8 - u * 22}Q${22 + u * 124} ${-u * 22} ${14 + u * 124} ${h * 0.8 - u * 22}`} stroke={mix('#f0696a', '#7a1a26', 0.2 + 0.65 * Math.abs(u - 0.42) * 1.5)} strokeWidth={5.8} fill="none" />; })}</g>)}{Array.from({length: 9}, (_, i) => <path key={i} d={`M-20 ${-24 + i * 6}Q0 ${-18 + i * 6} 20 ${-24 + i * 6}`} stroke={mix('#f0696a', '#8a1a2a', i / 9)} strokeWidth={6} fill="none" />)}</g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
