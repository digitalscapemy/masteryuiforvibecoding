import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bauhaus: deretan rumah memanjang dan menyusut sehingga bumbungnya membentuk carta jatuh dengan garis merah. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const N = 9, X0 = 90, BW = 172, B = 940, NV = '#1c2c5b', RD = '#e0402f', CR = '#f5ead6', YL = '#f2b632', SK = '#8fb3cf';
const HI = [470, 520, 610, 560, 660, 590, 640, 540, 600], LO = [700, 640, 660, 520, 450, 360, 290, 210, 150];
const CC = [[NV, RD], [RD, NV], [YL, NV], [SK, RD], [NV, YL], [RD, NV], [SK, NV], [YL, RD], [NV, RD]];
const SP = many(3, 420, (r) => ({x: r() * W, y: r() * H, s: 0.8 + r() * 1.8}));

export const W259RooflineChart: React.FC = () => {
  const t = useT();
  const k = (i: number) => ss(0.06 + i * 0.025, 0.36 + i * 0.025, t) - ss(0.66 + (N - i) * 0.012, 0.9 + (N - i) * 0.01, t), h = seq(N).map((i) => (HI[i] * 0.62 + (LO[i] - HI[i] * 0.62) * k(i)) * 0.88), top = h.map((v, i) => [X0 + i * (BW + 22) + BW / 2, B - v - 86]), g = ss(0.3, 0.46, t) - ss(0.68, 0.78, t);
  return (
    <AbsoluteFill style={{background: '#f5ead6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={CR} /><circle cx={1500} cy={300} r={210} fill={YL} /><path d="M1500 90A210 210 0 0 1 1500 510Z" fill={RD} /><circle cx={1500} cy={300} r={84} fill={CR} />{seq(6).map((i) => <rect key={i} x={1230 - i * 26} y={90} width={10} height={150 + 60 * wave(t, 1, i * 0.12)} fill={NV} />)}
        {seq(8).map((i) => <path key={i} d={`M0 ${220 + i * 90}H1920`} stroke={NV} strokeWidth={2.5} opacity={0.14} />)}
        <rect y={B} width={W} height={150} fill={NV} /><rect y={B + 24} width={W} height={12} fill={RD} />{seq(12).map((i) => <circle key={i} cx={80 + i * 160} cy={B + 88} r={18} fill={i % 3 === 0 ? YL : i % 3 === 1 ? RD : SK} />)}
        {h.map((v, i) => { const x = X0 + i * (BW + 22), y = B - v, [a, b] = CC[i], fl = Math.max(1, Math.floor(v / 88)); return <g key={i}><rect x={x} y={y} width={BW} height={v} fill={a} /><rect x={x + BW * 0.62} y={y} width={BW * 0.38} height={v} fill="#000" opacity={0.14} />
          {i % 3 === 0 ? <path d={`M${x} ${y}L${x + BW / 2} ${y - 86}L${x + BW} ${y}Z`} fill={b} /> : i % 3 === 1 ? <path d={`M${x} ${y}A${BW / 2} 86 0 0 1 ${x + BW} ${y}Z`} fill={b} /> : <path d={`M${x} ${y}V${y - 86}L${x + BW} ${y}Z`} fill={b} />}
          {seq(fl).map((q) => { const wy = y + 20 + q * 88; return wy + 60 < B - 70 ? [0, 1].map((p) => <g key={`${q}-${p}`}><rect x={x + 24 + p * 72} y={wy} width={50} height={54} fill={(q + p + i) % 4 ? CR : YL} /><path d={`M${x + 49 + p * 72} ${wy}v54M${x + 24 + p * 72} ${wy + 27}h50`} stroke={a} strokeWidth={5} /></g>) : null; })}<rect x={x + BW / 2 - 24} y={B - 64} width={48} height={64} fill={b} /><circle cx={x + BW / 2 + 12} cy={B - 32} r={5} fill={CR} /></g>; })}
        <g opacity={g}><path d={pth(top, false)} pathLength={1} strokeDasharray="1 1.01" strokeDashoffset={1 - ss(0.28, 0.5, t)} stroke={CR} strokeWidth={30} fill="none" strokeLinejoin="round" /><path d={pth(top, false)} pathLength={1} strokeDasharray="1 1.01" strokeDashoffset={1 - ss(0.28, 0.5, t)} stroke={RD} strokeWidth={17} fill="none" strokeLinejoin="round" />{top.map((p, i) => { const s = ss(0.28 + i * 0.022, 0.32 + i * 0.022, t); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${s})`}><circle r={21} fill={CR} /><circle r={14} fill={NV} /></g>; })}</g>
        {SP.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={i % 2 ? '#fff' : '#2a2018'} opacity={0.2} />)}
      </svg>
    </AbsoluteFill>
  );
};
