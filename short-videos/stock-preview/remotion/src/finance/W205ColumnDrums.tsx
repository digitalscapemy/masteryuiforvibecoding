import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tiang marmar low-poly: dram batu tergelincir keluar, melayang senget dan bersusun semula. */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`;
const SH = [70, 72, 118], LT = [255, 244, 226];
const SKY = (() => {
  const r = mulberry32(21), C = 13, R = 8, p: number[][] = [];
  for (let j = 0; j <= R; j++) for (let i = 0; i <= C; i++) p.push([i * 160 - 80 + (r() - 0.5) * 90, j * 128 - 60 + (r() - 0.5) * 70]);
  const o: {d: string; y: number; n: number; x: number}[] = [];
  for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) { const a = p[j * (C + 1) + i], b = p[j * (C + 1) + i + 1], c = p[(j + 1) * (C + 1) + i], d = p[(j + 1) * (C + 1) + i + 1]; for (const q of [[a, b, c], [b, d, c]]) o.push({d: 'M' + q.map((v) => v.map((z) => z.toFixed(0)).join(' ')).join('L') + 'Z', y: (q[0][1] + q[1][1] + q[2][1]) / 3240, x: q[0][0], n: r()}); }
  return o;
})();
const F = 7;
const Drum: React.FC<{w: number; h: number; seed: number}> = ({w, h, seed}) => {
  const r = mulberry32(seed), e = 0.16, X = Array.from({length: F + 1}, (_, i) => -Math.cos((i / F) * Math.PI) * w), Y = Array.from({length: F + 1}, (_, i) => Math.sin((i / F) * Math.PI) * w * e);
  return <g>
    <path d={'M' + X.map((x, i) => `${x} ${-h + Y[i]}`).join('L') + 'L' + X.map((x, i) => `${x} ${-h - Y[i]}`).reverse().join('L') + 'Z'} fill={mix(SH, LT, 0.98)} />
    {Array.from({length: F}, (_, i) => { const u = [0.35, 0.72, 1, 0.86, 0.6, 0.34, 0.14][i], m = 0.35 + r() * 0.3, mx = X[i] + (X[i + 1] - X[i]) * m, my = -h * (0.3 + r() * 0.4);
      const A = `${X[i]} ${Y[i]}`, B = `${X[i + 1]} ${Y[i + 1]}`, C = `${X[i + 1]} ${-h + Y[i + 1]}`, D = `${X[i]} ${-h + Y[i]}`, M = `${mx} ${my + Y[i]}`;
      return [[A, B], [B, C], [C, D], [D, A]].map(([p, q], k) => <path key={i + '-' + k} d={`M${p}L${q}L${M}Z`} fill={mix(SH, LT, Math.max(0, Math.min(1, u + [-0.09, -0.03, 0.07, 0.02][k])))} stroke={mix(SH, LT, u)} strokeWidth={0.8} />); })}
  </g>;
};

export const W205ColumnDrums: React.FC = () => {
  const t = useT();
  const Column = ({x, n, w, amp, ph, seed}: {x: number; n: number; w: number; amp: number; ph: number; seed: number}) => {
    const h = 92;
    return <g transform={`translate(${x} 900)`}>
      <ellipse cx={60} cy={26} rx={w * 1.9} ry={34} fill="#3a2f63" opacity={0.35} />
      <path d={`M${-w * 1.4} 24L${-w * 1.4} -10L${w * 1.4} -10L${w * 1.4} 24Z`} fill={mix(SH, LT, 0.62)} /><path d={`M${-w * 1.4} 24L${-w * 1.4} -10L${w * 0.2} 24Z`} fill={mix(SH, LT, 0.85)} /><path d={`M${-w * 1.4} -10L${-w * 1.1} -30H${w * 1.1}L${w * 1.4} -10Z`} fill={mix(SH, LT, 0.97)} />
      {Array.from({length: n}, (_, i) => {
        const f = i / n, u = ss(0.1 + (n - i) * 0.022 + ph, 0.36 + (n - i) * 0.02 + ph, t) - ss(0.62 + i * 0.022 + ph, 0.84 + i * 0.014 + ph, t), dir = i % 2 ? 1 : -1, k = amp * f * u;
        return <g key={i} transform={`translate(${dir * k * 170 + wave(t, 2, i * 0.13) * 5 * u} ${-24 - i * h - k * (i * 16)}) rotate(${dir * k * 17})`}><Drum w={w * (1 - f * 0.12)} h={h - 3} seed={seed + i} /></g>;
      })}
      {(() => { const u = ss(0.1 + ph, 0.34 + ph, t) - ss(0.8 + ph, 0.96, t); return <g transform={`translate(${amp * u * 60} ${-24 - n * h - amp * u * (n * 22)}) rotate(${amp * u * -13})`}><path d={`M${-w * 0.9} 0L${-w * 1.35} -44H${w * 1.35}L${w * 0.9} 0Z`} fill={mix(SH, LT, 0.7)} /><path d={`M${-w * 0.9} 0L${-w * 1.35} -44H${-w * 0.2}Z`} fill={mix(SH, LT, 0.95)} /><path d={`M${w * 0.9} 0L${w * 1.35} -44H${w * 0.4}Z`} fill={mix(SH, LT, 0.35)} /><rect x={-w * 1.5} y={-76} width={w * 3} height={34} fill={mix(SH, LT, 0.82)} /><path d={`M${w * 0.5} -76H${w * 1.5}V-42Z`} fill={mix(SH, LT, 0.5)} /></g>; })()}
    </g>;
  };
  return (
    <AbsoluteFill style={{background: '#8cc4d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        {SKY.map((s, i) => <path key={i} d={s.d} fill={mix([96, 158, 196], [255, 214, 186], Math.max(0, Math.min(1, s.y * 1.05 + (s.n - 0.5) * 0.13 + 0.03 * wave(t, 1, s.x / 1900))))} stroke="none" />)}
        <path d="M0 800L210 700L420 780L640 690L900 800L1190 720L1430 790L1680 690L1920 770V930H0Z" fill="#b98a92" /><path d="M210 700L420 780L250 860ZM640 690L900 800L620 860ZM1190 720L1430 790L1200 860ZM1680 690L1920 770L1700 860Z" fill="#94688a" />
        <path d="M0 860L500 838L1100 850L1920 832V1080H0Z" fill="#d98a63" /><path d="M0 860L500 838L380 1080H0ZM1100 850L1920 832V960L1300 1080Z" fill="#c06f55" /><path d="M500 838L1100 850L900 980Z" fill="#eaa277" />
        <Column x={1010} n={3} w={62} amp={0} ph={0} seed={90} />
        <Column x={300} n={5} w={76} amp={0.35} ph={0.05} seed={50} />
        <Column x={650} n={8} w={92} amp={1} ph={0} seed={70} />
        {Array.from({length: 12}, (_, i) => { const r = mulberry32(i + 300), x = 120 + r() * 1150, y = 950 + r() * 90, s = 14 + r() * 34; return <g key={i} transform={`translate(${x} ${y})`}><path d={`M${-s} 0L${-s * 0.5} ${-s * 0.8}L${s * 0.5} ${-s}L${s} ${-s * 0.1}L${s * 0.3} ${s * 0.3}Z`} fill={mix(SH, LT, 0.85)} /><path d={`M${s * 0.5} ${-s}L${s} ${-s * 0.1}L${s * 0.3} ${s * 0.3}L0 ${-s * 0.2}Z`} fill={mix(SH, LT, 0.42)} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
