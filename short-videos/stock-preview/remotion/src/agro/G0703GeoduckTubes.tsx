import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Grid perspektif: tiub PVC berbaris; gelombang pancutan bergerak merentas barisan; air cetek berkilau. */
const HY = 330, RW = R(8, (j) => { const k = 0.2 + 0.8 * (j / 7) ** 1.35; return {k, y: HY + 90 + 560 * (j / 7) ** 1.35}; });
export const G0703GeoduckTubes: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#f2c9a0">
      <defs><G id="sk" c={['#f0a060', '#f7cf9c 1 .6', '#fbe6c4']} /><G id="sa" c={['#b9b2a8', '#8f8a84 1 .4', '#6b6864']} /><G id="tb" h c={['#ffffff', '#f2f0ec 1 .3', '#bfbcb6 1 .8', '#9a978f']} /><G id="ho" r c={['#2a2826', '#4a4744']} /></defs>
      <rect width={W} height={HY + 10} fill="url(#sk)" /><circle cx={1440} cy={250} r={84} fill="#fff3dc" />{R(4, (i) => <rect key={i} x={200 + i * 380 + 30 * wave(t, 1, i * 0.2)} y={90 + (i % 2) * 60} width={300} height={15} rx={8} fill="#fff6e6" opacity={0.6} />)}
      <path d="M-10 300L180 250L420 300L700 236L940 300L1200 270L1500 304L1740 250L1930 290V340H-10Z" fill="#c97f5c" opacity={0.7} /><rect y={HY - 26} width={W} height={60} fill="#7fa6ac" />{R(4, (i) => <path key={i} d={wl(-10, W + 10, 60, (x) => HY - 14 + i * 12 + 3 * Math.sin(TAU * (x / 193 - (1 + (i % 2)) * t)))} stroke="#e6f3f2" strokeWidth={4} strokeDasharray={`${70 + i * 20} 60`} fill="none" opacity={0.8} />)}
      <rect y={HY + 24} width={W} height={740} fill="url(#sa)" />
      {/* riak pasir + lopak air */}
      {R(18, (i) => { const q = (i / 17) ** 1.4, y = HY + 44 + q * 700; return <path key={i} d={wl(-10, W + 10, 50, (x) => y + (3 + 9 * q) * Math.sin(x / (40 + 130 * q) + i * 1.3))} stroke={i % 2 ? '#d6d0c4' : '#5a5753'} strokeWidth={2 + 6 * q} fill="none" opacity={0.4} />; })}
      {[[300, 470, 190], [1500, 560, 280], [760, 800, 360], [1740, 930, 300], [150, 960, 260]].map(([x, y, w], i) => <g key={i}><ellipse cx={x} cy={y} rx={w} ry={w * 0.12} fill="#f0b888" opacity={0.75} /><ellipse cx={x - w * 0.2} cy={y - w * 0.02} rx={w * 0.5} ry={w * 0.04} fill="#fff3dc" opacity={0.5 + 0.25 * wave(t, 2, i * 0.2)} /></g>)}
      {/* tiub + sifon */}
      {RW.map((w, j) => R(15, (i) => { const x = 960 + (i - 7 + (j % 2) * 0.5) * 262 * w.k; if (x < -90 || x > W + 90) return null; const s = w.k, n = (i * 3 + j * 5) % 7, u = fr(t * 2 - i * 0.055 - j * 0.1 + (n === 0 ? 0.3 : 0)), up = ss(0, 0.1, u) * (1 - ss(0.5, 0.75, u)), jet = u > 0.08 && u < 0.5 ? (u - 0.08) / 0.42 : -1; return <g key={`${j}${i}`} transform={`translate(${x} ${w.y}) scale(${s})`}>
        <ellipse cx={26} cy={6} rx={92} ry={19} fill="#3a3836" opacity={0.35} /><path d="M-50 0V-84H50V0A50 15 0 0 1 -50 0Z" fill="url(#tb)" /><ellipse cy={-84} rx={50} ry={15} fill="#f7f5f0" /><ellipse cy={-83} rx={40} ry={11} fill="url(#ho)" />
        {n < 5 && <g><path d={`M-32 -80C-34 ${-100 - 16 * up} -30 ${-110 - 22 * up} -24 ${-106 - 24 * up}Q0 ${-116 - 26 * up} 24 ${-106 - 24 * up}C30 ${-110 - 22 * up} 34 ${-96 - 16 * up} 32 -80Q0 -70 -32 -80Z`} fill="#c9b79a" stroke="#6b5f4c" strokeWidth={4} />{[0.3, 0.55, 0.8].map((q) => <path key={q} d={`M-20 ${-84 - (40 + 22 * up) * q}q20 8 40 0`} stroke="#8f8068" strokeWidth={4} fill="none" />)}<ellipse cx={-10} cy={-108 - 25 * up} rx={6} ry={3.5} fill="#3a3228" /><ellipse cx={10} cy={-108 - 25 * up} rx={6} ry={3.5} fill="#3a3228" />
          {jet >= 0 && R(13, (k) => { const v = Math.min(1, Math.max(0, jet * 1.5 - k * 0.032)); return v > 0 && v < 1 ? <circle key={k} cx={(i % 2 ? 1 : -1) * 96 * v + (k % 3) * 5} cy={-125 - 25 * up - 230 * 4 * v * (1 - v) * 0.5 + 190 * v * v} r={9 - k * 0.4} fill={k % 3 ? '#e9f8f8' : '#9fd0d2'} /> : null; })}</g>}
        {n === 5 && <path d="M-30 -84Q0 -98 30 -84Q0 -76 -30 -84Z" fill="#8a8680" />}<path d="M-38 -66V-10" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.9} /><path d="M-50 -14A50 15 0 0 0 50 -14V0A50 15 0 0 1 -50 0Z" fill="#8f8a84" opacity={0.55} /></g>; }))}
      {/* camar */}
      {[[480, 190], [580, 150]].map(([x, y], i) => { const w = 15 * wave(t, 4, i * 0.3); return <path key={i} d={`M${x - 46 + 30 * wave(t, 1)} ${y - w}Q${x - 18 + 30 * wave(t, 1)} ${y - 19} ${x + 30 * wave(t, 1)} ${y}Q${x + 18 + 30 * wave(t, 1)} ${y - 19} ${x + 46 + 30 * wave(t, 1)} ${y - w}`} stroke="#5a5753" strokeWidth={7} fill="none" strokeLinecap="round" />; })}
    </Sv>
  );
};
