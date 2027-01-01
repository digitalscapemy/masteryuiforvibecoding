import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Pastel sains: akar mendatar dengan rambut halus; ion berwarna ditarik sepanjang rambut ke dalam sel. */
const r = mulberry32(22), CY = 520, HR = R(54, (i) => ({x: 70 + i * 21 + r() * 8, s: i % 2 ? 1 : -1, L: 90 + 210 * Math.sin(Math.PI * Math.min(1, (i + 4) / 46)) * (0.7 + r() * 0.5), b: (r() - 0.5) * 120, p: r(), c: Math.floor(r() * 3)}));
const SD = R(60, () => ({x: r() * W, y: r() * H, s: 34 + r() * 70, c: ['#ead9b8', '#d9c6a0', '#c9d4d6', '#f2e6cc'][Math.floor(r() * 4)], a: r() * 6})).filter((s) => Math.abs(s.y - CY) > 130 + (s.x < 1300 ? s.s * 0.7 : 0) || s.x > 1560);
const COL = ['#f2784b', '#3f8fd0', '#8a5fc0'];
export const G0652RootHairZone: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#dcebf0">
      <defs><G id="b" c={['#e9f3f5', '#cfe3ea']} /><G id="rt" c={['#f2dcae', '#fff8e6 1 .35', '#f3dba6 1 .7', '#cfa564']} /><G id="wt" r c={['#8fd0ea .5', '#8fd0ea 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(18, (i) => <ellipse key={i} cx={(i * 411) % W} cy={(i * 233) % H} rx={190} ry={120} fill="url(#wt)" opacity={0.6 + 0.3 * wave(t, 1, i * 0.13)} />)}
      {SD.map((s, i) => { const p = R(8, (k) => [s.x + Math.cos(s.a + k * 0.785) * s.s * (0.85 + 0.2 * ((k * 7 + i) % 5) / 4), s.y + Math.sin(s.a + k * 0.785) * s.s * 0.84 * (0.85 + 0.2 * ((k * 3 + i) % 5) / 4)]); return <g key={i}><path d={pa(p)} fill={s.c} stroke="#a98f66" strokeWidth={4} strokeLinejoin="round" /><path d={`M${p[5]}L${s.x - s.s * 0.1} ${s.y - s.s * 0.1}L${p[7]}M${s.x - s.s * 0.1} ${s.y - s.s * 0.1}L${p[2]}`} stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.6} /></g>; })}
      {/* rambut + selaput */}
      {HR.map((h, i) => { const sw = 9 * wave(t, 1, h.p), y0 = CY + h.s * 88, d = `M${h.x} ${y0}C${h.x + 4} ${y0 + h.s * h.L * 0.35} ${h.x + h.b * 0.5 + sw} ${y0 + h.s * h.L * 0.6} ${h.x + h.b + sw} ${y0 + h.s * h.L}`; return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#7fc4e2" strokeWidth={23} opacity={0.3} /><path d={d} stroke="#cfa564" strokeWidth={12} /><path d={d} stroke="#fff6df" strokeWidth={7.5} /></g>; })}
      {HR.map((h, i) => R(2, (k) => { const u = fr(t * 2 + h.p + k / 2), q = Math.max(0, 1 - u * 1.25), sw = 9 * wave(t, 1, h.p), y0 = CY + h.s * 88, m = 1 - q, X = [h.x, h.x + 4, h.x + h.b * 0.5 + sw, h.x + h.b + sw], Y = [0, 0.35, 0.6, 1].map((v) => y0 + h.s * h.L * v), B = (P: number[]) => m ** 3 * P[0] + 3 * m * m * q * P[1] + 3 * m * q * q * P[2] + q ** 3 * P[3]; const inn = Math.max(0, (u - 0.8) / 0.2), pre = u < 0.12 ? (1 - u / 0.12) * 40 : 0, x = B(X) + (k ? -1 : 1) * pre - inn * 20, y = B(Y) + h.s * pre - h.s * inn * 66, c = COL[(h.c + k) % 3]; return <g key={`${i}${k}`} opacity={Math.min(1, u * 9) * (1 - ss(0.93, 1, u))}><circle cx={x} cy={y} r={8.5} fill={c} /><circle cx={x - 2.5} cy={y - 2.5} r={2.6} fill="#fff" /></g>; }))}
      {/* badan akar */}
      <path d={`M-20 ${CY - 92}H1160C1300 ${CY - 92} 1420 ${CY - 60} 1480 ${CY}C1420 ${CY + 60} 1300 ${CY + 92} 1160 ${CY + 92}H-20Z`} fill="url(#rt)" stroke="#b98a48" strokeWidth={6} />
      <path d={`M1180 ${CY - 100}C1330 ${CY - 100} 1470 ${CY - 62} 1524 ${CY}C1470 ${CY + 62} 1330 ${CY + 100} 1180 ${CY + 100}C1310 ${CY + 62} 1310 ${CY - 62} 1180 ${CY - 100}Z`} fill="#e3b873" opacity={0.75} stroke="#b98a48" strokeWidth={4} />
      {R(4, (j) => R(22, (i) => <rect key={`${j}${i}`} x={10 + i * 52 + (j % 2) * 24} y={CY - 84 + (j > 1 ? j * 30 + 52 : j * 30)} width={48} height={26} rx={10} fill="#ffffff" opacity={0.35 + 0.15 * wave(t, 1, i * 0.1 + j * 0.2)} stroke="#d3ac6a" strokeWidth={2.5} />))}
      {[-14, 2, 18].map((o, i) => <g key={i}><path d={`M-20 ${CY + o}H1180`} stroke={i === 1 ? '#3f8fd0' : '#8fc4e6'} strokeWidth={12} opacity={0.5} /><path d={`M1180 ${CY + o}H-20`} stroke={COL[i]} strokeWidth={9} strokeDasharray="1 47" strokeDashoffset={-t * 48 * (5 + i)} strokeLinecap="round" /><path d={`M1180 ${CY + o}H-20`} stroke="#fff" strokeWidth={4} strokeDasharray="24 72" strokeDashoffset={-t * 96 * (4 + i)} strokeLinecap="round" /></g>)}
      {R(40, (i) => { const u = fr(t + i * 0.381); return <circle key={i} cx={1560 + ((i * 97) % 340) - 50 * u} cy={60 + ((i * 173) % 960) + 14 * wave(t, 1, i * 0.1)} r={7} fill={COL[i % 3]} opacity={0.75 * hp(u)} />; })}
    </Sv>
  );
};
