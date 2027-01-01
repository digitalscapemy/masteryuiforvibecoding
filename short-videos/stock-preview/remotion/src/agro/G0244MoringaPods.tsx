import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0244MoringaPods: React.FC = () => {
  const t = useT(), K = '#1a0c08', fl = 1 + 0.05 * wave(t, 7) * wave(t, 3, 0.1);
  const Fr = ({x, y, a, s, ph}: {x: number; y: number; a: number; s: number; ph: number}) => <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, ph) * 7}) scale(${s})`}><path d="M0 0C10 90 0 190 -14 290" stroke={K} strokeWidth={6} fill="none" />{R(5).map((i) => [-1, 1].map((m) => <g key={`${i}${m}`} transform={`translate(${4 - i * 2} ${50 + i * 50}) rotate(${m * (62 - i * 5) * -1 + wave(t, 2, ph + i * 0.1) * 4})`}><path d={`M0 0V${104 - i * 12}`} stroke={K} strokeWidth={4} />{R(4 - Math.floor(i / 3)).map((j) => [-1, 1].map((n) => <ellipse key={`${j}${n}`} cx={n * 15} cy={24 + j * 24} rx={14} ry={9.5} transform={`rotate(${n * 24} ${n * 15} ${24 + j * 24})`} fill={K} />))}<ellipse cy={112 - i * 12} rx={10} ry={15} fill={K} /></g>))}</g>;
  const Pod = ({x, y, l, ph}: {x: number; y: number; l: number; ph: number}) => <g transform={`translate(${x} ${y}) rotate(${wave(t, 2, ph) * 9})`}><path d={`M0 -10C-4 20 -17 60 -17 ${l * 0.5}C-17 ${l * 0.85} -6 ${l} 0 ${l + 20}C6 ${l} 17 ${l * 0.85} 17 ${l * 0.5}C17 60 4 20 0 -10Z`} fill={K} />{R(Math.floor(l / 46)).map((i) => <path key={i} d={`M0 ${62 + i * 40}l6 12l-6 12l-6 -12Z`} fill="#ffb648" opacity={0.9} />)}</g>;
  return (
    <Svg bg="#120805">
      <defs><Rg id="l" c={['#fff0b0', '#ffc14d', '#ee7f1c', '#8a300c']} x={0.5} y={0.62} r={0.75} /></defs>
      <g transform={`translate(960 540) scale(${fl}) translate(-960 -540)`}><rect x={-60} y={-60} width={2040} height={1200} fill="url(#l)" /></g>
      {R(22).map((i) => <path key={i} d={`M0 ${i * 50}H1920M${i * 92} 0V1080`} stroke="#7a2c08" strokeOpacity={0.05} strokeWidth={3} />)}
      <path d="M1800 1080C1770 820 1840 560 1730 360C1660 240 1500 190 1240 150L1244 128C1520 150 1700 190 1784 300C1800 220 1850 120 1930 60V1080Z" fill={K} /><path d="M1740 380C1600 330 1480 340 1350 380L1344 360C1480 310 1620 300 1750 340Z" fill={K} /><path d="M1250 142C1100 120 980 130 860 100" stroke={K} strokeWidth={12} fill="none" />
      {R(7).map((i) => <path key={i} d={`M${1810 + (i % 3) * 26} ${480 + i * 82}c14 -16 30 -16 40 0c-10 16 -26 16 -40 0Z`} fill="#ee7f1c" />)}
      <Fr x={870} y={100} a={14} s={0.95} ph={0} /><Fr x={1010} y={120} a={4} s={0.8} ph={0.2} /><Fr x={1240} y={140} a={8} s={1.05} ph={0.35} /><Fr x={1480} y={170} a={-4} s={0.9} ph={0.5} /><Fr x={1640} y={220} a={2} s={0.8} ph={0.65} /><Fr x={1350} y={370} a={12} s={0.95} ph={0.8} /><Fr x={1560} y={330} a={-3} s={0.9} ph={0.9} />
      <Pod x={1110} y={134} l={430} ph={0} /><Pod x={1160} y={138} l={520} ph={0.18} /><Pod x={1340} y={150} l={360} ph={0.4} /><Pod x={1440} y={346} l={480} ph={0.55} /><Pod x={1490} y={336} l={410} ph={0.7} /><Pod x={1670} y={330} l={470} ph={0.3} />
      {(() => { const x = 1260, y = 142; return <g transform={`translate(${x - 190} ${y - 20}) rotate(${wave(t, 2, 0.1) * 4})`}><path d="M0 0C-10 -46 30 -74 66 -56C84 -66 104 -60 112 -46L88 -42C84 -10 50 8 20 2C0 30 -40 40 -76 34C-40 20 -14 16 0 0Z" fill={K} /><circle cx={80} cy={-48} r={4} fill="#ffc14d" /><path d="M14 -20q22 12 44 -4" stroke="#ffc14d" strokeWidth={4} fill="none" /></g>; })()}
      <path d="M0 1080V1010C140 1000 200 1040 340 1020S640 1000 800 1030S1300 1010 1920 1040V1080Z" fill={K} />
      {R(4).map((i) => <g key={i} transform={`translate(${i % 2 ? 1890 : 30} ${i > 1 ? 1050 : 30}) scale(${i % 2 ? -1 : 1} ${i > 1 ? -1 : 1})`}><path d="M-30 -30H190C130 -10 130 30 84 32C100 60 60 76 34 84C30 130 -10 130 -30 190Z" fill={K} /><circle cx={28} cy={28} r={12} fill="#ee7f1c" /></g>)}
    </Svg>
  );
};
