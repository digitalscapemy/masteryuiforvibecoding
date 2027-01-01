import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, wave} from '../lib';
import {rgba, Dig, Svg, clamp, hold, word} from './kit0104';
/** Buku timbul terbuka: angka 2028 dan menara kertas berdiri dari muka surat, tunduk lalu naik semula. */
const G = word({y: 372, h: 300, font: 'geo', gap: 52, cx: 960}), C = ['#e0352f', '#2a5db0', '#e0352f', '#2a5db0'];
export const N0163PopupBook: React.FC = () => {
  const t = useT(), up = (k: number) => 1 - 0.93 * hold(t, 0.28 + k * 0.03, 0.45 + k * 0.03, 0.58 + k * 0.03, 0.78 + k * 0.03) + 0.03 * Math.sin(Math.PI * 4 * clamp((t - 0.78 - k * 0.03) / 0.12)) * (1 - clamp((t - 0.78 - k * 0.03) / 0.12));
  const tower = (x: number, y: number, w: number, h: number, k: number, a: string, b: string, r: string, n: number) => { const s = up(k); return <g key={x} transform={`translate(${x} ${y})`}><path d={`M0 0L${w * 0.9} ${26}L${w * 0.9 + h * 0.42} ${26 - h * 0.16 * s}L${h * 0.42} ${-h * 0.16 * s}Z`} fill="rgba(70,30,20,.20)" /><g transform={`scale(1 ${s})`}><path d={`M${w} 0L${w + 34} -18V${-h - 8}L${w} ${-h + 10}Z`} fill={b} /><path d={`M0 0H${w}V${-h}H0Z`} fill={a} /><path d={`M-10 ${-h}L${w / 2} ${-h - w * 0.95}L${w + 10} ${-h}Z`} fill={r} /><path d={`M${w / 2} ${-h - w * 0.95}L${w + 10} ${-h}L${w + 38} ${-h - 14}Z`} fill="#7c1518" />{Array.from({length: n * 2}, (_, i) => <rect key={i} x={w * (i % 2 ? 0.58 : 0.18)} y={-h + 26 + Math.floor(i / 2) * 56} width={w * 0.24} height={34} rx={w * 0.12} fill={Math.sin(i * 2.3 + x) + 0.7 * wave(t, 1, i * 0.21 + x * 0.001) > 0.1 ? '#ffd55e' : '#5a3a30'} />)}<path d={`M${w / 2} ${-h - w * 0.95}v-44`} stroke="#5a3a30" strokeWidth={5} /><path d={`M${w / 2} ${-h - w * 0.95 - 44}l${42 + 6 * wave(t, 2)} 13l-${42 + 6 * wave(t, 2)} 13Z`} fill="#ffc53d" /></g></g>; };
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#9ed2d6,#c9e7e0 55%,#e9c9a0 55.2%,#c6935f)'}}>
      <Svg>
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${960 + (i - 4) * 190} 594L${960 + (i - 4) * 420} 1080`} stroke="#a87645" strokeWidth={4} opacity={0.5} />)}
        <ellipse cx={980} cy={1000} rx={930} ry={66} fill="rgba(70,35,15,.35)" />
        <path d="M120 972L240 668Q600 626 960 690Q1320 626 1680 668L1800 972Q1380 916 960 1004Q540 916 120 972Z" fill="#9c2026" />
        {[16, 11, 6, 0].map((o, i) => <path key={i} d={`M150 ${946 + o}L262 ${662 + o}Q600 ${616 + o} 960 ${684 + o}Q1320 ${616 + o} 1658 ${662 + o}L1770 ${946 + o}Q1380 ${888 + o} 960 ${980 + o}Q540 ${888 + o} 150 ${946 + o}Z`} fill={i === 3 ? '#fff6e2' : i % 2 ? '#e8d6b4' : '#d2bb92'} />)}
        <path d="M960 684Q870 660 800 656L740 920Q880 930 960 980Z" fill="#d8c096" opacity={0.5} /><path d="M960 684V980" stroke="#b89a68" strokeWidth={4} />
        <path d="M206 838Q600 776 960 868Q1320 776 1714 838L1744 912Q1340 858 960 950Q580 858 176 912Z" fill="#8cc07a" /><path d="M176 912Q580 858 960 950Q1340 858 1744 912" fill="none" stroke="#5f9a55" strokeWidth={6} strokeDasharray="20 14" />
        {tower(208, 742, 92, 250, 0, '#fff3da', '#d6bd93', '#c8262b', 3)}{tower(1606, 742, 92, 250, 1, '#fff3da', '#d6bd93', '#c8262b', 3)}{tower(330, 722, 66, 150, 2, '#f8c9a8', '#d99c78', '#2a5db0', 1)}{tower(1510, 722, 66, 150, 2, '#f8c9a8', '#d99c78', '#2a5db0', 1)}
        {[520, 770, 1020, 1270].map((x, i) => { const s = up(1 + i * 0.8), g = G[i], X = g.x + 50 * g.s; void x; return <g key={i} transform={`translate(${X} 842)`}><g transform={`skewX(${-38}) scale(1 ${-0.34 * s})`} opacity={0.22}><g transform={`translate(${-X} ${-G[0].y - 300 - 30})`}><Dig g={[g]} w={66} c="#4a1c10" /></g></g><path d={`M-70 0V${-46 * s}L-30 ${-58 * s}V-10Z M70 0V${-46 * s}L96 ${-58 * s}V-10Z`} fill="#e8d6b4" /><g transform={`scale(1 ${s})`}><g transform={`translate(${-X} ${-G[0].y - 300 - 30})`}><Dig g={[g]} w={66} c={i % 2 ? '#173a78' : '#8d161b'} dx={12} dy={-7} /><Dig g={[g]} w={66} c={i % 2 ? '#1d468d' : '#a91c22'} dx={6} dy={-4} /><Dig g={[g]} w={66} c={C[i]} /><Dig g={[g]} w={6} c="#fff0cf" strokeDasharray="2 17" /></g></g></g>; })}
        {Array.from({length: 11}, (_, i) => { const x = 190 + i * 154, y = 130 + 70 * Math.sin(i * 1.9), s = up(i * 0.25); return <g key={i} transform={`translate(${x + 12 * wave(t, 1, i * 0.13)} ${y + 14 * wave(t, 1, 0.25 + i * 0.13)}) scale(${0.35 + 0.65 * s})`}>{i % 3 ? <path d="M0 -26L7 -8L26 -6L11 6L16 25L0 14L-16 25L-11 6L-26 -6L-7 -8Z" fill={i % 2 ? '#ffc53d' : '#e0352f'} /> : <g fill="#fffaf0"><ellipse rx={74} ry={25} /><circle cx={-24} cy={-16} r={28} /><circle cx={20} cy={-22} r={35} /></g>}</g>; })}
      </Svg>
    </AbsoluteFill>
  );
};
