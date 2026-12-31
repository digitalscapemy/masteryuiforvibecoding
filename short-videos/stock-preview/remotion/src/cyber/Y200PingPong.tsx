import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Grafik minimal: dua pelayan bermain ping-pong; bola isyarat ulang-alik melepasi jaring. */
const N = '#14213d', Y = '#fca311', C = '#fff7e6';

export const Y200PingPong: React.FC = () => {
  const t = useT();
  const K = 3, q = (t * K + 0.15) % 1, go = q < 0.5, u = go ? q * 2 : (q - 0.5) * 2, XL = 430, XR = 1490, TY = 770;
  // satu pukulan: pemukul → lantun di sebelah lawan → pemukul lawan
  const b = 0.66, y0 = 560, x = go ? XL + (XR - XL) * u : XR - (XR - XL) * u;
  const Yb = (v: number) => (v < b ? y0 + (TY - 24 - y0) * (v / b) - 4 * 330 * (v / b) * (1 - v / b) : TY - 24 + (y0 - TY + 24) * ((v - b) / (1 - b)) - 4 * 60 * ((v - b) / (1 - b)) * (1 - (v - b) / (1 - b)));
  const y = Yb(u), hitL = Math.exp(-((Math.min(q, 1 - q) / 0.05) ** 2)), hitR = Math.exp(-(((q - 0.5) / 0.05) ** 2)), bn = go ? XL + (XR - XL) * b : XR - (XR - XL) * b, sB = Math.max(0, u - b);
  const trail = Array.from({length: 14}, (_, i) => { const v = u - i * 0.022; if (v < 0) return null; return <circle key={i} cx={go ? XL + (XR - XL) * v : XR - (XR - XL) * v} cy={Yb(v)} r={23 * (1 - i / 15)} fill="#fff" opacity={0.42 * (1 - i / 14)} />; });
  const Srv: React.FC<{x: number; f: number; hit: number; p: number}> = ({x: sx, f, hit, p}) => (
    <g transform={`translate(${sx + hit * f * 16} 0) rotate(${hit * f * 3} 0 940)`}>
      <rect x={-105} y={430} width={210} height={510} rx={24} fill={N} />{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={-80} y={458 + i * 92} width={160} height={68} rx={13} fill={C} /><rect x={-64} y={484 + i * 92} width={62} height={15} rx={7} fill={N} opacity={0.8} />{[0, 1].map((k) => <circle key={k} cx={28 + k * 30} cy={492 + i * 92} r={9} fill={i === 0 && k === 1 ? (hit > 0.2 ? '#2ec27e' : Y) : Y} opacity={0.3 + 0.7 * Math.max(0, wave(t, 3 + i, k * 0.4 + p + i * 0.13), i === 0 ? hit : 0)} />)}</g>)}
      {/* pemukul */}
      <g transform={`translate(${f * 104} 610) rotate(${f * (24 - hit * 46)})`}><path d={`M0 0L${f * 62} -28`} stroke={N} strokeWidth={26} strokeLinecap="round" /><g transform={`translate(${f * 74} -36) rotate(${f * 14})`}><rect x={-9} y={-6} width={18} height={54} rx={8} fill="#a86a2c" /><ellipse cy={-44} rx={28 - 6} ry={58} fill="#e4483b" stroke={N} strokeWidth={9} /><path d="M-9 -78Q-13 -50 -9 -22" stroke="#ff9c8f" strokeWidth={6} fill="none" strokeLinecap="round" /></g></g>
    </g>
  );
  return (
    <AbsoluteFill style={{background: Y}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#ffb627" /><circle cx={960} cy={620} r={560 + 12 * wave(t, K)} fill="#ffc64f" /><circle cx={960} cy={620} r={390 + 12 * wave(t, K, 0.1)} fill="#ffd57a" />
        <rect y={940} width={W} height={140} fill="#f08c00" /><rect y={940} width={W} height={9} fill={N} />
        {/* lengkung laluan isyarat yang samar */}
        <path d={'M' + Array.from({length: 41}, (_, i) => { const v = i / 40; return `${XL + (XR - XL) * v} ${Yb(v).toFixed(1)}`; }).join('L')} fill="none" stroke={N} strokeWidth={5} strokeDasharray="3 21" strokeLinecap="round" opacity={go ? 0.32 : 0.1} /><path d={'M' + Array.from({length: 41}, (_, i) => { const v = i / 40; return `${XR - (XR - XL) * v} ${Yb(v).toFixed(1)}`; }).join('L')} fill="none" stroke={N} strokeWidth={5} strokeDasharray="3 21" strokeLinecap="round" opacity={go ? 0.1 : 0.32} />
        {/* meja */}
        <ellipse cx={960} cy={948} rx={560} ry={16} fill={N} opacity={0.22} /><path d={`M520 ${TY + 36}V940M1400 ${TY + 36}V940`} stroke={N} strokeWidth={22} strokeLinecap="round" /><rect x={450} y={TY} width={1020} height={40} rx={13} fill={N} /><rect x={450} y={TY} width={1020} height={11} rx={5} fill="#fff" />
        <g><rect x={953} y={TY - 98} width={14} height={104} rx={5} fill={N} />{Array.from({length: 6}, (_, i) => <path key={i} d={`M940 ${TY - 86 + i * 15}H980`} stroke="#fff" strokeWidth={5} opacity={0.9} />)}<rect x={934} y={TY - 104} width={52} height={14} rx={6} fill="#fff" stroke={N} strokeWidth={5} /></g>
        <Srv x={250} f={1} hit={hitL} p={0} /><Srv x={1670} f={-1} hit={hitR} p={0.5} />
        {/* gelang hentaman */}
        {[[XL, hitL, q], [XR, hitR, Math.abs(q - 0.5)]].map(([cx, h, d], i) => +h > 0.02 && <circle key={i} cx={+cx} cy={560} r={34 + (+d) * 1500 % 220} fill="none" stroke="#fff" strokeWidth={9 * +h} opacity={+h} />)}
        {sB > 0 && sB < 0.3 && <ellipse cx={bn} cy={TY} rx={20 + sB * 360} ry={6 + sB * 46} fill="none" stroke="#fff" strokeWidth={8 * (1 - sB / 0.3)} />}
        <ellipse cx={x} cy={TY + 5} rx={26 - Math.min(16, (TY - y) * 0.045)} ry={5} fill={N} opacity={x > 450 && x < 1470 ? 0.55 : 0} />
        {trail}<circle cx={x} cy={y} r={25} fill="#fff" stroke={N} strokeWidth={8} /><circle cx={x - 7} cy={y - 7} r={5} fill={Y} />
      </svg>
    </AbsoluteFill>
  );
};
