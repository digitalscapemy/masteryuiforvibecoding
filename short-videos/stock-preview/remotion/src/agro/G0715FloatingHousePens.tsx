import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Gouache separuh air: rumah atas dram terapung; sangkar di bawah penuh ikan berpusing. */
const r = mulberry32(15), FS = R(54, () => ({p: r(), rx: 90 + r() * 210, ry: 26 + r() * 84, y: 690 + r() * 190, k: 1 + Math.floor(r() * 2), s: 0.6 + r() * 0.5, d: 1})), CL = R(12, () => ({x: r() * W, y: 70 + r() * 250, w: 160 + r() * 300, h: 14 + r() * 24, c: r() > 0.5 ? '#ffe3c0' : '#f7c4a8'}));
export const G0715FloatingHousePens: React.FC = () => {
  const t = useT();
  const WL = 560, b = 9 * wave(t, 2), ro = 1.1 * wave(t, 2, 0.2), sf = (x: number) => WL + 9 * Math.sin(TAU * (x / 480 - 2 * t)) + 5 * Math.sin(TAU * (x / 213.3 + 2 * t));
  return (
    <Sv bg="#8fc4d6">
      <defs><G id="sk" c={['#7fa8d0', '#d9b9c4 1 .55', '#ffd9a8']} /><G id="wa" c={['#4fa8b4', '#2a7a94 1 .4', '#123f5e']} /><G id="ry" c={['#ffffff .3', '#ffffff 0']} /></defs>
      <rect width={W} height={WL + 30} fill="url(#sk)" />{CL.map((c, i) => <rect key={i} x={c.x + 20 * wave(t, 1, i * 0.1)} y={c.y} width={c.w} height={c.h} rx={c.h / 2} fill={c.c} opacity={0.65} />)}<circle cx={1560} cy={400} r={74} fill="#fff6dc" />
      <path d={wl(-10, W + 10, 90, (x) => WL - 46 - 14 * Math.abs(Math.sin(x / 60)) - 12 * Math.abs(Math.sin(x / 23)))+ 'V600H-10Z'} fill="#7f9a9c" />
      {[[250, 0.42, '#d98a6a'], [470, 0.34, '#6fae9a'], [1700, 0.44, '#e0b45c']].map(([x, s, c], i) => <g key={i} transform={`translate(${x} ${WL - 8 + 3 * wave(t, 2, i * 0.3)}) scale(${s})`}><rect x={-140} y={-130} width={280} height={130} fill={c as string} /><path d="M-170 -124L0 -230L170 -124Z" fill="#8a7a78" /><rect x={-160} y={-12} width={320} height={24} fill="#6b4a34" /></g>)}
      {/* air */}
      <path d={wl(-10, W + 10, 100, sf) + 'V1090H-10Z'} fill="url(#wa)" />{R(6, (i) => <path key={i} d={`M${140 + i * 320} 570L${i * 340 + 40 * wave(t, 1, i * 0.2)} 1090h130L${230 + i * 320} 570Z`} fill="url(#ry)" />)}
      {R(20, (i) => <path key={i} d={`M${i * 100 + 20} 1090Q${i * 100 + 30 * wave(t, 1, i * 0.1)} 980 ${i * 100 + 30 + 40 * wave(t, 1, i * 0.1 + 0.1)} ${920 - (i % 4) * 34}`} stroke={i % 2 ? '#2f7a68' : '#1f5f5c'} strokeWidth={17} strokeLinecap="round" fill="none" />)}
      <g transform={`translate(900 ${b}) rotate(${ro} 0 ${WL})`}>
        {/* sangkar */}
        <path d="M-350 600H350L320 950H-320Z" fill="#0f3a58" opacity={0.35} />
        {FS.map((f, i) => { const a = TAU * (f.p + t * f.k * f.d), x = Math.cos(a) * f.rx, y = f.y + Math.sin(a) * f.ry * 0.5, d = -Math.sin(a) >= 0 ? 1 : -1, sq = Math.max(0.3, Math.abs(Math.sin(a))), w = 7 * Math.sin(TAU * (t * 12 + f.p)); return <g key={i} transform={`translate(${x} ${y}) scale(${f.s * d * sq} ${f.s})`}><path d={`M-40 0L-66 ${-16 + w}L-58 ${w * 0.5}L-66 ${16 + w}Z`} fill="#8aa6ae" /><path d="M-46 0Q-10 -24 36 -12Q52 0 36 12Q-10 24 -46 0Z" fill={i % 4 === 0 ? '#f2b27a' : '#b9ccd0'} /><path d="M-36 -3Q0 -18 36 -9" stroke="#5f7f8a" strokeWidth={6} fill="none" /><circle cx={34} cy={-2} r={3.5} fill="#122a3a" /></g>; })}
        {R(15, (i) => <path key={i} d={`M${-350 + i * 50} 600L${-320 + i * 45.7} 950`} stroke="#e0cfa4" strokeWidth={4} opacity={0.75} />)}{R(8, (i) => <path key={i} d={`M${-350 + i * 4.3} ${600 + i * 50}H${350 - i * 4.3}`} stroke="#e0cfa4" strokeWidth={4} opacity={0.75} />)}{[-320, -110, 110, 320].map((x) => <g key={x}><circle cx={x} cy={962} r={16} fill="#5f6a70" /></g>)}
        {/* dram terapung */}
        {R(6, (i) => <g key={i}><rect x={-390 + i * 132} y={556} width={118} height={56} rx={22} fill={i % 2 ? '#3f7fb0' : '#e08a3c'} /><rect x={-380 + i * 132} y={563} width={98} height={11} rx={5} fill="#fff" opacity={0.4} /></g>)}
        <rect x={-420} y={528} width={840} height={30} fill="#8a5a38" /><rect x={-420} y={528} width={840} height={9} fill="#c98f5c" />
        {/* rumah */}
        <rect x={-250} y={300} width={430} height={230} fill="#5fb0c4" />{R(15, (i) => <path key={i} d={`M${-250 + i * 30} 300V530`} stroke="#3f8fa6" strokeWidth={4} />)}<path d="M-310 312L-250 170H180L250 312Z" fill="#a84a3c" />{R(17, (i) => <path key={i} d={`M${-240 + i * 26} 172L${-298 + i * 33} 310`} stroke="#7d3028" strokeWidth={5} />)}<path d="M-310 312H250" stroke="#7d3028" strokeWidth={13} />
        <rect x={-70} y={370} width={92} height={160} fill="#3a2a30" /><rect x={-200} y={370} width={96} height={80} fill="#ffe0a0" stroke="#fff" strokeWidth={9} /><path d="M-152 370V450M-200 410H-104" stroke="#fff" strokeWidth={6} /><rect x={60} y={370} width={86} height={80} fill="#3a2a30" stroke="#fff" strokeWidth={9} />
        {/* beranda, pokok pasu */}
        <path d="M200 528V440H400V528M200 470H400" stroke="#8a5a38" strokeWidth={10} fill="none" />{[240, 300, 360].map((x) => <path key={x} d={`M${x} 440V528`} stroke="#8a5a38" strokeWidth={7} />)}{[[-360, '#e0523c'], [-310, '#e0a83c']].map(([x, c], i) => <g key={i} transform={`translate(${x} 528)`}><path d="M-20 0L-25 -36H25L20 0Z" fill={c as string} />{[-40, -14, 14, 40].map((a, k) => <path key={k} d="M0 0Q-10 -34 0 -66Q10 -34 0 0Z" fill={k % 2 ? '#4f9a4c' : '#7fbf5c'} transform={`translate(0 -34) rotate(${a + 4 * wave(t, 2, k * 0.1)})`} />)}</g>)}
      </g>
      <path d={wl(-10, W + 10, 100, sf)} stroke="#eafaf6" strokeWidth={8} fill="none" opacity={0.9} /><path d={wl(-10, W + 10, 100, (x) => sf(x) + 16)} stroke="#bfeae6" strokeWidth={5} fill="none" strokeDasharray="90 70" opacity={0.6} />
      {/* sampan */}
      <g transform={`translate(${1480 + 14 * wave(t, 1)} ${WL + 9 * wave(t, 2, 0.4)}) rotate(${3 * wave(t, 2, 0.1)})`}><path d="M-170 -22Q0 26 190 -34Q150 42 60 46H-60Q-140 40 -170 -22Z" fill="#7a4a30" /><path d="M-162 -16Q0 34 182 -28" stroke="#d9a06a" strokeWidth={10} fill="none" /><path d="M-20 20L120 -110" stroke="#c98f5c" strokeWidth={9} strokeLinecap="round" /></g>
    </Sv>
  );
};
