import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, W, wave} from '../lib';
import {mod, rnd, arr, F, Svg, LG, RG, netFront} from './bm';

const LM = (() => { const q = rnd(44); return arr(26, (i) => ({u: i / 26, y: q(), s: 0.5 + q() * 0.5, c: ['#ffb34d', '#ff8a4d', '#ffd877', '#ff9d6b'][i % 4], p: q()})).sort((a, b) => a.y - b.y); })();
export const P0439RiverLampCourt: React.FC = () => {
  const t = useT();
  const tree = (x: number, y: number, s: number, p: number) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-12 0C-6 -90 -16 -140 -40 -190L-26 -196C-10 -160 0 -140 4 -110C14 -150 30 -170 54 -190L62 -178C34 -150 18 -90 20 0Z" fill="#0a1030" />{arr(14, (i) => { const a = (i / 13 - 0.5) * 2.6, x0 = Math.sin(a) * 110, y0 = -200 - Math.cos(a) * 80; return <path key={i} d={`M${F(x0 * 0.5)} -230Q${F(x0)} ${F(y0)} ${F(x0 * 1.3 + 8 * wave(t, 1, p + i / 14))} ${F(y0 + 210)}`} stroke="#14204e" strokeWidth={17} strokeLinecap="round" fill="none" />; })}</g>;
  return (
    <AbsoluteFill><Svg>
      <defs><LG id="s" s={[[0, '#0a0f33'], [0.7, '#2b2f78'], [1, '#6a4a92']]} /><LG id="w" s={[[0, '#4a3f86'], [0.4, '#1b2260'], [1, '#080c2c']]} />{['#ffb34d', '#ff8a4d', '#ffd877', '#ff9d6b'].map((c, i) => <RG key={i} id={`g${i}`} s={[[0, c, 0.75], [0.4, c, 0.22], [1, c, 0]]} />)}</defs>
      <rect width={W} height={600} fill="url(#s)" />{arr(70, (i) => { const q = rnd(i + 6); return <circle key={i} cx={q() * W} cy={q() * 420} r={0.8 + q() * 1.8} fill="#fff" opacity={0.5 + 0.35 * wave(t, 1 + (i % 3), q())} />; })}<circle cx={420} cy={190} r={74} fill="#fff3d6" /><circle cx={396} cy={172} r={12} fill="#f0dcb0" /><circle cx={446} cy={212} r={17} fill="#f0dcb0" />
      <path d="M0 520C260 430 460 470 700 420C960 370 1200 450 1460 400C1660 370 1800 420 1920 400V620H0Z" fill="#232a6b" /><path d="M0 560C300 500 700 540 1000 510C1300 480 1600 520 1920 490V640H0Z" fill="#161d52" />
      <path d="M700 590H1920V460C1700 470 1400 540 1100 560C900 575 780 580 700 590Z" fill="#101642" />
      <g transform="translate(300 0)"><path d="M820 566H1420L1540 604H700Z" fill="#2b8a72" /><path d="M850 572H1390L1484 600H756ZM1120 572V578M1120 590V600M836 578H1404M792 590H1450" stroke="#eafff4" strokeWidth={3.4} fill="none" /><path d={netFront(780, 1460, 500, 56, t, 4, 60, 5, 5).mesh} stroke="#dff" strokeWidth={1.3} opacity={0.65} fill="none" /><path d={netFront(780, 1460, 500, 56, t, 4, 60, 5, 5).tape} fill="#fff" /><path d="M780 496V590M1460 496V590" stroke="#f0b24d" strokeWidth={9} /></g>
      {[1040, 1240, 1560, 1800].map((x, i) => <g key={i}><path d={`M${x} 600V430`} stroke="#0a1030" strokeWidth={7} /><circle cx={x} cy={424} r={100} fill="url(#g2)" /><path d={`M${x - 15} 408h30l-5 32h-20Z`} fill="#fff0c0" /></g>)}
      {tree(180, 620, 1.5, 0)}{tree(900, 590, 0.8, 0.4)}
      <rect y={596} width={W} height={484} fill="url(#w)" /><path d={`M0 596C500 612 900 600 1920 606V630C1200 622 600 636 0 622Z`} fill="#0a1030" />
      <ellipse cx={420} cy={770} rx={80} ry={130} fill="#fff3d6" opacity={0.15} />{arr(34, (i) => { const q = rnd(i + 130), y = 640 + i * 13; return <path key={i} d={`M${F(mod(q() + t) * 2400 - 300)} ${y}h${F(60 + q() * 200)}`} stroke="#8f8ae0" strokeWidth={1.5 + i * 0.09} opacity={0.3} strokeLinecap="round" />; })}
      {LM.map((l, i) => { const k = 0.35 + l.y * 1.05, x = mod(l.u + t) * 2300 - 190, y = 650 + l.y * 370 + 5 * wave(t, 2, l.p), g = i % 4, fl = 0.85 + 0.15 * wave(t, 7, l.p); return <g key={i} transform={`translate(${F(x)} ${F(y)}) scale(${F(k * 100) / 100})`}><ellipse cy={60} rx={150} ry={46} fill={`url(#g${g})`} opacity={0.8 * fl} /><circle r={170} cy={-30} fill={`url(#g${g})`} opacity={fl} /><path d="M-52 26L-34 50H34L52 26Z" fill="#5a2f4a" /><path d={`M-44 26L-36 -66H36L44 26Z`} fill={l.c} /><path d="M-36 -66H36L37 -52H-37ZM-43 12H43L44 26H-44Z" fill="#fff0c8" opacity={0.6} /><path d="M-14 -66L-17 26M14 -66L17 26" stroke="#a5502a" strokeWidth={4} opacity={0.6} /><ellipse cy={-8} rx={15} ry={24} fill="#fffbe0" opacity={fl} /><path d="M-30 62H30" stroke={l.c} strokeWidth={6} strokeLinecap="round" opacity={0.55} /></g>; })}
    </Svg></AbsoluteFill>
  );
};
