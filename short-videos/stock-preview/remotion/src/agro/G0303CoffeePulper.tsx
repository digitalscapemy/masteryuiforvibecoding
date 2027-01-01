import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0303CoffeePulper: React.FC = () => {
  const t = useT(), K = '#2c201c', rot = t * 360 * 2;
  const Ch = ({x, y, c = '#d8322c', a = 0, s = 1}: {x: number; y: number; c?: string; a?: number; s?: number}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><circle r={19} fill={c} stroke={K} strokeWidth={4} /><path d="M-9 -7Q-4 -13 3 -12" stroke="#ffd0b8" strokeWidth={5} strokeLinecap="round" fill="none" /><circle cx={6} cy={8} r={3} fill={K} /></g>;
  const Be = ({x, y, a}: {x: number; y: number; a: number}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><ellipse rx={18} ry={13} fill="#f0dca8" stroke={K} strokeWidth={4} /><path d="M-13 1Q0 -5 13 1" stroke={K} strokeWidth={3} fill="none" /></g>;
  return (
    <Svg bg="#f1e3c6">
      <defs><pattern id="h" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9" stroke={K} strokeWidth={2.6} /></pattern><Rg id="v" c={['#8a6a3c', '#8a6a3c']} o={[0, 0.34]} r={0.76} /></defs>
      <path d="M0 860H1920V1080H0Z" fill="#dcbd8a" /><path d="M0 860H1920" stroke={K} strokeWidth={6} />{R(50).map((i) => <path key={i} d={`M${(i * 173) % 1900} ${880 + (i * 47) % 190}h${30 + (i * 13) % 80}`} stroke={K} strokeWidth={3} opacity={0.25} />)}
      <circle cx={660} cy={440} r={390} fill="#e9a25c" opacity={0.5} />
      <path d="M430 700L380 960M890 700L940 960M470 800H850" stroke={K} strokeWidth={42} strokeLinecap="round" /><path d="M430 700L380 960M890 700L940 960M470 800H850" stroke="#a8442c" strokeWidth={28} strokeLinecap="round" />
      <path d="M430 90H910L760 330H580Z" fill="#c9503a" stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d="M478 110H862L736 318H604Z" fill="#f7e9cc" stroke={K} strokeWidth={6} />{R(26).map((i) => <Ch key={i} x={540 + (i % 7) * 42 + (Math.floor(i / 7) % 2) * 20 - Math.floor(i / 7) * 0} y={140 + Math.floor(i / 7) * 38 + wave(t, 8, i * 0.17) * 3} c={i % 6 ? '#d8322c' : '#e8702c'} s={0.95} />).filter((_, i) => { const x = 540 + (i % 7) * 42 + (Math.floor(i / 7) % 2) * 20, y = 140 + Math.floor(i / 7) * 38; return x > 498 + (y - 110) * 0.6 && x < 842 - (y - 110) * 0.6; })}
      <path d="M390 330H930V700C930 730 910 740 880 740H440C410 740 390 730 390 700Z" fill="#c9503a" stroke={K} strokeWidth={10} /><path d="M430 360H890V700H430Z" fill="#f7e9cc" stroke={K} strokeWidth={6} /><path d="M390 330H430V740H390Z" fill="url(#h)" opacity={0.45} />
      {R(6).map((i) => { const q = fr(t * 4 + i / 6); return <Ch key={i} x={650 + ((i % 3) - 1) * 26 + q * 54} y={320 + q * 112} a={q * 200} s={0.95} />; })}
      <g transform={`translate(600 560) rotate(${rot})`}><circle r={142} fill="#d9a441" stroke={K} strokeWidth={10} />{R(24).map((i) => <path key={i} d="M-9 -138L0 -158L9 -138Z" transform={`rotate(${i * 15})`} fill="#f0cf7a" stroke={K} strokeWidth={4} />)}{R(5).map((i) => <circle key={i} cx={Math.cos(i * 1.2566) * 84} cy={Math.sin(i * 1.2566) * 84} r={28} fill="#f7e9cc" stroke={K} strokeWidth={6} />)}<circle r={26} fill={K} /></g>
      <path d="M790 400C770 470 764 560 776 680L830 690V400Z" fill="#8d9a9c" stroke={K} strokeWidth={8} /><path d="M790 400C770 470 764 560 776 680L800 684V400Z" fill="#c3cdcc" />
      {R(7).map((i) => { const q = fr(t * 4 + i / 7), a = -0.9 + q * 1.5; return <g key={i} opacity={Math.min(1, q * 8, (1 - q) * 8)}><Be x={600 + Math.cos(a) * 176} y={560 + Math.sin(a) * 176} a={q * 260} /></g>; })}
      {R(8).map((i) => { const q = fr(t * 4 + i / 8), x = 740 + q * 290, y = 690 + Math.max(0, q - 0.3) * 90 + q * 30 + Math.max(0, q - 0.75) ** 2 * 700; return <Be key={i} x={x} y={y} a={q * 300} />; })}
      <path d="M700 716L1030 770L1020 796L700 748Z" fill="#8d9a9c" stroke={K} strokeWidth={7} />
      {R(7).map((i) => { const q = fr(t * 4 + i / 7), x = 470 - q * 150, y = 690 + q * q * 200; return <path key={i} d="M-18 0C-14 -16 14 -16 18 0C10 -6 -10 -6 -18 0Z" transform={`translate(${x} ${y}) rotate(${-q * 260 + i * 30})`} fill="#b3261f" stroke={K} strokeWidth={4} opacity={Math.min(1, (1 - q) * 6)} />; })}<path d="M450 690L350 740L360 764L450 726Z" fill="#8d9a9c" stroke={K} strokeWidth={7} />
      <path d="M200 960C220 880 290 860 330 884C380 870 420 900 430 960Z" fill="#b3261f" stroke={K} strokeWidth={8} />{R(12).map((i) => <path key={i} d="M-16 0C-12 -14 12 -14 16 0" transform={`translate(${240 + (i * 37) % 160} ${915 + (i * 13) % 38}) rotate(${i * 40})`} stroke="#ff9a80" strokeWidth={5} fill="none" />)}
      <path d="M950 890H1190L1160 1020H980Z" fill="#d9a441" stroke={K} strokeWidth={9} /><path d="M958 926H1182M968 970H1172" stroke={K} strokeWidth={6} />{R(15).map((i) => <Be key={i} x={976 + (i * 43) % 190} y={884 - ((i * 17) % 26)} a={i * 47} />)}
      <g transform={`translate(250 540) rotate(${rot})`}><circle r={206} fill="none" stroke={K} strokeWidth={46} /><circle r={206} fill="none" stroke="#a8442c" strokeWidth={28} />{R(6).map((i) => <g key={i}><path d="M0 0V-190" stroke={K} strokeWidth={26} transform={`rotate(${i * 60})`} /><path d="M0 0V-190" stroke="#c9503a" strokeWidth={12} transform={`rotate(${i * 60})`} /></g>)}<circle r={38} fill="#d9a441" stroke={K} strokeWidth={9} /><g transform="translate(0 -206)"><circle r={19} fill={K} /></g></g>
      {(() => { const a = (rot - 90) * Math.PI / 180, x = 250 + Math.cos(a) * 206, y = 540 + Math.sin(a) * 206; return <g transform={`translate(${x} ${y})`}><rect x={-22} y={-20} width={112} height={40} rx={18} fill="#8a5a34" stroke={K} strokeWidth={8} /><path d="M10 -8H70" stroke="#d9a86a" strokeWidth={6} strokeLinecap="round" /></g>; })()}
      <path d="M288 540H400" stroke={K} strokeWidth={26} /><path d="M288 540H400" stroke="#8d9a9c" strokeWidth={12} /><rect width={W} height={H} fill="url(#v)" />
    </Svg>
  );
};
