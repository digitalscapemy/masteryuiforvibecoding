// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1260, Y = 610;
/** bengkel kecil dalam tempurung walnut: lampu berayun, roda berputar. */
export const Z0973WalnutWorkshop: React.FC = () => {
  const t = useT();
  const sw = 13 * wave(t, 2), lx = X - 40 + 210 * Math.sin(sw * Math.PI / 180) * 0.9;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#1e3a2c'], [0.6, '#38603c'], [1, '#22351f']]} /><RG id="in" u={[X - 30, 560, 430]} s={[[0, '#ffd98a'], [0.4, '#d98f45'], [1, '#54290f']]} /><LG id="sh" u={[X - 430, 300, X + 430, 940]} s={[[0, '#d9a366'], [0.5, '#a66b35'], [1, '#5c3315']]} /><RG id="g" s={[[0, '#fff0b8', 0.85], [0.35, '#ffd070', 0.35], [1, '#ffd070', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(16, (i) => <path key={i} d={`M${i * 130 - 20} -10L${i * 130 + 20 * hs(i, 1)} 900h${40 + 50 * hs(i, 2)}L${i * 130 + 30 + 30 * hs(i, 3)} -10Z`} fill={i % 2 ? '#162c20' : '#2c4d34'} opacity={0.6} />)}{rg(16, (i) => <circle key={i} cx={hs(i, 5) * W} cy={hs(i, 6) * 640 + 24 * wave(t, 1, hs(i, 7))} r={26 + 44 * hs(i, 8)} fill="#cfe88a" opacity={0.08 + 0.05 * wave(t, 1, hs(i, 9))} />)}
        <path d="M0 880Q480 800 960 870T1920 850V1080H0Z" fill="#3d5426" /><path d="M0 950Q480 890 1000 940T1920 920V1080H0Z" fill="#54371c" />
        {[[1680, 900, 1.3, '#c9502f'], [1790, 930, 0.8, '#e0743f'], [690, 920, 0.9, '#c9502f']].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${1.5 * wave(t, 1, i * 0.3)})`}><path d="M-20 0Q-12 -90 -14 -150H14Q12 -90 22 0Z" fill="#f2e3c4" /><path d="M-110 -140Q-96 -262 0 -266T110 -140Q0 -104 -110 -140Z" fill={c} /><path d="M-110 -140Q0 -104 110 -140Q0 -122 -110 -140Z" fill="#8a2f1a" />{[[-50, -190, 15], [10, -226, 18], [56, -176, 12]].map(([a, b, q]) => <ellipse key={a} cx={a} cy={b} rx={q} ry={q * 0.7} fill="#f7ead0" />)}</g>)}
        <ellipse cx={X} cy={962} rx={420} ry={34} fill="#1b1207" opacity={0.6} />
        {/* tempurung */}<path d={`M${X} 226C${X + 250} 236 ${X + 440} 400 ${X + 436} 610C${X + 430} 830 ${X + 250} 962 ${X} 966C${X - 250} 962 ${X - 430} 830 ${X - 436} 610C${X - 440} 400 ${X - 250} 236 ${X} 226Z`} fill="url(#sh)" />{rg(26, (i) => { const a = i * TAU / 26, p = pol(X, 598, 1, a), R0 = 386 + 8 * (i % 3), q = pol(X, 598, 1, a + 0.13); return <path key={i} d={`M${X + (p[0] - X) * R0 * 1.03} ${598 + (p[1] - 598) * (R0 * 0.87)}Q${X + (q[0] - X) * 410} ${598 + (q[1] - 598) * 352} ${X + (q[0] - X) * 424} ${598 + (q[1] - 598) * 362}`} stroke="#4f2a10" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />; })}
        <path d={`M${X} 290C${X + 210} 300 ${X + 370} 430 ${X + 366} 610C${X + 360} 790 ${X + 210} 896 ${X} 900C${X - 210} 896 ${X - 360} 790 ${X - 366} 610C${X - 370} 430 ${X - 210} 300 ${X} 290Z`} fill="url(#in)" stroke="#f0c88a" strokeWidth={13} />
        <clipPath id="c"><path d={`M${X} 296C${X + 206} 306 ${X + 362} 432 ${X + 360} 610C${X + 354} 786 ${X + 206} 890 ${X} 894C${X - 206} 890 ${X - 354} 786 ${X - 360} 610C${X - 362} 432 ${X - 206} 306 ${X} 296Z`} /></clipPath>
        <g clipPath="url(#c)">{[-1, 1].map((s) => <path key={s} d={`M${X + s * 120} 296Q${X + s * 210} 600 ${X + s * 130} 900`} stroke="#7a4218" strokeWidth={9} fill="none" opacity={0.4} />)}<path d={`M${X - 400} 796H${X + 400}V920H${X - 400}Z`} fill="#6b3a18" />{rg(9, (i) => <path key={i} d={`M${X - 380 + i * 96} 796l-24 110`} stroke="#3f200b" strokeWidth={4} />)}
          {/* rak */}<rect x={X - 330} y={500} width={190} height={13} fill="#5c3012" />{[[-310, 40, '#3f8a7a'], [-262, 58, '#e0a83c'], [-214, 34, '#c9502f'], [-176, 50, '#5f9a4a']].map(([x, h, c]) => <g key={x}><rect x={X + x} y={500 - h} width={32} height={h} rx={6} fill={c} /><rect x={X + x + 9} y={491 - h} width={14} height={10} fill="#f2dcae" /></g>)}
          {/* papan alat */}<g stroke="#4f2a10" strokeWidth={9} strokeLinecap="round" fill="none"><path d={`M${X + 190} 410v74M${X + 172} 410h36M${X + 240} 412l0 66M${X + 282} 424v60`} /><circle cx={X + 240} cy={404} r={14} /><path d={`M${X + 272} 424h22l-6 -30h-10Z`} fill="#4f2a10" /></g>
          {/* meja */}<rect x={X - 210} y={690} width={400} height={22} rx={5} fill="#a8652c" /><rect x={X - 210} y={708} width={400} height={9} fill="#6b3a18" />{[-190, 160].map((x) => <rect key={x} x={X + x} y={712} width={20} height={96} fill="#7a4218" />)}
          {[[-120, 628, 62, 12, 1, '#e0b04a'], [-15, 646, 42, 8, -1.5, '#c9793a'], [262, 700, 84, 16, 1, '#b8863a']].map(([x, y, q, n, s, c], i) => <g key={i} transform={`translate(${X + x} ${y}) rotate(${s * t * 360})`}>{rg(n, (j) => <rect key={j} x={-6} y={-q - 9} width={12} height={16} rx={3} fill={c} transform={`rotate(${j * 360 / n})`} />)}<circle r={q} fill={c} /><circle r={q * 0.72} fill="#54290f" />{rg(4, (j) => <rect key={`s${j}`} x={-5} y={-q * 0.8} width={10} height={q * 0.8} fill={c} transform={`rotate(${j * 90})`} />)}<circle r={q * 0.24} fill={c} /></g>)}
          <g transform={`translate(${X + 110} 690)`}><rect x={-40} y={-16} width={80} height={16} fill="#5c3012" /><path d="M-26 -16V-60Q-26 -96 0 -96T26 -60V-16Z" fill="#bfe8e0" opacity={0.75} /><circle cy={-52} r={16 + 3 * wave(t, 3)} fill="#eafff6" /><circle cy={-52} r={40} fill="#9fffe0" opacity={0.25 + 0.12 * wave(t, 3)} /></g>
          <g transform={`rotate(${-sw} ${X - 40} 290)`}><path d={`M${X - 40} 280V450`} stroke="#3f200b" strokeWidth={6} /><path d={`M${X - 82} 486Q${X - 74} 446 ${X - 40} 444T${X + 2} 486Z`} fill="#3f8a7a" /><circle cx={X - 40} cy={492} r={19} fill="#fff6d0" /></g><circle cx={lx} cy={500} r={300} fill="url(#g)" opacity={0.75} /></g>
        {/* lumut, daun */}{rg(70, (i) => { const x = 820 + i * 13 + 8 * hs(i, 1), h = 24 + 40 * hs(i, 2); return <path key={i} d={`M${x} 990Q${x + 4} ${980 - h * 0.5} ${x + 16 * (hs(i, 3) - 0.5) + 6 * wave(t, 1, hs(i, 4))} ${980 - h}`} stroke={['#7fae3f', '#5c8f34', '#9cc95a'][i % 3]} strokeWidth={6} strokeLinecap="round" fill="none" />; })}{rg(4, (i) => <g key={i} transform={`translate(${[560, 1000, 1540, 260][i]} ${[1010, 1040, 1030, 1000][i]}) rotate(${[20, -24, 10, -10][i]})`}><path d="M-80 0Q-30 -50 90 0Q-20 44 -80 0Z" fill={['#c9702f', '#e0a03c', '#b04a24', '#d98a34'][i]} /><path d="M-80 0H84" stroke="#5c2c10" strokeWidth={4} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
