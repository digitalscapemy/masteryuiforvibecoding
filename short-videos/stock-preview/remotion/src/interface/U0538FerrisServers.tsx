// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** roda ria dengan pelayan sebagai kabin | roda berputar, kabin kekal tegak, lampu | taman hiburan | depan | poster retro | merah, krim, biru | kiri */
export const U0538FerrisServers: React.FC = () => {
  const t = useT();
  const X = 1230, Y = 500, R = 360, N = 10, a = TAU * t / N * 2;
  return (
    <AbsoluteFill style={{background: '#f8ddb0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#f8ddb0" />{A(24, (i) => <path key={i} d={`M${X} ${Y}L${X + 2000 * Math.cos(i * TAU / 24)} ${Y + 2000 * Math.sin(i * TAU / 24)}L${X + 2000 * Math.cos((i + 0.5) * TAU / 24)} ${Y + 2000 * Math.sin((i + 0.5) * TAU / 24)}Z`} fill="#f5c98a" />)}{A(4, (i) => { const u = fr(i / 4 + t); return <g key={i} transform={`translate(${-200 + u * 2320} ${150 + (i % 3) * 130})`} fill="#fff6e4"><path d="M-90 24a28 28 0 0 1 10 -54a54 54 0 0 1 98 -10a40 40 0 0 1 60 64Z" /></g>; })}
        <path d="M0 900Q300 840 640 890T1260 880T1920 900V1080H0Z" fill="#2f5d8a" />{[[120, 190], [330, 130], [520, 160]].map(([x, h], i) => <g key={i}><path d={`M${x - 90} 930V${930 - h * 0.5}L${x} ${930 - h}L${x + 90} ${930 - h * 0.5}V930Z`} fill={i % 2 ? '#fff6e4' : '#d9402f'} />{[-1, 1].map((s) => <path key={s} d={`M${x + s * 30} 930V${930 - h * 0.5}L${x} ${930 - h}L${x + s * 60} ${930 - h * 0.5}V930Z`} fill={i % 2 ? '#d9402f' : '#fff6e4'} />)}<path d={`M${x} ${930 - h}v-34l${30 + 5 * wave(t, 3, i / 3)} 11l-30 11`} fill="#2f5d8a" stroke="#2f5d8a" strokeWidth={4} /></g>)}<path d="M0 930H1920V1080H0Z" fill="#234768" />
        <g stroke="#9c2b20" strokeWidth={26} strokeLinecap="round"><path d={`M${X} ${Y}L${X - 220} 960M${X} ${Y}L${X + 220} 960`} /><path d={`M${X - 130} 770H${X + 130}`} strokeWidth={16} /></g>
        <g transform={`rotate(${a * 360 / TAU} ${X} ${Y})`}>{[R, R - 70].map((r) => <circle key={r} cx={X} cy={Y} r={r} fill="none" stroke="#d9402f" strokeWidth={14} />)}{A(N, (i) => { const b = i * TAU / N, c = (r, d = 0) => `${X + r * Math.cos(b + d)} ${Y + r * Math.sin(b + d)}`; return <g key={i}><path d={`M${X} ${Y}L${c(R)}`} stroke="#d9402f" strokeWidth={10} /><path d={`M${c(R - 70)}L${c(R, TAU / N / 2)}L${c(R - 70, TAU / N)}`} stroke="#d9402f" strokeWidth={7} fill="none" /></g>; })}{A(40, (i) => { const b = i * TAU / 40; return <circle key={i} cx={X + (R + 0) * Math.cos(b)} cy={Y + R * Math.sin(b)} r={9} fill={(i + Math.floor(t * 40 + 1e-6)) % 2 ? '#fff6c8' : '#ffb52e'} />; })}</g>
        <circle cx={X} cy={Y} r={58} fill="#fff6e4" stroke="#9c2b20" strokeWidth={12} /><path d="M0 -36L10 -11L36 -11L15 6L23 32L0 16L-23 32L-15 6L-36 -11L-10 -11Z" fill="#d9402f" transform={`translate(${X} ${Y}) rotate(${a * 360 / TAU})`} />
        {A(N, (i) => { const b = i * TAU / N + a, x = X + R * Math.cos(b), y = Y + R * Math.sin(b); return <g key={i} transform={`translate(${x} ${y}) rotate(${5 * wave(t, 2, i * 0.5)})`}><path d="M0 0L-34 34M0 0L34 34" stroke="#234768" strokeWidth={7} /><rect x={-50} y={32} width={100} height={104} rx={14} fill={i % 2 ? '#2f5d8a' : '#234768'} /><path d="M-58 36Q0 4 58 36Z" fill="#ffb52e" />{[0, 1].map((j) => <g key={j}><rect x={-40} y={46 + j * 42} width={80} height={34} rx={6} fill="#fff6e4" />{[0, 1, 2].map((k) => <rect key={k} x={-33 + k * 12} y={54 + j * 42} width={7} height={18} rx={2} fill="#2f5d8a" />)}<circle cx={12} cy={63 + j * 42} r={5.5} fill="#d9402f" /><circle cx={28} cy={63 + j * 42} r={5.5} fill="#3fae7a" opacity={Math.floor(t * 40 + 1e-6 + i * 4) % 8 < 4 ? 1 : 0.35} /></g>)}<circle r={10} fill="#fff6e4" stroke="#234768" strokeWidth={5} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
