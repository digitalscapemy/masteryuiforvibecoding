import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Keratan depan dram: 24 panel berputar, air kotor di dalam, air jernih di luar, muncung membilas kotoran ke palung. */
const r = mulberry32(32), SD = R(70, () => [r(), r(), r(), 5 + r() * 9]), CX = 760, CY = 560, RD = 330, N2 = 24;
export const G0732DrumFilter: React.FC = () => {
  const t = useT();
  const rot = t * 360 / N2 * 8, wl2 = CY + 90, hw = Math.sqrt(RD * RD - 90 * 90);
  return (
    <Sv bg="#1f2d33">
      <defs><G id="b" c={['#31474f', '#17242a']} /><G id="st" c={['#f4f8f9', '#a9b9bf 1 .5', '#61737b']} /><G id="sh" h c={['#61737b', '#f4f8f9 1 .3', '#a9b9bf 1 .7', '#4c5d64']} /><G id="dw" c={['#7f8f3c', '#4a5a22']} /><G id="cw" c={['#6fd9d4', '#1f8a94']} /><G id="hb" r c={['#ffffff', '#b4c4ca 1 .5', '#4c5d64']} u="0.38 0.35 0.75" /><clipPath id="dr"><circle cx={CX} cy={CY} r={RD - 14} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(9, (i) => <path key={i} d={`M${i * 240} 0V1080`} stroke="#3d555e" strokeWidth={3} opacity={0.5} />)}
      {/* bekas */}
      <path d="M330 420V950Q330 990 370 990H1150Q1190 990 1190 950V420" fill="#2c3f47" stroke="url(#sh)" strokeWidth={26} /><path d={wl(344, 1176, 40, (x) => wl2 + 40 + 7 * Math.sin(TAU * (x / 208 - 2 * t))) + 'V950Q1176 976 1150 976H370Q344 976 344 950Z'} fill="url(#cw)" opacity={0.9} />
      {R(26, (i) => { const u = fr(t * 2 + i * 0.381), a = (35 + ((i * 47) % 110)) * Math.PI / 180, q = RD + 12 + 90 * u; return <circle key={i} cx={CX + Math.cos(a) * q} cy={CY + Math.sin(a) * q} r={6 + (i % 3) * 3} fill="#dffaf6" opacity={0.7 * hp(u)} />; })}
      {/* dalam dram */}
      <circle cx={CX} cy={CY} r={RD} fill="#24343b" /><g clipPath="url(#dr)"><path d={wl(CX - RD, CX + RD, 40, (x) => wl2 + 8 * Math.sin(TAU * (x / 165 + 3 * t))) + `V${CY + RD}H${CX - RD}Z`} fill="url(#dw)" />{SD.map((s, i) => { const u = fr(t * (1 + (i % 2)) + s[0]), a = (20 + s[1] * 140) * Math.PI / 180, q = mix(60, RD - 24, u ** 0.7); return <circle key={i} cx={CX + Math.cos(a) * q} cy={Math.max(wl2 + 16, CY + Math.sin(a) * q)} r={s[3]} fill={i % 2 ? '#3c3f14' : '#8f7a34'} opacity={0.9 * hp(u)} />; })}</g>
      {/* panel berputar */}
      <g transform={`rotate(${rot} ${CX} ${CY})`}>{R(N2, (i) => <g key={i} transform={`rotate(${i * 360 / N2} ${CX} ${CY})`}><rect x={CX - 38} y={CY - RD - 15} width={76} height={25} rx={5} fill="url(#st)" />{[-26, -13, 0, 13, 26].map((q) => <path key={q} d={`M${CX + q} ${CY - RD - 11}v17`} stroke="#4c5d64" strokeWidth={3} />)}<rect x={CX - 50} y={CY - RD - 20} width={13} height={38} rx={4} fill="#3fae6a" /></g>)}{R(6, (i) => <g key={i} transform={`rotate(${i * 60} ${CX} ${CY})`}><path d={`M${CX - 14} ${CY}L${CX - 9} ${CY - RD + 10}H${CX + 9}L${CX + 14} ${CY}Z`} fill="url(#sh)" /></g>)}</g>
      <circle cx={CX} cy={CY} r={RD - 8} fill="none" stroke="#dfe8eb" strokeWidth={9} /><circle cx={CX} cy={CY} r={78} fill="url(#hb)" /><g transform={`rotate(${t * 360} ${CX} ${CY})`}>{R(6, (i) => <circle key={i} cx={CX + Math.cos(i * 1.047) * 52} cy={CY + Math.sin(i * 1.047) * 52} r={9} fill="#3c4c53" />)}</g><circle cx={CX} cy={CY} r={26} fill="#2c3a40" />
      {/* palung + muncung */}
      <path d={`M${CX - 90} ${CY - 196}L${CX - 64} ${CY - 128}H${CX + 64}L${CX + 90} ${CY - 196}`} fill="#5a4a26" stroke="url(#st)" strokeWidth={14} strokeLinejoin="round" /><path d={`M${CX - 78} ${CY - 172 + 4 * wave(t, 3)}Q${CX} ${CY - 180 - 4 * wave(t, 3)} ${CX + 78} ${CY - 172 + 4 * wave(t, 3)}L${CX + 60} ${CY - 136}H${CX - 60}Z`} fill="#7a6a2c" />
      <rect x={CX - 180} y={CY - RD - 140} width={360} height={34} rx={17} fill="url(#st)" />{[-1, 0, 1].map((n) => { const x = CX + n * 62; return <g key={n}><path d={`M${x - 15} ${CY - RD - 108}h30l-7 28h-16z`} fill="#3fae6a" /><path d={`M${x} ${CY - RD - 80}L${x - 30} ${CY - RD - 16}H${x + 30}Z`} fill="#dffaff" opacity={0.55 + 0.25 * wave(t, 10, n * 0.3)} />{R(7, (i) => { const u = fr(t * 8 + i / 7 + n * 0.2); return <circle key={i} cx={x + (i - 3) * 8 * u} cy={CY - RD - 80 + 64 * u} r={4.5} fill="#fff" />; })}{R(8, (i) => { const u = fr(t * 4 + i / 8 + n * 0.15); return <circle key={i} cx={x + (i % 4 - 1.5) * 11 * (1 - u * 0.3)} cy={CY - RD + 18 + 130 * u * u} r={6 + (i % 3) * 2} fill={i % 2 ? '#8f7a34' : '#bfeeea'} opacity={0.9 * (1 - u * 0.4)} />; })}</g>; })}
      <path d={`M${CX + 180} ${CY - RD - 123}H1260V330`} stroke="url(#sh)" strokeWidth={28} fill="none" strokeLinejoin="round" /><rect x={1206} y={320} width={110} height={150} rx={20} fill="#3fae6a" /><rect x={1206} y={320} width={34} height={150} rx={17} fill="#7fd99f" />{R(5, (i) => <path key={i} d={`M1250 ${346 + i * 24}h50`} stroke="#22703f" strokeWidth={8} strokeLinecap="round" />)}<path d="M1190 860H1330" stroke="url(#st)" strokeWidth={50} /><path d="M1200 860H1330" stroke="#3fbdc0" strokeWidth={28} /><path d="M1200 860H1330" stroke="#dffaff" strokeWidth={9} strokeDasharray="24 24" strokeDashoffset={-t * 48 * 10} strokeLinecap="round" />{[420, 1100].map((x) => <path key={x} d={`M${x - 40} 1000h80l12 50h-104z`} fill="url(#st)" />)}
    </Sv>
  );
};
