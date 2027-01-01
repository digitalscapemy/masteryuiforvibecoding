import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, wave} from '../lib';
import {mod, lerp, hold, arr, F, Shuttle, Grain, Svg, LG} from './bm';

export const P0546FeatherCaliperCheck: React.FC = () => {
  const t = useT(), o = hold(mod(t + 0.5), 0.1, 0.34, 0.66, 0.88), jx = lerp(1560, 1226, o), K = '#3a2c17';
  const hat = (x: number, y: number, w: number, h: number, g: number) => arr(Math.floor((w + h) / g), (i) => { const a = i * g; return `M${F(x + Math.min(a, w))} ${F(y + Math.max(0, a - w))}L${F(x + Math.max(0, a - h))} ${F(y + Math.min(a, h))}`; }).join('');
  return (
    <AbsoluteFill><Svg bg="#f1e6cb">
      <defs><LG id="b" s={[[0, '#f6dd94'], [0.45, '#d9ac47'], [1, '#93671a']]} /><LG id="f" s={[[0, '#ffffff'], [1, '#e9dfc6']]} /></defs>
      <rect x={56} y={56} width={1808} height={968} fill="none" stroke={K} strokeWidth={4} /><rect x={74} y={74} width={1772} height={932} fill="none" stroke={K} strokeWidth={1.5} /><path d={arr(44, (i) => `M90 ${110 + i * 20}H1830`).join('')} stroke="#d9c79c" strokeWidth={1.5} opacity={0.6} />
      <g transform="translate(0 -30)">
        <path d="M260 300H1760V392H260Z" fill="url(#b)" stroke={K} strokeWidth={5} /><path d={arr(75, (i) => `M${400 + i * 17} 392v-${i % 10 === 0 ? 46 : i % 5 === 0 ? 34 : 20}`).join('')} stroke={K} strokeWidth={3} /><path d={hat(270, 306, 120, 80, 9)} stroke={K} strokeWidth={1.6} opacity={0.5} />
        <path d="M260 280H390V392L384 720C380 760 356 780 330 790L372 560V470H260Z" fill="url(#b)" stroke={K} strokeWidth={5} strokeLinejoin="round" /><path d={hat(268, 400, 96, 64, 8)} stroke={K} strokeWidth={1.6} opacity={0.5} />
        <g transform={`translate(${F(jx)} 0)`}><path d="M0 270H240V452H120V560L158 790C130 780 106 760 102 720L96 452H0Z" fill="#5a3d10" opacity={0.25} transform="translate(12 16)" /><path d="M0 270H240V452H120V470L112 560L154 790C128 780 104 760 100 720L96 452H0Z" fill="url(#b)" stroke={K} strokeWidth={5} strokeLinejoin="round" /><rect x={28} y={330} width={150} height={76} fill="#f8edd0" stroke={K} strokeWidth={4} /><path d={arr(11, (i) => `M${36 + i * 13.4} 392v-${i % 5 === 0 ? 30 : 18}`).join('')} stroke={K} strokeWidth={3} /><circle cx={120} cy={250} r={28} fill="url(#b)" stroke={K} strokeWidth={5} /><path d={arr(9, (i) => `M${98 + i * 5.5} 232V268`).join('')} stroke={K} strokeWidth={1.8} /><path d={`M${200} 430a26 26 0 1 0 1 0Z`} fill="url(#b)" stroke={K} strokeWidth={5} /><path d={`M${200 + 20 * Math.cos(o * 12)} ${456 + 20 * Math.sin(o * 12)}L${200 - 20 * Math.cos(o * 12)} ${456 - 20 * Math.sin(o * 12)}`} stroke={K} strokeWidth={4} /></g>
        <g transform={`translate(0 ${4 * wave(t, 1)})`}><path d="M384 640L640 622C760 540 1060 520 1240 566Q1330 592 1322 640C1240 720 900 726 640 650L384 652Z" fill="#5a3d10" opacity={0.18} transform="translate(10 40)" /><path d="M600 636C720 540 1040 510 1240 560Q1332 590 1324 640C1240 716 900 726 600 646Z" fill="url(#f)" stroke={K} strokeWidth={4} /><path d={arr(42, (i) => { const x = 640 + i * 15.6, h = 20 + 56 * Math.sin((i / 41) * Math.PI) ** 0.7; return `M${F(x)} 634Q${F(x + 22)} ${F(634 - h * 0.7)} ${F(x + 50)} ${F(628 - h)}M${F(x)} 644Q${F(x + 22)} ${F(644 + h * 0.55)} ${F(x + 46)} ${F(644 + h * 0.84)}`; }).join('')} stroke={K} strokeWidth={1.7} opacity={0.5} fill="none" /><path d="M384 646C700 634 1000 622 1318 628" stroke={K} strokeWidth={11} fill="none" /><path d="M388 644C700 632 1000 620 1312 626" stroke="#f8edd0" strokeWidth={5} fill="none" /></g></g>
      <g opacity={o}><path d="M388 860H1318M388 838V882M1318 838V882" stroke={K} strokeWidth={4} /><path d="M388 860l30 -11v22ZM1318 860l-30 -11v22Z" fill={K} /></g>
      <Shuttle x={1610} y={850} s={2.1} rot={160} tilt={0.3} spin={0.3} line={1.2} pal={{v: '#fffaf0', v2: '#e0d0a8', ln: K, th: K, cork: '#e8cf98', cork2: '#b08a45', band: '#8f2f22'}} /><path d={hat(1480, 926, 260, 14, 9)} stroke={K} strokeWidth={2} opacity={0.5} />
    </Svg><Grain a={0.12} k={0.5} fib={600} dark="#6b5224" /></AbsoluteFill>
  );
};
