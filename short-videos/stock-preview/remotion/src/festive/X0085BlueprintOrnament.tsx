import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 560, CY = 590, R = 290, TX = 1120, TY = 400, RT = 180;
export const X0085BlueprintOrnament: React.FC = () => {
  const t = useT();

  const a0 = TAU * t, sw = 360 * t, fl = {fill: 'none', stroke: '#e8f3ff', strokeLinecap: 'round' as const}, arrow = (x: number, y: number, r: number) => <path transform={`translate(${x} ${y}) rotate(${r})`} d="M0 0L-16 6V-6Z" fill="#e8f3ff" />;
  const mer = (cx: number, r: number, i: number) => { const q = (i / 16) * TAU + a0, x = Math.sin(q); return Math.cos(q) > 0 && <path key={i} d={`M${cx} ${CY - r}A${Math.abs(x) * r} ${r} 0 0 ${x > 0 ? 1 : 0} ${cx} ${CY + r}`} {...fl} strokeWidth={1.8} opacity={0.5} />; };
  return (
    <Svg bg="#134a8e">
      <defs><RG id="b" c={['#2468b8', '#15509a .55', '#0c336a']} r={0.8} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(49).map((i) => <path key={i} d={`M${i * 40} 0V${H}`} stroke="#cfe4ff" strokeWidth={i % 5 ? 0.8 : 1.8} opacity={0.16} />)}{seq(28).map((i) => <path key={i} d={`M0 ${i * 40}H${W}`} stroke="#cfe4ff" strokeWidth={i % 5 ? 0.8 : 1.8} opacity={0.16} />)}
      <rect x={28} y={28} width={W - 56} height={H - 56} {...fl} strokeWidth={3} /><path d={`M${W - 560} ${H - 28}V${H - 168}H${W - 28}M${W - 560} ${H - 98}H${W - 28}M${W - 300} ${H - 168}V${H - 28}`} {...fl} strokeWidth={2} />{[[W - 530, H - 134, 190], [W - 530, H - 64, 130], [W - 270, H - 134, 120], [W - 270, H - 64, 200]].map(([x, y, w], i) => <rect key={i} x={x} y={y - 7} width={w * (0.6 + 0.4 * (0.5 + 0.5 * wave(t, 1, i / 4)))} height={12} fill="#e8f3ff" opacity={0.55} />)}
      <path d={`M${CX - R - 130} ${CY}H${CX + R + 90}M${CX} ${CY - R - 220}V${CY + R + 90}`} {...fl} strokeWidth={1.8} strokeDasharray="34 10 6 10" strokeDashoffset={-t * 60 * 6} opacity={0.75} />
      <circle cx={CX} cy={CY} r={R} {...fl} strokeWidth={5} />{seq(16).map((i) => mer(CX, R, i))}{[-0.62, -0.3, 0.3, 0.62].map((v, i) => <path key={i} d={`M${CX - Math.sqrt(1 - v * v) * R} ${CY + v * R}H${CX + Math.sqrt(1 - v * v) * R}`} {...fl} strokeWidth={3} />)}
      {seq(16).map((i) => { const q = (i / 16) * TAU + a0, z = Math.cos(q); return z > 0 && <path key={i} d={star(CX + Math.sin(q) * R * 0.985, CY, 40 * (0.3 + 0.7 * z), 17 * (0.3 + 0.7 * z), 5)} {...fl} strokeWidth={2.4} opacity={0.4 + 0.6 * z} />; })}
      {seq(24).map((i) => { const q = (i / 24) * TAU + a0, z = Math.cos(q), w = Math.sqrt(1 - 0.46 * 0.46) * R; return z > 0 && <g key={i}><circle cx={CX + Math.sin(q) * w} cy={CY - 0.46 * R} r={11 * (0.4 + 0.6 * z)} {...fl} strokeWidth={2} /><circle cx={CX + Math.sin(q) * w} cy={CY + 0.46 * R} r={11 * (0.4 + 0.6 * z)} {...fl} strokeWidth={2} /></g>; })}
      <path d={`M${CX - 48} ${CY - R + 6}V${CY - R - 46}H${CX + 48}V${CY - R + 6}M${CX - 48} ${CY - R - 32}H${CX + 48}`} {...fl} strokeWidth={4} />{seq(7).map((i) => <path key={i} d={`M${CX - 40 + i * 13.4} ${CY - R - 30}V${CY - R + 2}`} {...fl} strokeWidth={1.6} />)}<circle cx={CX} cy={CY - R - 74} r={26} {...fl} strokeWidth={4} /><circle cx={CX} cy={CY - R - 74} r={17} {...fl} strokeWidth={2} />
      <path d={`M${CX - R} ${CY + R + 30}V${CY + R + 100}M${CX + R} ${CY + R + 30}V${CY + R + 100}M${CX - R} ${CY + R + 76}H${CX + R}`} {...fl} strokeWidth={2.4} />{arrow(CX - R, CY + R + 76, 180)}{arrow(CX + R, CY + R + 76, 0)}<path d={`M${CX - R - 30} ${CY - R}H${CX - R - 110}M${CX - R - 30} ${CY + R}H${CX - R - 110}M${CX - R - 84} ${CY - R}V${CY + R}`} {...fl} strokeWidth={2.4} />{arrow(CX - R - 84, CY - R, -90)}{arrow(CX - R - 84, CY + R, 90)}
      <g><circle cx={TX} cy={TY} r={RT} {...fl} strokeWidth={4.5} />{[0.78, 0.5, 0.17].map((v, i) => <circle key={i} cx={TX} cy={TY} r={RT * v} {...fl} strokeWidth={2.4} strokeDasharray={i === 1 ? '12 9' : undefined} />)}<g transform={`rotate(${sw} ${TX} ${TY})`}>{seq(16).map((i) => <path key={i} transform={`rotate(${i * 22.5} ${TX} ${TY})`} d={`M${TX} ${TY - RT * 0.5}V${TY - RT}`} {...fl} strokeWidth={1.8} opacity={0.7} />)}{seq(8).map((i) => <circle key={i} cx={TX + Math.cos(i * TAU / 8) * RT * 0.64} cy={TY + Math.sin(i * TAU / 8) * RT * 0.64} r={10} {...fl} strokeWidth={2} />)}<path d={`M${TX} ${TY}H${TX + RT + 60}`} {...fl} strokeWidth={2.6} /><circle cx={TX + RT + 60} cy={TY} r={9} fill="#ffd76a" /></g><path d={`M${TX - RT - 70} ${TY}H${TX + RT + 70}M${TX} ${TY - RT - 70}V${TY + RT + 70}`} {...fl} strokeWidth={1.6} strokeDasharray="26 9 5 9" opacity={0.7} /></g>
      <path d={`M${CX + 50} ${CY - R - 20}C760 200 860 210 ${TX - RT - 20} ${TY - 40}`} {...fl} strokeWidth={2} strokeDasharray="9 11" strokeDashoffset={-t * 200} opacity={0.7} />
      {(() => { const q = TAU * t, x = CX + Math.cos(q) * R, y = CY + Math.sin(q) * R; return <g><path d={`M${CX} ${CY}L${x} ${y}`} stroke="#ffd76a" strokeWidth={3} /><circle cx={x} cy={y} r={10} fill="#ffd76a" /><path d={`M${CX + 90} ${CY}A90 90 0 ${t > 0.5 ? 1 : 0} 1 ${CX + Math.cos(q) * 90} ${CY + Math.sin(q) * 90}`} stroke="#ffd76a" strokeWidth={2.5} fill="none" opacity={Math.min(1, t * 20, (1 - t) * 20)} /><circle cx={CX} cy={CY} r={6} fill="#ffd76a" /></g>; })()}
    </Svg>
  );
};
