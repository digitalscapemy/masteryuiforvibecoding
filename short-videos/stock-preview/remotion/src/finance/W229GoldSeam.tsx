import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tiang porselin pecah dicantum emas cair: jalur emas mengalir naik sepanjang retak sambil bahagian merapat. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const J = (seed: number, y: number, amp: number) => { const r = mulberry32(seed); return seq(13).map((i) => [1100 + i * 43.4, y + (r() - 0.5) * amp + (i - 6) * amp * 0.12] as [number, number]); };
const CK = [J(4, 830, 110), J(9, 560, 150), J(15, 300, 120)];
const BRN = CK.map((c, i) => { const r = mulberry32(i + 30), a = c[4 + i], o = [[a[0], a[1]]]; let [x, y] = a; for (let k = 0; k < 6; k++) { x += (r() - 0.35) * 60; y += 26 + r() * 22; o.push([x, y]); } return o; });
const FL = [16, 74, 142, 216, 290, 364, 430, 488];
const DU = many(6, 46, (r) => ({x: 700 + r() * 1200, y: r() * H, s: 1 + r() * 3, p: r()}));

export const W229GoldSeam: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const g = ss(0.08, 0.5, t) * (1 - ss(0.88, 0.99, t)), gap = 26 * (1 - ss(0.02, 0.3, t) + ss(0.86, 1, t));
  const parts: [number[][] | null, number[][] | null, number][] = [[null, CK[2], 3], [CK[2], CK[1], 2], [CK[1], CK[0], 1], [CK[0], null, 0]];
  const lin = (p: number[][]) => p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L');
  return (
    <AbsoluteFill style={{background: '#14130f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('co', 0, '#8a8272', '#fffdf5 .28', '#e9e2d0 .55', '#7d7463 .88', '#4c463a')}{L('au', 2, '#fff0a8', '#e0a02a .4', '#fff6cf .55', '#b8781a')}{G('bg', '#4a4436', '#201d17 .55', '#14130f')}{L('cp', 1, '#fffdf5', '#c9c0ab')}{G('gw', '#ffc94d 0 .5', '#ffc94d 1 0')}
          {parts.map(([u, d, k]) => <clipPath key={k} id={`p${k}`}><path d={`M${u ? lin(u) : '900 -200L1800 -200'}L${d ? lin([...d].reverse()) : '1800 1300L900 1300'}Z`} /></clipPath>)}
        </defs>
        <rect width={W} height={H} fill="#14130f" /><circle cx={1360} cy={520} r={1100} fill="url(#bg)" />
        {DU.map((d, i) => <circle key={i} cx={d.x + wave(t, 1, d.p) * 24} cy={d.y + wave(t, 1, d.p + 0.3) * 30} r={d.s} fill="#ffe3a0" opacity={0.2 + 0.2 * wave(t, 2, d.p)} />)}
        <ellipse cx={1360} cy={560} rx={620} ry={620} fill="url(#gw)" opacity={g * 0.6} />
        {parts.map(([u, d, k]) => <g key={k} transform={`translate(${gap * [0, 0.5, -0.4, 0.7][k]} ${-gap * k * 0.75}) rotate(${gap * [0, 0.05, -0.06, 0.05][k]} 1360 560)`}><g clipPath={`url(#p${k})`}>
          <rect x={1100} y={-60} width={520} height={1200} fill="url(#co)" />{FL.map((x, i) => <g key={x}><rect x={1100 + x} y={k === 3 ? 90 : -60} width={26 - Math.abs(i - 3.5) * 3} height={1200} fill="#5a5344" opacity={0.42} /><rect x={1100 + x + 24 - Math.abs(i - 3.5) * 3} y={k === 3 ? 90 : -60} width={5} height={1200} fill="#fff" opacity={0.5} /></g>)}
          {k === 3 && <><rect x={1060} y={-40} width={600} height={62} fill="url(#cp)" /><path d="M1090 22H1630L1608 92H1112Z" fill="url(#co)" /><rect x={1090} y={22} width={540} height={10} fill="#8a8272" opacity={0.6} /></>}
        </g>{u && <path d={`M${lin(u)}`} stroke="#fffdf5" strokeWidth={4} fill="none" opacity={gap / 30} />}{d && <path d={`M${lin(d)}`} stroke="#3a3428" strokeWidth={6} fill="none" opacity={gap / 30} />}</g>)}
        {CK.map((c, i) => { const p = ss(i * 0.16, i * 0.16 + 0.62, g), D = {pathLength: 1, strokeDasharray: '1 1.01', strokeDashoffset: 1 - p}, q = c[Math.min(12, Math.floor(p * 12))]; return p > 0.003 ? <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d={`M${lin(c)}`} {...D} stroke="#ffc94d" strokeWidth={44} opacity={0.16} /><path d={`M${lin(c)}`} {...D} stroke="#7a4c0c" strokeWidth={19} /><path d={`M${lin(c)}`} {...D} stroke="url(#au)" strokeWidth={14} /><path d={`M${lin(c)}`} {...D} stroke="#fff9dc" strokeWidth={3.5} transform="translate(-1 -3)" />
          <path d={`M${lin(BRN[i])}`} pathLength={1} strokeDasharray="1 1.01" strokeDashoffset={1 - ss(0.4, 1, p)} stroke="#7a4c0c" strokeWidth={11} opacity={p > 0.42 ? 1 : 0} /><path d={`M${lin(BRN[i])}`} pathLength={1} strokeDasharray="1 1.01" strokeDashoffset={1 - ss(0.4, 1, p)} stroke="url(#au)" strokeWidth={8} opacity={p > 0.42 ? 1 : 0} />
          {p < 0.98 && <><circle cx={q[0]} cy={q[1]} r={70} fill="url(#gw)" /><circle cx={q[0]} cy={q[1]} r={12} fill="#fffbe6" /></>}</g> : null; })}
        {(() => { const u = ss(0.52, 0.78, t); return u > 0 && u < 1 ? CK.map((c, i) => { const k = u * 12, a = Math.floor(k), b = Math.min(12, a + 1), x = c[a][0] + (c[b][0] - c[a][0]) * (k - a), y = c[a][1] + (c[b][1] - c[a][1]) * (k - a); return <path key={i} transform={`translate(${x} ${y}) scale(${Math.sin(u * Math.PI) * 1.4})`} d="M0 -44L5 -5L44 0L5 5L0 44L-5 5L-44 0L-5 -5Z" fill="#fff" />; }) : null; })()}
      </svg>
    </AbsoluteFill>
  );
};
