import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, wave} from '../lib';
import {arr, Shuttle, Racket, rally, swing, Grain, Svg} from './bm';

export const P0428BroadcastMixerDesk: React.FC = () => {
  const t = useT(), C = {bg: '#0f4a50', d: '#0a3338', o: '#f28c3a', c: '#f6e7c8', r: '#d9503c', y: '#f4c04d'};
  const mon = (x: number, y: number, w: number, h: number, k: number, big = false) => { const s = rally(t, k % 2 ? 6 : 4, x + w * 0.14, x + w * 0.86, y + h * 0.72, h * 0.5, k * 0.17); return <g key={k}>
    <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={26} fill={C.d} /><rect x={x} y={y} width={w} height={h} rx={18} fill={['#2f8f7a', '#e8a04a', '#3a7a9a', '#c9573f'][k % 4]} />
    {k % 3 === 2 ? <g>{arr(9, (i) => <rect key={i} x={x + w * (0.08 + i * 0.096)} y={y + h * 0.85 - h * (0.3 + 0.28 * wave(t, 2 + (i % 3), i / 9))} width={w * 0.06} height={h * (0.3 + 0.28 * wave(t, 2 + (i % 3), i / 9))} rx={4} fill={C.c} />)}</g> : <g>
      <path d={`M${x + w * 0.05} ${y + h * 0.86}H${x + w * 0.95}`} stroke={C.c} strokeWidth={big ? 8 : 5} /><path d={`M${x + w / 2} ${y + h * 0.5}V${y + h * 0.86}`} stroke={C.c} strokeWidth={big ? 10 : 6} /><path d={arr(4, (i) => `M${x + w / 2 - 6 - w * 0.02} ${y + h * (0.54 + i * 0.05)}h${w * 0.04 + 12}`).join('')} stroke={C.c} strokeWidth={2} />
      <Racket x={x + w * 0.11} y={y + h * 0.66} s={h / 1500} rot={-20 + 50 * swing(t, k % 2 ? 6 : 4, 0, k * 0.17)} n={9} sw={3} fw={16} pal={{fr: C.c, sh: C.c, gr: C.d}} /><Racket x={x + w * 0.89} y={y + h * 0.66} s={h / 1500} rot={20 - 50 * swing(t, k % 2 ? 6 : 4, 1, k * 0.17)} n={9} sw={3} fw={16} pal={{fr: C.y, sh: C.c, gr: C.d}} />
      <Shuttle x={s.x} y={s.y} s={h / 560} rot={s.rot} spin={TAU * t} pal={{v: '#fff', v2: '#dfe6e0', band: C.r}} /></g>}
    <path d={`M${x + 14} ${y + 14}h${w * 0.3}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35} /></g>; };
  return (
    <AbsoluteFill><Svg bg={C.bg}>
      <path d="M0 0H1920V250H0Z" fill="#0c3f45" /><path d={arr(24, (i) => `M${i * 84} 0V640`).join('')} stroke="#135a61" strokeWidth={6} />
      {mon(660, 214, 600, 330, 0, true)}{mon(150, 226, 220, 138, 1)}{mon(408, 226, 200, 138, 2)}{mon(150, 406, 220, 138, 3)}{mon(408, 406, 200, 138, 5)}{mon(1312, 226, 200, 138, 8)}{mon(1550, 226, 220, 138, 4)}{mon(1312, 406, 200, 138, 7)}{mon(1550, 406, 220, 138, 11)}
      <circle cx={960} cy={166} r={15} fill={C.r} opacity={0.6 + 0.4 * wave(t, 5)} />
      <path d="M130 640H1790L1920 1080H0Z" fill={C.c} /><path d="M130 640H1790L1802 680H118Z" fill="#fff6e0" /><path d="M0 1040H1920V1080H0Z" fill="#d6c39c" />
      {arr(16, (i) => { const x = 250 + i * 62, v = 0.5 + 0.42 * wave(t, 1 + (i % 2), i * 0.13); return <g key={i}><rect x={x - 6} y={740} width={12} height={220} rx={6} fill={C.d} />{arr(5, (k) => <path key={k} d={`M${x + 14} ${756 + k * 47}h10`} stroke="#b9a478" strokeWidth={3} />)}<rect x={x - 19} y={738 + (1 - v) * 190} width={38} height={38} rx={8} fill={[C.o, C.r, C.bg, C.y][i % 4]} /><path d={`M${x - 13} ${757 + (1 - v) * 190}h26`} stroke="#fff" strokeWidth={4} /><circle cx={x} cy={706} r={11} fill={wave(t, 2, i / 16) > 0 ? C.r : '#b9a478'} /></g>; })}
      {arr(12, (i) => <g key={i} transform={`translate(${1330 + (i % 4) * 92} ${738 + Math.floor(i / 4) * 92})`}><circle r={33} fill={C.d} /><circle r={25} fill={[C.y, C.o, C.c][i % 3]} /><path d="M0 0V-23" stroke={C.d} strokeWidth={7} strokeLinecap="round" transform={`rotate(${110 * wave(t, 1, i / 12)})`} /></g>)}
      <g transform="translate(1690 800)"><path d="M0 230C10 120 60 60 40 -50" stroke={C.d} strokeWidth={13} fill="none" /><rect x={10} y={-130} width={54} height={92} rx={27} fill={C.r} /><path d="M12 -100H62M12 -84H62M12 -68H62" stroke={C.d} strokeWidth={4} /></g>
    </Svg><Grain a={0.09} /></AbsoluteFill>
  );
};
