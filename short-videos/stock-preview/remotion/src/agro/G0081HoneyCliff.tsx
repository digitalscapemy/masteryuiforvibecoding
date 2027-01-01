import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Flat dramatik: sarang lebah gergasi pada tebing, gelombang kilauan kawanan, tangga tali beralun. */
const HV = [[1180, 250, 150, 210], [1440, 330, 190, 270], [1700, 260, 140, 190], [1290, 560, 110, 150]];
const CRK = R(4, 46, (r) => { let x = 880 + r() * 1040, y = r() * 900, d = `M${x} ${y}`; for (let i = 0; i < 4; i++) { x += (r() - 0.5) * 90; y += 30 + r() * 80; d += `L${x} ${y}`; } return d; });
const CELL = HV.map(([, , a, b], k) => R(9 + k, 330, (r, i) => { const g = i * 2.39996, q = Math.sqrt((i + 0.5) / 330); return [Math.cos(g) * q * a, (Math.sin(g) * q * 0.5 + 0.5) * b * 1.0, r()]; }));
export const G0081HoneyCliff: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#9cc4c9'}}><Svg>
      <defs>{lg('s', [[0, '#3f7f99'], [0.6, '#b9dcd6'], [1, '#f3e3b8']])}{lg('ck', [[0, '#8a8578'], [0.5, '#6b675f'], [1, '#3f3d3b']], 0.3, 1)}{lg('sh', [[0, '#1f2226', 0], [1, '#1f2226', 0.7]])}{lg('fg', [[0, '#eef6ee', 0], [1, '#eef6ee', 0.9]])}</defs><rect width={W} height={H} fill="url(#s)" />
      <circle cx={360} cy={260} r={92} fill="#fff3cf" /><path d="M0 720L160 480L300 620L470 380L660 640L820 520L1000 760V1080H0Z" fill="#6f9fa5" /><path d="M0 860L200 660L380 800L560 620L800 860V1080H0Z" fill="#4a7d80" />
      {R(6, 30, (r, i) => <path key={i} transform={`translate(${r() * 820} ${930 + r() * 90}) scale(${0.7 + r() * 0.8})`} d="M0 -120L34 -50H18L48 10H-48L-18 -50H-34Z" fill={i % 2 ? '#1f4a45' : '#2f625a'} />)}
      <path d="M1920 0H900L860 90L930 170L880 280L960 360L900 520L980 640L930 780L1010 900L980 1080H1920Z" fill="url(#ck)" /><path d="M900 0L860 90L930 170L880 280L960 360L900 520L980 640L930 780L1010 900L980 1080H1060L1100 900L1020 780L1080 640L1000 520L1050 360L980 280L1020 170L960 90L1000 0Z" fill="#b3ad9a" opacity={0.75} />
      <path d="M1060 210L1240 120H1640L1920 180V260L1800 230L1640 250L1500 226L1320 260L1180 230Z" fill="#a39d8b" /><path d="M1060 210L1180 230L1320 260L1500 226L1640 250L1800 230L1920 260V420H1100Z" fill="url(#sh)" transform="scale(1 1)" opacity={0.5} /><path d={CRK.join('')} stroke="#2f2e2e" strokeWidth={5} opacity={0.4} fill="none" strokeLinejoin="round" /><path d={CRK.join('')} transform="translate(4 3)" stroke="#d9d3c0" strokeWidth={2.5} opacity={0.35} fill="none" />
      {HV.map(([x, y, a, b], k) => { const sw = wave(t, 1, k * 0.2) * 0.6; return <g key={k} transform={`translate(${x} ${y}) rotate(${sw})`}><path d={`M${-a * 1.02} 0C${-a * 1.1} ${b * 0.7} ${-a * 0.5} ${b * 1.12} 0 ${b * 1.12}C${a * 0.5} ${b * 1.12} ${a * 1.1} ${b * 0.7} ${a * 1.02} 0Z`} fill="#1a1512" opacity={0.45} transform="translate(22 26)" /><path d={`M${-a * 1.02} 0C${-a * 1.1} ${b * 0.7} ${-a * 0.5} ${b * 1.12} 0 ${b * 1.12}C${a * 0.5} ${b * 1.12} ${a * 1.1} ${b * 0.7} ${a * 1.02} 0Z`} fill="#4a2f12" />{CELL[k].map(([X, Y, q], i) => { const d = Math.hypot(X, Y - b * 0.4) / a, g = Math.pow(Math.max(0, Math.cos((d * 0.9 - t * 4 + k * 0.25) * TAU)), 4), w0 = Math.sqrt(Math.max(0, 1 - (Y / (b * 1.12)) ** 2)); return <ellipse key={i} cx={X * Math.max(0.5, w0)} cy={Y} rx={9} ry={6} transform={`rotate(${g * 50 + q * 40} ${X * Math.max(0.5, w0)} ${Y})`} fill={mix(q > 0.5 ? '#8a5a1c' : '#5f3a10', '#ffe08a', g)} />; })}<path d={`M${-a * 1.04} 4H${a * 1.04}`} stroke="#f2b93a" strokeWidth={22} strokeLinecap="round" /></g>; })}
      {HV.map(([x, y, a, b], k) => R(20 + k, 14, (r, i) => { const q = (t * (1 + (i % 2)) + r()) * TAU, rr = a * (1.1 + r() * 0.7); return <ellipse key={k + '-' + i} cx={x + Math.cos(q) * rr} cy={y + b * 0.6 + Math.sin(q) * rr * 0.6 + wave(t, 7, r()) * 10} rx={6} ry={4} fill="#2a1a08" />; }))}
      {(() => { const f = (u: number) => [1060 + wave(t, 1, -u * 0.5) * 22 * u, 120 + u * 980]; return <g>{[-1, 1].map((s) => <path key={s} d={'M' + Array.from({length: 24}, (_, i) => { const [x, y] = f(i / 23); return `${x + s * 32} ${y}`; }).join('L')} stroke="#e9cf98" strokeWidth={8} fill="none" />)}{Array.from({length: 22}, (_, i) => { const [x, y] = f((i + 0.5) / 22); return <path key={i} d={`M${x - 40} ${y}h80`} stroke="#b5803f" strokeWidth={13} strokeLinecap="round" />; })}</g>; })()}
      {[0, 1, 2].map((i) => <ellipse key={i} cx={(((i / 3 + t) % 1) * 3000) - 540} cy={1010 + i * 20} rx={620} ry={90} fill="#eef6ee" opacity={0.4 * Math.sin(((i / 3 + t) % 1) * Math.PI)} />)}<rect y={880} width={W} height={200} fill="url(#fg)" opacity={0.5} />
      {[0, 1].map((i) => { const q = (t + i / 2) * TAU, f = wave(t, 5, i * 0.3); return <path key={i} transform={`translate(${470 + Math.cos(q) * 260} ${470 + Math.sin(q) * 90}) scale(${1.1})`} d={`M0 0Q-40 ${-26 * f - 10} -100 ${-14 * f}Q-44 4 0 16Q44 4 100 ${-14 * f}Q40 ${-26 * f - 10} 0 0Z`} fill="#22343a" />; })}
    </Svg></AbsoluteFill>
  );
};
