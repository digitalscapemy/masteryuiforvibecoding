import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Sci-fi bersih: badan lima segmen beralun, mata lampu memancar kon imbasan ke jaring, jaring menyala. */
const r = mulberry32(49), PL = R(70, () => [r() * W, r() * H, r()]), BU = R(16, () => [r(), r(), r()]);
export const G0749RobotFishPatrol: React.FC = () => {
  const t = useT();
  const Y0 = 600 + 20 * wave(t, 1), SG = [[250, 150, 132], [132, 176, 168], [0, 168, 162], [-124, 136, 128], [-236, 96, 92]], an = (k: number) => (2 + k * 4.4) * Math.sin(TAU * (4 * t - k * 0.13));
  let px = 0, py = 0, pa0 = 0; const J = SG.map((s, k) => { if (k === 0) { pa0 = an(0) * 0.5; return {x: 250, y: 0, a: pa0}; } const d = SG[k - 1][0] - s[0]; if (k === 1) { px = 250; py = 0; } const a = an(k); px -= d * Math.cos(a * Math.PI / 180); py -= d * Math.sin(a * Math.PI / 180); return {x: px, y: py, a}; });
  const sw = 15 * wave(t, 2), nx = (y: number, q: number) => 1560 + q * 64 + 22 * Math.sin(TAU * (y / 1200 - t) + q * 0.3), ty = Y0 + Math.tan((sw) * Math.PI / 180) * 620;
  return (
    <Sv bg="#4fc0e6">
      <defs><G id="b" c={['#bdf0fb', '#4fbfe3 1 .4', '#1670b0 1 .8', '#0d4f8c']} /><G id="w" c={['#ffffff', '#e6eef4 1 .5', '#9fb4c6']} /><G id="o" c={['#ffb56a', '#ff7a1f 1 .5', '#c94f08']} /><G id="be" h c={['#fff6c8 .75', '#fff6c8 .12']} /><G id="ey" r c={['#ffffff', '#aef4ff 1 .4', '#1fb4e6']} /><G id="ht" r c={['#fff6c8 .9', '#fff6c8 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(6, (i) => <path key={i} d={`M${100 + i * 330 + 40 * wave(t, 1, i * 0.17)} -10h130l-220 1110h-240z`} fill="#fff" opacity={0.08} />)}{PL.map((p, i) => <circle key={i} cx={p[0]} cy={p[1] + 14 * wave(t, 1, p[2])} r={2 + p[2] * 4} fill="#fff" opacity={0.3} />)}
      {/* jaring */}
      <circle cx={1590} cy={ty} r={270} fill="url(#ht)" opacity={0.55} />
      {R(8, (q) => <path key={q} d={'M' + R(24, (i) => `${nx(i * 48, q)} ${i * 48 - 8}`).join('L')} stroke="#0d3f6e" strokeWidth={7} fill="none" />)}{R(18, (i) => <path key={i} d={'M' + R(9, (q) => `${nx(i * 64, q)} ${i * 64 - 10 + 7 * Math.sin(q + TAU * t)}`).join('L')} stroke="#0d3f6e" strokeWidth={6} fill="none" />)}{R(18, (i) => R(7, (q) => { const x = nx(i * 64, q), y = i * 64 - 10 + 7 * Math.sin(q + TAU * t), d = Math.hypot((x - 1590) / 1.1, y - ty); return <circle key={`${i}-${q}`} cx={x} cy={y} r={d < 210 ? 13 : 8} fill={d < 210 ? '#ffe14a' : '#0d3f6e'} opacity={d < 210 ? 0.5 + 0.5 * (1 - d / 210) : 1} />; }))}<path d={'M' + R(24, (i) => `${nx(i * 48, 0)} ${i * 48 - 8}`).join('L')} stroke="#ff8a2a" strokeWidth={15} fill="none" />
      {/* robot */}
      <g transform={`translate(660 ${Y0})`}>
        <g transform={`translate(372 6) rotate(${sw})`}><path d="M0 -20L640 -170V170L0 20Z" fill="url(#be)" />{[0, 1, 2].map((i) => { const u = fr(t * 4 + i / 3); return <path key={i} d={`M${40 + 590 * u} ${-20 - 146 * u}Q${70 + 600 * u} 0 ${40 + 590 * u} ${20 + 146 * u}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.8 * hp(u)} />; })}</g>
        {/* ekor */}
        <g transform={`translate(${J[4].x} ${J[4].y}) rotate(${J[4].a * 1.6})`}><path d="M-44 0L-210 -150Q-170 -40 -174 0Q-170 40 -210 150Z" fill="url(#o)" stroke="#8a3a08" strokeWidth={6} strokeLinejoin="round" />{[-0.6, -0.2, 0.2, 0.6].map((q) => <path key={q} d={`M-64 ${q * 12}L-176 ${q * 120}`} stroke="#ffd0a0" strokeWidth={6} strokeLinecap="round" />)}</g>
        {[4, 3, 2, 1].map((k) => <g key={k} transform={`translate(${J[k].x} ${J[k].y}) rotate(${J[k].a})`}><rect x={-SG[k][1] / 2 - 26} y={-SG[k][2] * 0.32} width={60} height={SG[k][2] * 0.64} rx={10} fill="#2c3a48" />{[0, 1, 2].map((i) => <path key={i} d={`M${-SG[k][1] / 2 - 16 + i * 13} ${-SG[k][2] * 0.3}v${SG[k][2] * 0.6}`} stroke="#5f7488" strokeWidth={4} />)}<path d={`M${-SG[k][1] / 2 + 12} ${-SG[k][2] * 0.46}Q0 ${-SG[k][2] * 0.66} ${SG[k][1] / 2 - 9} ${-SG[k][2] * 0.5}Q${SG[k][1] / 2 + 6} 0 ${SG[k][1] / 2 - 9} ${SG[k][2] * 0.5}Q0 ${SG[k][2] * 0.66} ${-SG[k][1] / 2 + 12} ${SG[k][2] * 0.46}Q${-SG[k][1] / 2 + 26} 0 ${-SG[k][1] / 2 + 12} ${-SG[k][2] * 0.46}Z`} fill={k % 2 ? 'url(#w)' : 'url(#o)'} stroke="#5f7488" strokeWidth={5} /><path d={`M${-SG[k][1] * 0.25} ${-SG[k][2] * 0.38}Q0 ${-SG[k][2] * 0.48} ${SG[k][1] * 0.26} ${-SG[k][2] * 0.4}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.8} /><circle r={9} fill={Math.sin(TAU * (4 * t - k * 0.13)) > 0 ? '#5affd0' : '#1f7f74'} />{k === 2 && <path d="M-50 -98L-90 -176Q-10 -170 50 -106Z" fill="url(#o)" stroke="#8a3a08" strokeWidth={6} strokeLinejoin="round" />}</g>)}
        {/* kepala */}
        <g transform={`translate(${J[0].x} 0) rotate(${J[0].a})`}><rect x={-96} y={-44} width={60} height={88} rx={10} fill="#2c3a48" /><path d="M-66 -80Q20 -104 90 -56Q142 -20 142 6Q138 40 84 66Q10 98 -66 80Q-48 0 -66 -80Z" fill="url(#w)" stroke="#5f7488" strokeWidth={6} /><path d="M-54 -66Q20 -84 76 -46" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" /><path d="M-62 30Q20 52 128 26Q100 66 40 80Q-20 92 -66 80Z" fill="url(#o)" /><circle cx={64} cy={-14} r={35} fill="#2c3a48" /><circle cx={66} cy={-14} r={25} fill="url(#ey)" /><circle cx={124} cy={6} r={15} fill="#fff6c8" stroke="#2c3a48" strokeWidth={6} /></g>
        <g transform={`translate(${J[1].x + 10} 64) rotate(${18 + 16 * wave(t, 4, 0.2)})`}><path d="M30 0Q-10 110 -96 130Q-70 50 -34 -6Z" fill="url(#o)" stroke="#8a3a08" strokeWidth={6} strokeLinejoin="round" /></g>
      </g>
      {BU.map((b, i) => { const u = fr(t * 2 + b[0]); return <circle key={i} cx={260 - 60 * u + 90 * b[1]} cy={Y0 - 420 * u} r={6 + b[2] * 13} fill="#fff" fillOpacity={0.3} stroke="#fff" strokeWidth={4} opacity={hp(u)} />; })}
    </Sv>
  );
};
