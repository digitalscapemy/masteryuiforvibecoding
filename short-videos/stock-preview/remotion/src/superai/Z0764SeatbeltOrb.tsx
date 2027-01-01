import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** orb memakai tali keledar dalam kereta mainan | kereta bergerak, bukit lalu */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Bola berkilat. */
const Ba: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => {
  const id = `b${c.slice(1)}`;
  return <><defs><radialGradient id={id} cx={0.36} cy={0.3} r={0.75}><stop offset={0} stopColor={sh(c, 0.72)} /><stop offset={0.28} stopColor={sh(c, 0.18)} /><stop offset={0.7} stopColor={sh(c, -0.18)} /><stop offset={1} stopColor={sh(c, -0.5)} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const off = 1920 * 2 * t, rd = (x: number) => 800 + 26 * Math.sin((x + off) / 960 * TAU) + 12 * Math.sin((x + off) / 480 * TAU + 1), X = 960, y1 = rd(X - 190), y2 = rd(X + 190), an = Math.atan2(y2 - y1, 380) * 180 / Math.PI, cy = (y1 + y2) / 2, bn = 7 * Math.sin((X + off) / 240 * TAU);
const cl2 = (d: string, c: string, k: string | number = 0) => <g key={k}><path d={d} fill={sh(c, -0.28)} transform="translate(5 9)" /><path d={d} fill={c} /></g>, hill = (y: number, A: number, L: number, k: number, c: string, i: number) => { let d = `M-20 1100V${y}`; for (let x = -20; x <= 1950; x += 24) d += `L${x} ${(y - A * (0.5 + 0.5 * Math.sin((x + 1920 * k * t) / L * TAU))).toFixed(1)}`; return <g key={i}>{cl2(d + 'L1950 1100Z', c)}</g>; };
return <>
  <Bg c={['#aee3f2', '#dcf3ec', '#fff3d2']} /><circle cx={1560} cy={230} r={90} fill="#ffcf4a" />{N(12).map((i) => <path key={i} d="M0 -112V-142" stroke="#ffcf4a" strokeWidth={17} strokeLinecap="round" transform={`translate(1560 230) rotate(${i * 30 + 60 * t})`} />)}{N(3).map((i) => <g key={i} transform={`translate(${mod(i * 740 - 2220 * t, 2220) - 160} ${170 + i * 60})`}>{[[-60, 10, 44], [0, -16, 62], [66, 8, 48], [20, 22, 50]].map(([x, y, r], j) => <circle key={j} cx={x} cy={y} r={r} fill={j === 3 ? '#eef8fb' : '#fff'} />)}</g>)}
  {hill(640, 130, 960, 1, '#a9dc8f', 0)}{hill(740, 90, 640, 1, '#7cc777', 1)}{N(6).map((i) => { const x = mod(i * 320 - 1920 * t, 1920 + 0) - 0, xx = mod(x + 100, 1920) - 60; return <g key={i} transform={`translate(${xx} ${720 - 40 * Math.sin(i * 2)})`}>{cl2('M-9 0V-50H9V0Z', '#a86f42')}<circle cy={-88} r={48} fill="#4fa860" /><circle cx={-14} cy={-100} r={20} fill="#7cc98a" /></g>; })}
  {(() => { let d = `M-20 1100V${rd(-20)}`, e = ''; for (let x = -20; x <= 1950; x += 20) { d += `L${x} ${rd(x).toFixed(1)}`; } for (let i = -1; i < 17; i++) { const x = i * 120 - mod(off, 120); e += `M${x} ${rd(x) + 46}L${x + 54} ${rd(x + 54) + 46}`; } return <>{cl2(d + 'L1950 1100Z', '#8a93a8')}<path d={e} stroke="#fff3d2" strokeWidth={13} strokeLinecap="round" /><path d={d.replace(/L/g, 'L') + 'L1950 1100Z'} fill="#6fb56a" transform="translate(0 96)" /></>; })()}
  {N(7).map((i) => { const x = mod(i * 320 - off, 2240) - 140; return <g key={i} transform={`translate(${x} ${rd(x) + 150 + (i % 3) * 30})`}>{N(5).map((j) => <circle key={j} cx={Math.cos(j * TAU / 5) * 14} cy={Math.sin(j * TAU / 5) * 14} r={12} fill={['#ff9f7a', '#fff', '#ffd25a'][i % 3]} />)}<circle r={9} fill="#e8703a" /></g>; })}
  <g transform={`translate(${X} ${cy}) rotate(${an})`}><ellipse cy={2} rx={330} ry={15} fill="#3a3f55" opacity={0.3} />{N(3).map((i) => { const u = mod(t * 8 + i / 3); return <circle key={i} cx={-330 - u * 150} cy={-60 - u * 40} r={13 + u * 28} fill="#fff" opacity={0.7 * (1 - u)} />; })}
    <g transform={`translate(0 ${-4 * Math.abs(wave(t, 12))})`}>{cl2('M90 -190L150 -300', '#7f8aa0', 'x')}<path d="M100 -190L150 -296L176 -292L140 -190Z" fill="#c9ecf5" opacity={0.8} /><path d="M148 -298L106 -188" stroke="#5f6b85" strokeWidth={13} strokeLinecap="round" />
      <path d="M-170 -160V-290Q-170 -326 -134 -326Q-100 -326 -100 -290V-150Z" fill="#8a4f2e" /><path d="M-160 -170V-286Q-160 -312 -138 -314" stroke="#b5764a" strokeWidth={11} strokeLinecap="round" fill="none" />
      <g transform={`translate(-16 ${-236 - bn * 0.5}) rotate(${-an * 0.5 + bn * 0.5})`}><Gl x={0} y={0} r={190} c="#7fe0ff" o={0.55} /><Ba x={0} y={0} r={96} c="#4fc0f0" />{[6, 58].map((x) => <g key={x}><ellipse cx={x} cy={-16} rx={14} ry={19 * (1 - 0.9 * pulse(mod(t * 3), 0.4, 0.03))} fill="#fff" /><ellipse cx={x + 4} cy={-14} rx={7} ry={10 * (1 - 0.9 * pulse(mod(t * 3), 0.4, 0.03))} fill="#26425a" /></g>)}<path d="M14 16Q34 36 54 16" stroke="#26425a" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      <path d={`M-106 ${-310}Q-20 ${-240 - bn * 0.5} 66 ${-166}`} stroke="#d95a26" strokeWidth={31} fill="none" strokeLinecap="round" /><path d={`M-106 ${-312}Q-20 ${-243 - bn * 0.5} 66 ${-168}`} stroke="#ff8f4a" strokeWidth={22} fill="none" strokeLinecap="round" />
      {cl2('M-300 -60C-310 -150 -270 -176 -210 -178H150C230 -178 300 -150 306 -90Q310 -40 280 -36H-280Q-298 -40 -300 -60Z', '#f2604a', 'b')}<path d="M-270 -130Q-250 -152 -200 -152H60" stroke="#ff9f8a" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-300 -84H304" stroke="#fff3d2" strokeWidth={15} /><circle cx={286} cy={-112} r={23} fill="#fff6c9" /><path d="M310 -112L560 -150V-50Z" fill="#fff6c9" opacity={0.25} /><rect x={44} y={-182} width={46} height={32} rx={8} fill="#dfe6ee" /></g>
    {[-190, 190].map((x) => <g key={x} transform={`translate(${x} -46) rotate(${off / 52 * 57.2958 * 0 + 360 * 12 * t})`}><circle r={58} fill="#3a3f55" /><circle r={31} fill="#ffcf4a" />{N(5).map((i) => <circle key={i} cy={-18} r={6} fill="#e8703a" transform={`rotate(${i * 72})`} />)}</g>)}</g>
</>;
};

export const Z0764SeatbeltOrb: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
