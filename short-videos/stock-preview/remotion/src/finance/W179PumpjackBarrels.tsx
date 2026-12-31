import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cukilan kayu hitam + jingga karat: pam angguk minyak mengangguk; tong bersusun menaik seperti carta di kiri. */
const K = '#17130f', OR = '#d9602a', PA = '#efe3cb', r = mulberry32(93); void r;
const wedge = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a); return `M${x} ${y}L${x + c * l * 0.4 - s * w} ${y + s * l * 0.4 + c * w}L${x + c * l} ${y + s * l}L${x + c * l * 0.4 + s * w} ${y + s * l * 0.4 - c * w}Z`; };
const cut = (n: number, seed: number, f: (i: number, q: () => number) => string) => { const q = mulberry32(seed); return Array.from({length: n}, (_, i) => f(i, q)).join(''); };
const SKY = Array.from({length: 13}, (_, i) => 60 + i * 50), GND = cut(300, 3, (i, q) => { const y = 880 + q() ** 1.2 * 200; return wedge(q() * W, y, (q() - 0.5) * 0.12, 60 + q() * 190, 2 + q() * 4.4); });
const BR = cut(22, 5, (i, q) => wedge(30 + q() * 34, -108 + q() * 40, Math.PI / 2, 30 + q() * 44, 3)) + cut(8, 6, (i, q) => wedge(-52 + q() * 14, -108 + q() * 40, Math.PI / 2, 26 + q() * 30, 2.4));
const Barrel: React.FC<{x: number; y: number; o?: boolean}> = ({x, y, o}) => <g transform={`translate(${x} ${y})`}><path d="M-68 0V-124C-68 -146 68 -146 68 -124V0C68 22 -68 22 -68 0Z" fill={o ? OR : PA} stroke={K} strokeWidth={9} /><path d={BR} fill={K} /><path d="M-68 -84C-68 -64 68 -64 68 -84M-68 -40C-68 -20 68 -20 68 -40" stroke={K} strokeWidth={8} fill="none" /><ellipse cy={-125} rx={68} ry={17} fill={o ? '#f08a4e' : '#fff7e6'} stroke={K} strokeWidth={8} /><ellipse cx={26} cy={-126} rx={12} ry={4} fill={K} /></g>;

export const W179PumpjackBarrels: React.FC = () => {
  const t = useT(), K2 = 3, ph = TAU * K2 * t, a = Math.sin(ph) * 13, X = 1270, PY = 430, rad = (a * TAU) / 360;
  const tail = [X - 300 * Math.cos(rad) * -1 + 0, PY - 0]; void tail;
  const back = [X + 292 * Math.cos(rad), PY + 292 * Math.sin(rad)], cr = [X + 290, 790], cA = -ph + Math.PI, pin = [cr[0] + Math.cos(cA + 1.57) * 62, cr[1] + Math.sin(cA + 1.57) * 62 * 1]; // engkol
  const hx = X - 372, rodY = PY + 250 - Math.sin(rad) * 330;
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={PA} /><circle cx={840} cy={500} r={300} fill={OR} />
        {SKY.map((y, i) => <path key={i} d={Array.from({length: 7}, (_, k) => { const L = 340, x = (((k * L + (i % 2 ? 1 : -1) * t * L * 1 + i * 90) % (7 * L)) + 7 * L) % (7 * L) - L; return wedge(x, y + Math.sin(i * 2.3) * 9, 0, 240 + ((i * 37) % 80), 3 + (i % 3) * 2); }).join('')} fill={K} opacity={0.85} />)}
        <circle cx={840} cy={500} r={300} fill={OR} opacity={0.72} /><path d={cut(80, 9, (i, q) => { const m = q() * TAU, d = 180 + q() * 100; return wedge(840 + Math.cos(m) * d, 500 + Math.sin(m) * d, m, 50 + q() * 60, 4); })} fill={PA} opacity={0.75} />
        <path d="M0 860L160 790L330 830L520 760L700 840L1000 800L1500 830L1720 770L1920 820V1090H0Z" fill={K} /><path d={cut(120, 11, (i, q) => wedge(q() * W, 812 + q() * 50, 1.2 + q() * 0.6, 26 + q() * 40, 3))} fill={PA} /><path d="M0 890C500 866 1400 872 1920 890V1090H0Z" fill={PA} /><path d="M0 890C500 866 1400 872 1920 890" stroke={K} strokeWidth={10} fill="none" /><path d={GND} fill={K} />
        {/* tong menaik */}
        {[1, 2, 3, 4].map((n, i) => Array.from({length: n}, (_, j) => <Barrel key={`${i}${j}`} x={150 + i * 164} y={950 - j * 142} o={j === n - 1} />))}
        {/* tapak pam */}
        <path d={`M${X - 150} 960H${X + 420}V1000H${X - 150}Z`} fill={K} /><path d={cut(30, 13, (i, q) => wedge(X - 140 + q() * 500, 968 + q() * 24, 0, 40 + q() * 50, 3))} fill={PA} />
        <g stroke={K} strokeLinejoin="round" fill="none"><path d={`M${X} ${PY + 20}L${X - 120} 960M${X} ${PY + 20}L${X + 120} 960M${X - 40} ${PY + 180}H${X + 40}M${X - 76} ${PY + 340}H${X + 76}M${X - 40} ${PY + 180}L${X + 76} ${PY + 340}M${X + 40} ${PY + 180}L${X - 76} ${PY + 340}M${X - 76} ${PY + 340}L${X + 116} 940M${X + 76} ${PY + 340}L${X - 116} 940`} strokeWidth={26} /><path d={`M${X - 6} ${PY + 40}L${X - 118} 950M${X + 2} ${PY + 40}L${X + 116} 950`} stroke={PA} strokeWidth={6} /></g>
        {/* kotak gear + engkol pemberat */}
        <path d={`M${cr[0] - 90} 960V760H${cr[0] + 110}V960Z`} fill={PA} stroke={K} strokeWidth={11} /><path d={cut(46, 15, (i, q) => wedge(cr[0] - 76 + q() * 170, 776 + q() * 110, 1.57, 40 + q() * 60, 3.4))} fill={K} />
        <g transform={`rotate(${((cA + 1.57) * 360) / TAU} ${cr[0]} ${cr[1]})`}><path d={`M${cr[0] - 130} ${cr[1] - 54}H${cr[0] - 20}L${cr[0] + 86} ${cr[1] - 22}V${cr[1] + 22}L${cr[0] - 20} ${cr[1] + 54}H${cr[0] - 130}Q${cr[0] - 162} ${cr[1]} ${cr[0] - 130} ${cr[1] - 54}Z`} fill={OR} stroke={K} strokeWidth={11} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={wedge(cr[0] - 124, cr[1] - 34 + i * 22, 0, 90, 4)} fill={K} />)}</g><circle cx={cr[0]} cy={cr[1]} r={22} fill={PA} stroke={K} strokeWidth={10} />
        <path d={`M${back.join(' ')}L${pin.join(' ')}`} stroke={K} strokeWidth={24} strokeLinecap="round" /><path d={`M${back.join(' ')}L${pin.join(' ')}`} stroke={PA} strokeWidth={8} strokeLinecap="round" /><circle cx={pin[0]} cy={pin[1]} r={13} fill={PA} stroke={K} strokeWidth={8} />
        {/* tali + kepala telaga */}
        <path d={`M${hx - 6} ${PY + 90}V${rodY + 60}`} stroke={K} strokeWidth={9} /><path d={`M${hx + 14} ${PY + 90}V${rodY + 60}`} stroke={K} strokeWidth={9} /><rect x={hx - 26} y={rodY + 50} width={60} height={22} fill={K} /><path d={`M${hx + 4} ${rodY + 60}V880`} stroke={K} strokeWidth={13} /><path d={`M${hx + 4} ${rodY + 60}V880`} stroke={PA} strokeWidth={4} />
        <g><rect x={hx - 42} y={820} width={92} height={130} fill={OR} stroke={K} strokeWidth={10} /><rect x={hx - 66} y={800} width={140} height={30} fill={PA} stroke={K} strokeWidth={9} /><rect x={hx - 66} y={880} width={140} height={24} fill={PA} stroke={K} strokeWidth={9} /><path d={`M${hx - 66} 860H${hx - 130}V960`} stroke={K} strokeWidth={22} fill="none" /></g>
        {/* rasuk mengangguk */}
        <g transform={`rotate(${a} ${X} ${PY})`}><path d={`M${X - 330} ${PY - 32}L${X + 320} ${PY - 20}V${PY + 24}L${X - 330} ${PY + 28}Z`} fill={PA} stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d={cut(40, 17, (i, q) => wedge(X - 300 + q() * 520, PY - 14 + q() * 34, 0, 60 + q() * 70, 3.4))} fill={K} />
          <path d={`M${X - 320} ${PY - 130}C${X - 390} ${PY - 90} ${X - 400} ${PY + 90} ${X - 330} ${PY + 140}L${X - 270} ${PY + 100}V${PY - 100}Z`} fill={OR} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d={cut(24, 19, (i, q) => wedge(X - 352 + q() * 60, PY - 80 + q() * 130, 1.57, 40 + q() * 40, 4))} fill={K} /><path d={`M${X + 270} ${PY - 44}H${X + 330}V${PY + 46}H${X + 270}Z`} fill={K} /></g>
        <circle cx={X} cy={PY} r={32} fill={OR} stroke={K} strokeWidth={12} /><circle cx={X} cy={PY} r={8} fill={K} />
        <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={K} strokeWidth={18} /><circle r={0} cx={wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
