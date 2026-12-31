import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Dinding jam mid-century tanpa angka: jarum kelam-kabut berputar pada kelajuan berbeza, kemudian selaras seketika. */
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const CL = [{x: 830, y: 300, r: 180, s: 0, m: 7, h: 1}, {x: 1230, y: 250, r: 130, s: 1, m: -9, h: -1}, {x: 1610, y: 330, r: 200, s: 2, m: 11, h: 1}, {x: 1080, y: 640, r: 210, s: 3, m: -8, h: -1}, {x: 1470, y: 760, r: 170, s: 4, m: 13, h: 2}, {x: 730, y: 690, r: 130, s: 5, m: 10, h: 1}, {x: 1790, y: 740, r: 100, s: 1, m: -12, h: -2}];
const OR = '#e8662f', MU = '#e5a92e', TE = '#1f7d7a', BR = '#4b2c1d', CR = '#fbf0da', OL = '#7c8a3a';
const Case: React.FC<{s: number; r: number; pul: number}> = ({s, r, pul}) => {
  if (s === 0) return <g>{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><path d={`M0 ${-r * 0.5}V${-r * 0.93}`} stroke={BR} strokeWidth={r * 0.035} /><circle cy={-r * 0.95} r={r * 0.075} fill={[OR, MU, TE][i % 3]} /></g>)}<circle r={r * 0.6} fill={CR} stroke={BR} strokeWidth={r * 0.05} /></g>;
  if (s === 1) return <g><circle r={r} fill={TE} /><circle r={r * 0.8} fill={CR} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M0 ${-r * 0.74}V${-r * (i % 3 ? 0.66 : 0.58)}`} stroke={BR} strokeWidth={r * 0.05} />)}</g>;
  if (s === 2) return <g>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d={`M${-r * 0.05} ${-r * 0.5}L0 ${-r * (i % 2 ? 0.82 : 1)}L${r * 0.05} ${-r * 0.5}Z`} fill={i % 2 ? '#a8703a' : BR} />)}<circle r={r * 0.56} fill={MU} /><circle r={r * 0.46} fill={CR} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={Math.cos(i * 1.5708) * r * 0.39} cy={Math.sin(i * 1.5708) * r * 0.39} r={r * 0.035} fill={BR} />)}</g>;
  if (s === 3) return <g><path d={`M0 ${-r}C${r * 0.75} ${-r} ${r} ${-r * 0.75} ${r} 0S${r * 0.75} ${r} 0 ${r}S${-r} ${r * 0.75} ${-r} 0S${-r * 0.75} ${-r} 0 ${-r}Z`} fill={OR} /><circle r={r * 0.78} fill={CR} />{Array.from({length: 12}, (_, i) => <rect key={i} transform={`rotate(${i * 30})`} x={-r * 0.03} y={-r * 0.72} width={r * 0.06} height={r * 0.14} rx={r * 0.03} fill={i % 3 ? MU : BR} />)}</g>;
  if (s === 4) return <g>{Array.from({length: 8}, (_, i) => <ellipse key={i} transform={`rotate(${i * 45})`} cy={-r * 0.72} rx={r * 0.22} ry={r * 0.3} fill={i % 2 ? MU : OL} />)}<circle r={r * 0.62} fill={BR} /><circle r={r * 0.53} fill={CR} />{Array.from({length: 12}, (_, i) => <circle key={i} cx={Math.cos(i * 0.5236) * r * 0.44} cy={Math.sin(i * 0.5236) * r * 0.44} r={r * 0.025} fill={BR} />)}</g>;
  return <g><g transform={`rotate(${pul})`}><path d={`M0 0V${r * 1.45}`} stroke={BR} strokeWidth={r * 0.06} /><circle cy={r * 1.45} r={r * 0.2} fill={MU} stroke={BR} strokeWidth={r * 0.04} /></g><path d={`M${-r * 0.95} ${-r * 0.3}L0 ${-r * 1.12}L${r * 0.95} ${-r * 0.3}L${r * 0.75} ${r * 0.85}H${-r * 0.75}Z`} fill={OL} stroke={BR} strokeWidth={r * 0.05} strokeLinejoin="round" /><circle r={r * 0.62} fill={CR} />{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d={`M0 ${-r * 0.56}V${-r * 0.42}`} stroke={BR} strokeWidth={r * 0.07} />)}</g>;
};
export const W476ClockWall: React.FC = () => {
  const t = useT(), u = 0.42 + 0 * t, k = t < 0.76 ? ez(t / 0.76) * 0.7 + 0.3 * (t / 0.76) : 1, sync = Math.exp(-(((t - 0.87) / 0.06) ** 2)); void u;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="p" width="160" height="160" patternUnits="userSpaceOnUse"><rect width="160" height="160" fill="#f0c46a" /><path d="M80 0C110 50 110 110 80 160C50 110 50 50 80 0Z" fill="#edb953" /><path d="M0 80C30 30 30 -30 0 -80ZM160 80C130 30 130 -30 160 -80ZM0 240C30 190 30 130 0 80ZM160 240C130 190 130 130 160 80Z" fill="#edb953" /></pattern><linearGradient id="f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f0c46a" /><stop offset="0.75" stopColor="#f0c46a" stopOpacity="0" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#p)" /><rect width={900} height={H} fill="url(#f)" />
      <rect y={960} width={W} height={120} fill={BR} /><rect y={960} width={W} height={12} fill="#7a4b32" />
      {CL.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${sync * wave(t, 18, i * 0.1) * 1.4})`}><g transform="translate(16 22)" opacity={0.2}><circle r={c.r * 0.96} fill={BR} /></g><Case s={c.s} r={c.r} pul={wave(t, 6) * 16} />
        <g transform={`scale(${c.s === 2 ? 0.78 : c.s === 4 || c.s === 5 || c.s === 0 ? 0.86 : 1.1})`}><g transform={`rotate(${c.h * 360 * k + 305})`}><path d={`M${-c.r * 0.045} ${c.r * 0.1}L${-c.r * 0.03} ${-c.r * 0.36}L0 ${-c.r * 0.42}L${c.r * 0.03} ${-c.r * 0.36}L${c.r * 0.045} ${c.r * 0.1}Z`} fill={BR} /></g><g transform={`rotate(${c.m * 360 * k + 60})`}><path d={`M${-c.r * 0.03} ${c.r * 0.13}L${-c.r * 0.018} ${-c.r * 0.55}L0 ${-c.r * 0.6}L${c.r * 0.018} ${-c.r * 0.55}L${c.r * 0.03} ${c.r * 0.13}Z`} fill={BR} /></g><g transform={`rotate(${Math.floor(t * 60) * 6 + 6 * ez(((t * 60) % 1) / 0.25)})`}><path d={`M0 ${c.r * 0.18}V${-c.r * 0.56}`} stroke={OR} strokeWidth={c.r * 0.02} strokeLinecap="round" /></g><circle r={c.r * 0.065} fill={OR} stroke={BR} strokeWidth={c.r * 0.02} /></g>
        {sync > 0.05 && [-34, 0, 34].map((a) => <path key={a} transform={`rotate(${a})`} d={`M0 ${-c.r * 1.16 - 8}v${-c.r * 0.16}`} stroke={OR} strokeWidth={9} strokeLinecap="round" opacity={sync} />)}</g>)}
      <g transform="translate(330 960)"><path d="M-70 0L-52 -150H52L70 0Z" fill={TE} /><path d="M-52 -150H52L56 -118H-56Z" fill="#2f9a96" />{[-62, -34, -8, 22, 52].map((a, i) => <path key={a} transform={`translate(0 -150) rotate(${a + wave(t, 1, i * 0.2) * 2.5})`} d="M0 0C-34 -90 -26 -200 0 -270C26 -200 34 -90 0 0Z" fill={i % 2 ? OL : '#96a54a'} />)}</g>
    </svg></AbsoluteFill>
  );
};
