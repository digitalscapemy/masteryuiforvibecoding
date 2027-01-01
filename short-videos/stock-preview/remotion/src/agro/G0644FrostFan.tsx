import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Grafik terma: lapisan udara panas di atas ditarik turun berpilin oleh bilah kipas ke pokok. */
const CX = 620, CY = 330;
export const G0644FrostFan: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#1a1550">
      <defs><G id="b" c={['#ff8a3c', '#e8527a 1 .2', '#5a2f9a 1 .46', '#1d2a7a 1 .72', '#0e1b55']} /><G id="tw" h c={['#f4f0ff', '#b9b4e6', '#6a63b8']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {R(7, (i) => <path key={i} d={wl(-10, W + 10, 60, (x) => 60 + i * 52 + (14 + i * 3) * Math.sin(TAU * (x / 965 - t * (i % 2 ? 1 : -1) + i * 0.17))) + 'V0H-10Z'} fill={i < 3 ? '#ffc35a' : '#ff6f61'} opacity={0.07} />)}
      {R(34, (i) => <circle key={i} cx={(i * 337) % W} cy={((i * 191) % 560) + 40} r={2.4 + 1.4 * wave(t, 2, i * 0.3)} fill="#fff3d8" opacity={0.6} />)}
      {/* aliran udara panas berpilin */}
      {R(11, (i) => { const s = i % 2 ? 1 : -1, w = 70 + i * 42, d = R(50, (k) => { const q = k / 49, a = q * TAU * 1.25 + i * 0.57; return `${k ? 'L' : 'M'}${(CX + s * (w * (0.5 + 0.95 * q)) * Math.cos(a)).toFixed(1)} ${(110 + i * 12 + 740 * q ** 1.1 + 24 * Math.sin(a)).toFixed(1)}`; }).join(''); return <path key={i} d={d} fill="none" stroke={['#ffd56a', '#ffa14a', '#ff7f5c'][i % 3]} strokeWidth={10 - (i % 4) * 1.6} strokeLinecap="round" pathLength={100} strokeDasharray="15 18.3333" strokeDashoffset={-t * 100 - i * 9} opacity={0.72} />; })}
      {/* tanah, pokok: dingin ke hangat dekat kipas */}
      {[[880, 15, 0.72, 0], [960, 12, 0.95, 40]].map(([y, n, s, o], j) => <g key={j}><path d={wl(-10, W + 10, 50, (x) => +y + 8 * Math.sin(x / 130 + j)) + 'V1090H-10Z'} fill={j ? '#0b1444' : '#16246a'} />{R(+n, (i) => { const x = (i + 0.5) * (W / +n) + +o - 20, h = Math.max(0, 1 - Math.abs(x - CX) / 620) * (0.8 + 0.2 * wave(t, 2, i * 0.1)); return Math.abs(x - CX) < 50 ? null : <g key={i} transform={`translate(${x} ${+y + 6}) scale(${s}) rotate(${(2 + 5 * h) * wave(t, 4, i * 0.17)})`}><path d="M-8 10V-60L-34 -96M8 10V-60L34 -98M0 -40V-110" stroke="#0b1444" strokeWidth={13} fill="none" strokeLinecap="round" />{[[-42, -104, 36], [42, -106, 36], [0, -140, 46], [0, -88, 38]].map(([a, b, q], k) => <g key={k}><circle cx={a} cy={b} r={q} fill="#4f7fe0" /><circle cx={a} cy={b} r={q} fill="#ff8f4f" opacity={h} /><circle cx={a - q * 0.28} cy={b - q * 0.3} r={q * 0.5} fill={h > 0.4 ? '#ffd08a' : '#a9c9ff'} opacity={0.55} /></g>)}{h < 0.25 && [0, 1, 2].map((k) => <path key={k} d={`M${-40 + k * 40} -150l0 -18m-8 4l16 10m0 -10l-16 10`} stroke="#dbe9ff" strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.5 * wave(t, 2, k * 0.3)} />)}</g>; })}</g>)}
      {/* menara + kipas */}
      <path d={`M${CX - 15} ${CY + 20}L${CX - 24} 1000H${CX + 24}L${CX + 15} ${CY + 20}Z`} fill="url(#tw)" /><path d={`M${CX - 70} 1006L${CX - 50} 910H${CX + 60}L${CX + 80} 1006Z`} fill="#ffb13d" /><path d={`M${CX - 50} 910H${CX + 60}V924H${CX - 52}Z`} fill="#ffd98a" />{R(4, (i) => <path key={i} d={`M${CX - 36 + i * 26} 940v44`} stroke="#b36a10" strokeWidth={8} />)}
      <g transform={`translate(${CX} ${CY}) rotate(-7)`}>
        <ellipse rx={380} ry={66} fill="#fff" opacity={0.07} />{R(6, (k) => { const a = TAU * (t * 6 - k * 0.014), x = Math.cos(a) * 372, y = Math.sin(a) * 62; return <g key={k} opacity={k ? 0.26 - k * 0.04 : 1}><path d={`M${-x} ${-y - 5}Q${-x * 0.5} ${-y * 0.5 - 26} 0 -12Q${x * 0.5} ${y * 0.5 - 26} ${x} ${y - 5}L${x} ${y + 7}Q${x * 0.5} ${y * 0.5 + 8} 0 14Q${-x * 0.5} ${-y * 0.5 + 8} ${-x} ${-y + 7}Z`} fill={k ? '#e7e2ff' : '#ffffff'} /></g>; })}
        <rect x={-34} y={-26} width={68} height={58} rx={17} fill="#ffb13d" /><circle r={16} fill="#1a1550" /><circle r={7} fill="#fff" /></g>
      <circle cx={1660} cy={210} r={70} fill="#fff3d8" /><circle cx={1690} cy={190} r={60} fill="#e96a6c" opacity={0.92} />
    </Sv>
  );
};
