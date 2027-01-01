import React from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Kertas timbul: gelang besar, enam stesen ikon, molekul N2 mengelilingi, tengah kosong. */
const CX = 960, CY = 540, RX = 640, RY = 385, AT = (u: number) => [CX + Math.cos(TAU * u - Math.PI / 2) * RX, CY + Math.sin(TAU * u - Math.PI / 2) * RY];
const Em: React.FC<{d: string; c?: string; k?: number}> = ({d, c = '#ffffff', k = 1}) => <g><path d={d} fill="#5f7a8a" opacity={0.25} transform={`translate(${7 * k} ${9 * k})`} /><path d={d} fill="#ffffff" transform={`translate(${-3 * k} ${-3 * k})`} /><path d={d} fill={c} /></g>;
export const G0695NitrogenRing: React.FC = () => {
  const t = useT();
  const pu = (i: number) => 1 + 0.05 * pulse(fr(t * 2), fr(i / 6 * 2), 0.09) * 2;
  const IC = [
    <g key="c"><Em d="M-96 40Q-130 34 -122 -2Q-112 -34 -74 -28Q-60 -78 -6 -68Q44 -86 62 -34Q112 -40 118 4Q118 40 80 42Z" c="#dcecf5" />{[-50, 0, 50].map((x, k) => <circle key={k} cx={x} cy={-2 + 4 * wave(t, 2, k * 0.3)} r={15} fill="#7fb4d6" />)}</g>,
    <g key="l"><Em d="M10 -96L-52 14H-8L-30 96L56 -26H10L40 -96Z" c="#ffd45c" /><path d="M10 -96L-52 14H-8L-30 96L56 -26H10L40 -96Z" fill="#fff6c8" opacity={Math.max(0, pulse(t, 0.2, 0.012) + pulse(t, 0.25, 0.01) + pulse(t, 0.7, 0.012))} /></g>,
    <g key="r"><Em d="M-7 -100H7C5 -40 10 0 6 90H-6C-10 0 -5 -40 -7 -100Z" c="#e9d2a8" />{[[-34, -40, 21], [30, -14, 25], [-30, 24, 19], [26, 54, 17]].map(([x, y, s], k) => <g key={k}><path d={`M0 ${y - 12}Q${x * 0.5} ${y - 10} ${x} ${y}`} stroke="#e9d2a8" strokeWidth={8} fill="none" /><Em d={`M${x - s} ${y}a${s} ${s} 0 1 0 ${s * 2} 0a${s} ${s} 0 1 0 ${-s * 2} 0z`} c="#f2a58c" k={0.6} /><circle cx={x - 5} cy={y - 5} r={s * 0.3} fill="#fff" opacity={0.6} /></g>)}<path d="M-4 -96Q-60 -110 -70 -140Q-16 -140 0 -100Q16 -140 70 -140Q60 -110 4 -96Z" fill="#8fc97a" /></g>,
    <g key="b">{[[-40, -20, 20], [30, -34, -30], [0, 30, 60], [-60, 40, -20], [64, 26, 10]].map(([x, y, a], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${a + 9 * wave(t, 2, k * 0.2)})`}><Em d="M-24 -13H24A13 13 0 0 1 24 13H-24A13 13 0 0 1 -24 -13Z" c={['#b79ce0', '#8fc9c0', '#f2b36b'][k % 3]} k={0.6} /><path d={`M36 0q9 ${9 * wave(t, 6, k * 0.3)} 18 0t18 0`} stroke="#8a9aa8" strokeWidth={4} fill="none" /></g>)}</g>,
    <g key="p" transform={`rotate(${3 * wave(t, 1)})`}><path d="M0 90V-20" stroke="#6fae5c" strokeWidth={13} strokeLinecap="round" /><Em d="M0 30C-84 30 -104 -24 -100 -70C-40 -70 0 -34 0 30Z" c="#a9dc8c" /><Em d="M0 4C70 2 94 -44 90 -94C34 -92 0 -56 0 4Z" c="#7fc46a" /><path d="M-6 22Q-50 -20 -82 -54M6 -4Q40 -44 74 -78" stroke="#fff" strokeWidth={5} fill="none" /></g>,
    <g key="w"><Em d="M-90 -30Q-80 -56 -40 -52H40Q70 -56 84 -34L112 -46Q122 -14 96 2Q84 12 70 8V64H46V24H-44V64H-68V14Q-92 6 -90 -30Z" c="#f6efe6" /><path d="M-60 -48Q-30 -52 -34 -20Q-56 -8 -72 -22ZM10 -52Q44 -52 36 -22Q10 -16 4 -34Z" fill="#8a7a70" /><circle cx={92} cy={-24} r={5} fill="#4a4a50" /><path d="M-90 -28Q-112 0 -104 30" stroke="#8a7a70" strokeWidth={7} fill="none" strokeLinecap="round" /></g>];
  const oval = (o: number) => `M${CX} ${CY - RY - o}A${RX + o} ${RY + o} 0 1 1 ${CX - 0.1} ${CY - RY - o}Z`;
  return (
    <Sv bg="#eef2f3">
      <defs><G id="b" r c={['#ffffff', '#eef3f4', '#d3dee2']} u="0.5 0.45 0.8" /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(7, (i) => <path key={i} d={wl(-10, W + 10, 30, (x) => 90 + i * 160 + 26 * Math.sin(x / 260 + i))} stroke="#e1e9eb" strokeWidth={26} fill="none" opacity={0.6} />)}
      <path d={oval(0)} fill="none" stroke="#5f7a8a" strokeWidth={96} opacity={0.16} transform="translate(9 12)" /><path d={oval(0)} fill="none" stroke="#ffffff" strokeWidth={96} /><path d={oval(0)} fill="none" stroke="#dfe8eb" strokeWidth={84} /><path d={oval(0)} fill="none" stroke="#cbd9de" strokeWidth={60} />
      {R(24, (i) => { const u = (i + fr(t * 4)) / 24, p = AT(u), q = AT(u + 0.004), a = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI; return <path key={i} d="M-9 -15L9 0L-9 15" stroke="#ffffff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${p[0]} ${p[1]}) rotate(${a})`} />; })}
      {/* molekul */}
      {R(15, (i) => { const u = fr(i / 15 + t * (1 / 1)), p = AT(u), sg = Math.floor(u * 6), c = [['#3f86c4', '#3f86c4'], ['#f0a52e', '#e0603f'], ['#3f86c4', '#8fc97a'], ['#9a6fd0', '#e0603f'], ['#3f9f5c', '#8fc97a'], ['#3f86c4', '#f0a52e']][sg], o = 12 * Math.sin(i * 2.3); return <g key={i} transform={`translate(${p[0]} ${p[1] + o}) rotate(${i * 50 + 360 * t * (i % 2 ? 1 : -1)})`}><path d="M-15 -4H15M-15 4H15" stroke="#5f7a8a" strokeWidth={4} /><circle cx={-19} r={16} fill={c[0]} /><circle cx={19} r={sg === 0 || sg === 5 ? 16 : 11} fill={c[1]} /><circle cx={-24} cy={-5} r={5} fill="#fff" opacity={0.7} /><circle cx={16} cy={-4} r={4} fill="#fff" opacity={0.7} /></g>; })}
      {IC.map((ic, i) => { const p = AT(i / 6); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${pu(i)})`}><circle r={138} cx={8} cy={11} fill="#5f7a8a" opacity={0.2} /><circle r={138} fill="#ffffff" /><circle r={124} fill={['#eef6fb', '#fff8e2', '#fdf1e6', '#f4effb', '#eefae8', '#f4f6f0'][i]} />{ic}</g>; })}
    </Sv>
  );
};
