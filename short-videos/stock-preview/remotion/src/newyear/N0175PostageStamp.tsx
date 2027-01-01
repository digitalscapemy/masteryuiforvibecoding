import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Dig, Svg, hold, mix, mod, sm, word} from './kit0104';
/** Setem vintaj bergerigi bertulis 2028 pada sampul; cop pos turun menekan dan meninggalkan cincin dakwat. */
const G = word({y: 402, h: 262, font: 'geo', gap: 44, cx: 1020});
export const N0175PostageStamp: React.FC = () => {
  const t = useT(), d = hold(t, 0.3, 0.4, 0.43, 0.56), ink = t < 0.41 ? 1 - sm(0.06, 0.22, t) : 1, sh = Math.sin(TAU * (t - 0.4) * 9) * Math.exp(-Math.max(0, t - 0.4) * 26) * (t > 0.4 ? 1 : 0), px = (k: number) => 470 + k * 26, wob = 0.7 * wave(t, 1);
  const edge = (x0: number, y0: number, x1: number, y1: number, r: number) => { const o = []; for (let x = x0; x <= x1 + 1; x += (x1 - x0) / 44) o.push([x, y0], [x, y1]); for (let y = y0; y <= y1 + 1; y += (y1 - y0) / 21) o.push([x0, y], [x1, y]); return o.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} fill="#d7b98c" />); }; void px;
  return (
    <AbsoluteFill style={{background: '#31506b'}}>
      <Svg>
        <defs><clipPath id="c175"><rect x={408} y={298} width={1224} height={470} /></clipPath><pattern id="w175" width={240} height={1080} patternUnits="userSpaceOnUse"><rect width={240} height={1080} fill="#2d4a63" /><path d="M0 0V1080M60 0Q72 540 56 1080M130 0Q118 540 138 1080M190 0Q200 540 186 1080" stroke="#223a50" strokeWidth={4} fill="none" /></pattern><pattern id="l175" width={12} height={12} patternUnits="userSpaceOnUse"><path d="M0 6H12" stroke="#2f5f98" strokeWidth={2.4} /></pattern><pattern id="k175" width={22} height={14} patternUnits="userSpaceOnUse"><path d="M0 4H10M12 11H20" stroke="#b08c58" strokeWidth={1.6} opacity={0.22} /></pattern></defs>
        <rect width={W} height={H} fill="url(#w175)" />
        <g transform={`rotate(${-2.2 + sh * 0.3} 960 540)`}>
          <rect x={92} y={92} width={1760} height={930} rx={14} fill="#0c1a28" opacity={0.45} transform="translate(16 26)" /><rect x={92} y={92} width={1760} height={930} rx={14} fill="#d7b98c" /><rect x={92} y={92} width={1760} height={930} rx={14} fill="url(#k175)" />
          {Array.from({length: 45}, (_, i) => <g key={i} fill={i % 2 ? '#b8343a' : '#2f5f98'}><path d={`M${96 + i * 39} 92h22l-16 30h-22Z`} /><path d={`M${112 + i * 39} 992h22l-16 30h-22Z`} /></g>)}
          <g transform={`rotate(${1.6 + wob + sh} 1020 530)`}>
            <rect x={346} y={236} width={1348} height={594} fill="#4a2e10" opacity={0.35} transform="translate(12 18)" /><rect x={346} y={236} width={1348} height={594} fill="#fbf3df" />{edge(346, 236, 1694, 830, 11)}
            <rect x={392} y={282} width={1256} height={502} fill="#f6e7c6" stroke="#2f5f98" strokeWidth={7} /><rect x={408} y={298} width={1224} height={470} fill="url(#l175)" opacity={0.42} /><g clipPath="url(#c175)"><g transform="translate(1020 760)">{Array.from({length: 27}, (_, i) => <path key={i} d="M-15 0L0 -700L15 0Z" fill="#b8343a" opacity={0.3} transform={`rotate(${-90 + (i + mod(t)) * (180 / 26) - 3.5})`} />)}</g></g><path d="M392 282H1648V784H392Z M408 298V768H1632V298Z" fill="#f6e7c6" fillRule="evenodd" /><path d="M392 282H1648V784H392Z" fill="none" stroke="#2f5f98" strokeWidth={7} /><path d="M346 236H1694V282H346Z" fill="#fbf3df" />{edge(346, 236, 1694, 236.1, 11)}<path d="M392 282H1648" stroke="#2f5f98" strokeWidth={7} />
            <path d="M408 720Q640 670 840 716T1280 706T1632 716V768H408Z" fill="#2f5f98" /><path d="M408 742Q640 700 840 738T1280 730T1632 738" stroke="#f6e7c6" strokeWidth={5} fill="none" />
            <Dig g={G} w={74} c="#f6e7c6" /><Dig g={G} w={56} c="#1f4775" dx={4} dy={5} /><Dig g={G} w={50} c="#b8343a" /><Dig g={G} w={5} c="#f6e7c6" dx={-9} dy={-9} opacity={0.8} />
            {[[440, 332], [1600, 332]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(.9)`} d="M0 -28L7 -8L28 -6L11 7L17 27L0 15L-17 27L-11 7L-28 -6L-7 -8Z" fill="#1f4775" />)}
          </g>
          <g transform="translate(420 330) rotate(-14)" opacity={0.78 * ink} fill="none" stroke="#1c2633"><circle r={150} strokeWidth={9} /><circle r={104} strokeWidth={5} />{Array.from({length: 24}, (_, i) => <path key={i} d="M0 -138V-118" strokeWidth={6} transform={`rotate(${i * 15})`} />)}<path d="M0 -62L14 -18L60 -18L23 9L37 54L0 27L-37 54L-23 9L-60 -18L-14 -18Z" fill="#1c2633" strokeWidth={2} />{[-2, -1, 0, 1, 2].map((k) => <path key={k} d={`M152 ${k * 34}q48 -26 96 0t96 0t96 0`} strokeWidth={9} />)}</g>
        </g>
        <g transform={`translate(${mix(-160, 420, d)} ${mix(-330, 330, d)}) rotate(${mix(-46, -14, d)}) scale(${mix(1.3, 1, d)})`}><circle r={162} fill="#06101a" opacity={0.4} cx={mix(130, 14, d)} cy={mix(190, 22, d)} /><circle r={160} fill="#8b929b" /><circle r={160} fill="none" stroke="#5b626b" strokeWidth={10} /><circle r={118} fill="#a9b0b8" /><circle r={74} fill="#3b2415" cx={-4} cy={-8} /><circle r={66} fill="#a8642f" cx={-10} cy={-18} /><circle r={46} fill="#c98449" cx={-16} cy={-26} /><ellipse rx={20} ry={12} fill="#f0c08c" cx={-28} cy={-44} transform="rotate(-30 -28 -44)" /></g>
      </Svg>
    </AbsoluteFill>
  );
};
