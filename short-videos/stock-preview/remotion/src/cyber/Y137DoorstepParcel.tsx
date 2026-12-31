import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Storybook senja: bungkusan mencurigakan di serambi, labelnya ditarik mata kail. */
const r0 = mulberry32(137);
const LEAF = Array.from({length: 16}, () => ({p: r0(), y: 300 + r0() * 620, s: 0.6 + r0() * 0.7, k: 1 + Math.floor(r0() * 2), c: ['#e07a3a', '#f0b04a', '#b9502e'][Math.floor(r0() * 3)]}));
const STAR = Array.from({length: 40}, () => ({x: r0() * 1000, y: r0() * 420, p: r0(), s: 1 + r0() * 2.2}));

export const Y137DoorstepParcel: React.FC = () => {
  const t = useT();
  const sh = Math.max(0, wave(t, 2, 0.1)) ** 5 * wave(t, 30) * 4, lamp = 0.86 + 0.08 * wave(t, 3) + 0.06 * wave(t, 7, 0.2);
  const moth = (i: number) => { const a = TAU * (t * (2 + i) + i * 0.3); return [1080 + Math.cos(a) * (66 + i * 18), 290 + Math.sin(a * 2 + i) * 44]; };
  return (
    <AbsoluteFill style={{background: '#26375e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f2f58" /><stop offset=".6" stopColor="#5a5f92" /><stop offset="1" stopColor="#e79a78" /></linearGradient><linearGradient id="wl" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#3f5a7c" /><stop offset="1" stopColor="#6f8aa0" /></linearGradient>
          <radialGradient id="lg"><stop offset="0" stopColor="#ffe9a6" stopOpacity=".95" /><stop offset=".3" stopColor="#ffcf73" stopOpacity=".5" /><stop offset="1" stopColor="#ffb950" stopOpacity="0" /></radialGradient><linearGradient id="dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c8523c" /><stop offset="1" stopColor="#8f3430" /></linearGradient><linearGradient id="bx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9b878" /><stop offset="1" stopColor="#b57c44" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />{STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff4d6" opacity={0.5 + 0.4 * wave(t, 2, s.p)} />)}
        <path d="M0 700C120 620 260 640 380 690C520 740 640 690 900 720V900H0Z" fill="#2f3f66" />
        {[[90, 560, 1], [330, 640, 0.75], [560, 600, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${+y + 150}) scale(${s}) rotate(${wave(t, 1, i * 0.3) * 1.4})`}><path d="M-14 0L-8 -150H10L16 0Z" fill="#33284a" /><path d="M0 -120C-110 -110 -130 -220 -70 -260C-80 -350 60 -370 76 -280C140 -250 120 -120 0 -120Z" fill="#4a3f6e" /><path d="M-50 -250C-50 -320 40 -340 60 -280C20 -300 -20 -290 -50 -250Z" fill="#7a5f86" /></g>)}
        <path d="M0 830C300 800 600 830 860 840V1080H0Z" fill="#3b5a4c" /><path d="M200 1080C360 960 560 900 800 880L860 940C640 960 520 1000 440 1080Z" fill="#b69a86" />
        {Array.from({length: 40}, (_, i) => { const x = i * 21, h = 22 + (i * 17) % 30, s = wave(t, 2, -i * 0.05) * 7; return <path key={i} d={`M${x} ${850 + (i % 4) * 26}q${s * 0.4} ${-h * 0.6} ${s} ${-h}q4 ${h * 0.6} 8 ${h}Z`} fill="#58806a" />; })}
        {/* rumah */}
        <path d="M820 0H1920V900H820Z" fill="url(#wl)" />{Array.from({length: 18}, (_, i) => <path key={i} d={`M820 ${i * 50 + 20}H1920`} stroke="#2e4562" strokeWidth={4} opacity={0.55} />)}<rect x={806} width={30} height={900} fill="#f2e6d0" />
        <path d="M1200 150H1580V880H1200Z" fill="#f2e6d0" /><rect x={1232} y={184} width={316} height={696} fill="url(#dr)" />{[[1262, 220, 116, 180], [1402, 220, 116, 180]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} rx={50} fill="#ffdf94" opacity={lamp} /><path d={`M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`} stroke="#8f3430" strokeWidth={8} /></g>)}{[[1262, 440], [1402, 440], [1262, 660], [1402, 660]].map(([x, y], i) => <rect key={i} x={x} y={y} width={116} height={190} rx={8} fill="none" stroke="#7a2a28" strokeWidth={8} />)}<circle cx={1514} cy={560} r={17} fill="#f0c060" /><circle cx={1509} cy={554} r={5} fill="#fff" />
        <path d="M1640 230H1860V560H1640Z" fill="#f2e6d0" /><path d="M1660 250H1840V540H1660Z" fill="#ffdf94" opacity={lamp} /><path d="M1750 250V540M1660 395H1840" stroke="#f2e6d0" strokeWidth={10} /><path d="M1660 250C1690 330 1690 420 1664 540H1660ZM1840 250C1810 330 1810 420 1836 540H1840Z" fill="#e79a78" />
        {/* lampu */}
        <circle cx={1080} cy={300} r={520} fill="url(#lg)" opacity={lamp} /><path d="M1080 170V216" stroke="#1d2238" strokeWidth={10} /><path d="M1036 222H1124L1112 372H1048Z" fill="#ffeeb0" stroke="#1d2238" strokeWidth={8} /><path d="M1024 226L1080 186L1136 226Z" fill="#1d2238" /><rect x={1040} y={368} width={80} height={14} fill="#1d2238" />{[0, 1, 2].map((i) => { const [x, y] = moth(i), f = Math.abs(wave(t, 20, i * 0.3)); return <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={-6} rx={9 * f + 2} ry={7} fill="#fff4d6" /><ellipse cx={6} rx={9 * f + 2} ry={7} fill="#e9d6b0" /></g>; })}
        {/* serambi */}
        <path d="M780 880H1920V1080H700Z" fill="#a8785a" /><path d="M780 880H1920V900H772Z" fill="#d6a27a" />{[930, 980, 1034].map((y) => <path key={y} d={`M${740 - (y - 930) * 0.3} ${y}H1920`} stroke="#7a5038" strokeWidth={5} />)}
        <path d="M1190 896H1600L1650 960H1150Z" fill="#6b7a4a" /><path d="M1206 908H1584L1618 950H1180Z" fill="none" stroke="#a9b878" strokeWidth={5} strokeDasharray="14 9" />
        <g transform="translate(1780 900)"><path d="M-60 -90H60L44 20H-44Z" fill="#c8764a" /><path d="M-68 -100H68V-76H-68Z" fill="#e08f5c" />{[-60, -36, -12, 14, 38, 60].map((a, i) => <path key={i} transform={`translate(0 -96) rotate(${a + wave(t, 1, i * 0.12) * 5})`} d="M0 0C-26 -50 -22 -130 0 -170C22 -130 26 -50 0 0Z" fill={i % 2 ? '#4a7a58' : '#6a9a6a'} />)}</g>
        {/* bungkusan */}
        <path d="M900 1010H1180L1260 960H1010Z" fill="#3a2030" opacity={0.45} />
        <g transform={`translate(${sh} 0) rotate(${sh * 0.5} 1030 1010)`}>
          <path d="M880 760L1140 760L1140 1010H880Z" fill="url(#bx)" /><path d="M1140 760L1220 716V950L1140 1010Z" fill="#8f5c30" /><path d="M880 760L966 716H1220L1140 760Z" fill="#f3cf96" /><path d="M984 760L1066 716H1112L1034 760V850L1009 838L984 850Z" fill="#f7e3bf" opacity={0.9} />
          <path d="M908 940l20 -30l20 30M928 910V966M1060 960a18 18 0 1 0 36 0V930" stroke="#6b3f1c" strokeWidth={7} fill="none" strokeLinecap="round" /><rect x={904} y={866} width={96} height={12} rx={6} fill="#6b3f1c" opacity={0.5} />
          <circle cx={1090} cy={812} r={9} fill="#3a2030" /><path d={`M1090 812C1090 850 ${1050 + wave(t, 2) * 8} 850 ${1046 + wave(t, 2) * 10} 870`} stroke="#f7e3bf" strokeWidth={5} fill="none" />
          <g transform={`translate(${1046 + wave(t, 2) * 10} 868) rotate(${wave(t, 2, -0.1) * 12})`}><path d="M-46 14L-20 -8H20L46 14V96H-46Z" fill="#fff3da" stroke="#b98a50" strokeWidth={4} /><circle cy={8} r={8} fill="#b98a50" /><path d="M14 30V58C14 86 -22 86 -22 60V54" stroke="#d63a3a" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-34 60L-22 36L-6 62Z" fill="#d63a3a" /></g>
        </g>
        {LEAF.map((l, i) => { const u = (t * l.k + l.p) % 1; return <path key={i} transform={`translate(${-60 + u * 2060} ${l.y + Math.sin(TAU * (u * 2 + l.p)) * 50 + u * 60}) rotate(${u * 720}) scale(${l.s})`} d="M-26 0C-12 -20 12 -20 28 0C12 20 -12 20 -26 0Z" fill={l.c} />; })}
      </svg>
    </AbsoluteFill>
  );
};
