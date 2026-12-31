import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Papan neon alat kawalan permainan atas dinding bata; butang menyala ikut turutan, kabel berdenyut merah. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const Tube: React.FC<{d: string; c: string; on: number; w?: number}> = ({d, c, on, w = 11}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#000" strokeWidth={w + 5} opacity={0.5} transform="translate(9 15)" /><path d={d} stroke="#3a3350" strokeWidth={w} /><path d={d} stroke={c} strokeWidth={w * 6} opacity={0.05 * on} /><path d={d} stroke={c} strokeWidth={w * 3.8} opacity={0.09 * on} /><path d={d} stroke={c} strokeWidth={w * 2.1} opacity={0.24 * on} /><path d={d} stroke={c} strokeWidth={w} opacity={on} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} opacity={0.88 * on} /></g>
);
const circ = (x: number, y: number, r: number) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}`;
const BRICKS = (() => { const o: {x: number; y: number; k: number}[] = []; for (let j = 0; j < 19; j++) for (let i = -1; i < 14; i++) o.push({x: i * 148 + (j % 2) * 74, y: j * 58, k: (i * 7 + j * 13) % 5}); return o; })();

export const Y318GamepadNeon: React.FC = () => {
  const t = useT(), hack = ss(0.44, 0.48, t) * (1 - ss(0.88, 0.92, t)), fl = hack > 0.02 && hack < 0.98 ? (Math.sin(t * 900) > 0 ? 1 : 0.25) : 1, body = (0.94 + 0.06 * wave(t, 9)) * fl;
  const B = hack > 0.5 ? '#ff2b46' : '#36a8ff', P = hack > 0.5 ? '#ff5a2b' : '#ff3fae', seq = (i: number) => (hack > 0.5 ? (Math.sin(Math.PI * 2 * (t * 8 + i * 0.37)) > 0 ? 1 : 0.12) : 0.25 + 0.75 * Math.max(0, wave(t, 4, -i / 4)) ** 0.6);
  const cable = 'M960 306C960 210 1080 230 1080 150S960 90 960 -20';
  return (
    <AbsoluteFill style={{background: '#140f22'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="a" gradientUnits="userSpaceOnUse" cx="960" cy="560" r="980"><stop offset="0" stopColor={B} stopOpacity="0.4" /><stop offset="0.45" stopColor={B} stopOpacity="0.14" /><stop offset="1" stopColor={B} stopOpacity="0" /></radialGradient><radialGradient id="p" gradientUnits="userSpaceOnUse" cx="1230" cy="520" r="560"><stop offset="0" stopColor={P} stopOpacity="0.32" /><stop offset="1" stopColor={P} stopOpacity="0" /></radialGradient><radialGradient id="v" cx="0.5" cy="0.5" r="0.72"><stop offset="0.45" stopColor="#07040f" stopOpacity="0" /><stop offset="1" stopColor="#07040f" stopOpacity="0.85" /></radialGradient></defs>
        <rect width={W} height={H} fill="#0c0916" />
        {BRICKS.map((b, i) => <g key={i}><rect x={b.x + 4} y={b.y + 4} width={140} height={50} rx={4} fill={['#2b2140', '#261d3a', '#302547', '#231a35', '#2d2342'][b.k]} /><path d={`M${b.x + 8} ${b.y + 6}H${b.x + 140}`} stroke="#6a5796" strokeWidth={2} opacity={0.28} /></g>)}
        <rect width={W} height={H} fill="url(#a)" opacity={body} /><rect width={W} height={H} fill="url(#p)" opacity={0.6 + 0.4 * seq(1)} />
        <Tube d={cable} c={B} on={body} w={10} /><path d={cable} stroke="#ff2b46" strokeWidth={13} strokeDasharray="34 86" strokeDashoffset={-t * 120 * 9} fill="none" strokeLinecap="round" opacity={0.35 + 0.65 * hack} />
        <Tube c={B} on={body} w={14} d="M700 330C620 330 560 380 530 470L450 740C420 850 520 920 610 850L742 734C770 710 790 704 830 704H1090C1130 704 1150 710 1178 734L1310 850C1400 920 1500 850 1470 740L1390 470C1360 380 1300 330 1220 330C1160 330 1150 362 1110 362H810C770 362 760 330 700 330Z" />
        <Tube c={P} on={seq(0)} d="M640 448H690V398H740V448H790V498H740V548H690V498H640Z" />
        <Tube c={P} on={seq(0)} d={circ(1230, 408, 31)} /><Tube c="#ffd23f" on={seq(1)} d={circ(1294, 473, 31)} /><Tube c="#3dffa2" on={seq(2)} d={circ(1230, 538, 31)} /><Tube c="#9d6bff" on={seq(3)} d={circ(1166, 473, 31)} />
        <Tube c={B} on={body} d={circ(822, 608, 58)} /><Tube c={P} on={0.7 + 0.3 * wave(t, 3)} d={circ(822 + 20 * wave(t, hack > 0.5 ? 12 : 2), 608 + 14 * wave(t, hack > 0.5 ? 9 : 2, 0.25), 28)} />
        <Tube c={B} on={body} d={circ(1098, 608, 58)} /><Tube c={P} on={0.7 + 0.3 * wave(t, 3)} d={circ(1098 + 20 * wave(t, hack > 0.5 ? 11 : 2, 0.4), 608 + 14 * wave(t, 2, 0.1), 28)} />
        <Tube c="#fff2c9" on={body} w={9} d="M890 448H926M994 448H1030" />
        {/* tengah: ikon perisai -> pepijat */}
        <g opacity={1 - hack}><Tube c="#3dffa2" on={0.8 + 0.2 * wave(t, 3)} w={8} d="M960 478L992 490V516C992 540 978 554 960 562C942 554 928 540 928 516V490Z" /></g>
        <g opacity={hack}><Tube c="#ff2b46" on={0.8 + 0.2 * wave(t, 8)} w={7} d="M944 508C944 484 976 484 976 508V536C976 562 944 562 944 536ZM944 510L922 498M944 524H918M944 538L924 552M976 510L998 498M976 524H1002M976 538L996 552" /></g>
        {/* pengikat tiub */}
        {[[530, 470], [1390, 470], [610, 850], [1310, 850], [960, 362], [960, 704]].map(([x, y], i) => <g key={i}><rect x={x - 11} y={y - 17} width={22} height={34} rx={5} fill="#171226" stroke="#574a78" strokeWidth={2} /></g>)}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
