import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Infografik jalur menegak: tenaga kuning turun kabel, air biru naik casing ke tangki. */
const LY = [[330, '#6a4bb3'], [470, '#573a9c'], [630, '#452c85'], [770, '#34206c']], BX = 1230;
export const G0614SolarBorehole: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#2a1a5a">
      <defs><G id="sk" c={['#ffd35a', '#ffb13d']} /><G id="aq" c={['#3fc1e8', '#1b6fc4']} /><G id="pv" c={['#3b6df0', '#16288a']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <circle cx={360} cy={170} r={84} fill="#fff6d6" />{R(3, (i) => { const u = fr(t * 2 + i / 3); return <circle key={i} cx={360} cy={170} r={76 + 210 * u} fill="none" stroke="#fff6d6" strokeWidth={12 * (1 - u)} opacity={1 - u} />; })}
      {LY.map(([y, c], i) => <path key={i} d={wl(-10, W + 10, 50, (x) => +y + (14 + i * 7) * Math.sin(x / (210 + i * 60) + i * 2)) + 'V1090H-10Z'} fill={c as string} />)}
      {R(60, (i) => <rect key={i} x={(i * 173) % W} y={500 + ((i * 89) % 250)} width={30 + (i % 4) * 16} height={10} rx={5} fill={i % 2 ? '#7d5fc9' : '#3b2578'} opacity={0.5} />)}
      {/* akuifer dengan butir */}
      <path d={wl(-10, W + 10, 50, (x) => 848 + 10 * Math.sin(x / 190) + 5 * Math.sin(TAU * (x / 480 + t))) + 'V1020' + wl(W + 10, -10, 50, (x) => 1020 + 12 * Math.sin(x / 170)).replace('M', 'L') + 'Z'} fill="url(#aq)" />
      {R(110, (i) => <circle key={i} cx={(i * 131.7) % W} cy={884 + ((i * 47) % 120)} r={7 + (i % 5) * 3} fill={i % 3 ? '#7fdcf5' : '#1c5bb0'} opacity={0.5} />)}
      {R(44, (i) => { const s = i % 2 ? 1 : -1, u = fr(t * (1 + (i % 3)) + i * 0.381), x = BX - s * (900 * (1 - u) + 60); return <circle key={i} cx={x} cy={900 + ((i * 29) % 90)} r={5.5 * hp(u)} fill="#eafcff" />; })}
      <path d="M-10 1020H1930V1090H-10Z" fill="#1e1246" opacity={0.85} />
      {/* lubang telaga */}
      <rect x={BX - 62} y={330} width={124} height={650} fill="#1e1246" /><rect x={BX - 48} y={326} width={96} height={640} fill="#c9d4f2" /><rect x={BX - 36} y={326} width={72} height={640} fill="#241658" />{R(9, (i) => <path key={i} d={`M${BX - 48} ${874 + i * 10}H${BX + 48}`} stroke="#6b7fb8" strokeWidth={4} />)}
      <rect x={BX - 30} y={850} width={60} height={116} rx={16} fill="#eef2ff" /><rect x={BX - 30} y={880} width={60} height={22} fill="#ff8a3d" /><g transform={`translate(${BX} 934)`}><circle r={20} fill="#2c3f8f" />{[0, 120, 240].map((a) => <path key={a} d="M0 0Q12 -12 2 -19" stroke="#9fd8ff" strokeWidth={6} strokeLinecap="round" fill="none" transform={`rotate(${a + t * 360 * 12})`} />)}</g>
      <path d={`M${BX - 8} 850V300H1500V246`} stroke="#8fe3ff" strokeWidth={22} fill="none" strokeLinejoin="round" /><path d={`M${BX - 8} 850V300H1500V246`} stroke="#ffffff" strokeWidth={9} fill="none" strokeDasharray="28 36" strokeDashoffset={-t * 64 * 12} strokeLinecap="round" />
      <path d={`M${BX + 22} 856V372H1010V292`} stroke="#1e1246" strokeWidth={9} fill="none" /><path d={`M1010 292V372H${BX + 22}V856`} stroke="#ffd35a" strokeWidth={9} fill="none" strokeDasharray="14 76" strokeDashoffset={-t * 90 * 10} strokeLinecap="round" />
      {/* panel solar */}
      <path d="M900 330L940 190M1100 330L1070 210" stroke="#2a1a5a" strokeWidth={15} /><path d="M820 286L900 116L1190 116L1130 286Z" fill="#eef2ff" /><path d="M838 276L908 126L1174 126L1120 276Z" fill="url(#pv)" />{[1, 2, 3, 4].map((i) => <path key={i} d={`M${838 + i * 56.4} 276L${908 + i * 53.2} 126`} stroke="#a9c0ff" strokeWidth={4} />)}{[1, 2].map((i) => <path key={i} d={`M${838 + i * 23.3} ${276 - i * 50}H${1120 + i * 18}`} stroke="#a9c0ff" strokeWidth={4} />)}<clipPath id="pc"><path d="M838 276L908 126L1174 126L1120 276Z" /></clipPath><path clipPath="url(#pc)" d={`M${700 + fr(t * 2) * 700} 290l90 -180h60l-90 180z`} fill="#fff" opacity={0.4} />
      {R(5, (i) => { const u = fr(t * 4 + i / 5); return <path key={i} d={`M${470 + u * 360} ${176 + u * 34}l26 3`} stroke="#fff6d6" strokeWidth={11} strokeLinecap="round" opacity={hp(u)} />; })}
      {/* tangki + tanaman */}
      <path d="M1460 340L1490 246H1690L1720 340" stroke="#2a1a5a" strokeWidth={14} fill="none" /><rect x={1470} y={70} width={240} height={176} rx={22} fill="#eef2ff" /><clipPath id="tc"><rect x={1482} y={82} width={216} height={152} rx={14} /></clipPath><g clipPath="url(#tc)"><rect x={1482} y={82} width={216} height={152} fill="#cdd8fb" /><path d={wl(1470, 1710, 24, (x) => 138 - 12 * wave(t, 1) + 6 * Math.sin(TAU * (x / 120 + 3 * t))) + 'V250H1470Z'} fill="url(#aq)" /></g>
      {R(5, (i) => <g key={i} transform={`translate(${1760 + i * 40} ${330 + i * 3}) rotate(${4 * wave(t, 2, i * 0.2)})`}><path d="M0 0V-70" stroke="#3d8f4a" strokeWidth={8} /><path d="M0 -20Q-34 -30 -36 -62Q-6 -54 0 -20ZM0 -40Q32 -50 34 -84Q4 -74 0 -40Z" fill="#57b861" /></g>)}
    </Sv>
  );
};
