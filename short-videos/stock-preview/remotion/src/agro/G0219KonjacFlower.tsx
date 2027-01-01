import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0219KonjacFlower: React.FC = () => {
  const t = useT(), b = wave(t, 1), o = 0.5 + 0.5 * wave(t, 1, 0.1), A = (k: number) => `M${1290 - 400 * k} 1040V${540 - 20 * k}C${1290 - 400 * k} ${540 - 330 * k} ${1290 - 180 * k} ${540 - 460 * k} 1290 ${540 - 470 * k}C${1290 + 180 * k} ${540 - 460 * k} ${1290 + 400 * k} ${540 - 330 * k} ${1290 + 400 * k} ${540 - 20 * k}V1040Z`;
  return (
    <Svg bg="#e9dcb8">
      <defs><Rg id="in" c={['#f4e3a4', '#c9b25e', '#5d6b3a']} x={0.5} y={0.42} r={0.72} /><Lg id="sp" c={['#a3304c', '#5f1230', '#2c0718']} /><Lg id="sx" c={['#6a1a34', '#a34a56', '#3b0c1e']} h /><Lg id="co" c={['#c99a72', '#8a5a44', '#4a2c28']} /></defs>
      {R(13).map((j) => R(7).map((i) => <g key={`${i}-${j}`} transform={`translate(${60 + i * 130 + (j % 2) * 65} ${40 + j * 84})`} opacity={0.33}><path d="M0 30C-34 10 -30 -26 0 -40C30 -26 34 10 0 30Z" fill="none" stroke="#a88f4e" strokeWidth={3} /><path d={`M0 30V-20M0 10L${13 + b * 3} -10M0 10L-${13 + b * 3} -10`} stroke="#a88f4e" strokeWidth={2.5} /></g>))}
      <path d={A(1.08)} fill="#3b4428" /><path d={A(1.03)} fill="#c9a440" /><path d={A(1)} fill="#3b4428" /><path d={A(0.965)} fill="url(#in)" />
      {R(22).map((i) => <path key={i} d="M0 0V-560" transform={`translate(1290 520) rotate(${i * (360 / 22) + t * (360 / 22) * 2})`} stroke="#fff3c0" strokeOpacity={0.35} strokeWidth={7} />)}
      <clipPath id="a"><path d={A(0.965)} /></clipPath>
      <g clipPath="url(#a)">
        {[-1, 1].map((s) => <g key={s} transform={`translate(1290 880) scale(${s} 1)`}><path d={`M70 0C110 -200 230 -240 ${226 + b * 8} -430`} stroke="#4a5a34" strokeWidth={22} fill="none" /><path d={`M70 0C110 -200 230 -240 ${226 + b * 8} -430`} stroke="#c8d08a" strokeWidth={6} strokeDasharray="16 12" fill="none" />
          {R(5).map((i) => <g key={i} transform={`translate(${226 + b * 8} -430) rotate(${-80 + i * 42 + o * 8 * (i - 2)})`}><path d={leaf(210, 52)} fill={i % 2 ? '#6c8446' : '#54703c'} stroke="#2b3a20" strokeWidth={4} /><path d="M0 -8V-190M0 -50L24 -84M0 -50L-24 -84M0 -100L22 -130M0 -100L-22 -130" stroke="#cdd98c" strokeWidth={3} fill="none" /></g>)}</g>)}
        <path d="M850 920C1000 870 1580 870 1730 920V1080H850Z" fill="#3a2a22" />
        <path d={`M1266 900C1258 780 1262 720 1258 660H1322C1318 720 1322 780 1314 900Z`} fill="#6d7b48" stroke="#2c0718" strokeWidth={4} />{R(12).map((i) => <ellipse key={i} cx={1276 + ((i * 17) % 30)} cy={690 + i * 16} rx={6} ry={4} fill="#3a2a22" opacity={0.6} />)}
        <path d={`M1210 560C1160 450 ${1090 - o * 60} 400 ${1060 - o * 70} 260C${1130 - o * 30} 330 1230 330 1290 250C1350 330 ${1450 + o * 30} 330 ${1520 + o * 70} 260C${1490 + o * 60} 400 1420 450 1370 560C1350 640 1330 680 1290 690C1250 680 1230 640 1210 560Z`} fill="url(#sp)" stroke="#2c0718" strokeWidth={6} />
        {R(9).map((i) => <path key={i} d={`M${1290 + (i - 4) * 9} 670C${1290 + (i - 4) * 26} 540 ${1290 + (i - 4) * (36 + o * 10)} 420 ${1290 + (i - 4) * (48 + o * 14)} ${318 - Math.abs(i - 4) * 4}`} stroke="#d9707f" strokeOpacity={0.5} strokeWidth={3.5} fill="none" />)}
        <path d={`M1262 590C1254 400 ${1270 + b * 10} 240 ${1290 + b * 16} 130C${1312 + b * 10} 240 1326 400 1318 590Z`} fill="url(#sx)" stroke="#2c0718" strokeWidth={5} />{R(18).map((i) => <path key={i} d={`M1264 ${585 - i * 9}q26 10 52 0`} stroke="#e9b25e" strokeWidth={4} fill="none" opacity={0.8} />)}
        <path d="M1206 560C1240 620 1340 620 1374 560C1356 650 1330 686 1290 692C1250 686 1224 650 1206 560Z" fill="#7c1f3d" stroke="#2c0718" strokeWidth={5} />
        <g transform={`translate(1290 970) scale(${1 + b * 0.035} ${1 - b * 0.03})`}><path d="M-230 10C-230 -60 -120 -88 0 -88C120 -88 230 -60 230 10C230 90 130 120 0 120C-130 120 -230 90 -230 10Z" fill="url(#co)" stroke="#2c0718" strokeWidth={6} />{R(7).map((i) => <path key={i} d={`M${-200 + i * 14} ${-20 + i * 16}C-80 ${-50 + i * 18} 80 ${-50 + i * 18} ${200 - i * 14} ${-20 + i * 16}`} stroke="#2c0718" strokeOpacity={0.35} strokeWidth={4} fill="none" />)}</g>
      </g>
      {[-1, 1].map((s) => <g key={s} transform={`translate(1290 0) scale(${s} 1)`}><path d="M420 1040C500 900 380 760 440 620C480 520 560 540 548 610C536 660 480 640 496 604" stroke="#3b4428" strokeWidth={13} fill="none" />{[[455, 860, 70], [425, 740, -60], [448, 620, 30]].map(([x, y, a]) => <path key={y} d={leaf(110, 36)} transform={`translate(${x} ${y}) rotate(${a + b * 5})`} fill="#7c8b4a" stroke="#3b4428" strokeWidth={5} />)}<circle cx={520} cy={606} r={18 + o * 5} fill="#a3304c" stroke="#3b4428" strokeWidth={5} /></g>)}
    </Svg>
  );
};
