import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Low-poly: syiling jatuh membina timbunan menaik, anak pokok tumbuh di puncak setiap timbunan (pelaburan tani). */
type V = [number, number, number];
const OX = 1130, OY = 880, TY = 0.36, P = (x: number, y: number, z: number): [number, number] => [OX + x, OY + y * TY - z];
const pg = (a: V[]) => 'M' + a.map((v) => P(...v).map((q) => q.toFixed(1)).join(' ')).join('L') + 'Z';
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const shd = (c: string, k: number) => { const m = k > 0.5 ? (k - 0.5) * 1.1 : (0.5 - k) * 1.15, T = k > 0.5 ? [255, 250, 226] : [52, 30, 92]; return `rgb(${hx(c).map((v, i) => Math.round(v + (T[i] - v) * Math.min(0.8, m))).join(',')})`; };
const ss = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };
const back = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3) * Math.cos(x * 7.5); };
const N = 14, CR = 82, CH = 23;
const Coin: React.FC<{x: number; z: number; s: number; rot: number; tilt?: number}> = ({x, z, s, rot, tilt = 0}) => {
  const r = CR * s, a = Array.from({length: N}, (_, i) => rot + (i / N) * TAU), tz = (q: number) => Math.cos(q) * r * Math.sin(tilt), pt = (q: number, h: number, k = 1): V => [x + Math.cos(q) * r * k, Math.sin(q) * r * k, z + h + tz(q) * k];
  return <g>{a.map((q, i) => { const b = q + TAU / N, m = (q + b) / 2; if (Math.sin(m) < -0.05) return null; const k = 0.42 - 0.3 * Math.cos(m) + 0.1 * Math.sin(m) + (i % 2) * 0.05; return <path key={i} d={pg([pt(q, 0), pt(b, 0), pt(b, CH * s), pt(q, CH * s)])} fill={shd('#e8a62e', k)} stroke={shd('#e8a62e', k)} strokeWidth={0.8} />; })}
    <path d={pg(a.map((q) => pt(q, CH * s)))} fill="#ffd866" /><path d={pg(a.map((q) => pt(q, CH * s, 0.78)))} fill="#f0b63c" />{a.map((q, i) => { const m = q + TAU / N / 2; return <path key={i} d={pg([[x, 0, z + CH * s], pt(q, CH * s, 0.7), pt(q + TAU / N, CH * s, 0.7)])} fill={shd('#ffcf4f', 0.56 - 0.2 * Math.cos(m) + (i % 2) * 0.05)} />; })}
    <g transform={`translate(${P(x, 0, z + CH * s).join(' ')}) scale(${s} ${s * TY})`}><path d="M0 34C-34 14 -30 -24 0 -42C30 -24 34 14 0 34Z" fill="#c4841c" opacity={0.75} /><path d="M0 40V-30" stroke="#ffe28a" strokeWidth={6} /></g></g>;
};
const LeafP: React.FC<{x: number; y: number; a: number; l: number; c: string}> = ({x, y, a, l, c}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${l})`}><path d="M0 0L-0.28 -0.36L-0.22 -0.74L0 -1Z" fill={shd(c, 0.66)} /><path d="M0 0L0.28 -0.36L0.22 -0.74L0 -1Z" fill={shd(c, 0.34)} /><path d="M0 0L-0.28 -0.36L0 -0.5Z" fill={shd(c, 0.52)} /></g>;
const Tree: React.FC<{x: number; z: number; g: number; k: number; t: number}> = ({x, z, g, k, t}) => { // k = saiz tumbuhan (0 kecil … 4 besar)
  if (g < 0.01) return null; const [bx, by] = P(x, 0, z), h = (54 + k * 38) * g, sw = 4 * wave(t, 2, k * 0.13), n = 2 + k, w = 7 + k * 2.4;
  return (
    <g transform={`translate(${bx} ${by}) rotate(${sw})`}><path d={`M${-26 - k * 3} 6L${-14} -14L8 -17L${26 + k * 3} 4L0 15Z`} fill="#6b4530" /><path d={`M-14 -14L8 -17L${26 + k * 3} 4L0 15Z`} fill="#4f3024" />
      <path d={`M${-w / 2} 0L${-w / 4} ${-h}L0 ${-h}L0 0Z`} fill="#a8764a" /><path d={`M${w / 2} 0L${w / 4} ${-h}L0 ${-h}L0 0Z`} fill="#6b4530" />
      {k < 3 ? <g>{Array.from({length: n}, (_, i) => { const u = 1 - i / (n + 0.4), L = (46 + k * 9) * g * (0.72 + 0.28 * u); return [-1, 1].map((d) => <LeafP key={`${i}${d}`} x={0} y={-h * u} a={d * (62 - 12 * u + 5 * wave(t, 2, i * 0.2 + k * 0.1))} l={L} c={i % 2 ? '#3fae6a' : '#66c95a'} />); })}<LeafP x={0} y={-h} a={0} l={(40 + k * 6) * g} c="#8fdc5a" /></g>
        : <g>{(k === 3 ? [[0, -h - 26, 62], [-46, -h + 6, 46], [46, -h + 4, 48], [4, -h + 2, 52]] : [[0, -h - 60, 66], [-66, -h - 8, 56], [66, -h - 12, 58], [-30, -h - 30, 58], [34, -h - 34, 56], [0, -h + 8, 60]]).map(([cx, cy, r], i) => { const R = r * g; return <g key={i}>{Array.from({length: 7}, (_, j) => { const q = (j / 7) * TAU + i, b = q + TAU / 7, m = (q + b) / 2; return <path key={j} d={`M${cx - R * 0.2} ${cy - R * 0.24}L${cx + Math.cos(q) * R} ${cy + Math.sin(q) * R * 0.92}L${cx + Math.cos(b) * R} ${cy + Math.sin(b) * R * 0.92}Z`} fill={shd(['#3fae6a', '#4fba5f', '#5fc458'][i % 3], 0.5 - 0.2 * Math.cos(m) - 0.24 * Math.sin(m))} stroke={shd('#4fba5f', 0.5 - 0.2 * Math.cos(m) - 0.24 * Math.sin(m))} strokeWidth={0.6} />; })}</g>; })}{(k === 3 ? [[-34, -h - 8], [28, -h - 32], [40, -h + 18]] : [[-60, -h - 2], [-10, -h - 58], [48, -h - 26], [10, -h + 2], [74, -h + 4], [-34, -h - 40]]).map(([x1, y1], i) => <g key={i} transform={`translate(${x1} ${y1}) scale(${ss((g - 0.75) * 4)})`}><path d="M-12 0L-6 -11H6L12 0L6 11H-6Z" fill="#ff7a4a" /><path d="M-12 0L-6 -11H6L0 0Z" fill="#ffb07a" /></g>)}</g>}
    </g>
  );
};
export const F500CoinSprout: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.66) % 1, out = (i: number) => ss((t - 0.82 - (4 - i) * 0.012) / 0.12);
  return (
    <AbsoluteFill style={{background: '#cdbdf5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9e0ff" /><stop offset="0.55" stopColor="#c9b8f7" /><stop offset="1" stopColor="#9a86e0" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#3a2478" stopOpacity="0.5" /><stop offset="1" stopColor="#3a2478" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* segi tiga latar */}
        {Array.from({length: 26}, (_, i) => { const x = (i % 7) * 320 - 60, y = Math.floor(i / 7) * 270 - 40, j = (i * 73) % 90; return <path key={i} d={`M${x} ${y + j}L${x + 330} ${y - 30 + j}L${x + 170} ${y + 270}Z`} fill={i % 2 ? '#fff' : '#7a62cc'} opacity={0.05 + 0.03 * wave(t, 1, i * 0.13)} />; })}
        <path d="M0 830L520 790L1180 812L1920 776V1080H0Z" fill="#8a74d9" /><path d="M0 830L520 790L640 1080H0Z" fill="#9a86e4" /><path d="M1180 812L1920 776V1080H1320Z" fill="#7a63cc" />
        <g transform="translate(-282 -220) scale(1.25)">{[0, 1, 2, 3, 4].map((i) => {
          const x = -330 + i * 205, n = 2 + i * 2, o = out(i), top = Array.from({length: n}, (_, j) => (t - 0.03 - i * 0.05 - j * 0.026) / 0.07), landed = top.filter((q) => q >= 1).length, g = back((t - 0.12 - i * 0.05 - n * 0.026) / 0.17) * (1 - ss((t - 0.76 - (4 - i) * 0.012) / 0.09)), sq = 1 - o;
          return (
            <g key={i}><ellipse cx={P(x, 0, 0)[0] + 34} cy={P(x, 0, 0)[1] + 12} rx={150} ry={40} fill="url(#sh)" opacity={landed ? 1 - o : 0} />
              {top.map((q, j) => { if (q <= 0 || o >= 1) return null; const f = Math.min(1, q), z = j * CH + (1 - f * f) * 420, b = q > 1 && q < 1.6 ? 7 * Math.sin((q - 1) / 0.6 * Math.PI) * (1 - (q - 1) / 0.6) : 0; return <g key={j} opacity={Math.min(1, q * 5)}><Coin x={x + ((j * 37) % 11) - 5} z={(z + b) * sq} s={Math.max(0.001, sq)} rot={j * 0.5 + (1 - f) * 5} tilt={(1 - f) * 0.7} /></g>; })}
              {g > 0 && <Tree x={x} z={n * CH} g={g} k={i} t={t} />}
              {/* kilat bila mendarat */}
              {top.map((q, j) => q > 1 && q < 1.9 && <g key={`p${j}`} opacity={1 - (q - 1) / 0.9}>{[-1, 1].map((d) => <path key={d} d="M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z" fill="#fff6c8" transform={`translate(${P(x, 0, j * CH + 16)[0] + d * (96 + (q - 1) * 34)} ${P(x, 0, j * CH + 16)[1]}) scale(${1.1 - (q - 1) * 0.6})`} />)}</g>)}</g>);
        })}</g>
        {/* anak panah naik melengkung: lipatan kertas */}
        {Array.from({length: 14}, (_, i) => { const p = (i / 14 + t) % 1, x = 120 + ((i * 197) % 1700), y = 980 - p * 900; return <path key={i} transform={`translate(${x + 24 * wave(t, 1, i * 0.21)} ${y}) rotate(${p * 360 + i * 40}) scale(${0.6 + (i % 3) * 0.3})`} d="M0 -15L11 0L0 15L-11 0Z" fill={i % 3 ? '#fff' : '#ffd866'} opacity={0.65 * Math.sin(Math.PI * p)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
