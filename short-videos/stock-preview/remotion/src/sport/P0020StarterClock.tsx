import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Jam pemula art deco tanpa angka: jarum berputar, bandul bola golf berayun, sinar emas. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
const CX = 1240, CY = 400, GD = '#e4bd6a';
const fan = (x: number, y: number, r: number) => A(5, (i) => `M${x - r + i * r * 0.18} ${y}A${r * (1 - i * 0.18)} ${r * (1 - i * 0.18)} 0 0 1 ${x + r - i * r * 0.18} ${y}`).join('');

export const P0020StarterClock: React.FC = () => {
  const t = useT();
  const sw = 20 * Math.cos(TAU * 5 * t);
  return (
    <AbsoluteFill style={{background: '#0c3328'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="gd" x={0.6} c={['#fff3c4', '#e9c06a', '#a8762b', '#f3d58e']} /><LG id="bg" c={['#0f4535', '#08251e']} /><RG id="fc" c={['#fffbee', '#f6e7c3', '#dcc18a']} /><linearGradient id="sh" x1="0" x2="1" y1="0" y2="0.4" gradientTransform={`translate(${fr(t) * 3 - 1.5} 0)`}><stop offset="0.35" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.65" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{A(7, (j) => A(14, (i) => <path key={`${i}-${j}`} d={fan(i * 150 + (j % 2) * 75 - 20, 1110 - j * 150 + 60, 75)} stroke={GD} strokeWidth={2} fill="none" opacity={0.1 + 0.07 * wave(t, 1, (i + j) * 0.1)} />))}
        {A(25, (i) => { const a = Math.PI + (i / 24) * Math.PI, r1 = 330, r2 = 560 + (i % 2 ? 0 : 90); return <path key={i} d={`M${CX + Math.cos(a) * r1} ${CY + Math.sin(a) * r1}L${CX + Math.cos(a) * r2} ${CY + Math.sin(a) * r2}`} stroke="url(#gd)" strokeWidth={i % 2 ? 4 : 11} opacity={0.45 + 0.4 * wave(t, 2, i / 24)} />; })}
        <path d="M980 430H1500V960H980Z" fill="#06201a" /><path d="M1000 430H1480V950H1000Z" fill="#124a39" stroke="url(#gd)" strokeWidth={8} /><path d="M1060 480H1420V900H1060Z" fill="#051813" stroke="url(#gd)" strokeWidth={5} /><path d="M930 960H1550V1000H930ZM890 1000H1590V1046H890Z" fill="#0f3d30" stroke="url(#gd)" strokeWidth={6} />{[1010, 1450].map((x) => <g key={x}>{[0, 8, 16].map((d) => <path key={d} d={`M${x + d} 690V940`} stroke={GD} strokeWidth={4} />)}</g>)}
        <g transform={`rotate(${sw} ${CX} 430)`}><path d={`M${CX} 430V790`} stroke={GD} strokeWidth={10} /><path d={`M${CX - 22} 700L${CX} 672L${CX + 22} 700L${CX} 728Z`} fill="url(#gd)" /><circle cx={CX} cy={800} r={62} fill="url(#gd)" /><Ball x={CX} y={800} r={50} a={0.6} n={130} c={['#fffdf2', '#f6ecd2', '#c9b68a', '#8a7344']} /></g>
        <circle cx={CX} cy={CY} r={262} fill="#06201a" /><circle cx={CX} cy={CY} r={250} fill="url(#gd)" /><circle cx={CX} cy={CY} r={224} fill="#0c3328" /><circle cx={CX} cy={CY} r={208} fill="url(#fc)" />{A(12, (i) => <g key={i} transform={`rotate(${i * 30} ${CX} ${CY})`}><path d={i % 3 ? `M${CX - 5} ${CY - 194}H${CX + 5}V${CY - 160}H${CX - 5}Z` : `M${CX} ${CY - 200}L${CX + 15} ${CY - 172}L${CX} ${CY - 130}L${CX - 15} ${CY - 172}Z`} fill="#0c3328" /></g>)}{A(60, (i) => <circle key={i} cx={CX + Math.cos((i / 60) * TAU) * 237} cy={CY + Math.sin((i / 60) * TAU) * 237} r={4} fill="#0c3328" />)}<g transform={`translate(${CX} ${CY})`}>{A(16, (i) => <path key={i} d="M0 -30L9 -96L0 -112L-9 -96Z" fill="#dcb86f" opacity={0.55} transform={`rotate(${i * 22.5})`} />)}</g>
        <g transform={`rotate(${300 + t * 360} ${CX} ${CY})`}><path d={`M${CX - 7} ${CY + 30}L${CX - 11} ${CY - 90}L${CX} ${CY - 130}L${CX + 11} ${CY - 90}L${CX + 7} ${CY + 30}Z`} fill="#0c3328" /></g><g transform={`rotate(${t * 360 * 4} ${CX} ${CY})`}><path d={`M${CX - 5} ${CY + 40}L${CX - 7} ${CY - 140}L${CX} ${CY - 186}L${CX + 7} ${CY - 140}L${CX + 5} ${CY + 40}Z`} fill="#a8762b" /></g><circle cx={CX} cy={CY} r={17} fill="url(#gd)" stroke="#0c3328" strokeWidth={4} /><circle cx={CX} cy={CY} r={250} fill="url(#sh)" />
        <path d="M0 900Q440 860 880 900V1080H0Z" fill="#1c6a4c" /><path d="M0 900Q440 860 880 900" stroke="url(#gd)" strokeWidth={6} fill="none" />{A(6, (i) => <path key={i} d={`M0 ${924 + i * 26}Q440 ${884 + i * 28} 880 ${924 + i * 26}`} stroke={GD} strokeWidth={2} fill="none" opacity={0.3} />)}<path d="M414 756H506L472 796L464 896H456L448 796Z" fill="url(#gd)" /><Ball x={460} y={692} r={68} a={0.3} c={['#fffdf2', '#f6ecd2', '#c9b68a', '#6b6a44']} />
        {[[200, 912], [740, 912]].map(([x, y]) => <g key={x}><path d={`M${x - 34} ${y}V${y - 40}A34 34 0 0 1 ${x + 34} ${y - 40}V${y}Z`} fill="url(#gd)" /><path d={`M${x - 20} ${y}V${y - 38}A20 20 0 0 1 ${x + 20} ${y - 38}V${y}Z`} fill="#0c3328" /></g>)}<path d="M28 28H1892V1052H28Z" fill="none" stroke="url(#gd)" strokeWidth={5} /><path d="M46 46H1874V1034H46Z" fill="none" stroke={GD} strokeWidth={2} />
      </svg>
    </AbsoluteFill>
  );
};
