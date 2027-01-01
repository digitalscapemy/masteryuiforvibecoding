import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Produk makmal: gelendong tali berputar dalam tangki akrilik; bulu kelp memanjang dan berayun. */
const r = mulberry32(27), KP = R(300, () => ({a: r() * TAU, v: r(), h: 0.5 + r() * 0.7, p: r()})), CX = 1240, CY = 560, RR = 150, HH = 430;
export const G0727KelpSpool: React.FC = () => {
  const t = useT();
  const g = 0.72 + 0.28 * (0.5 - 0.5 * Math.cos(TAU * t)), rot = TAU * t;
  const Fr2 = KP.map((k, i) => { const a = k.a + rot, z = Math.sin(a), x = CX + Math.cos(a) * RR, y = CY - HH / 2 + 24 + k.v * (HH - 48) + z * 20, L = 62 * k.h * g, dx = Math.cos(a) * L, sw = 8 * Math.sin(TAU * (t * 2 + k.p)); return {z, el: <path key={i} d={`M${x} ${y}q${dx * 0.5 + sw * 0.3} ${z * 9 + 7} ${dx * 1.02 + sw} ${z * 16 + 21 * k.h}q${-dx * 0.3} ${2} ${-dx * 1.02 - sw} ${-z * 16 - 21 * k.h + 9}z`} fill={`hsl(${40 + k.p * 12} 72% ${mix(26, 52, (z + 1) / 2)}%)`} />}; }).sort((a, b) => a.z - b.z);
  return (
    <Sv bg="#eef3f4">
      <defs><G id="b" c={['#fbfdfd', '#e6eef0 1 .7', '#c6d4d8']} /><G id="wa" h c={['#a9dbe6 .8', '#dff4f8 .55 .3', '#bfe6ee .5 .7', '#7fc0d0 .85']} /><G id="sp" h c={['#8a8f96', '#ffffff 1 .35', '#c9d0d6 1 .7', '#7f878f']} /><G id="st" h c={['#8a6a2c', '#f2d78c 1 .35', '#d9b45c 1 .65', '#7a5a22']} /><G id="lt" r c={['#fff3c0 .8', '#fff3c0 0']} /><G id="sh" r c={['#4f6a74 .45', '#4f6a74 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><path d="M0 890H1920" stroke="#d3dfe3" strokeWidth={4} />{R(4, (i) => <g key={i}><rect x={110 + i * 190} y={150} width={150} height={330} rx={20} fill="#fff" opacity={0.7} /><rect x={134 + i * 190} y={400 - i * 30} width={102} height={56 + i * 30} rx={9} fill={['#e9d28c', '#d9b45c', '#b8903c', '#8f6f2c'][i]} opacity={0.35} /></g>)}
      <ellipse cx={CX} cy={955} rx={420} ry={44} fill="url(#sh)" /><ellipse cx={CX} cy={430} rx={560} ry={420} fill="url(#lt)" opacity={0.7} />
      {/* tangki belakang */}
      <ellipse cx={CX} cy={220} rx={300} ry={52} fill="#dff4f8" stroke="#9fbac2" strokeWidth={5} /><path d={`M${CX - 300} 270V900A300 52 0 0 0 ${CX + 300} 900V270Z`} fill="url(#wa)" />
      {/* aci + motor */}
      <rect x={CX - 9} y={150} width={18} height={230} fill="url(#sp)" /><rect x={CX - 88} y={96} width={176} height={74} rx={22} fill="#2f3e46" /><rect x={CX - 88} y={96} width={176} height={24} rx={12} fill="#4f636d" /><circle cx={CX - 50} cy={140} r={8} fill={Math.floor(t * 10) % 2 ? '#7fffb0' : '#2f9a5c'} /><path d={`M${CX - 320} 176H${CX + 320}`} stroke="#2f3e46" strokeWidth={15} strokeLinecap="round" />
      {Fr2.filter((f) => f.z < 0).map((f) => f.el)}
      {/* gelendong */}
      <path d={`M${CX - RR} ${CY - HH / 2}V${CY + HH / 2}A${RR} 26 0 0 0 ${CX + RR} ${CY + HH / 2}V${CY - HH / 2}Z`} fill="url(#st)" />{R(36, (i) => <path key={i} d={`M${CX - RR} ${CY - HH / 2 + 6 + i * 12}A${RR} 26 0 0 0 ${CX + RR} ${CY - HH / 2 + 12 + i * 12}`} stroke={i % 2 ? '#8a6a2c' : '#fff0c0'} strokeWidth={3} fill="none" opacity={0.7} strokeDasharray="17 9" strokeDashoffset={-t * 26 * 18} />)}
      {[CY - HH / 2 - 4, CY + HH / 2 + 16].map((y, i) => <g key={i}><path d={`M${CX - RR - 40} ${y}V${y + 17}A${RR + 40} 34 0 0 0 ${CX + RR + 40} ${y + 17}V${y}Z`} fill="url(#sp)" />{i === 0 && <ellipse cx={CX} cy={y} rx={RR + 40} ry={34} fill="#f6f9fa" stroke="#aebcc4" strokeWidth={3} />}{i === 0 && R(5, (k) => { const a = rot + k * 1.257; return <ellipse key={k} cx={CX + Math.cos(a) * 130} cy={y + Math.sin(a) * 22} rx={21} ry={6} fill="#9fb0b9" />; })}{i === 0 && <rect x={CX - 11} y={y - 40} width={22} height={42} fill="url(#sp)" />}</g>)}
      {Fr2.filter((f) => f.z >= 0).map((f) => f.el)}
      {/* buih + permukaan */}
      {R(30, (i) => { const u = fr(t * (2 + (i % 2)) + i * 0.381), s = i % 2 ? 1 : -1; return <circle key={i} cx={CX + s * (212 + (i % 4) * 16) + 8 * Math.sin(u * 12 + i)} cy={890 - 610 * u} r={(4 + (i % 4) * 3) * (0.5 + 0.5 * u)} fill="#fff" opacity={0.6 * hp(u)} stroke="#8fc4d2" strokeWidth={2} />; })}
      <ellipse cx={CX} cy={272} rx={298} ry={50} fill="#eafafc" opacity={0.65} stroke="#9fd0dc" strokeWidth={4} />{[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <ellipse key={i} cx={CX} cy={272} rx={20 + 260 * u} ry={4 + 42 * u} fill="none" stroke="#7fc0d0" strokeWidth={4} opacity={1 - u} />; })}
      <path d={`M${CX - 300} 220V900A300 52 0 0 0 ${CX + 300} 900V220`} fill="none" stroke="#9fbac2" strokeWidth={7} /><path d={`M${CX - 268} 300V860`} stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.85} /><path d={`M${CX + 262} 330V700`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} /><path d={`M${CX - 300} 900A300 52 0 0 0 ${CX + 300} 900V920A300 52 0 0 1 ${CX - 300} 920Z`} fill="#b9ccd4" />
      {/* hos */}
      <path d={`M${CX + 190} 880C${CX + 250} 860 ${CX + 290} 700 ${CX + 300} 240C${CX + 306} 170 ${CX + 430} 190 ${CX + 440} 320V880`} stroke="#3fa8c0" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.85} /><rect x={CX + 390} y={856} width={120} height={76} rx={18} fill="#2f3e46" /><circle cx={CX + 424} cy={894} r={9} fill="#ffb03c" />
    </Sv>
  );
};
