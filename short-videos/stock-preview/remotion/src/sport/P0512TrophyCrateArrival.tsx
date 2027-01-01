import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, clamp, ss, hold, rnd, arr, Shuttle, Svg, LG, RG, Cup} from './bm';

export const P0512TrophyCrateArrival: React.FC = () => {
  const t = useT(), o = hold(mod(t + 0.5), 0.08, 0.3, 0.66, 0.9), rise = -220 + 410 * ss(0.3, 1, o);
  const pl = (x: number, y: number, w: number, h: number, k: number) => <g key={k}><rect x={x} y={y} width={w} height={h} rx={5} fill={['#d9a25c', '#cf9650', '#e0ad6a'][k % 3]} /><path d={`M${x + 20} ${y + h * 0.4}q${w * 0.25} ${k % 2 ? 9 : -9} ${w * 0.5} 0t${w * 0.4} 4`} stroke="#a86f30" strokeWidth={3} fill="none" opacity={0.6} /><circle cx={x + 16} cy={y + h / 2} r={5} fill="#7a4a1c" /><circle cx={x + w - 16} cy={y + h / 2} r={5} fill="#7a4a1c" /></g>;
  return (
    <AbsoluteFill><Svg bg="#16234d">
      <defs><RG id="h" s={[[0, '#d9f25c', 0.55], [1, '#d9f25c', 0]]} /><LG id="in" s={[[0, '#6b4418'], [1, '#3a220a']]} /></defs>
      <rect width={W} height={H} fill="#1a2a5c" />{arr(12, (i) => <path key={i} d={`M${i * 172} 0C${i * 172 + 24 + 8 * wave(t, 1, i / 12)} 300 ${i * 172 - 10} 600 ${i * 172 + 10} 880H${i * 172 + 96}C${i * 172 + 70} 600 ${i * 172 + 120 + 8 * wave(t, 1, i / 12)} 300 ${i * 172 + 90} 0Z`} fill="#22356f" />)}<rect y={870} width={W} height={210} fill="#101a3d" /><path d="M0 870H1920" stroke="#d9f25c" strokeWidth={6} />
      <circle cx={960} cy={480} r={640} fill="url(#h)" opacity={o} />{arr(14, (i) => <path key={i} d="M0 -250L16 -520H-16Z" fill="#d9f25c" opacity={0.28 * o} transform={`translate(960 430) rotate(${i * 25.7 + t * 360 / 14})`} />)}
      <path d="M690 560H1230V640H690Z" fill="url(#in)" /><clipPath id="up"><rect x={400} y={-400} width={1100} height={1036} /></clipPath><g clipPath="url(#up)"><g transform={`translate(0 ${-rise})`}><Cup x={960} y={770} s={1.16} c="#f4c542" d="#b5801a" l="#fff3bf" base="#16234d" /><g transform="translate(960 520)"><Shuttle x={0} y={-50} s={0.8} rot={90} tilt={0.3} spin={0.2} pal={{v: '#fff3bf', v2: '#d9a52a', ln: '#a8721a', cork: '#fff3bf', band: '#16234d', th: '#a8721a'}} /></g></g></g>
      {arr(46, (i) => { const q = rnd(i + 5), x = 690 + q() * 540, a = -90 + (q() - 0.5) * 130, l = 46 + q() * 74; return <path key={i} d={`M0 0Q${l * 0.5} ${-14 + q() * 28} ${l} ${-10 + q() * 20}`} stroke={['#f2d98a', '#e0bd5c', '#fbeab0'][i % 3]} strokeWidth={8} strokeLinecap="round" fill="none" opacity={ss(0.04, 0.2, o)} transform={`translate(${x} ${634 + q() * 20}) rotate(${a + 9 * o * wave(t, 2, q())})`} />; })}
      {arr(18, (i) => { const q = rnd(i + 90), k = clamp((mod(t + 0.5) - 0.2 - q() * 0.1) / 0.4), a = -Math.PI / 2 + (q() - 0.5) * 2.4, r = 560 * (1 - (1 - k) ** 2); return k > 0 && k < 1 ? <path key={i} d="M-22 0Q0 -12 22 0" stroke="#f2d98a" strokeWidth={7} fill="none" strokeLinecap="round" opacity={(1 - k) * 2} transform={`translate(${960 + Math.cos(a) * r} ${620 + Math.sin(a) * r + 420 * k * k}) rotate(${k * 500 + i * 40})`} /> : null; })}
      {[0, 1, 2, 3].map((i) => pl(664, 640 + i * 66, 592, 62, i))}{[664, 1196].map((x, i) => <g key={i}><rect x={x} y={632} width={60} height={276} rx={6} fill="#b57a38" /><circle cx={x + 30} cy={664} r={7} fill="#5a3410" /><circle cx={x + 30} cy={874} r={7} fill="#5a3410" /></g>)}<path d="M730 884L1190 656" stroke="#b57a38" strokeWidth={48} /><g transform="translate(960 770)"><circle r={74} fill="#d9f25c" /><circle r={74} fill="none" stroke="#16234d" strokeWidth={7} /><Shuttle x={-5} y={-8} s={1.05} rot={60} tilt={0.3} spin={0.3} line={2.2} pal={{ln: '#16234d', th: '#16234d', v2: '#dfe6f4', band: '#16234d'}} /></g>
      <g transform={`rotate(${-112 * o} 664 628)`}><rect x={650} y={584} width={620} height={52} rx={7} fill="#e0ad6a" /><path d="M670 604q150 12 300 0t280 4" stroke="#a86f30" strokeWidth={3} fill="none" opacity={0.6} />{[700, 960, 1220].map((x, i) => <circle key={i} cx={x} cy={610} r={6} fill="#7a4a1c" />)}<rect x={650} y={584} width={620} height={12} rx={6} fill="#fff" opacity={0.25} /></g>
      <ellipse cx={960} cy={914} rx={420} ry={16} fill="#000" opacity={0.35} /><g transform="translate(1480 900)"><path d="M-60 0L-20 -230H10L0 0Z" fill="#8fa0c8" /><path d="M-20 -230C-10 -280 50 -280 60 -250" stroke="#8fa0c8" strokeWidth={26} fill="none" strokeLinecap="round" /></g>
    </Svg></AbsoluteFill>
  );
};
