import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Ukiran kayu: gear kayu memutar rantai tempayan turun naik perigi, menuang ke palung. */
const INK = '#2a1a12', PAP = '#efe0be', CX = 1180, CY = 380, RW = 196, N = 22, DEP = 560, PER = 2 * DEP + Math.PI * RW;
const at = (s: number) => { let d = fr(s) * PER; if (d < DEP) return [CX + RW, CY + DEP - d, 0]; d -= DEP; if (d < Math.PI * RW) { const a = d / RW; return [CX + Math.cos(a) * RW, CY - Math.sin(a) * RW, a]; } d -= Math.PI * RW; return [CX - RW, CY + d, Math.PI]; };
const r = mulberry32(8), CT = R(120, () => ({x: r() * W, y: r() * 640, l: 30 + r() * 130}));
export const G0612PotChainWell: React.FC = () => {
  const t = useT();
  const rot = -180 * t;
  return (
    <Sv bg={PAP}>
      <defs><pattern id="h1" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="13" height="6" fill={INK} /></pattern><pattern id="h2" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><rect width="10" height="4" fill={INK} /></pattern><pattern id="wd" width="160" height="30" patternUnits="userSpaceOnUse"><path d="M0 6Q40 0 80 7T160 6M0 20Q50 27 90 19T160 20" stroke={INK} strokeWidth="2.6" fill="none" /></pattern></defs>
      {CT.map((c, i) => <path key={i} d={`M${c.x} ${c.y}h${c.l}`} stroke={INK} strokeWidth={1.8} opacity={0.22} />)}
      <circle cx={430} cy={250} r={120} fill="#c9793a" />{R(30, (i) => <path key={i} d={`M0 ${-140 - (i % 2) * 6}V${-196 - (i % 2) * 28 - 8 * wave(t, 2, i / 6)}`} transform={`translate(430 250) rotate(${i * 12})`} stroke="#c9793a" strokeWidth={8} strokeLinecap="round" />)}
      <path d="M0 620C260 560 420 640 700 600V700H0Z" fill="url(#h2)" /><path d="M0 622C260 562 420 642 700 602" stroke={INK} strokeWidth={6} fill="none" />
      {[[120, 1], [230, 0.72]].map(([x, s], i) => <g key={i} transform={`translate(${x} 640) scale(${s}) rotate(${1.6 * wave(t, 1, i * 0.4)})`}><path d="M-9 0C-4 -80 -10 -150 4 -240H18C8 -150 12 -80 12 0Z" fill={INK} />{[-172, -145, -112, -80, -45, -12].map((a, j) => <path key={j} transform={`translate(11 -240) rotate(${a + 3 * wave(t, 2, j * 0.1)})`} d="M0 -6Q66 -40 132 24Q66 -2 0 8Z" fill={INK} />)}</g>)}
      {/* tanah dan perigi */}
      <path d={`M0 690H${CX - 300}V1080H0ZM${CX + 300} 690H${W}V1080H${CX + 300}Z`} fill="url(#h1)" /><path d={`M0 690H${CX - 300}V1080M${W} 690H${CX + 300}V1080`} stroke={INK} strokeWidth={9} fill="none" />
      <rect x={CX - 300} y={690} width={600} height={390} fill={INK} />
      {R(6, (j) => [-1, 1].map((s) => R(1, () => <g key={`${j}${s}`}><rect x={s < 0 ? CX - 372 - (j % 2) * 20 : CX + 292} y={694 + j * 64} width={80 + (j % 2) * 20} height={56} rx={9} fill={PAP} stroke={INK} strokeWidth={6} /><path d={`M${s < 0 ? CX - 360 : CX + 304} ${736 + j * 64}h50M${s < 0 ? CX - 356 : CX + 308} ${726 + j * 64}h30`} stroke={INK} strokeWidth={4} /></g>)))}
      <clipPath id="wl"><rect x={CX - 290} y={690} width={580} height={400} /></clipPath><g clipPath="url(#wl)"><rect x={CX - 290} y={950} width={580} height={140} fill="#2f7180" />{R(5, (i) => <path key={i} d={wl(CX - 290, CX + 290, 30, (x) => 956 + i * 27 + 6 * Math.sin(TAU * (x / 145 + (i % 2 ? 2 : -2) * t + i * 0.2)))} stroke={PAP} strokeWidth={5} fill="none" strokeDasharray={i ? '60 30' : undefined} />)}</g>
      {/* rangka */}
      <path d={`M${CX - 330} 694L${CX - 20} ${CY}M${CX + 330} 694L${CX + 20} ${CY}`} stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={`M${CX - 330} 694L${CX - 20} ${CY}M${CX + 330} 694L${CX + 20} ${CY}`} stroke="#c9793a" strokeWidth={20} strokeLinecap="round" />
      {/* palung */}
      <path d={`M${CX - 250} ${CY - 20}L${CX - 560} ${CY + 76}V${CY + 128}L${CX - 226} ${CY + 30}Z`} fill={PAP} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d={`M${CX - 250} ${CY - 20}L${CX - 560} ${CY + 76}V${CY + 128}L${CX - 226} ${CY + 30}Z`} fill="url(#wd)" /><path d={`M${CX - 250} ${CY - 22}L${CX - 560} ${CY + 74}`} stroke="#2f7180" strokeWidth={17} /><path d={`M${CX - 250} ${CY - 24}L${CX - 560} ${CY + 72}`} stroke={PAP} strokeWidth={5} strokeDasharray="30 20" strokeDashoffset={-t * 50 * 16} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${CX - 556 - i * 6} ${CY + 82 + i * 5}C${CX - 610 - i * 8} ${CY + 110} ${CX - 620 - i * 9} ${CY + 200} ${CX - 622 - i * 9} 690`} stroke={i % 2 ? PAP : '#2f7180'} strokeWidth={i % 2 ? 5 : 13} fill="none" strokeDasharray="44 16" strokeDashoffset={-t * 60 * (14 + i)} />)}<ellipse cx={CX - 630} cy={694} rx={96} ry={15} fill="#2f7180" stroke={INK} strokeWidth={6} />
      {/* roda gear */}
      <g transform={`translate(${CX} ${CY}) rotate(${rot})`}>
        <circle r={RW - 8} fill="#c9793a" stroke={INK} strokeWidth={9} /><circle r={RW - 24} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="50 12" pathLength={620} /><circle r={RW - 40} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="30 20" pathLength={600} /><circle r={RW - 56} fill={PAP} stroke={INK} strokeWidth={8} />
        {R(8, (i) => <g key={i} transform={`rotate(${i * 45})`}><rect x={-13} y={-RW + 48} width={26} height={RW - 60} fill="#c9793a" stroke={INK} strokeWidth={6} /></g>)}{R(N, (i) => <rect key={i} x={-9} y={-RW - 22} width={18} height={36} rx={4} fill={PAP} stroke={INK} strokeWidth={6} transform={`rotate(${(i * 360) / N})`} />)}<circle r={42} fill={PAP} stroke={INK} strokeWidth={9} /><path d="M-18 -18H18V18H-18Z" fill={INK} /></g>
      {/* rantai dan tempayan */}
      <path d={`M${CX + RW} ${CY + DEP}V${CY}A${RW} ${RW} 0 0 0 ${CX - RW} ${CY}V${CY + DEP}`} stroke={INK} strokeWidth={9} fill="none" /><path d={`M${CX + RW} ${CY + DEP}V${CY}A${RW} ${RW} 0 0 0 ${CX - RW} ${CY}V${CY + DEP}`} stroke={PAP} strokeWidth={4} fill="none" strokeDasharray="9 9" strokeDashoffset={-t * 18 * Math.round((PER * 2) / N / 18 * (1))} />
      {R(Math.floor(PER / 86), (i) => { const n = Math.floor(PER / 86), p = at((i + t * 8) / n), full = p[2] < 1.9 && p[0] > CX - 120; return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${(-p[2] * 180) / Math.PI})`}><path d="M6 -24H42C46 -12 62 -6 62 14C62 34 46 40 24 40C4 40 -10 34 -10 14C-10 -4 2 -12 6 -24Z" fill="#d9a066" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M40 -4Q54 10 46 30M30 0Q42 14 34 32" stroke={INK} strokeWidth={4} fill="none" /><path d="M0 -26H48" stroke={INK} strokeWidth={9} strokeLinecap="round" />{full && <path d="M8 -28H40" stroke="#2f7180" strokeWidth={8} strokeLinecap="round" />}</g>; })}
      {R(10, (i) => { const u = fr(t * 8 + i / 10); return <path key={i} d={`M${CX - 196 - u * 50 - (i % 3) * 9} ${CY - 130 + u * u * 118}v${14 + 12 * u}`} stroke={i % 3 ? '#2f7180' : INK} strokeWidth={6} strokeLinecap="round" opacity={u > 0.93 ? 0 : 1} />; })}
      <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke={INK} strokeWidth={9} />
    </Sv>
  );
};
