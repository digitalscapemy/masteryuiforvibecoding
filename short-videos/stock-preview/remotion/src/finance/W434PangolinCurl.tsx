import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bordir: tenggiling menggulung jadi bola perisai, anak panah merah melantun, kemudian membuka semula. */
const S = (x: number) => 1 / (1 + Math.exp(-x));
const N = 26;
/** Tulang belakang: k=0 lurus berjalan, k=1 bergulung penuh. */
const spine = (k: number, t: number) => { const pts: [number, number, number][] = []; let x = 0, y = 0; for (let i = 0; i <= N; i++) { const u = i / N, a0 = -0.42 * Math.cos(u * Math.PI * 1.12) + 0.03 * wave(t, 4, u), a1 = -0.5 + 0.3 * (i - (0.16 * i * i) / N), ang = a0 + (a1 - a0) * k; pts.push([x, y, ang]); x += Math.cos(ang) * 34 * (1 - 0.18 * k); y += Math.sin(ang) * 34 * (1 - 0.18 * k); } return pts; };
const wid = (u: number) => u < 0.1 ? 20 + u * 260 : u < 0.5 ? 46 + 44 * Math.sin((u - 0.1) / 0.4 * Math.PI / 2) : 90 - (u - 0.5) * 142;
const FAB = (() => { const r = mulberry32(3); return Array.from({length: 30}, () => [r() * W, r() * H, r()]); })();
const GR = (() => { const r = mulberry32(5); return Array.from({length: 130}, () => [r() * W, 862 + r() * 190, 26 + r() * 54, (r() - 0.5) * 34, r()]); })();
const ST = ['#8a5a34', '#a9733f', '#c58d4e', '#74482a', '#d9a662'];
const Scale: React.FC<{x: number; y: number; a: number; w: number; c: number}> = ({x, y, a, w, c}) => { const h = w * 1.25; return <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 57.3).toFixed(1)})`}><path d={`M${-h * 0.5} ${-w * 0.62}C${h * 0.3} ${-w * 0.7} ${h * 0.7} ${-w * 0.2} ${h * 0.78} 0C${h * 0.7} ${w * 0.2} ${h * 0.3} ${w * 0.7} ${-h * 0.5} ${w * 0.62}Z`} fill={ST[c % 5]} stroke="#4a2c1a" strokeWidth={4} strokeLinejoin="round" /><path d={[-0.42, -0.21, 0, 0.21, 0.42].map((k) => `M${-h * 0.4} ${w * k}L${h * (0.62 - Math.abs(k) * 0.7)} ${w * k * 0.6}`).join('')} stroke={ST[(c + 2) % 5]} strokeWidth={4.6} strokeLinecap="round" strokeDasharray="17 3" /></g>; };
export const W434PangolinCurl: React.FC = () => {
  const t = useT(), k = S((t - 0.26) * 38) * (1 - S((t - 0.78) * 44)), sp = spine(k, t), walk = (1 - k);
  let mx = 0, my = 0; sp.forEach((p) => { mx += p[0] / (N + 1); my += p[1] / (N + 1); });
  let lo = -1e9; sp.forEach((p, i) => { lo = Math.max(lo, p[1] - my + wid(i / N) * (0.9)); });
  const gy = 880, ox = 700, oy = gy - lo - 26 * walk, rock = k * wave(t, 6) * 3;
  const at = (i: number) => [sp[i][0] - mx, sp[i][1] - my, sp[i][2]] as const;
  const hd = at(0), leg = (i: number, ph: number) => { const p = at(i), n = p[2] + Math.PI / 2, x = p[0] + Math.cos(n) * wid(i / N) * 0.55, y = p[1] + Math.sin(n) * wid(i / N) * 0.55, s = wave(t, 8, ph) * 16 * walk; const fy = lo + 24 * walk; return <g key={`${i}${ph}`} opacity={Math.max(0, 1 - k * 1.6)}><path d={`M${x} ${y}L${x + s} ${fy - 6}`} stroke="#6b4228" strokeWidth={42} strokeLinecap="round" /><path d={`M${x - 8} ${y}L${x + s - 8} ${fy - 8}M${x + 8} ${y}L${x + s + 8} ${fy - 8}`} stroke="#93623a" strokeWidth={7} strokeDasharray="13 4" strokeLinecap="round" /><path d={`M${x + s - 26} ${fy + 8}l-16 6M${x + s - 12} ${fy + 12}l-12 8M${x + s + 4} ${fy + 12}l-6 9`} stroke="#f2dfb8" strokeWidth={7} strokeLinecap="round" /></g>; };
  const scales: React.ReactNode[] = [];
  for (let i = N; i >= 1; i--) { const p = at(i), w = wid(i / N), m = Math.max(1, Math.round(w / 24)); for (let j = -m; j <= m; j++) { const o = (j + (i % 2) * 0.5) / (m + 0.5); if (Math.abs(o) > 1) continue; if (o > 0.62 && walk > 0.02 && i < 18) continue; const n = p[2] + Math.PI / 2; scales.push(<Scale key={`${i}_${j}`} x={p[0] + Math.cos(n) * w * o * 0.92} y={p[1] + Math.sin(n) * w * o * 0.92} a={p[2] + o * 0.55} w={Math.min(44, w * 0.62 + 8)} c={i * 3 + j + 20} />); } }
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#e7dcc3" /><path d="M0 3H12M0 9H12" stroke="#d5c6a5" strokeWidth={3} /><path d="M3 0V12M9 0V12" stroke="#f3ead6" strokeWidth={2.4} opacity={0.8} /></pattern><radialGradient id="v" cx="0.5" cy="0.45" r="0.8"><stop offset="0.5" stopColor="#5a3a1c" stopOpacity="0" /><stop offset="1" stopColor="#5a3a1c" stopOpacity="0.32" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#ln)" />{FAB.map(([x, y, p], i) => <path key={i} d={`M${x} ${y}q60 ${p * 14 - 7} 140 0`} stroke="#cbb991" strokeWidth={3} fill="none" opacity={0.5} />)}
      {/* matahari jahitan */}
      <g transform="translate(1590 260)">{Array.from({length: 44}, (_, i) => <path key={i} transform={`rotate(${(i / 44) * 360 + (t * 360) / 22})`} d={i % 2 ? 'M0 -112V-196' : 'M0 -112V-160'} stroke={i % 2 ? '#d9822f' : '#e9aa46'} strokeWidth={9} strokeLinecap="round" strokeDasharray="22 5" />)}{Array.from({length: 12}, (_, i) => <circle key={i} r={94 - i * 8} fill="none" stroke={i % 2 ? '#e9aa46' : '#f0bf62'} strokeWidth={8} strokeDasharray="20 4" />)}</g>
      {/* tanah merah + lumut */}
      {Array.from({length: 15}, (_, j) => <path key={j} d={'M' + Array.from({length: 33}, (_, i) => `${i * 60} ${900 + j * 14 + 10 * Math.sin(i / 4 + j * 0.4)}`).join('L')} stroke={['#b0532f', '#9a4427', '#c2683b', '#8a3b22'][j % 4]} strokeWidth={12} fill="none" strokeDasharray={`${30 + (j % 3) * 8} 5`} strokeDashoffset={j * 13} strokeLinecap="round" />)}
      {[[230, 1], [1330, 0.85], [1770, 1.1]].map(([x, s], i) => <g key={i} transform={`translate(${x} 896) scale(${s}) rotate(${wave(t, 1, i * 0.3) * 2})`}><path d="M0 0C-6 -70 4 -130 0 -200" stroke="#5d6f36" strokeWidth={9} fill="none" strokeDasharray="20 4" />{Array.from({length: 7}, (_, m) => [-1, 1].map((q) => <path key={`${m}${q}`} d={`M0 ${-30 - m * 26}q${q * 40} ${-34} ${q * (86 - m * 7)} ${-18}`} stroke={m % 2 ? '#7d9348' : '#93aa58'} strokeWidth={13} fill="none" strokeLinecap="round" strokeDasharray="18 4" />))}</g>)}
      <g transform={`translate(${ox} ${oy}) rotate(${rock})`}>
        {leg(7, 0)}{leg(15, 0.5)}
        {/* kepala */}
        <g opacity={Math.max(0, 1 - k * 1.3)} transform={`translate(${hd[0]} ${hd[1]}) rotate(${hd[2] * 57.3 + 14 + wave(t, 2) * 4 * walk})`}><path d="M36 -34C-10 -46 -80 -24 -134 14C-140 26 -128 32 -116 30C-60 36 6 44 40 34Z" fill="#c79a6a" stroke="#4a2c1a" strokeWidth={5} /><path d="M24 -26C-10 -36 -60 -16 -112 12M24 -12C-20 -20 -60 -2 -104 20M26 4C-10 0 -50 8 -90 24M26 18C0 16 -30 20 -60 26" stroke="#e3bd8c" strokeWidth={6} fill="none" strokeDasharray="16 4" strokeLinecap="round" /><circle cx={-34} cy={-8} r={9} fill="#2b170e" /><circle cx={-37} cy={-11} r={3} fill="#fff" /><ellipse cx={-132} cy={20} rx={10} ry={8} fill="#2b170e" /></g>
        {scales}
        {leg(8, 0.5)}{leg(16, 0)}
      </g>
      {/* anak panah melantun */}
      {[[0.36, -2.5, 0], [0.43, -1.1, 1], [0.5, -1.9, 2], [0.57, -0.5, 3], [0.64, -2.2, 4]].map(([c, a, i]) => { const u = (t - c) / 0.07, R = 175; if (u < -1 || u > 1.6) return null; const d = u < 0 ? R - u * 620 : R + u * 220, an = a + (u > 0 ? u * 0.5 : 0), o = u < 0 ? Math.min(1, (u + 1) * 6) : Math.max(0, 1 - u / 1.6), cy = oy; return <g key={i} transform={`translate(${ox + Math.cos(an) * d} ${cy + Math.sin(an) * d + Math.max(0, u) ** 2 * 120}) rotate(${an * 57.3 + 180 + Math.max(0, u) * 260})`} opacity={o}><path d="M-120 0H-14" stroke="#c43a2c" strokeWidth={15} strokeDasharray="22 4" strokeLinecap="round" /><path d="M-44 -34L4 0L-44 34" stroke="#c43a2c" strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M-116 -16l-16 -12M-116 16l-16 12M-98 -14l-14 -12M-98 14l-14 12" stroke="#e27a5f" strokeWidth={7} strokeLinecap="round" /></g>; })}
      {GR.map(([x, y, h, l, p], i) => <path key={i} d={`M${x} ${y}q${l * 0.3} ${-h * 0.6} ${l + wave(t, 2, p) * 6} ${-h}`} stroke={['#6f8440', '#8ba352', '#54682f'][i % 3]} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="16 3" />)}
      <rect width={W} height={H} fill="url(#v)" /><path d="" strokeWidth={TAU} />
    </svg></AbsoluteFill>
  );
};
