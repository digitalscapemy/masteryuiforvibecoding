import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mesin gula kapas: benang gula berputar dari tengah mangkuk dan melilit batang menjadi awan gebu. */
const CX = 960, CY = 800;
const PUFF = (() => { const r = mulberry32(33); return Array.from({length: 60}, (_, i) => { const y = -1 + (i / 59) * 2, w = Math.sqrt(1 - y * y * 0.94); return {a: (i * 0.618) % 1, y: y * 176, w: w * 142, r: 46 + r() * 34, c: i % 5 === 0 ? 2 : i % 2, p: r()}; }); })();
const TH = (() => { const r = mulberry32(9); return Array.from({length: 46}, () => ({a: r(), q: 0.36 + r() * 0.6, l: 0.12 + r() * 0.22, w: 1.5 + r() * 3, c: r() > 0.5 ? '#ffb3d6' : '#bfe6ff', k: 3 + Math.floor(r() * 4)})); })();
const SUG = (() => { const r = mulberry32(12); return Array.from({length: 46}, () => ({a: r(), v: 0.4 + r() * 0.6, p: r(), k: 6 + Math.floor(r() * 5)})); })();
const COL = ['#ffc3de', '#ff9cc8', '#ffe1ef'], COB = ['#c2e7ff', '#93ccf5', '#e6f6ff'];

export const M487CottonCandy: React.FC = () => {
  const t = useT(), grow = 0.9 + 0.12 * Math.sin(TAU * t - 0.6), bx = CX + 110 * wave(t, 1), by = 430 + 26 * wave(t, 2);
  const floss = (s: number, c: string[], k: number, seed: number) => { const ps = PUFF.map((p, i) => { const a = TAU * (k * t + p.a + seed), z = Math.cos(a); return {i, z, x: Math.sin(a) * p.w, y: p.y, r: p.r * (0.86 + 0.16 * z) * (1 + 0.03 * wave(t, 3, p.p)), c: c[p.c]}; }).sort((a, b) => a.z - b.z); return <g transform={`scale(${s})`}>{ps.map((p) => <g key={p.i}><circle cx={p.x} cy={p.y} r={p.r} fill={p.c} /><circle cx={p.x} cy={p.y} r={p.r} fill="url(#pf)" /></g>)}<g fill="none" stroke="#fff" strokeLinecap="round" opacity={0.6}>{Array.from({length: 13}, (_, i) => { const y = -150 + i * 25, w = 150 * Math.sqrt(Math.max(0.05, 1 - (y / 190) ** 2)), o = ((k * t * 3 + i * 0.27) % 1) * 2 - 1; return <path key={i} d={`M${w * Math.max(-1, o - 0.5)} ${y + 14}Q${w * o * 0.8} ${y + 30} ${w * Math.min(1, o + 0.5)} ${y - 6}`} strokeWidth={3} opacity={1 - Math.abs(o)} />; })}</g></g>; };
  const cone = <><path d="M-64 40H64L0 330Z" fill="#fff3df" /><path d="M10 40H64L0 330Z" fill="#e6c9a6" opacity={0.6} /><path d="M-52 92L54 60M-40 146L42 118M-28 200L30 176" stroke="#ff9cc8" strokeWidth={13} /></>;
  return (
    <AbsoluteFill style={{background: '#d9efff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".5" cy=".42" r=".8"><stop offset="0" stopColor="#fffaf3" /><stop offset=".55" stopColor="#dff0fb" /><stop offset="1" stopColor="#a8cdec" /></radialGradient>
          <radialGradient id="pf" cx=".36" cy=".28" r=".85"><stop offset="0" stopColor="#fff" stopOpacity=".7" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#b04a86" stopOpacity=".2" /></radialGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8fa3b5" /><stop offset=".3" stopColor="#fff" /><stop offset=".6" stopColor="#c9d6e0" /><stop offset="1" stopColor="#7f94a8" /></linearGradient>
          <radialGradient id="bw"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#dfe9f1" /><stop offset="1" stopColor="#9db2c4" /></radialGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff9cc8" /><stop offset=".4" stopColor="#ff7db6" /><stop offset="1" stopColor="#d9508f" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff6c9" /><stop offset=".3" stopColor="#ffd97a" stopOpacity=".7" /><stop offset="1" stopColor="#ffd97a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g fill="#fff" opacity={0.55}>{Array.from({length: 40}, (_, i) => <path key={i} transform={`translate(${(i % 10) * 210 + (Math.floor(i / 10) % 2) * 105} ${190 + Math.floor(i / 10) * 180}) scale(${1 + 0.2 * wave(t, 2, i * 0.17)})`} d="M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z" />)}</g>
        {/* kanopi gerai */}
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 140 - 20} -10H${i * 140 + 120}V84Q${i * 140 + 50 + 6 * wave(t, 2, i * 0.09)} 158 ${i * 140 - 20} 84Z`} fill={i % 2 ? '#fff8ee' : '#ff8fc0'} stroke="#e06aa2" strokeWidth={2} />)}<rect y={-10} width={W} height={34} fill="#e85f9f" />
        {Array.from({length: 15}, (_, i) => { const o = 0.55 + 0.45 * wave(t, 4, i / 3); return <g key={i} transform={`translate(${i * 140 - 20} ${100 + 5 * wave(t, 2, i * 0.1)})`}><circle r={38} fill="url(#gl)" opacity={o} /><circle r={9} fill="#fff3b8" /></g>; })}
        {/* kon siap di kiri kanan */}
        {[[270, 620, 0.86, 0], [1650, 620, 0.86, 1]].map(([x, y, s, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><g transform="translate(0 116)">{cone}</g>{floss(1, k ? COL : COB, k ? 1 : -1, 0.3)}</g>)}
        <path d="M130 830H410L390 1000H150ZM1510 830H1790L1770 1000H1530Z" fill="#fff8ee" /><path d="M130 830H410V852H130ZM1510 830H1790V852H1510Z" fill="#ffb3d6" /><path d="M150 900H398M1530 900H1778M154 946H394M1534 946H1774" stroke="#ffb3d6" strokeWidth={8} opacity={0.6} />
        <rect y={990} width={W} height={90} fill="#ff9cc8" /><rect y={990} width={W} height={10} fill="#fff" opacity={0.6} />
        {/* mesin */}
        <path d={`M${CX - 300} ${CY + 60}L${CX - 250} 1000H${CX + 250}L${CX + 300} ${CY + 60}Z`} fill="url(#bd)" /><g transform={`translate(${CX} 952) scale(${0.72 + 0.05 * wave(t, 2)})`}><path d="M12 -44A46 46 0 1 0 43 24A37 37 0 1 1 12 -44Z" fill="#fff3df" /></g>{[-150, 150].map((x) => <path key={x} transform={`translate(${CX + x} 950) scale(1.6)`} d="M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z" fill="#fff3df" />)}
        <path d={`M${CX - 430} ${CY}A430 110 0 0 0 ${CX + 430} ${CY}L${CX + 340} ${CY + 80}A340 74 0 0 1 ${CX - 340} ${CY + 80}Z`} fill="url(#mt)" /><ellipse cx={CX} cy={CY} rx={430} ry={110} fill="url(#mt)" /><ellipse cx={CX} cy={CY + 4} rx={404} ry={96} fill="url(#bw)" /><ellipse cx={CX} cy={CY + 16} rx={360} ry={76} fill="#c3d3e0" opacity={0.6} />
        <g fill="none" strokeLinecap="round">{TH.map((h, i) => { const a0 = TAU * (h.a + h.k * t), rx = 390 * h.q, ry = 90 * h.q, a1 = a0 + TAU * h.l; return <path key={i} d={`M${CX + Math.cos(a0) * rx * 0.86} ${CY + Math.sin(a0) * ry * 0.86}A${rx} ${ry} 0 0 1 ${CX + Math.cos(a1) * rx} ${CY + Math.sin(a1) * ry}`} stroke={h.c} strokeWidth={h.w} opacity={0.85} />; })}</g>
        <g transform={`translate(${CX} ${CY - 6})`}><ellipse cy={26} rx={82} ry={22} fill="#7f94a8" opacity={0.5} /><path d="M-66 -18V18A66 18 0 0 0 66 18V-18Z" fill="url(#mt)" />{Array.from({length: 14}, (_, i) => { const a = TAU * (t * 9 + i / 14), z = Math.cos(a); return z > 0 ? <rect key={i} x={Math.sin(a) * 64 - 3 * z} y={-4 + z * 16 - 9} width={6 * z} height={22} rx={2} fill="#5f7488" /> : null; })}<ellipse cy={-18} rx={66} ry={18} fill="#f3f8fb" /><ellipse cy={-19} rx={36} ry={9} fill="#ff7db6" /></g>
        {SUG.map((s, i) => { const u = (t * s.k + s.p) % 1, a = TAU * (s.a + t * 2) + u * 1.6, r = 0.2 + u * s.v; return <circle key={i} cx={CX + Math.cos(a) * 380 * r} cy={CY - 14 + Math.sin(a) * 86 * r - 80 * u * (1 - u)} r={3.4 * (1 - u) + 1} fill={i % 2 ? '#fff' : '#ffd0e6'} />; })}
        {/* benang naik ke batang */}
        <g fill="none" strokeLinecap="round">{Array.from({length: 26}, (_, i) => { const a = TAU * (t * 3 + i / 26), x = CX + Math.cos(a) * 330, y = CY + Math.sin(a) * 74, k = Math.sin(a) > 0; return <path key={i} d={`M${x} ${y}C${x + (bx - x) * 0.1 - 60 * Math.sin(a)} ${y - 160} ${bx + Math.cos(a + 1) * 190} ${by + 250} ${bx + Math.cos(a + 1.6) * 90} ${by + 110}`} stroke={i % 2 ? '#ffb3d6' : '#ffe1ef'} strokeWidth={k ? 3.4 : 2} opacity={k ? 0.75 : 0.45} />; })}</g>
        <g transform={`translate(${bx} ${by}) rotate(${9 * wave(t, 1, 0.25)})`}><path d="M0 -60V330" stroke="#b98a5c" strokeWidth={15} strokeLinecap="round" /><path d="M-3 -60V326" stroke="#f0d3ab" strokeWidth={5} strokeLinecap="round" />{floss(grow * 1.06, COL, 2, 0)}
          {[[-70, -60, 0], [54, -20, 0.3], [-20, 70, 0.6], [30, -120, 0.8]].map(([x, y, p], i) => <path key={i} transform={`translate(${x * 1.1} ${y * 1.1}) scale(${1.1 + 0.5 * wave(t, 2, p)})`} d="M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z" fill="#fff" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
