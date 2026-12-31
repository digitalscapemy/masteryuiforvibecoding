import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Exploded view aksonometrik: perakam jingga terbuka sepanjang paksi, teras memori menyiarkan gelombang. */
const A = 0.5, ax = (d: number, x: number, y: number): [number, number] => [d * Math.cos(A) + x, d * Math.sin(-A) * 0.62 + y];
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const Cyl: React.FC<{d: number; l: number; r: number; g: string; cap: string; rim: string; children?: React.ReactNode; band?: string}> = ({d, l, r, g, cap, rim, children, band}) => {
  const p = ax(d, 0, 0), q = ax(d + l, 0, 0), a = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI, L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = r * 0.42;
  return (
    <g transform={`translate(${p[0]} ${p[1]}) rotate(${a})`}>
      <path d={`M0 ${-r}H${L}A${e} ${r} 0 0 1 ${L} ${r}H0A${e} ${r} 0 0 1 0 ${-r}Z`} fill={`url(#${g})`} />
      {band && [0.16, 0.76].map((k) => <path key={k} d={`M${L * k} ${-r}A${e} ${r} 0 0 0 ${L * k} ${r}H${L * k + 24}A${e} ${r} 0 0 1 ${L * k + 24} ${-r}Z`} fill={band} opacity={0.9} />)}
      <ellipse rx={e} ry={r} fill={cap} stroke={rim} strokeWidth={5} />{children}
    </g>
  );
};
export const Y419BlackBoxRecorder: React.FC = () => {
  const t = (useT() + 0.42) % 1, o = sm((t - 0.05) / 0.25) * (1 - sm((t - 0.72) / 0.24)), g = 0.25 + 0.75 * o;
  const pos = [-330 - 390 * o, -150 - 130 * o, 0 + 70 * o, 215 + 300 * o];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#e9ecef'}}>
      <defs>
        <radialGradient id="bg" cx="0.45" cy="0.4" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#e6eaee" /><stop offset="1" stopColor="#b9c2cb" /></radialGradient>
        <linearGradient id="or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a4a" /><stop offset="0.22" stopColor="#ffc48a" /><stop offset="0.45" stopColor="#fb6f1c" /><stop offset="1" stopColor="#a63a06" /></linearGradient>
        <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d99a6" /><stop offset="0.25" stopColor="#f6f8fa" /><stop offset="0.55" stopColor="#a7b2be" /><stop offset="1" stopColor="#4b5661" /></linearGradient>
        <linearGradient id="fo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cdbb93" /><stop offset="0.3" stopColor="#fff3d2" /><stop offset="1" stopColor="#8f7b51" /></linearGradient>
        <linearGradient id="co" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d6f66" /><stop offset="0.3" stopColor="#5fd8c4" /><stop offset="1" stopColor="#0d3a38" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#3b4650" stopOpacity="0.5" /><stop offset="1" stopColor="#3b4650" stopOpacity="0" /></radialGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#7ff5e0" stopOpacity="0.8" /><stop offset="1" stopColor="#7ff5e0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 20}, (_, i) => <path key={i} d={`M${i * 160 - 700} 1080L${i * 160 + 300} 640`} stroke="#93a0ad" strokeOpacity={0.16} strokeWidth={2} />)}{Array.from({length: 6}, (_, i) => <path key={i} d={`M0 ${660 + i * i * 14 + i * 20}H1920`} stroke="#93a0ad" strokeOpacity={0.16} strokeWidth={2} />)}
      <ellipse cx={960} cy={900} rx={620 + 240 * o} ry={90} fill="url(#sh)" />
      <g transform="translate(930 610)">
        {/* paksi */}
        <path d={`M${ax(-980, 0, 0)}L${ax(1000, 0, 0)}`} stroke="#fb6f1c" strokeWidth={4} strokeDasharray="26 12 6 12" strokeDashoffset={-56 * 4 * t} opacity={0.3 + 0.6 * o} />
        {/* susun dari belakang (kanan) ke depan (kiri) */}
        <Cyl d={pos[3]} l={250} r={178} g="or" cap="#7d2c05" rim="#ffd0a4"><ellipse rx={58} ry={140} fill="#4a1a03" />{Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU; return <circle key={i} cx={66 * Math.cos(a)} cy={159 * Math.sin(a)} r={8} fill="#dfe5ea" stroke="#5a6570" strokeWidth={2} />; })}<g><path d="M120 -178V-214H176V-178Z" fill="url(#st)" /><rect x={112} y={-228} width={72} height={18} rx={8} fill="#5a6570" /></g></Cyl>
        <Cyl d={pos[2]} l={190} r={132} g="fo" cap="#a8935f" rim="#fff3d2"><ellipse rx={40} ry={98} fill="#5d4f30" />{[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${170 * k} -132A55 132 0 0 1 ${170 * k} 132`} stroke="#8f7b51" strokeWidth={4} fill="none" />)}</Cyl>
        {/* teras memori */}
        {(() => { const p = ax(pos[1] + 80, 0, 0); return <g><circle cx={p[0]} cy={p[1]} r={260 + 30 * wave(t, 6)} fill="url(#gl)" opacity={0.85 * o} />
          {[0, 1, 2].map((i) => { const e = (t * 4 + i / 3) % 1; return <ellipse key={i} cx={p[0]} cy={p[1]} rx={(110 + 330 * e) * 0.46} ry={110 + 330 * e} stroke="#17a690" strokeWidth={6 * (1 - e) + 1} fill="none" opacity={(1 - e) * o} transform={`rotate(-17 ${p[0]} ${p[1]})`} />; })}</g>; })()}
        <Cyl d={pos[1]} l={160} r={92} g="co" cap="#0f4a46" rim="#a6fff0"><ellipse rx={26} ry={62} fill="#0a2b2a" />{[-60, -30, 0, 30, 60].map((y, i) => <g key={y}><rect x={52} y={y - 9} width={30} height={18} rx={3} fill="#0a2b2a" /><rect x={90} y={y - 9} width={44} height={18} rx={3} fill="#0a2b2a" /><circle cx={67} cy={y} r={4.5} fill={wave(t, 5 + i, i * 0.27) > 0 ? '#ffe28a' : '#2f8f80'} /><path d={`M96 ${y}H${112 + 14 * wave(t, 4, i * 0.2)}`} stroke="#a6fff0" strokeWidth={5} /></g>)}</Cyl>
        <Cyl d={pos[0]} l={210} r={182} g="or" cap="#fb7a2a" rim="#ffd0a4" band="#fff"><ellipse rx={56} ry={134} fill="url(#or)" stroke="#a63a06" strokeWidth={4} />{Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU + 0.3; return <g key={i} transform={`translate(${66 * Math.cos(a)} ${158 * Math.sin(a)})`}><ellipse rx={6} ry={10} fill="#5a6570" /><ellipse cx={-2} rx={4} ry={7} fill="#eef2f5" /></g>; })}<ellipse rx={20} ry={46} fill="#7d2c05" /><ellipse cx={-3} rx={13} ry={32} fill="#dfe5ea" /></Cyl>
      </g>
      {/* gelombang data terpapar */}
      <g transform="translate(180 170)" opacity={0.25 + 0.75 * g}>
        <rect x={0} y={0} width={620} height={190} rx={20} fill="#fff" stroke="#cbd3db" strokeWidth={4} /><circle cx={34} cy={32} r={9} fill="#fb6f1c" /><rect x={56} y={26} width={120} height={12} rx={6} fill="#a7b2be" />
        {Array.from({length: 46}, (_, i) => { const h = 8 + 54 * Math.abs(wave(t, 2, -i / 23)) * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.7))) * g; return <rect key={i} x={30 + i * 12.3} y={116 - h} width={7} height={h * 2} rx={3.5} fill={i % 11 === 5 ? '#fb6f1c' : '#4b5661'} />; })}
      </g>
    </svg>
  );
};
