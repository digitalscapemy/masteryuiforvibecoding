import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT} from '../lib';
import {Dig, Svg, mod, sm, word} from './kit0104';
/** Ukiran garis: mesin tempa menekan medalion perak bertulis 2028, sinar terpancar. */
const G = word({cx: 0, y: -86, h: 142, font: 'geo', gap: 26});
export const N0115MintedMedal: React.FC = () => {
  const t = useT(), q = mod(t * 2 + 0.4), dn = q < 0.5 ? 0 : q < 0.62 ? ((q - 0.5) / 0.12) ** 2 : q < 0.68 ? 1 : 1 - sm(0.68, 0.96, q), hit = q >= 0.62 ? Math.exp(-(q - 0.62) * 13) : Math.exp(-(q + 0.38) * 13), I = '#12284a', cy = 640, ra = 330, sh = hit * 5 * Math.sin(q * 160);
  return (
    <AbsoluteFill style={{background: '#e9ecef'}}>
      <Svg>
        {Array.from({length: 180}, (_, i) => <path key={i} d={`M0 ${i * 6}H1920`} stroke={I} strokeWidth={0.7 + 1.6 * (0.5 + 0.5 * Math.sin(i * 0.11 + TAU * t))} opacity={0.2} />)}
        {Array.from({length: 72}, (_, i) => <path key={i} d={`M0 ${-ra - 40 - hit * 60}V${-ra - 90 - (i % 3) * 50 - hit * 190}`} stroke={I} strokeWidth={i % 3 ? 3 : 7} transform={`translate(960 ${cy}) rotate(${i * 5})`} opacity={0.3 + 0.7 * hit} />)}
        <g transform={`translate(0 ${sh})`}>
          {[250, 1550].map((x) => <g key={x}><rect x={x} y={-10} width={120} height={1100} fill="#fff" stroke={I} strokeWidth={7} />{Array.from({length: 11}, (_, k) => <path key={k} d={`M${x + 14 + k * 9.4} 0V1080`} stroke={I} strokeWidth={0.8 + k * 0.62} />)}{[120, 520, 920].map((y) => <rect key={y} x={x - 22} y={y} width={164} height={54} fill="#cfd6de" stroke={I} strokeWidth={6} />)}</g>)}
          <path d="M370 1000H1550V1090H370Z" fill="#cfd6de" stroke={I} strokeWidth={7} />{Array.from({length: 30}, (_, k) => <path key={k} d={`M${390 + k * 40} 1010L${374 + k * 40} 1080`} stroke={I} strokeWidth={4} />)}
          <g transform={`translate(960 ${cy})`}>
            <circle r={ra + 12} cx={10} cy={16} fill={I} opacity={0.35} /><circle r={ra + 10} fill={I} /><circle r={ra} fill="#f6f8fa" />
            {Array.from({length: 120}, (_, i) => <path key={i} d={`M0 ${-ra + 3}V${-ra + 22}`} stroke={I} strokeWidth={5} transform={`rotate(${i * 3})`} />)}
            <circle r={ra - 26} fill="none" stroke={I} strokeWidth={5} /><circle r={ra - 38} fill="#dfe5eb" stroke={I} strokeWidth={2.5} />
            {Array.from({length: 30}, (_, i) => <ellipse key={i} rx={ra - 42} ry={(ra - 42) * 0.34} fill="none" stroke={I} strokeWidth={1.3} opacity={0.5} transform={`rotate(${i * 6 + t * 6})`} />)}
            {Array.from({length: 24}, (_, i) => <path key={i} d={`M0 ${-ra + 54}L9 ${-ra + 92}L0 ${-ra + 112}L-9 ${-ra + 92}Z`} fill={I} transform={`rotate(${i * 15 + 7.5})`} />)}
            <path d={`M${-ra + 56} -112H${ra - 56}V90H${-ra + 56}Z`} fill="#f6f8fa" stroke={I} strokeWidth={5} /><path d={`M${-ra + 68} -100H${ra - 68}V78H${-ra + 68}Z`} fill="none" stroke={I} strokeWidth={2} />
            <Dig g={G} w={40} c={I} dx={5} dy={7} /><Dig g={G} w={36} c={I} /><Dig g={G} w={27} c="#fff" /><Dig g={G} w={3} c={I} dx={4} dy={5} />
            {[-1, 1].map((s) => Array.from({length: 7}, (_, k) => <g key={`${s}${k}`} transform={`rotate(${s * (k * 11 + 8)}) translate(0 200)`}><path d="M0 0C12 -14 14 -34 0 -50C-14 -34 -12 -14 0 0Z" fill={I} transform={`rotate(${s * 58})`} /><path d="M0 0C10 -12 11 -28 0 -42C-11 -28 -10 -12 0 0Z" fill={I} transform={`rotate(${s * 130})`} /></g>))}<path d="M0 -232L9 -206L36 -206L14 -190L22 -164L0 -180L-22 -164L-14 -190L-36 -206L-9 -206Z" fill={I} />
            <path d={`M${-ra * 0.8} ${-ra * 0.42}A${ra * 0.9} ${ra * 0.9} 0 0 1 ${-ra * 0.3} ${-ra * 0.85}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.4 + 0.6 * hit} />
          </g>
          <g transform={`translate(960 ${-330 + dn * 330})`}><rect x={-120} y={-700} width={240} height={760} fill="#fff" stroke={I} strokeWidth={7} />{Array.from({length: 17}, (_, k) => <path key={k} d={`M${-108 + k * 13.5} -700V56`} stroke={I} strokeWidth={0.8 + Math.abs(k - 5) * 0.75} />)}<path d="M-200 60H200L340 190V290H-340V190Z" fill="#dfe5eb" stroke={I} strokeWidth={7} />{Array.from({length: 44}, (_, k) => <path key={k} d={`M${-326 + k * 15.2} ${Math.abs(k - 21.5) > 13 ? 200 : 78}V282`} stroke={I} strokeWidth={0.8 + Math.abs(k - 14) * 0.16} />)}<rect x={-310} y={290} width={620} height={26} fill={I} /></g>
        </g>
      </Svg>
    </AbsoluteFill>
  );
};
