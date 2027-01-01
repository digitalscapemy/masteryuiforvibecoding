import React from 'react';
import {H, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Mainan kayu: lengan berpusing menghantar matahari keluar kiri dan awan keluar kanan bergilir. */
export const G0634WeatherHouse: React.FC = () => {
  const t = useT();
  const a = Math.sin(TAU * t), s1 = 0.5 + 0.5 * a, s2 = 1 - s1, CX = 960;
  const Wood = (d: string, c: string, k: number, w = 6) => <g key={k}><path d={d} fill={c} stroke="#5b321b" strokeWidth={w} strokeLinejoin="round" /><path d={d} fill="url(#gr)" opacity={0.5} /></g>;
  const Door = (x: number) => <g key={x}><path d={`M${x - 78} 800V640A78 78 0 0 1 ${x + 78} 640V800Z`} fill="#2c1710" /><path d={`M${x - 78} 800V640A78 78 0 0 1 ${x + 78} 640V800`} fill="none" stroke="#f0c789" strokeWidth={17} /><path d={`M${x - 88} 800V638A88 88 0 0 1 ${x + 88} 638V800`} fill="none" stroke="#5b321b" strokeWidth={4} /></g>;
  const at = (x: number, o: number) => `translate(${x} ${mix(716, 792, o)}) scale(${mix(0.55, 1.15, o)})`;
  return (
    <Sv bg="#e8d3b2">
      <defs><G id="b" r c={['#fbefd8', '#e9d2ab', '#c49b6a']} u="0.5 0.4 0.8" /><pattern id="gr" width="220" height="34" patternUnits="userSpaceOnUse"><path d="M0 6Q60 0 110 7T220 6M0 20Q70 27 130 19T220 20" stroke="#7a4524" strokeWidth="2.4" fill="none" opacity=".45" /></pattern><G id="sf" c={['#b9784a', '#8a5230']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(16, (i) => <path key={i} d={`M${i * 124} 0V1000`} stroke="#d9bd90" strokeWidth={34} opacity={0.3} />)}
      <rect y={900} width={W} height={190} fill="url(#sf)" /><rect y={900} width={W} height={190} fill="url(#gr)" /><rect y={896} width={W} height={12} fill="#dba06c" /><ellipse cx={CX} cy={928} rx={470} ry={26} fill="#3a1d0f" opacity={0.35} />
      {/* cerobong, dinding */}
      {Wood('M1130 300V180H1200V370Z', '#c96a4a', 1)}{R(4, (i) => { const u = fr(t * 2 + i / 4); return <circle key={i} cx={1165 + 20 * Math.sin(u * 6 + i)} cy={170 - 140 * u} r={12 + 26 * u} fill="#fffaf0" opacity={0.8 * hp(u)} />; })}
      {Wood(`M${CX - 300} 470L${CX} 220L${CX + 300} 470V880H${CX - 300}Z`, '#d9a063', 2)}{R(7, (i) => <path key={i} d={`M${CX - 300} ${530 + i * 52}H${CX + 300}`} stroke="#a8693a" strokeWidth={4} />)}
      {Door(CX - 150)}{Door(CX + 150)}
      {/* lengan berpusing + tokoh */}
      {(() => { const sun = <g key="s" transform={at(CX - 150 - 12 * s1, s1)}><rect x={-7} y={-14} width={14} height={28} fill="#8a5230" /><g transform="translate(0 -72)">{R(12, (i) => <path key={i} d="M-9 -50L0 -80L9 -50Z" fill="#f59b2b" stroke="#a85a10" strokeWidth={3} transform={`rotate(${i * 30 + 30 * t})`} />)}<circle r={52} fill="#ffc93f" stroke="#a85a10" strokeWidth={5} /><circle cx={-16} cy={-6} r={6} fill="#5b321b" /><circle cx={16} cy={-6} r={6} fill="#5b321b" /><path d="M-16 12Q0 28 16 12" stroke="#5b321b" strokeWidth={5} fill="none" strokeLinecap="round" /></g></g>;
        const cl = <g key="c" transform={at(CX + 150 + 12 * s2, s2)}><rect x={-7} y={-14} width={14} height={28} fill="#8a5230" /><g transform="translate(0 -84)"><path d="M-60 26Q-82 20 -74 -6Q-66 -28 -40 -24Q-28 -56 6 -46Q36 -52 44 -22Q74 -22 72 6Q70 26 48 28Z" fill="#9fc0d8" stroke="#3f6480" strokeWidth={5} /><circle cx={-16} cy={-4} r={6} fill="#28445a" /><circle cx={18} cy={-4} r={6} fill="#28445a" /><path d="M-10 14Q2 6 14 14" stroke="#28445a" strokeWidth={5} fill="none" strokeLinecap="round" />{[-38, -12, 14, 40].map((x, i) => { const u = fr(t * 6 + i * 0.27); return <path key={i} d={`M${x} ${34 + 30 * u}q-7 12 0 16q7 -4 0 -16z`} fill="#3f8fc4" opacity={s2 * hp(u)} />; })}</g></g>;
        return <g><path d={`M${CX - 160} ${mix(724, 800, s1)}L${CX + 160} ${mix(724, 800, s2)}`} stroke="#5b321b" strokeWidth={22} strokeLinecap="round" /><path d={`M${CX - 160} ${mix(724, 800, s1)}L${CX + 160} ${mix(724, 800, s2)}`} stroke="#c98a50" strokeWidth={12} strokeLinecap="round" />{s1 > 0.5 ? [cl, sun] : [sun, cl]}</g>; })()}
      {Wood(`M${CX - 20} 560H${CX + 20}V880H${CX - 20}Z`, '#b9784a', 5)}{Wood(`M${CX - 380} 830H${CX + 380}V900H${CX - 380}Z`, '#b9784a', 6)}{R(15, (i) => <path key={i} d={`M${CX - 350 + i * 50} 830v-44q12 -14 24 0v44z`} fill="#f5ead2" stroke="#5b321b" strokeWidth={4} opacity={Math.abs(i - 7) > 4.5 ? 1 : 0} />)}
      {/* bumbung */}
      {Wood(`M${CX - 400} 540L${CX} 160L${CX + 400} 540L${CX + 350} 568L${CX} 244L${CX - 350} 568Z`, '#b8402f', 7, 7)}{R(8, (i) => [-1, 1].map((s) => <path key={`${i}${s}`} d={`M${CX + s * (34 + i * 46)} ${196 + i * 43.6}l${s * -12} 52`} stroke="#7d2418" strokeWidth={5} />))}
      <path d={`M${CX} 470C${CX - 60} 430 ${CX - 50} 376 ${CX - 20} 376Q${CX} 376 ${CX} 398Q${CX} 376 ${CX + 20} 376C${CX + 50} 376 ${CX + 60} 430 ${CX} 470Z`} fill="#2c1710" stroke="#f0c789" strokeWidth={8} />
      {[[CX - 250, 620], [CX + 250, 620]].map(([x, y], n) => <g key={n}>{R(3, (i) => <g key={i} transform={`translate(${x} ${y + i * 62}) scale(0.9)`}>{R(5, (k) => <circle key={k} cx={Math.cos(k * 1.257) * 12} cy={Math.sin(k * 1.257) * 12} r={9} fill={['#d9483b', '#3f6fb0', '#f4f0e0'][i]} />)}<circle r={6} fill="#ffc93f" /></g>)}</g>)}
      {/* tolok jarum */}
      <g transform={`translate(${CX} 300)`}><circle r={37} fill="#fdf5e2" stroke="#5b321b" strokeWidth={6} />{R(7, (i) => <path key={i} d="M0 -30V-22" stroke="#5b321b" strokeWidth={4} transform={`rotate(${-90 + i * 30})`} />)}<path d="M0 6V-24" stroke="#b8402f" strokeWidth={6} strokeLinecap="round" transform={`rotate(${-70 * a})`} /></g>
    </Sv>
  );
};
