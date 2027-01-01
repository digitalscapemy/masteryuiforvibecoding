// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1230, TW = [[-250, 130, 74, 1], [-150, 200, 84, 0], [-40, 330, 110, 2], [92, 240, 88, 0], [196, 160, 76, 1], [-96, 130, 60, 0], [40, 150, 60, 0]].sort((a, b) => b[1] - a[1]);
/** bagasi terbuka memancar istana hologram: menara cahaya naik turun. */
export const Z0932SuitcaseHologram: React.FC = () => {
  const t = useT();
  const e = 0.62 + 0.38 * (0.5 - 0.5 * Math.cos(TAU * (t + 0.2))), fl = 0.9 + 0.1 * wave(t, 11) * wave(t, 5), by = 650;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#152a2c'], [0.75, '#0f1f22'], [1, '#0a1416']]} /><LG id="wd" s={[[0, '#4a3426'], [1, '#1f140e']]} /><LG id="lt" s={[[0, '#a8683c'], [1, '#6b3c1e']]} /><LG id="ld" s={[[0, '#8a5230'], [1, '#54301a']]} /><LG id="bm" s={[[0, '#8fffd8', 0], [1, '#8fffd8', 0.42]]} /><LG id="tw" s={[[0, '#c9fff0', 0.55], [1, '#3fd6b0', 0.22]]} /><RG id="g" s={[[0, '#b8ffe9', 0.9], [0.4, '#4fe0b8', 0.3], [1, '#4fe0b8', 0]]} /><pattern id="ln" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 1H8" stroke="#dffff4" strokeWidth="1.6" opacity="0.4" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect y={800} width={W} height={280} fill="url(#wd)" />{rg(6, (i) => <path key={i} d={`M0 ${806 + i * i * 9}H${W}`} stroke="#160d08" strokeWidth={4} opacity={0.7} />)}{rg(9, (i) => <path key={i} d={`M${960 + (i - 4) * 230} 800L${960 + (i - 4) * 420} 1080`} stroke="#160d08" strokeWidth={4} opacity={0.5} />)}
        <ellipse cx={X} cy={880} rx={760} ry={130} fill="url(#g)" opacity={0.55 * fl} /><path d={`M${X - 330} 690L${X - 470} 120H${X + 470}L${X + 330} 690Z`} fill="url(#bm)" opacity={0.55 * fl} />
        {/* penutup bagasi belakang */}<path d={`M${X - 350} 690L${X - 384} 500Q${X - 388} 474 ${X - 360} 472H${X + 360}Q${X + 388} 474 ${X + 384} 500L${X + 350} 690Z`} fill="url(#ld)" /><path d={`M${X - 322} 690L${X - 350} 514H${X + 350}L${X + 322} 690Z`} fill="#c9a77c" /><path d={`M${X - 322} 690L${X - 350} 514H${X + 350}L${X + 322} 690Z`} fill="#1f6b5c" opacity={0.55} />{rg(9, (i) => <path key={i} d={`M${X - 340 + i * 85} 514L${X - 313 + i * 78} 690`} stroke="#5fc9ae" strokeWidth={2.5} opacity={0.35} />)}
        <path d={`M${X - 350} 690H${X + 350}L${X + 330} 720H${X - 330}Z`} fill="#eafff8" opacity={0.85 * fl} />
        {/* istana hologram */}<g opacity={fl}>{TW.map(([x, h, w, k], i) => { const hh = h * ss(0.3 + hs(i, 3) * 0.2, 0.9, e) + 30, x0 = X + x - w / 2, y = by + 26 - hh; return <g key={i} stroke="#dffff4" strokeWidth={3} strokeLinejoin="round"><path d={`M${x0} ${by + 30}V${y}H${x0 + w}V${by + 30}Z`} fill="url(#tw)" /><path d={`M${x0} ${by + 30}V${y}H${x0 + w}V${by + 30}Z`} fill="url(#ln)" stroke="none" /><path d={`M${x0 - 8} ${y}v-22h${(w + 16) / 5}v11h${(w + 16) / 5}v-11h${(w + 16) / 5}v11h${(w + 16) / 5}v-11h${(w + 16) / 5}v22Z`} fill="url(#tw)" />{k > 0 && <path d={`M${x0 - 4} ${y - 22}L${x0 + w / 2} ${y - 22 - w * (k === 2 ? 1.35 : 1.15)}L${x0 + w + 4} ${y - 22}Z`} fill="url(#tw)" />}{k > 0 && <path d={`M${x0 + w / 2} ${y - 22 - w * (k === 2 ? 1.35 : 1.15)}v-34q${18 + 8 * wave(t, 4)}-4 34 6q-16 8-34 12`} fill="#dffff4" fillOpacity={0.5} />}{rg(Math.max(1, Math.floor(hh / 74)), (j) => <path key={j} d={`M${x0 + w / 2 - 9} ${y + 52 + j * 62}v-20a9 9 0 0 1 18 0v20Z`} fill="#fff6c9" fillOpacity={0.55 + 0.4 * wave(t, 2, hs(i, j))} />)}</g>; })}
          <path d={`M${X - 300} ${by + 34}V${by - 46}H${X + 260}V${by + 34}Z`} fill="url(#tw)" stroke="#dffff4" strokeWidth={3} />{rg(14, (i) => <rect key={i} x={X - 300 + i * 40} y={by - 66} width={24} height={20} fill="url(#tw)" stroke="#dffff4" strokeWidth={2.5} />)}<path d={`M${X - 72} ${by + 34}v-52a48 48 0 0 1 96 0v52Z`} fill="#eafff8" fillOpacity={0.5} stroke="#dffff4" strokeWidth={4} /><rect x={X - 440} y={by - 540 + 620 * fr(t * 2)} width={880} height={7} fill="#eafff8" opacity={0.45 * Math.sin(Math.PI * fr(t * 2))} /></g>
        {/* bagasi hadapan */}<path d={`M${X - 380} 720H${X + 380}L${X + 404} 880Q${X + 406} 904 ${X + 380} 906H${X - 380}Q${X - 406} 904 ${X - 404} 880Z`} fill="url(#lt)" /><path d={`M${X - 380} 720H${X + 380}l3 20H${X - 383}Z`} fill="#d99a62" />{[-250, 250].map((x) => <g key={x}><path d={`M${X + x - 30} 720h60l4 186h-68Z`} fill="#4a2a16" /><rect x={X + x - 24} y={764} width={48} height={50} rx={7} fill="#e0b65c" /><rect x={X + x - 9} y={776} width={18} height={26} rx={4} fill="#7a5418" /></g>)}<path d={`M${X - 76} 812q0-40 40-40h72q40 0 40 40`} fill="none" stroke="#3a2010" strokeWidth={21} strokeLinecap="round" />{[[-388, 868], [388, 868]].map(([x, y]) => <path key={x} d={`M${X + x - 22} ${y - 20}h44v58h-44Z`} fill="#e0b65c" opacity={0.9} />)}<path d={`M${X - 366} 752H${X + 366}M${X - 380} 884H${X + 380}`} stroke="#f0c79a" strokeWidth={3} strokeDasharray="10 9" opacity={0.6} />
        {rg(36, (i) => { const k = fr(t * (1 + (i % 2)) + hs(i, 21)), x = X + (hs(i, 22) - 0.5) * (560 + 300 * k) + 22 * wave(t, 2, hs(i, 23)); return <circle key={i} cx={x} cy={700 - 560 * k} r={2.5 + 4 * hs(i, 24)} fill="#dffff4" opacity={0.9 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
