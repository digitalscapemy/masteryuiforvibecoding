import React from 'react';
import {useT, wave} from '../lib';
import {arr, G, mod, S, sh, win} from './kit1720';

/** Alat poket pelbagai guna membuka kunci satu demi satu seperti kipas. */
const TL: [string, number, number, number][] = [['hex', 300, 15, -165], ['hex', 270, 20, -142], ['hex', 240, 25, -119], ['phil', 290, 17, -96], ['flat', 285, 17, -73], ['torx', 275, 18, -50], ['hex', 300, 12, -27]];
export const P0885MultitoolUnfold: React.FC = () => {
  const t = mod(useT() + 0.48), OR = '#ff7a1a', yb = 12 * wave(t, 1);
  const arm = (k: string, l: number, w: number, a: number, i: number, sd: number) => { const o = win(t, 0.05 + i * 0.05, 0.2 + i * 0.05, 0.6 + (6 - i) * 0.035, 0.76 + (6 - i) * 0.035), r = sd > 0 ? a * o : 180 - a * o; return <g key={i + '' + sd} transform={`translate(${sd > 0 ? -250 : 250} 0) rotate(${r})`}><path d={`M0 ${-w / 2}H${l - 40}Q${l - 10} ${-w / 2} ${l - 6} ${-w / 2}V${w / 2}H0Z`} fill="url(#st)" stroke="#2b3138" strokeWidth={3} /><path d={`M14 ${-w * 0.22}H${l - 16}`} stroke="#fff" strokeWidth={w * 0.2} strokeLinecap="round" opacity={0.75} />{k === 'hex' && <path d={`M${l - 8} ${-w / 2 - 1}h20l5 ${w / 2 + 1}l-5 ${w / 2 + 1}h-20z`} fill="#aeb7be" stroke="#2b3138" strokeWidth={3} />}{k === 'phil' && <path d={`M${l - 8} ${-w / 2}h12l16 ${w / 2 - 2}v4l-16 ${w / 2 - 2}h-12z`} fill="#8d98a1" stroke="#2b3138" strokeWidth={3} />}{k === 'flat' && <path d={`M${l - 8} ${-w / 2}h10l18 ${w / 2 - 3}v6l-18 ${w / 2 - 3}h-10z`} fill="#d4dade" stroke="#2b3138" strokeWidth={3} />}{k === 'torx' && <path d={`M${l - 8} ${-w / 2}h22v5h-5v8h5v5h-22z`} fill="#8d98a1" stroke="#2b3138" strokeWidth={3} />}<circle r={w * 0.75 + 8} fill="url(#st)" stroke="#2b3138" strokeWidth={3} /></g>; };
  return <S bg={OR}>
    <defs><G id="b" r s={[[0, '#ffa552'], [1, '#f26a0c']]} v={[0.5, 0.5, 0.7]} /><G id="st" s={[[0, '#f6f9fb'], [0.45, '#b9c3cb'], [1, '#6b7680']]} /><G id="bd" s={[[0, '#4a525b'], [0.4, '#23282e'], [1, '#0e1114']]} /><G id="sw" r s={[[0, '#7a2c00', 0.5], [1, '#7a2c00', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" />{arr(7, (i) => <circle key={i} cx={960} cy={560} r={220 + i * 120 + 10 * wave(t, 1, i * 0.1)} fill="none" stroke="#fff" strokeWidth={3} opacity={0.16} />)}
    <ellipse cx={960} cy={930} rx={470 - yb} ry={44} fill="url(#sw)" />
    <g transform={`translate(960 ${620 + yb}) rotate(${-6 + 3 * wave(t, 1, 0.25)}) scale(1.45)`}>
      <path d="M-300 30H300V56H-300Z" fill="#0b0d10" opacity={0.35} />
      {TL.slice(0, 4).map(([k, l, w, a], i) => arm(k, l, w, a, i * 2, 1))}{TL.slice(4).map(([k, l, w], i) => arm(k, l, w, 30 + i * 38, i * 2 + 1, -1))}
      {/* kisi badan */}
      <path d="M-284 -34H284Q304 -34 304 -12V24Q304 46 284 46H-284Q-304 46 -304 24V-12Q-304 -34 -284 -34Z" fill="url(#bd)" stroke="#0b0d10" strokeWidth={4} /><path d="M-276 -24H276" stroke="#8a97a3" strokeWidth={5} strokeLinecap="round" opacity={0.7} /><rect x={-170} y={-10} width={340} height={32} rx={16} fill={sh(OR, -0.05)} />{arr(9, (i) => <circle key={i} cx={-136 + i * 34} cy={6} r={7} fill="#23282e" />)}
      {[-250, 250].map((x) => <g key={x}><circle cx={x} cy={4} r={27} fill="url(#st)" stroke="#0b0d10" strokeWidth={4} /><path d="M-12 0L-6 -10.5H6L12 0L6 10.5H-6Z" fill="#23282e" transform={`translate(${x} 4)`} /></g>)}
    </g>
    {arr(8, (i) => { const k = win(t, 0.44, 0.5, 0.52, 0.6), a = (i / 8) * 6.2832 + 0.2; return <path key={i} d={`M${960 + 640 * Math.cos(a)} ${500 + 380 * Math.sin(a)}l${50 * k * Math.cos(a)} ${50 * k * Math.sin(a)}`} stroke="#fff" strokeWidth={10 * k} strokeLinecap="round" />; })}
  </S>;
};
