// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';



/** Kaktus saguaro menerima isyarat; bunga membuka dan gelombang, poster retro gurun. */
export const Z0375CactusAntenna: React.FC = () => {
  const t = useT();
  const op = 0.5 - 0.5 * Math.cos(TAU * t), e = 0.25 + 0.75 * op, fl = (x, y, s, d, a = 0) => <g key={x} transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (0.5 + 0.5 * e)})`}>{[-64, -38, -12, 12, 38, 64].map((q) => <path key={q} d="M0 0C-16 -18 -13 -46 0 -58C13 -46 16 -18 0 0Z" fill={Math.abs(q) > 40 ? '#e23f72' : '#ff7aa2'} transform={`rotate(${q * (0.3 + 0.85 * e)})`} />)}<circle cy={-10} r={10} fill="#ffd34a" /></g>, sunY = 560 + 20 * wave(t, 1);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2643a" /><stop offset="0.5" stopColor="#f99a4a" /><stop offset="1" stopColor="#ffd58a" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" /><g transform={`translate(1290 ${sunY})`}><g fill="#ffe2a0" opacity={0.28}>{Array.from({length: 18}, (_, i) => <path key={i} d="M0 0L-64 -1500H64Z" transform={`rotate(${i * 20 + t * 20})`} />)}</g><circle r={300} fill="#ffe2a0" /><circle r={250} fill="#fff2cc" /></g>
<g fill="none" stroke="#8a2f4a" strokeWidth={9} strokeLinecap="round">{[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1, q = 760 - u * 600; return <g key={i} opacity={Math.sin(Math.PI * u) * 0.8}>{[-1, 1].map((s) => <path key={s} d={`M${1290 + s * q * 0.72} ${330 - q * 0.52}A${q} ${q} 0 0 ${s > 0 ? 1 : 0} ${1290 + s * q * 0.97} ${330 + q * 0.06}`} />)}</g>; })}</g>
<path d="M0 760H210L250 560H470L500 620H640L690 790H1920V1080H0Z" fill="#c8484a" /><path d="M1500 790L1560 600H1700L1740 660H1860L1920 760V1080H1500Z" fill="#b53f4c" /><path d="M0 840Q420 780 900 830T1920 810V1080H0Z" fill="#8a2f4a" /><path d="M0 940Q520 880 1100 930T1920 920V1080H0Z" fill="#5a1f3c" />
{[[240, 880, 0.34], [620, 870, 0.26], [1740, 880, 0.36]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#3f5a3c"><rect x={-44} y={-420} width={88} height={440} rx={44} /><path d="M-44 -160H-120Q-150 -160 -150 -200V-300" stroke="#3f5a3c" strokeWidth={58} fill="none" strokeLinecap="round" /><path d="M44 -210H110Q140 -210 140 -250V-330" stroke="#3f5a3c" strokeWidth={58} fill="none" strokeLinecap="round" /></g>)}
<g strokeLinecap="round" fill="none"><path d="M1290 980V330" stroke="#23663f" strokeWidth={150} /><path d="M1290 720H1120Q1070 720 1070 670V500" stroke="#23663f" strokeWidth={96} /><path d="M1290 640H1460Q1510 640 1510 590V400" stroke="#23663f" strokeWidth={96} /><g stroke="#3f9a5a" strokeWidth={11}>{[-46, -16, 16, 46].map((o) => <path key={o} d={`M${1290 + o} 980V${330 - Math.sqrt(Math.max(0, 3000 - o * o)) * 0.6}`} />)}{[-26, 0, 26].map((o) => <path key={o} d={`M${1070 + o} ${480}V670Q${1070 + o} ${720 - o} 1120 ${720 - o}H1208`} />)}{[-26, 0, 26].map((o) => <path key={o} d={`M${1510 + o} ${380}V590Q${1510 + o} ${640 + o} 1460 ${640 + o}H1372`} />)}</g><g stroke="#f4e3bd" strokeWidth={5}>{Array.from({length: 40}, (_, i) => { const x = 1230 + (i % 4) * 40, y = 350 + Math.floor(i / 4) * 58 + (i % 2) * 20; return <path key={i} d={`M${x - 6} ${y - 7}L${x} ${y}L${x + 6} ${y - 7}`} />; })}</g></g>{fl(1290, 262, 1.5, 0)}{fl(1240, 280, 1.1, 0, -36)}{fl(1342, 280, 1.1, 0, 36)}{fl(1070, 456, 1.1, 0.2)}{fl(1510, 356, 1.1, 0.4)}
{[[1290, 180], [1070, 390], [1510, 290]].map(([x, y], i) => { const w = pulse((t * 2) % 1, 0.95 - i * 0.12, 0.2); return <circle key={i} cx={x} cy={y} r={11 + 12 * w} fill="#fff6d8" opacity={0.25 + 0.75 * w} />; })}{[[900, 970, 44], [1660, 990, 54], [300, 1000, 50]].map(([x, y, q], i) => <path key={i} d={`M${x - q} ${y}Q${x - q} ${y - q * 0.9} ${x} ${y - q}T${x + q} ${y}Z`} fill="#8a2f4a" />)}
    </svg></AbsoluteFill>
  );
};
