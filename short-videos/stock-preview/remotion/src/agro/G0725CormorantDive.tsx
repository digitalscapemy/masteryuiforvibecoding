import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Art Nouveau: garis arus melengkung emas, burung mengayuh, kawanan ikan mengelak, bingkai teratai. */
const GD = '#d9b04a', K = '#0d1512', r = mulberry32(25), FH = R(11, () => ({x: r() * 420, y: r() * 260, p: r(), s: 0.7 + r() * 0.5}));
export const G0725CormorantDive: React.FC = () => {
  const t = useT();
  const sw = wave(t, 4), fl = (o: number, k: number) => `M-20 ${120 + o}C240 ${40 + o * 0.9} 420 ${260 + o * 0.8 + 14 * wave(t, 1, k)} 640 ${470 + o * 0.62}S1040 ${820 + o * 0.3 + 18 * wave(t, 1, k + 0.3)} 1400 ${700 + o * 0.44}S1760 ${560 + o * 0.5} 1960 ${640 + o * 0.5}`;
  const wg = (s: number) => 20 + 24 * s;
  return (
    <Sv bg="#2f6b5a">
      <defs><G id="b" c={['#9fc9a0', '#4f9078 1 .35', '#1f5548 1 .75', '#123a34']} /><G id="bd" c={['#2a3a36', '#101a17 1 .5', '#050a08']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {R(13, (i) => <g key={i} fill="none" strokeLinecap="round"><path d={fl(-160 + i * 76, i * 0.07)} stroke={i % 3 === 0 ? GD : '#a9d3b4'} strokeWidth={i % 3 === 0 ? 7 : 4} opacity={i % 3 === 0 ? 0.85 : 0.5} /><path d={fl(-160 + i * 76, i * 0.07)} stroke="#f6efc8" strokeWidth={4} strokeDasharray="60 180" strokeDashoffset={-t * 240 * (2 + (i % 2)) - i * 50} opacity={0.8} /></g>)}
      {/* rumpai bergulung */}
      {[[60, 1], [190, 0.8], [1700, 1], [1840, 1.15]].map(([x, s], i) => <g key={i} transform={`translate(${x} 1060) scale(${s * (i < 2 ? 1 : -1)} ${s}) rotate(${3 * wave(t, 1, i * 0.25)})`} fill="none" strokeLinecap="round">{[0, 1, 2].map((k) => <g key={k}><path d={`M${k * 30} 40C${-30 + k * 30} -120 ${90 + k * 46} -200 ${40 + k * 50} ${-330 + k * 60}C${10 + k * 50} ${-400 + k * 60} ${-60 + k * 50} ${-370 + k * 60} ${-40 + k * 50} ${-320 + k * 60}C${-26 + k * 50} ${-290 + k * 60} ${4 + k * 50} ${-304 + k * 60} ${-6 + k * 50} ${-326 + k * 60}`} stroke={K} strokeWidth={21} /><path d={`M${k * 30} 40C${-30 + k * 30} -120 ${90 + k * 46} -200 ${40 + k * 50} ${-330 + k * 60}C${10 + k * 50} ${-400 + k * 60} ${-60 + k * 50} ${-370 + k * 60} ${-40 + k * 50} ${-320 + k * 60}C${-26 + k * 50} ${-290 + k * 60} ${4 + k * 50} ${-304 + k * 60} ${-6 + k * 50} ${-326 + k * 60}`} stroke={k % 2 ? '#8fb85a' : '#5f9a5c'} strokeWidth={12} /></g>)}</g>)}
      {/* ikan */}
      {FH.map((f, i) => { const u = TAU * (t + f.p), x = 1120 + f.x + 46 * Math.sin(u), y = 610 + f.y * 0.9 + 30 * Math.cos(u * 2), w = 10 * Math.sin(TAU * (t * 14 + f.p)); return <g key={i} transform={`translate(${x} ${y}) rotate(${-9 + 10 * Math.cos(u)}) scale(${f.s})`}><path d={`M-44 0C-70 ${-24 + w} -84 ${-22 + w} -92 ${-30 + w}C-84 ${-8 + w} -84 ${8 + w} -92 ${30 + w}C-84 ${22 + w} -70 ${24 + w} -44 0Z`} fill="#c9d9cc" stroke={K} strokeWidth={5} /><path d="M-54 0C-20 -38 50 -34 70 0C50 34 -20 38 -54 0Z" fill="#f2f4e4" stroke={K} strokeWidth={6} /><path d="M-40 -6C-10 -26 40 -24 60 -4Z" fill="#8fb0a4" />{[-16, 4, 24].map((q) => <path key={q} d={`M${q} -14q12 14 0 28`} stroke={K} strokeWidth={3.5} fill="none" />)}<circle cx={48} cy={-5} r={6} fill={GD} stroke={K} strokeWidth={3} /></g>; })}
      {/* burung kosa menyelam ke kanan bawah */}
      <g transform={`translate(${690 + 14 * wave(t, 1)} ${470 + 12 * wave(t, 2)}) rotate(${33 + 2.5 * sw}) scale(1.18)`} stroke={GD} strokeLinejoin="round" strokeLinecap="round">
        {/* kaki berselaput */}
        {[0, 1].map((i) => { const a = 26 * Math.sin(TAU * (4 * t + i * 0.5)); return <g key={i} transform={`translate(-210 ${i * 24 - 8}) rotate(${a})`}><path d="M0 0L-60 14" stroke={GD} strokeWidth={15} /><path d="M-54 10L-132 -34C-126 -6 -134 20 -126 62L-60 22Z" fill="#3a4a2c" strokeWidth={5} /></g>; })}
        <path d="M-190 -20C-260 -50 -330 -46 -390 -60C-350 -24 -350 10 -384 44C-320 30 -250 40 -190 30Z" fill="url(#bd)" strokeWidth={5} />{[-14, 4, 20].map((y) => <path key={y} d={`M-210 ${y}L-360 ${y * 2.2 - 6}`} strokeWidth={3.5} />)}
        {/* sayap jauh */}
        <path d={`M20 -60C-20 ${-120 - wg(sw) * 2} -140 ${-150 - wg(sw) * 2} -230 ${-120 - wg(sw)}C-170 ${-90 - wg(sw) * 0.5} -140 -60 -120 -40Z`} fill="#16241f" strokeWidth={5} />
        <path d="M-210 0C-180 -80 -60 -96 60 -74C120 -62 190 -60 270 -44C330 -34 350 -20 360 -4C340 14 300 14 260 12C180 20 130 40 60 62C-60 90 -180 70 -210 0Z" fill="url(#bd)" strokeWidth={6} />
        {/* sayap dekat */}
        <path d={`M50 -40C-10 ${-60 + wg(sw)} -150 ${-40 + wg(sw) * 2} -270 ${20 + wg(sw) * 2.2}C-200 ${40 + wg(sw) * 1.4} -60 ${60 + wg(sw)} 40 20Z`} fill="#22332d" strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${20 - i * 30} ${-10 + i * 4 + wg(sw) * 0.4}Q${-70 - i * 30} ${10 + wg(sw)} ${-150 - i * 22} ${24 + i * 6 + wg(sw) * 1.7}`} strokeWidth={4} fill="none" />)}
        <path d="M352 -26C380 -40 420 -36 470 -18L452 -2L466 10C420 10 380 12 350 6Z" fill={GD} stroke={K} strokeWidth={5} /><path d="M352 -8L452 -4" stroke={K} strokeWidth={4} /><path d="M300 -38C330 -40 352 -26 356 -8C340 4 310 2 300 -4Z" fill="#f2e4b0" stroke="none" /><circle cx={322} cy={-22} r={11} fill="#3fc4a0" stroke={K} strokeWidth={4} /><circle cx={324} cy={-22} r={4.5} fill={K} stroke="none" /><path d="M-120 30Q20 54 180 8" stroke="#5f7a6c" strokeWidth={5} fill="none" /></g>
      {/* gelembung */}
      {R(34, (i) => { const u = fr(t * (2 + (i % 2)) + i * 0.381), x = 640 - 420 * u + 30 * Math.sin(i * 2.3), y = 420 - 430 * u + 40 * Math.cos(i * 1.7); return <g key={i} opacity={hp(u)}><circle cx={x} cy={y} r={7 + (i % 5) * 5} fill="#eafaf0" fillOpacity={0.3} stroke="#f6efc8" strokeWidth={4} /></g>; })}
      <rect x={28} y={28} width={W - 56} height={H - 56} rx={60} fill="none" stroke={GD} strokeWidth={13} /><rect x={50} y={50} width={W - 100} height={H - 100} rx={44} fill="none" stroke={K} strokeWidth={5} />{[[80, 80, 0], [1840, 80, 90], [1840, 1000, 180], [80, 1000, 270]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 45})`}>{[-44, -22, 0, 22, 44].map((q, k) => <path key={k} d="M0 0C-26 -30 -20 -76 0 -96C20 -76 26 -30 0 0Z" fill={k % 2 ? '#f6e6ea' : '#e9b9c4'} stroke={K} strokeWidth={4} transform={`rotate(${q + 180})`} />)}<circle r={13} fill={GD} stroke={K} strokeWidth={4} /></g>)}
    </Sv>
  );
};
