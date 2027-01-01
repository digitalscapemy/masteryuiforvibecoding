import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mix, arr, Shuttle, Cv, Grain, Svg, RG, confetti} from './bm';

export const P0531ProudGoosePodium: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => confetti(c, t, 90, ['#e8453c', '#ffd25c', '#ffffff', '#5fb0e8', '#7fd09a'], 4, {s: 1.1});
  const t = useT(), hd = 7 * wave(t, 1), ch = 1 + 0.015 * wave(t, 2);
  const Clay: React.FC<{d: string; c: string}> = ({d, c}) => <g><path d={d} fill={c} /><path d={d} fill="url(#hl)" /><path d={d} fill="none" stroke={mix(c, '#3a1a20', 0.3)} strokeWidth={3} opacity={0.5} /></g>;
  return (
    <AbsoluteFill><Svg bg="#e25a50">
      <defs><RG id="bg" r={0.8} s={[[0, '#ff9f8a'], [1, '#c43a3a']]} /><RG id="hl" cx={0.34} cy={0.26} r={0.95} s={[[0, '#fff', 0.6], [0.35, '#fff', 0.06], [0.7, '#4a1420', 0.1], [1, '#4a1420', 0.38]]} /></defs><rect width={W} height={H} fill="url(#bg)" /><circle cx={960} cy={480} r={420 + 10 * wave(t, 1)} fill="#ffd9c4" opacity={0.35} />{arr(18, (i) => <ellipse key={i} cx={(i % 9) * 240 + (i > 8 ? 120 : 0)} cy={i > 8 ? 200 : 60} rx={15} ry={12} fill="#fff" opacity={0.13} />)}
      <path d="M-20 930C500 910 1400 914 1940 934V1100H-20Z" fill="#a82f35" /><ellipse cx={960} cy={1010} rx={640} ry={34} fill="#4a1420" opacity={0.35} />
      <Clay d="M420 850Q420 820 450 820H740V1010H440Q418 1010 420 980Z" c="#8fc0ea" /><Clay d="M1180 890H1470Q1502 890 1500 920V980Q1502 1010 1480 1010H1180Z" c="#f5b562" /><Clay d="M720 750Q720 716 754 716H1166Q1200 716 1200 750V1010H720Z" c="#fff3e6" /><path d="M960 790l17 36l40 5l-29 28l7 40l-35 -19l-35 19l7 -40l-29 -28l40 -5Z" fill="#ffd25c" stroke="#d99a2c" strokeWidth={4} /><Clay d="M560 870a22 22 0 1 0 1 0ZM1330 930a18 18 0 1 0 1 0Z" c="#ffffff" />
      <Clay d="M878 690C860 704 830 712 838 722H930L916 690ZM1010 690C996 704 968 712 974 722H1068L1050 690Z" c="#ff9a3c" /><path d="M896 650V700M1030 650V700" stroke="#ff9a3c" strokeWidth={22} strokeLinecap="round" />
      <g transform={`translate(960 560) scale(${ch}) translate(-960 -560)`}><Clay d="M1160 500C1220 480 1260 440 1280 430C1280 490 1250 560 1180 590Z" c="#f4f1ee" /><Clay d="M780 520C780 440 860 410 960 420C1080 430 1190 480 1190 560C1190 640 1090 680 970 680C850 680 780 610 780 520Z" c="#ffffff" /><Clay d="M930 500C1010 470 1120 490 1180 560C1120 620 1010 630 950 590C920 560 910 520 930 500Z" c="#ece6e2" /><path d="M980 530Q1040 520 1110 556M984 564Q1040 556 1100 586" stroke="#c9bfba" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      <g transform={`rotate(${hd} 850 520)`}><Clay d={`M790 560C770 460 800 360 780 290C770 240 800 200 850 200C900 200 920 240 910 290C890 380 910 440 930 520C900 590 820 610 790 560Z`} c="#ffffff" /><Clay d="M776 236C776 186 816 156 860 160C906 164 930 200 922 244C914 284 870 300 830 290C796 282 776 266 776 236Z" c="#ffffff" /><Clay d={`M790 226C750 222 690 236 676 ${252 + 4 * wave(t, 4)}C700 274 760 276 796 262Z`} c="#ff9a3c" /><circle cx={836} cy={216} r={13} fill="#2b1418" /><circle cx={831} cy={211} r={4.5} fill="#fff" /><path d="M812 190Q836 178 858 192" stroke="#8a7a76" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M802 430L862 560L920 420" stroke="#2f78c9" strokeWidth={24} fill="none" strokeLinejoin="round" /><path d="M802 430L862 560L920 420" stroke="#fff" strokeWidth={6} fill="none" strokeLinejoin="round" /><Clay d="M862 540a56 56 0 1 0 1 0Z" c="#ffc93c" /><Shuttle x={858} y={606} s={0.82} rot={70} tilt={0.3} spin={0.2} pal={{v: '#fff3bd', v2: '#e0a52f', ln: '#a8721a', cork: '#fff3bd', band: '#a8721a', th: '#a8721a'}} /></g>
    </Svg><Cv draw={draw} /><Grain a={0.07} /></AbsoluteFill>
  );
};
