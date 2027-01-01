import React from 'react';
import {TAU, useT} from '../lib';
import {arr, G, lerp, mod, S, sm, win} from './kit1720';

/** Grafik berani: pedal klip berpusing, kasut kosong klik masuk, mengayuh, kemudian lepas. */
export const P0878CleatPedal: React.FC = () => {
  const t = mod(useT() + 0.3), k = win(t, 0.08, 0.17, 0.84, 0.93), a = -Math.PI / 2 + TAU * 4 * (t < 0.2 ? 0 : t > 0.82 ? 1 : sm(0, 1, (t - 0.2) / 0.62)), CX = 960, CY = 600, R = 250, px = CX + R * Math.cos(a), py = CY + R * Math.sin(a), tilt = 14 * Math.cos(a), cl = win(t, 0.16, 0.185, 0.2, 0.26), RD = '#e3262e', BK = '#141414', lift = 180 * (1 - k), rt = -26 * (1 - k);
  return <S bg={RD}>
    <defs><G id="m" s={[[0, '#ffffff'], [1, '#a9adb3']]} /></defs>
    <circle cx={CX} cy={CY} r={470} fill="#fff" /><path d={`M${CX - 470} ${CY}A470 470 0 0 0 ${CX + 470} ${CY}Z`} fill="#f2f2f2" />{arr(3, (i) => <circle key={i} cx={CX} cy={CY} r={520 + i * 44} fill="none" stroke="#fff" strokeWidth={9 - i * 2} strokeDasharray={`${160 - i * 30} ${60 + i * 20}`} transform={`rotate(${(i % 2 ? -1 : 1) * t * 360} ${CX} ${CY})`} opacity={0.5} />)}
    <circle cx={CX} cy={CY} r={R} fill="none" stroke={BK} strokeWidth={4} strokeDasharray="4 18" strokeLinecap="round" />
    {/* engkol dan piring */}
    <g transform={`translate(${CX} ${CY}) rotate(${(a * 180) / Math.PI})`}>{arr(40, (i) => <rect key={i} x={-7} y={-176} width={14} height={18} fill={BK} transform={`rotate(${i * 9})`} />)}<circle r={162} fill={BK} /><circle r={128} fill="#fff" />{arr(5, (i) => <path key={i} d="M-24 0L-16 -140H16L24 0Z" fill={BK} transform={`rotate(${i * 72 + 36})`} />)}</g>
    <path d={`M${CX} ${CY}L${CX - R * Math.cos(a)} ${CY - R * Math.sin(a)}`} stroke="#5a5d62" strokeWidth={40} strokeLinecap="round" /><path d={`M${CX} ${CY}L${px} ${py}`} stroke={BK} strokeWidth={56} strokeLinecap="round" /><path d={`M${CX} ${CY}L${px} ${py}`} stroke="url(#m)" strokeWidth={36} strokeLinecap="round" /><circle cx={CX} cy={CY} r={44} fill={BK} /><circle cx={CX} cy={CY} r={20} fill={RD} />
    {/* pedal + kasut */}
    <g transform={`translate(${px} ${py}) rotate(${tilt})`}>
      <path d="M-118 -16Q-124 -42 -96 -44H70L112 -26Q124 -18 112 -6L70 26H-84Q-112 20 -118 -16Z" fill={BK} /><path d="M-104 -46L-92 -66H-66L-60 -44ZM70 -44L84 -62H112L104 -28Z" fill={RD} stroke={BK} strokeWidth={6} /><circle r={18} fill="url(#m)" stroke={BK} strokeWidth={6} />
      <g transform={`translate(${-30 * (1 - k)} ${-lift}) rotate(${rt})`}>
        <path d="M-78 -46H88L76 -62H-70Z" fill="#ffd21f" stroke={BK} strokeWidth={6} />
        <path d="M-262 -66C-272 -130 -268 -206 -250 -262C-214 -284 -160 -284 -128 -262C-96 -214 -30 -186 60 -158C140 -134 214 -124 222 -84Q222 -64 196 -62H-240Q-260 -62 -262 -66Z" fill="#fff" stroke={BK} strokeWidth={11} strokeLinejoin="round" /><path d="M-258 -96C-120 -84 80 -92 220 -92Q222 -64 196 -62H-240Q-260 -62 -258 -96Z" fill={BK} /><path d="M-250 -262C-214 -250 -160 -250 -128 -262" stroke={BK} strokeWidth={10} fill="none" /><path d="M-262 -150C-226 -150 -204 -190 -206 -256L-250 -262C-264 -220 -266 -190 -262 -150Z" fill={RD} />
        {[[-96, -222, 54], [-36, -192, 56], [26, -170, 58]].map(([x, y, l], i) => <path key={i} d={`M${x} ${y}l-24 ${l}`} stroke={i === 1 ? BK : RD} strokeWidth={22} strokeLinecap="round" />)}<circle cx={-112} cy={-164} r={20} fill="#ffd21f" stroke={BK} strokeWidth={7} /><path d={`M-112 -176V-152`} stroke={BK} strokeWidth={6} transform={`rotate(${t * 360} -112 -164)`} />{arr(4, (i) => <circle key={i} cx={100 + i * 24} cy={-116 + i * 4} r={5} fill={BK} />)}
      </g>
    </g>
    {cl > 0.01 && arr(10, (i) => { const b = (i / 10) * TAU, r0 = 150 + 40 * cl, q = lerp(30, 90, cl); return <path key={i} d={`M${px + r0 * Math.cos(b)} ${py - 50 + r0 * 0.7 * Math.sin(b)}l${q * Math.cos(b)} ${q * 0.7 * Math.sin(b)}`} stroke={i % 2 ? '#ffd21f' : BK} strokeWidth={15 * cl} strokeLinecap="round" />; })}
    {arr(6, (i) => <rect key={i} x={90 + (i % 3) * 64} y={90 + Math.floor(i / 3) * 64} width={40} height={40} fill={mod(i / 6 + t * 2) < 0.34 ? '#ffd21f' : '#fff'} />)}{arr(6, (i) => <rect key={i} x={1660 + (i % 3) * 64} y={890 + Math.floor(i / 3) * 64} width={40} height={40} fill={mod(i / 6 - t * 2) < 0.34 ? '#ffd21f' : BK} />)}
  </S>;
};
