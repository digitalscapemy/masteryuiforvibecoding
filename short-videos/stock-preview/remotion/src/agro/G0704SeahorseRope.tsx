import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Cat air: dua kuda laut besar dan seekor kecil berpaut tali; sirip dorsal berombak, badan berbuai. */
const r = mulberry32(4), WS = R(34, () => ({x: r() * W, y: r() * H, a: 120 + r() * 300, b: 50 + r() * 140, c: ['#9fdcd8', '#bfeae0', '#7fc4cf', '#f6e0cf'][Math.floor(r() * 4)], o: 0.12 + r() * 0.2}));
export const G0704SeahorseRope: React.FC = () => {
  const t = useT();
  const Horse = (x: number, y: number, s: number, f: number, k: number, c: string[]) => { const a = 5 * wave(t, 1, k); return <g key={k} transform={`translate(${x} ${y}) scale(${s * f} ${s}) rotate(${a})`}>
    {/* sirip dorsal di belakang */}
    <path d={`M62 -210${R(13, (i) => { const q = i / 12; return `L${(88 + 62 * hp(q) + 9 * Math.sin(TAU * (q * 2 - 10 * t))).toFixed(1)} ${(-210 + 150 * q).toFixed(1)}`; }).join('')}L58 -60Z`} fill={c[2]} opacity={0.62} />{R(7, (i) => { const q = (i + 1) / 8; return <path key={i} d={`M${60} ${-205 + 140 * q}L${(88 + 58 * hp(q) + 9 * Math.sin(TAU * (q * 2 - 10 * t))).toFixed(1)} ${-210 + 150 * q}`} stroke={c[1]} strokeWidth={3} opacity={0.7} />; })}
    {/* badan + ekor bergulung pada tali */}
    <path d="M-20 -420C40 -430 74 -390 66 -340C60 -310 40 -300 34 -280C70 -250 88 -190 78 -130C68 -70 34 -40 24 10C14 70 44 110 40 160C34 220 -30 240 -62 204C-88 172 -66 128 -28 130C0 134 6 170 -16 178C-28 180 -34 168 -28 160" fill="none" stroke={c[1]} strokeWidth={9} strokeLinejoin="round" opacity={0.25} transform="translate(7 8)" />
    <path d="M-20 -424C44 -434 80 -392 70 -338C64 -308 44 -300 38 -280C76 -250 94 -190 82 -128C72 -68 38 -38 30 12C24 66 56 108 50 166C40 236 -38 256 -76 212C-106 172 -76 112 -26 114C14 118 26 172 -8 190C-32 200 -50 178 -40 160C-34 150 -20 152 -18 162C-24 164 -22 174 -12 170C0 160 -8 138 -28 138C-58 140 -68 176 -50 198C-26 222 20 212 24 164C26 116 -6 76 0 14C6 -36 -34 -60 -48 -116C-60 -170 -44 -230 -22 -262C-34 -276 -40 -290 -40 -306L-112 -290C-124 -290 -128 -310 -116 -314L-52 -344C-66 -380 -56 -414 -20 -424Z" fill={c[0]} opacity={0.9} /><path d="M-48 -116C-60 -170 -44 -230 -22 -262C0 -240 10 -180 0 -120C-8 -70 10 -40 6 0C2 -40 -34 -60 -48 -116Z" fill="#fff6ea" opacity={0.6} /><path d="M20 -410C60 -400 70 -360 58 -330C44 -350 40 -390 20 -410Z" fill={c[1]} opacity={0.4} />
    {R(9, (i) => <path key={i} d={`M${-40 + i * 3 - Math.abs(i - 3) * 2} ${-236 + i * 25}Q${20} ${-226 + i * 25} ${62 + 14 * hp(i / 8) - i * 3} ${-246 + i * 25}`} stroke={c[1]} strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />)}{R(7, (i) => <path key={i} d={`M${2 + i} ${10 + i * 22}q14 5 ${26 + i} 0`} stroke={c[1]} strokeWidth={4.5} fill="none" opacity={0.5} strokeLinecap="round" />)}
    <path d="M-14 -424L-22 -466L2 -440L14 -478L26 -436L50 -452L44 -408Z" fill={c[1]} opacity={0.75} /><circle cx={4} cy={-362} r={19} fill="#fff8ec" /><circle cx={2} cy={-361} r={12} fill="#2c3a44" /><circle cx={-2} cy={-366} r={4} fill="#fff" />
    <path d={`M26 -296Q${64 + 7 * wave(t, 10, k)} -312 ${62} -276Q44 -266 30 -278Z`} fill={c[2]} opacity={0.75} /></g>; };
  const Rope = (x: number, k: number) => <g key={x}><path d={R(37, (i) => `${i ? 'L' : 'M'}${(x + 7 * Math.sin(TAU * (t + i * 0.03 + k))).toFixed(1)} ${-20 + i * 31}`).join('')} stroke="#a88a5c" strokeWidth={26} fill="none" opacity={0.9} /><path d={R(37, (i) => `${i ? 'L' : 'M'}${(x + 7 * Math.sin(TAU * (t + i * 0.03 + k))).toFixed(1)} ${-20 + i * 31}`).join('')} stroke="#e6cf9c" strokeWidth={17} strokeDasharray="13 9" fill="none" /></g>;
  return (
    <Sv bg="#d8f1ec">
      <defs><G id="b" c={['#eefaf4', '#bfe8e4 1 .5', '#7fc2cc']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{WS.map((w, i) => <ellipse key={i} cx={w.x + 14 * wave(t, 1, i * 0.1)} cy={w.y} rx={w.a} ry={w.b} fill={w.c} opacity={w.o} />)}
      {R(5, (i) => <path key={i} d={`M${260 + i * 360} -10L${120 + i * 370 + 26 * wave(t, 1, i * 0.2)} 1090h110L${370 + i * 360} -10Z`} fill="#ffffff" opacity={0.16} />)}
      {R(15, (i) => { const x = 30 + i * 46 + (i > 8 ? 900 : 0), h = 220 + (i % 4) * 90; return <path key={i} d={`M${x - 9} 1090Q${x - 14 + 18 * wave(t, 1, i * 0.1)} ${1090 - h * 0.6} ${x + 40 * wave(t, 1, i * 0.1 + 0.08)} ${1090 - h}Q${x + 12 + 18 * wave(t, 1, i * 0.1)} ${1090 - h * 0.55} ${x + 9} 1090Z`} fill={['#6fae8c', '#8fc8a0', '#4f9a84'][i % 3]} opacity={0.6} />; })}
      {Rope(1160, 0)}{Rope(1610, 0.4)}
      {Horse(1186, 636, 1.12, 1, 0, ['#f29a7a', '#c9583f', '#ffcf9f'])}{Horse(1586, 560, 0.86, -1, 0.35, ['#f2c25c', '#b8802a', '#ffe9ac'])}{Horse(1180, 992, 0.42, 1, 0.7, ['#8fc4b0', '#3f8a7f', '#d6f0da'])}
      {R(16, (i) => { const u = fr(t * (1 + (i % 2)) + i * 0.381), x = 120 + ((i * 263) % 1740); return <circle key={i} cx={x + 14 * Math.sin(u * 8)} cy={1090 - 1120 * u} r={6 + (i % 4) * 5} fill="#ffffff" opacity={0.4 * hp(u)} stroke="#6fb4c0" strokeWidth={2} />; })}
    </Sv>
  );
};
