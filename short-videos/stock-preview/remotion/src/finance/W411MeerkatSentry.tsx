import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Linocut dua warna: meerkat berjaga, muncul bergilir dari lubang, menoleh ketika bayang helang lalu. */
const Y = '#f2b72b', K = '#17130f', C = '#fbe9b8';
const S = (x: number) => 1 / (1 + Math.exp(-x));
const Head: React.FC<{turn: number; bl: number}> = ({turn, bl}) => (
  <g><path d="M-46 -8C-50 -52 -24 -78 0 -78C24 -78 50 -52 46 -8C44 22 22 40 0 40C-22 40 -44 22 -46 -8Z" fill={K} /><path d={`M-52 -30a13 15 0 1 0 14 -16M52 -30a13 15 0 1 1 -14 -16`} fill={K} stroke={Y} strokeWidth={4} />
    <g transform={`translate(${turn * 17} 0)`}><path d="M-34 -14C-30 -42 -12 -50 -4 -30L0 -6L4 -30C12 -50 30 -42 34 -14C34 14 14 34 0 36C-14 34 -34 14 -34 -14Z" fill={C} />
      <ellipse cx={-17} cy={-14} rx={12} ry={15} fill={K} transform="rotate(18 -17 -14)" /><ellipse cx={17} cy={-14} rx={12} ry={15} fill={K} transform="rotate(-18 17 -14)" />
      <g transform={`translate(${turn * 3} -14) scale(1 ${bl})`}><circle cx={-16} r={5.5} fill={Y} /><circle cx={17} r={5.5} fill={Y} /></g>
      <path d="M-10 12C-6 4 6 4 10 12C8 20 -8 20 -10 12Z" fill={K} transform={`translate(${turn * 6} 0)`} /><path d={`M${turn * 6} 18v8q-8 8 -14 2M${turn * 6} 26q8 8 14 2`} stroke={K} strokeWidth={3.5} fill="none" strokeLinecap="round" /></g>
    <path d="M-30 -60l6 14M-14 -70l4 14M14 -70l-4 14M30 -60l-6 14M0 -74v14" stroke={Y} strokeWidth={4} strokeLinecap="round" />
  </g>
);
const Meer: React.FC<{turn: number; bl: number; tw: number}> = ({turn, bl, tw}) => (
  <g><path d={`M52 -10C120 0 150 40 ${186 + tw} 30`} stroke={K} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M70 -4l8 -12M100 6l8 -14M128 18l6 -14`} stroke={Y} strokeWidth={5} />
    <path d="M-48 10C-74 -60 -64 -150 -40 -210C-34 -240 34 -240 40 -210C64 -150 74 -60 48 10Z" fill={K} /><path d="M-26 0C-40 -60 -36 -140 -20 -196H20C36 -140 40 -60 26 0Z" fill={C} />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-58 + i * 1.6} ${-20 - i * 19}l16 -7M${58 - i * 1.6} ${-20 - i * 19}l-16 -7`} stroke={Y} strokeWidth={5} strokeLinecap="round" />)}
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${-16 + (i % 2) * 14} ${-24 - i * 20}q9 6 18 0`} stroke={K} strokeWidth={3.5} fill="none" />)}
    <path d={`M-40 -186C-54 -140 -40 -104 -12 -98M40 -186C54 -140 40 -104 12 -98`} stroke={K} strokeWidth={19} fill="none" strokeLinecap="round" /><path d="M-12 -98l-3 13M-6 -97l0 13M12 -98l3 13M6 -97l0 13" stroke={K} strokeWidth={5} strokeLinecap="round" /><path d="M-46 12l-16 14h40l4 -14M46 12l16 14h-40l-4 -14" fill={K} />
    <g transform={`translate(0 -254) rotate(${turn * 5})`}><Head turn={turn} bl={bl} /></g></g>
);
const CUT = (() => { const r = mulberry32(31); return Array.from({length: 170}, () => [r() * W, 800 + r() * 280, 30 + r() * 120, r()]); })();
const TUFT = (() => { const r = mulberry32(5); return Array.from({length: 24}, () => [r() * W, 770 + r() * 300, 0.6 + r() * 1.1, r()]); })();
export const W411MeerkatSentry: React.FC = () => {
  const t = useT(), hx = -360 + 2640 * t;
  const look = (x: number, ph: number) => Math.tanh(((hx - x) / 420)) * 0.9 * Math.sin(Math.PI * t) ** 2 + 0.55 * wave(t, 1, ph) * (1 - Math.sin(Math.PI * t) ** 2);
  const pop = (c: number, w: number) => S((t - c) * 60) * (1 - S((t - c - w) * 60));
  const bl = (p: number) => 1 - 0.95 * Math.max(pulse(t, p, 0.012), pulse(t, p + 0.37, 0.012));
  const Mk: React.FC<{x: number; y: number; s: number; up: number; ph: number; flip?: boolean}> = ({x, y, s, up, ph, flip}) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={104} ry={27} fill={K} /><g clipPath={`url(#h)`}><g transform={`translate(0 ${(1 - up) * 350}) scale(${flip ? -1 : 1} 1) rotate(${wave(t, 1, ph) * 1.2})`}><Meer turn={(flip ? -1 : 1) * look(x, ph)} bl={bl(ph)} tw={0} /></g></g><path d="M-120 2C-112 36 112 36 120 2C140 18 130 46 90 52C40 60 -60 60 -100 50C-134 44 -140 16 -120 2Z" fill={Y} stroke={K} strokeWidth={6} /><path d="M-90 34l24 8M-40 42h26M20 42h30M74 36l20 -6" stroke={K} strokeWidth={5} strokeLinecap="round" /></g>);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="h"><path d="M-220 -500H260V2C104 2 104 26 0 26S-104 2 -220 2Z" /></clipPath></defs>
      <rect width={W} height={H} fill={C} />
      <g transform="translate(1350 330)">{Array.from({length: 36}, (_, i) => <path key={i} transform={`rotate(${i * 10 + t * 20})`} d={`M178 -7L${i % 2 ? 900 : 640} -20V20L178 7Z`} fill={Y} opacity={0.75} />)}<circle r={160} fill={Y} stroke={K} strokeWidth={8} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-Math.sqrt(150 ** 2 - (i * 30 - 120) ** 2) + 16} ${i * 30 - 120}h${40 + ((i * 53) % 90)}`} stroke={C} strokeWidth={7} strokeLinecap="round" />)}</g>
      <path d="M0 740L160 716L250 640L420 632L470 712L760 734L1040 726L1240 660L1500 654L1580 722L1920 738V820H0Z" fill={K} /><path d="M250 656l-40 60M300 650l-20 70M350 650l0 70M400 648l20 68M1250 676l-40 44M1310 672l-20 52M1380 670v54M1450 668l20 52" stroke={C} strokeWidth={6} strokeLinecap="round" />
      <path d="M0 770C300 750 560 800 900 770C1260 742 1600 790 1920 764V1080H0Z" fill={Y} stroke={K} strokeWidth={8} />
      {CUT.map(([x, y, l, p], i) => <path key={i} d={`M${x} ${y}q${l / 2} ${-8 * p} ${l} ${4 - p * 6}`} stroke={p > 0.55 ? C : K} strokeWidth={3 + (y - 780) / 70} strokeLinecap="round" fill="none" opacity={0.85} />)}
      <g transform={`translate(${hx} ${890 + 20 * Math.sin(t * 6)}) scale(1.5 0.42)`} fill={K} opacity={0.75}><path d="M0 -10C-60 -70 -190 -80 -260 -20C-190 -30 -130 -10 -60 24L-20 70H20L60 24C130 -10 190 -30 260 -20C190 -80 60 -70 0 -10Z" /></g>
      <Mk x={270} y={900} s={0.72} up={pop(0.2, 0.42)} ph={0.2} /><Mk x={940} y={860} s={0.66} up={pop(0.3, 0.46)} ph={0.55} flip />
      {TUFT.map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 2, p) * 4})`}><path d="M0 0L-30 -46M0 0L-14 -66M0 0L4 -74M0 0L22 -60M0 0L36 -36" stroke={K} strokeWidth={6} strokeLinecap="round" /></g>)}
      <path d="M330 1080C380 960 480 912 610 906C760 900 860 960 900 1080Z" fill={K} /><path d="M400 1060q30 -80 110 -116M470 1066q20 -60 70 -90M700 940q80 26 120 110M660 960q70 30 90 90M600 940v30M620 990v40" stroke={Y} strokeWidth={7} fill="none" strokeLinecap="round" />
      <g transform={`translate(615 918) scale(1.62) rotate(${wave(t, 1, 0.4) * 0.8})`}><Meer turn={look(615, 0.8)} bl={bl(0.1)} tw={wave(t, 2) * 10} /></g>
      <g transform={`translate(${hx + 60} ${190 + 30 * Math.sin(t * 6.283)}) scale(0.8)`} fill={K}><path d={`M0 -12C-60 ${-60 - 20 * wave(t, 2)} -170 ${-90 - 40 * wave(t, 2)} -270 -30C-190 -40 -130 -16 -62 22L-26 72H26L62 22C130 -16 190 -40 270 -30C170 ${-90 - 40 * wave(t, 2)} 60 ${-60 - 20 * wave(t, 2)} 0 -12Z`} /><path d="M0 -12C-14 -30 -10 -48 6 -48C18 -46 22 -36 14 -14Z" /><path d="M-190 -46l30 14M-140 -44l26 18M190 -46l-30 14M140 -44l-26 18" stroke={C} strokeWidth={6} /></g>
    </svg></AbsoluteFill>
  );
};
