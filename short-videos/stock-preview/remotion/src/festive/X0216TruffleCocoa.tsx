import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** bebola coklat truffle | bergolek dalam dulang serbuk koko | dulang logam | atas serong | makro | coklat, emas | atas */
export const X0216TruffleCocoa: React.FC = () => {
  const t = useT();
  const N1 = 7, ys = [560, 690, 840, 980], lane = [0, 1, 2, 3];
  const Ball: React.FC<{x: number; y: number; r: number; a: number; s: number}> = ({x, y, r, a, s}) => <g transform={tr(x, y)}><ellipse cx={r * 0.2} cy={r * 0.86} rx={r * 1.15} ry={r * 0.3} fill="#1a0a05" opacity={0.5} /><circle r={r} fill="url(#tr)" />{rnd(s, 60, 3).map((q, i) => { const la = Math.asin(2 * q[0] - 1), lo = q[1] * TAU + a, z = Math.cos(la) * Math.cos(lo); return z > 0.05 ? <ellipse key={i} cx={Math.cos(la) * Math.sin(lo) * r * 0.95} cy={Math.sin(la) * r * 0.95} rx={(2 + q[2] * r * 0.11) * Math.sqrt(z)} ry={2 + q[2] * r * 0.09} fill={i % 9 === 0 ? '#ffd277' : i % 2 ? '#a86840' : '#3d1a0c'} opacity={i % 9 === 0 ? 0.95 : 0.5} /> : null; })}<ellipse cx={-r * 0.35} cy={-r * 0.45} rx={r * 0.36} ry={r * 0.2} fill="#f2b98a" opacity={0.28} transform={rot(-30, -r * 0.35, -r * 0.45)} /></g>;
  return <Sv bg="#2b130b"><defs><G id="b" v s="0 #4b2416, .36 #2c120a, .44 #6b3a20, 1 #a0633a" /><R id="tr" x={0.35} y={0.28} r={0.8} s="0 #a86840, .45 #6b381d, .85 #33150a, 1 #241008" /><G id="rim" v s="0 #e8ddd3, .5 #8d8079, 1 #4b3f3a" /><R id="g" x={0.5} y={0.1} r={0.6} s="0 #ffb877 .35, 1 #ffb877 0" /></defs>
    <rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="url(#g)" /><rect y={440} width={W} height={28} fill="url(#rim)" /><rect y={468} width={W} height={60} fill="#1f0c06" opacity={0.4} />
    {rnd(5, 320, 4).map((q, i) => { const y = 490 + q[1] * 590; return <ellipse key={i} cx={q[0] * 1920} cy={y} rx={(3 + q[2] * 12) * (y / 700)} ry={(2 + q[3] * 4) * (y / 700)} fill={i % 3 ? '#7c4526' : '#c28455'} opacity={0.5} />; })}
    {lane.map((j) => { const r = 54 + j * 22, d = j % 2 ? -1 : 1, per = 1920 + 4 * r, n = [3, 2, 2, 1][j], tr0 = <g key="t"><path d={`M-20 ${ys[j] + r * 0.72}H1940`} stroke="#5c2f19" strokeWidth={r * 0.55} opacity={0.3} /><path d={`M-20 ${ys[j] + r * 1.0}H1940`} stroke="#cf9462" strokeWidth={r * 0.1} opacity={0.55} /><path d={`M-20 ${ys[j] + r * 0.45}H1940`} stroke="#3d1b0d" strokeWidth={r * 0.08} opacity={0.25} /></g>; const turns = Math.round(per / (TAU * r)); return <g key={j}>{tr0}{N(n).map((i) => { const k = fr(i / n + [0, 0.31, 0.12, 0.6][j] + t), x = -2 * r + (d > 0 ? k : 1 - k) * per; return <g key={i}><Ball x={x} y={ys[j]} r={r} a={d * k * turns * TAU} s={j * 10 + i} />{rnd(i + 50, 12, 3).map((q, m) => { const u = fr(q[0] + t * 6); return <circle key={m} cx={x - d * (r * 0.5 + u * r * 1.6)} cy={ys[j] + r * 0.8 - Math.sin(u * Math.PI) * r * (0.2 + q[1] * 0.7)} r={2 + q[2] * 5} fill="#c28455" opacity={0.7 * (1 - u)} />; })}</g>; })}</g>; })}
  </Sv>;
};
