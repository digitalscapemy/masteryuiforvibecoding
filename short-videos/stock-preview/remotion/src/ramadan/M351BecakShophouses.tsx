import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Beca berhias lampu lalu di depan rumah kedai lama; jalan bergerak tepat satu tempoh 1920 px. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const CR = 'M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z';
const P = W, RAD = 111.1;
const SHOPS = [
  {c: '#d9785b', d: '#a94f3a', s: '#f3e2c0', g: '#2f6f6d', top: 0}, {c: '#e8c27a', d: '#bf9146', s: '#fbf0d6', g: '#8d3f34', top: 1}, {c: '#5f9f98', d: '#3c7672', s: '#efe3c4', g: '#d08a3c', top: 2},
  {c: '#efe0c2', d: '#c7ac81', s: '#ffffff', g: '#336b7c', top: 1}, {c: '#c65d4e', d: '#8e3a33', s: '#f6dcb0', g: '#28585b', top: 2}, {c: '#86a978', d: '#5d8055', s: '#f7ecd0', g: '#a2492f', top: 0},
];
const Shop: React.FC<{i: number; t: number}> = ({i, t}) => {
  const s = SHOPS[i], lit = 0.75 + 0.25 * wave(t, 1 + (i % 3), i * 0.17);
  return (
    <g transform={`translate(${i * 320} 0)`}>
      <rect y={300} width={320} height={520} fill={s.c} /><rect x={262} y={300} width={58} height={520} fill={s.d} opacity={0.28} />
      {s.top === 0 && <path d="M0 304V262H70Q100 262 104 232Q160 190 216 232Q220 262 250 262H320V304Z" fill={s.c} stroke={s.s} strokeWidth={7} />}
      {s.top === 1 && <><path d="M-6 304L30 236H290L326 304Z" fill="#9c4a35" /><path d={N(15, (k) => `M${36 + k * 18} 238L${4 + k * 22.4} 302`).join('')} stroke="#6f2f25" strokeWidth={3} /></>}
      {s.top === 2 && <path d="M0 304V250H40V224H100V250H130L160 208L190 250H220V224H280V250H320V304Z" fill={s.c} stroke={s.s} strokeWidth={7} />}
      <rect y={298} width={320} height={16} fill={s.s} /><rect y={540} width={320} height={20} fill={s.s} /><rect y={560} width={320} height={8} fill={s.d} />
      {N(3, (k) => (
        <g key={k} transform={`translate(${34 + k * 90} 340)`}>
          <path d="M-6 170V38A41 41 0 0 1 78 38V170Z" fill={s.s} /><path d="M2 164V38A34 34 0 0 1 70 38V164Z" fill="#4b2a2a" />
          <path d="M6 160V40A30 30 0 0 1 66 40V160Z" fill="#ffcf72" opacity={lit} />
          <rect x={2} y={60} width={26} height={104} fill={s.g} /><rect x={44} y={60} width={26} height={104} fill={s.g} />
          <path d={N(9, (q) => `M5 ${68 + q * 11}h20M47 ${68 + q * 11}h20`).join('')} stroke="#ffffff" strokeWidth={2.4} opacity={0.35} />
          <path d="M36 4V160M2 58H70" stroke={s.s} strokeWidth={4} />
        </g>
      ))}
      <path d="M22 530h276M22 518h276" stroke={s.s} strokeWidth={4} opacity={0.7} />
      {/* kaki lima */}
      <path d="M22 820V640Q160 560 298 640V820Z" fill="#3a2226" /><path d="M40 820V654Q160 588 280 654V820Z" fill="#6d3f31" />
      <rect x={60} y={676} width={200} height={144} fill={i % 2 ? '#f2b458' : '#e89a4a'} opacity={0.55 + 0.35 * lit} />
      {i % 2 ? <g><path d="M72 700h176M72 744h176M72 788h176" stroke="#50282a" strokeWidth={6} />{N(15, (k) => <rect key={k} x={78 + (k % 5) * 34} y={[676, 716, 760][Math.floor(k / 5)] + (k * 7) % 9} width={20} height={26 - ((k * 7) % 9) + (k < 5 ? -2 : 0)} rx={5} fill={[s.g, s.s, '#b8433a'][k % 3]} />)}</g>
        : <g><rect x={78} y={690} width={74} height={130} fill={s.g} /><rect x={168} y={690} width={74} height={130} fill={s.g} /><path d="M90 704h50v46h-50zM180 704h50v46h-50zM90 764h50v46h-50zM180 764h50v46h-50z" fill="none" stroke={s.s} strokeWidth={4} /></g>}
      <rect x={-14} y={560} width={28} height={262} fill={s.s} /><rect x={-20} y={556} width={40} height={18} fill={s.d} /><rect x={-20} y={800} width={40} height={22} fill={s.d} />
      <g transform={`translate(160 588) rotate(${wave(t, 2, i * 0.21) * 7})`}><path d="M0 -6V26" stroke="#3a2226" strokeWidth={4} /><circle cy={52} r={62} fill="#ffd27a" opacity={0.2 * lit} /><path d="M-16 30H16L26 52L16 82H-16L-26 52Z" fill="#ffdf8e" stroke="#7d3b26" strokeWidth={4} /><path d="M-8 30L-10 82M8 30L10 82M0 82V96" stroke="#7d3b26" strokeWidth={3} /></g>
    </g>
  );
};
const Wheel: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={RAD - 7} fill="none" stroke="#2a2430" strokeWidth={14} /><circle r={RAD - 20} fill="none" stroke="#e8d9b5" strokeWidth={7} />
    <g transform={`rotate(${a})`}>{N(12, (i) => <path key={i} d={`M0 0L${Math.cos((i / 12) * TAU) * 90} ${Math.sin((i / 12) * TAU) * 90}`} stroke="#f7efdc" strokeWidth={3} />)}
      {N(12, (i) => <circle key={i} cx={Math.cos(((i + 0.5) / 12) * TAU) * 66} cy={Math.sin(((i + 0.5) / 12) * TAU) * 66} r={8} fill={i % 2 ? '#ff6f59' : '#ffd166'} />)}</g>
    <circle r={17} fill="#d08a3c" /><circle r={7} fill="#2a2430" />
  </g>
);
const FAR = (() => { const r = mulberry32(8); return N(9, (i) => ({x: i * 107, w: 80 + r() * 50, h: 60 + r() * 130, d: i % 3 === 1})); })();

export const M351BecakShophouses: React.FC = () => {
  const t = useT(), bob = wave(t, 8) * 2.4, px = -(1 - t) * P, a = -t * 2.75 * 360;
  const canopy = (u: number) => [420 + u * 400, 508 - Math.sin(u * Math.PI) * 74];
  return (
    <AbsoluteFill style={{background: '#245f66'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d4a57" /><stop offset="0.6" stopColor="#3f8783" /><stop offset="1" stopColor="#f0b777" /></linearGradient>
          <radialGradient id="g"><stop offset="0" stopColor="#ffe6a0" stopOpacity="0.7" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={820} fill="url(#s)" />
        <g transform="translate(1590 98) rotate(-24) scale(0.5)"><path d={CR} fill="#fbeec6" /></g>
        {N(16, (i) => <path key={i} transform={`translate(${(i * 397) % 1880 + 20} ${30 + ((i * 83) % 150)}) scale(${0.5 + 0.35 * wave(t, 1 + (i % 3), i * 0.3)})`} d="M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3Z" fill="#fbeec6" />)}
        <g transform={`translate(${-(1 - t) * 960} 114) scale(1 0.62)`}>{N(3, (k) => <g key={k} transform={`translate(${k * 960} 0)`} fill="#2f7072">{FAR.map((f, i) => <g key={i}><rect x={f.x} y={300 - f.h} width={f.w} height={f.h} />{f.d && <path d={`M${f.x - 6} ${302 - f.h}C${f.x - 14} ${240 - f.h} ${f.x + f.w * 0.4} ${220 - f.h} ${f.x + f.w / 2} ${180 - f.h}C${f.x + f.w * 0.6} ${220 - f.h} ${f.x + f.w + 14} ${240 - f.h} ${f.x + f.w + 6} ${302 - f.h}Z`} />}</g>)}</g>)}</g>
        <g transform={`translate(${px} 0)`}>{N(2, (k) => <g key={k} transform={`translate(${k * P} 0)`}>{SHOPS.map((_, i) => <Shop key={i} i={i} t={t} />)}</g>)}</g>
        <rect y={820} width={W} height={34} fill="#e6d3ac" /><rect y={850} width={W} height={12} fill="#a08a69" /><rect y={862} width={W} height={218} fill="#3d4450" />
        <g transform={`translate(${px} 0)`}>{N(13, (k) => <rect key={k} x={k * 320} y={1010} width={150} height={12} rx={4} fill="#f1e3c2" opacity={0.8} />)}{N(26, (k) => <path key={k} d={`M${k * 160} 822v28`} stroke="#b9a37c" strokeWidth={3} />)}</g>
        <ellipse cx={930} cy={962} rx={520} ry={22} fill="#1b1f2a" opacity={0.55} />
        <g transform={`translate(0 ${bob})`}>
          <ellipse cx={680} cy={640} rx={430} ry={300} fill="url(#g)" />
          <path d="M790 846L1010 770L1210 846M1010 770L1110 640L1210 846M1010 770L984 612M1110 640L1000 640" stroke="#b8372f" strokeWidth={16} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M1076 606h76q14 0 10 16q-34 22 -86 4z" fill="#2a2430" /><path d="M984 612C960 588 930 588 912 604M984 612L960 640" stroke="#2a2430" strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d="M1010 826L1210 838M1010 874L1210 858" stroke="#2a2430" strokeWidth={5} strokeDasharray="8 4" strokeDashoffset={t * 960} /><g transform={`translate(1010 850) rotate(${-t * 720})`}><circle r={26} fill="#d9a441" /><path d="M0 0L52 0M0 0L-52 0" stroke="#d9a441" strokeWidth={9} /><rect x={42} y={-9} width={32} height={14} rx={4} fill="#2a2430" /><rect x={-74} y={-4} width={32} height={14} rx={4} fill="#2a2430" /></g>
          {/* badan penumpang */}
          <path d="M420 740C420 700 460 690 500 706L520 610C540 596 760 596 800 610L826 808Q700 850 520 836Q430 820 420 740Z" fill="#c8403a" /><path d="M448 746C452 722 480 722 508 734L536 640Q660 624 782 640L800 786Q660 816 532 806Q460 796 448 746Z" fill="#e8604d" />
          <path d="M548 650Q660 636 770 650L776 720Q660 708 540 722Z" fill="#fbe3a8" /><path d="M536 726Q660 712 780 724L786 764Q660 754 530 768Z" fill="#f2c765" />
          <g transform="translate(666 780) scale(0.2) rotate(-20)"><path d={CR} fill="#ffe9ae" /></g>
          {N(9, (i) => <g key={i} transform={`translate(${470 + i * 40} ${824 + Math.sin(i / 8 * Math.PI) * 14})`}>{N(5, (k) => <circle key={k} cx={Math.cos((k / 5) * TAU) * 9} cy={Math.sin((k / 5) * TAU) * 9} r={8} fill={['#fff1c9', '#ffd166', '#7ec8bd'][i % 3]} />)}<circle r={6} fill="#c8403a" /></g>)}
          <path d="M532 640L470 508M792 624L806 508" stroke="#e9d39a" strokeWidth={9} />
          <path d="M410 512Q610 360 830 512Q836 534 816 530Q610 480 424 530Q402 534 410 512Z" fill="#2f7f7b" />{N(5, (i) => <path key={i} d={`M620 436Q${470 + i * 74} ${450} ${432 + i * 94} ${524 - Math.sin((i + 0.3) / 5 * Math.PI) * 26}`} stroke="#fbe3a8" strokeWidth={5} fill="none" opacity={0.8} />)}
          {N(14, (i) => <path key={i} transform={`translate(${430 + i * 30} ${526 - Math.sin(i / 13 * Math.PI) * 32}) rotate(${wave(t, 5, i * 0.12) * 12})`} d="M-15 0H15L0 26Z" fill={i % 2 ? '#ffd166' : '#ff7a5c'} />)}
          {N(17, (i) => { const [x, y] = canopy(i / 16), o = 0.35 + 0.65 * Math.max(0, wave(t, 6, -i / 8)); return <g key={i}><circle cx={x} cy={y} r={20} fill="#ffe08a" opacity={o * 0.35} /><circle cx={x} cy={y} r={7.5} fill="#fff3c4" opacity={0.4 + 0.6 * o} /></g>; })}
          <g transform={`translate(420 700) rotate(${wave(t, 5) * 6})`}><path d="M0 0V-16" stroke="#7d3b26" strokeWidth={5} /><circle cy={22} r={70} fill="url(#g)" /><path d="M-15 2H15L22 22L12 48H-12L-22 22Z" fill="#fff0b8" stroke="#d08a3c" strokeWidth={5} /></g>
        </g>
        <Wheel x={600} y={848} a={a} /><Wheel x={1210} y={848} a={a} />
        <path d={`M600 848m-124 -20a126 126 0 0 1 246 -10M1210 848m-120 -30a126 126 0 0 1 240 10`} stroke="#c8403a" strokeWidth={12} fill="none" strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
