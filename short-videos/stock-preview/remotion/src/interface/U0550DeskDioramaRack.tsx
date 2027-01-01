// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** rak pelayan dalam balang kubah kaca | habuk berkilau, lampu kelip | alas kayu | depan | render licin | emas, hijau tua | kiri */
export const U0550DeskDioramaRack: React.FC = () => {
  const t = useT();
  const X = 1260;
  return (
    <AbsoluteFill style={{background: '#0c2a22'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.65" cy="0.45" r="0.8" c="#2f6b55,#143f33,#071c16" /><LG id="gl" h c="#ffffff4d,#ffffff0a,#ffffff05,#ffffff12,#ffffff59" /><LG id="wd" h c="#4a2a14,#a56a38,#c98f55,#7a4823,#3a1f0e" /><LG id="rk" h c="#3a4250,#6b7688,#2c333f" /><LG id="br" c="#fff0b8,#d9a441,#7d5717" /><RG id="gw" c="#ffe3a066,#ffe3a000" /><RG id="ms" cx="0.5" cy="0.2" r="0.8" c="#8fc45a,#4f8a3a,#2c5a26" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 850H1920V1080H0Z" fill="#06170f" opacity={0.7} /><ellipse cx={X} cy={560} rx={620} ry={520} fill="url(#gw)" /><Sh x={X + 30} y={985} rx={520} ry={50} o={0.75} />
        <path d={`M${X - 380} 880V930Q${X - 380} 985 ${X} 985T${X + 380} 930V880Z`} fill="url(#wd)" /><ellipse cx={X} cy={880} rx={380} ry={72} fill="#b97c45" /><ellipse cx={X} cy={880} rx={380} ry={72} fill="none" stroke="#e0aa70" strokeWidth={4} />{[330, 260].map((r) => <ellipse key={r} cx={X} cy={880} rx={r} ry={r * 0.19} fill="none" stroke="#8a5529" strokeWidth={3} opacity={0.6} />)}<path d={`M${X - 380} 918Q${X - 370} 968 ${X} 968T${X + 380} 918`} stroke="url(#br)" strokeWidth={9} fill="none" />
        <ellipse cx={X} cy={868} rx={286} ry={52} fill="url(#ms)" />{A(40, (i) => { const r = mulberry32(i + 7), a = r() * TAU, q = Math.sqrt(r()); return <ellipse key={i} cx={X + 270 * q * Math.cos(a)} cy={862 + 44 * q * Math.sin(a)} rx={12 + r() * 16} ry={7 + r() * 8} fill={['#5f9a42', '#7fb552', '#3f7a33'][i % 3]} />; })}
        {[[-210, 860, 1], [-160, 886, 0.7], [205, 868, 1.1], [150, 892, 0.65]].map(([x, y, s], i) => <g key={i} transform={`translate(${X + x} ${y}) scale(${s}) rotate(${1.5 * wave(t, 1, i / 4)})`}><rect x={-5} y={-24} width={10} height={26} fill="#6b4525" />{[0, 1, 2].map((j) => <path key={j} d={`M0 ${-130 + j * 32}L${24 + j * 9} ${-66 + j * 26}H${-24 - j * 9}Z`} fill={['#4f9a5a', '#3f864c', '#337341'][j]} />)}</g>)}
        <g><path d={`M${X - 104} 330L${X + 60} 330L${X + 110} 306H${X - 54}Z`} fill="#8b97a9" /><path d={`M${X + 60} 330L${X + 110} 306V846L${X + 60} 880Z`} fill="#1f252e" /><rect x={X - 104} y={330} width={164} height={550} fill="url(#rk)" /><rect x={X - 92} y={344} width={140} height={522} fill="#14181f" />{A(11, (i) => <g key={i}><rect x={X - 88} y={350 + i * 47} width={132} height={40} rx={4} fill={i % 4 === 2 ? '#8a6a2e' : '#2e3643'} />{A(5, (j) => <rect key={j} x={X - 80 + j * 11} y={358 + i * 47} width={6} height={24} rx={2} fill="#596577" />)}{[0, 1, 2].map((j) => { const o = 0.5 + 0.5 * wave(t, 2 + ((i + j) % 4), i * 0.31 + j * 0.2), c = ['#6fffb0', '#ffd86a', '#7fd4ff'][j]; return <g key={j}><circle cx={X - 8 + j * 18} cy={370 + i * 47} r={12} fill={c} opacity={0.22 * o} /><circle cx={X - 8 + j * 18} cy={370 + i * 47} r={4.5} fill={c} opacity={0.3 + 0.7 * o} /></g>; })}</g>)}</g>
        {A(46, (i) => { const r = mulberry32(i + 60), a = r() * TAU, k = 1 + (i % 2), q = 60 + r() * 200, u = fr(r() + t * k), x = X + q * Math.cos(a + TAU * t * (i % 2 ? 1 : -1)), y = 850 - u * 640, o = Math.sin(Math.PI * u) * (0.4 + 0.6 * Math.max(0, wave(t, 3 + (i % 3), r()))); return Math.abs(x - X) < 285 ? <path key={i} d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z" fill="#ffe9a8" opacity={o} transform={`translate(${x} ${y}) scale(${0.6 + r() * 1.1})`} /> : null; })}
        <path d={`M${X - 310} 872V420A310 310 0 0 1 ${X + 310} 420V872A310 58 0 0 1 ${X - 310} 872Z`} fill="url(#gl)" stroke="#fff" strokeOpacity={0.5} strokeWidth={4} /><path d={`M${X - 262} 800V430Q${X - 256} 250 ${X - 130} 180`} stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.3} /><path d={`M${X + 272} 760V500`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.3} /><circle cx={X} cy={82} r={30} fill="url(#br)" /><ellipse cx={X} cy={110} rx={28} ry={8} fill="url(#br)" /><ellipse cx={X} cy={872} rx={310} ry={58} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};
