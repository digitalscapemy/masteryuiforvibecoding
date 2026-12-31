import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papan neon buah plum pada dinding bata: tiub menyala bergilir ikut lukisan, pantulan di lantai basah. Ruang teks kanan. */
type T = {d: string; c: string; p: number; w?: number};
const TUBES: T[] = [
  {d: 'M420 420C330 380 230 440 226 560C222 690 320 780 424 772C530 764 604 676 594 562C586 456 506 392 420 420Z', c: '#c04dff', p: 0},
  {d: 'M424 424C376 500 376 650 446 762', c: '#ff5fd0', p: 0.09},
  {d: 'M628 500C676 446 770 446 826 512C890 592 868 712 784 754C700 794 606 748 588 690', c: '#7d5bff', p: 0.18},
  {d: 'M742 466C700 540 706 660 762 752', c: '#ff5fd0', p: 0.27},
  {d: 'M424 416C430 330 480 260 560 214M744 462C730 370 660 270 560 214', c: '#38e0b0', p: 0.36},
  {d: 'M564 212C640 120 770 110 866 170C800 250 660 270 564 212Z', c: '#5dff8a', p: 0.45}, {d: 'M600 210C680 190 760 176 836 172', c: '#5dff8a', p: 0.5, w: 6},
  {d: 'M548 208C486 130 390 126 316 184C376 244 470 258 548 208Z', c: '#5dff8a', p: 0.58}, {d: 'M516 204C456 196 400 188 344 186', c: '#5dff8a', p: 0.63, w: 6},
  {d: 'M276 540C282 494 312 464 350 460M288 586L286 598', c: '#ffd9ff', p: 0.12, w: 8}, {d: 'M800 556C814 586 816 620 806 650', c: '#cfd0ff', p: 0.3, w: 8},
];
const BR = (() => { const r = mulberry32(4), o: {x: number; y: number; c: string; k: number}[] = []; for (let j = 0; j < 21; j++) for (let i = -1; i < 16; i++) { const v = r(); o.push({x: i * 128 + (j % 2) * 64, y: j * 44, c: v > 0.75 ? '#33264a' : v > 0.4 ? '#2a1f3f' : '#231a36', k: r()}); } return o; })();
/** setiap tiub: berkelip masa hidup, menyala hampir sepanjang masa, padam sekejap bergilir */
const lum = (t: number, p: number) => { const u = (((t - p * 0.62 - 0.1) % 1) + 1) % 1; if (u < 0.12) return 0.05; if (u < 0.135) return 0.8; if (u < 0.15) return 0.12; if (u < 0.17) return 1; if (u < 0.182) return 0.3; return u > 0.985 ? 1 - ((u - 0.985) / 0.015) * 0.95 : 0.92 + 0.08 * wave(t, 6, p); };

export const F127PlumNeon: React.FC = () => {
  const t = useT(), L = TUBES.map((q) => lum(t, q.p)), pu = (L[0] + L[1] + L[2] + L[3]) / 4, gr = (L[4] + L[5] + L[7]) / 3;
  const Sign: React.FC<{refl?: boolean}> = ({refl}) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {!refl && TUBES.map((q, i) => <path key={i} d={q.d} transform="translate(13 17)" stroke="#0a0614" strokeWidth={(q.w ?? 12) + 2} opacity={0.6} />)}
      {TUBES.map((q, i) => { const l = L[i], w = q.w ?? 12; return <g key={i}>{[[74, 0.035], [48, 0.06], [30, 0.11], [20, 0.2]].map(([a, o]) => <path key={a} d={q.d} stroke={q.c} strokeWidth={a * (w / 12)} opacity={o * l} />)}<path d={q.d} stroke="#463a5e" strokeWidth={w} opacity={refl ? 0 : 1} /><path d={q.d} stroke={q.c} strokeWidth={w} opacity={l} /><path d={q.d} stroke="#fff" strokeWidth={w * 0.42} opacity={l * 0.92} />{l < 0.2 && !refl && <path d={q.d} stroke="#a99cc4" strokeWidth={2} transform="translate(-2 -3)" opacity={0.5} />}</g>; })}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#120c20'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gp"><stop offset="0" stopColor="#c653ff" stopOpacity="0.62" /><stop offset="0.5" stopColor="#8d3bff" stopOpacity="0.22" /><stop offset="1" stopColor="#8d3bff" stopOpacity="0" /></radialGradient><radialGradient id="gg"><stop offset="0" stopColor="#4dffa0" stopOpacity="0.5" /><stop offset="1" stopColor="#38e0b0" stopOpacity="0" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0818" stopOpacity="0.45" /><stop offset="1" stopColor="#0c0818" stopOpacity="0.95" /></linearGradient>
          <linearGradient id="vg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#090512" stopOpacity="0.5" /><stop offset="0.25" stopColor="#090512" stopOpacity="0" /><stop offset="0.6" stopColor="#090512" stopOpacity="0.15" /><stop offset="1" stopColor="#090512" stopOpacity="0.8" /></linearGradient>
          <clipPath id="fc"><rect y={914} width={W} height={166} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#150e24" />
        {BR.map((b, i) => <g key={i}><rect x={b.x + 2} y={b.y + 2} width={123} height={39} rx={3} fill={b.c} /><path d={`M${b.x + 5} ${b.y + 4}H${b.x + 121}`} stroke="#5a4680" strokeWidth={2} opacity={0.35} /><circle cx={b.x + 20 + b.k * 80} cy={b.y + 12 + b.k * 18} r={2 + b.k * 3} fill="#140d22" opacity={0.6} /></g>)}
        <ellipse cx={540} cy={600} rx={860} ry={620} fill="url(#gp)" opacity={pu} style={{mixBlendMode: 'screen'}} /><ellipse cx={590} cy={210} rx={620} ry={330} fill="url(#gg)" opacity={gr} style={{mixBlendMode: 'screen'}} />
        {/* pendawaian */}
        <path d="M560 214C566 120 540 60 548 -10M866 170C930 140 940 60 930 -10" stroke="#07040e" strokeWidth={6} fill="none" /><rect x={880} y={-10} width={110} height={52} rx={6} fill="#0b0716" stroke="#3c2f5a" strokeWidth={3} />
        {[[424, 430], [226, 566], [430, 772], [596, 560], [830, 520], [784, 754], [560, 214], [866, 170], [316, 184]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={10} fill="#0b0716" /><circle cx={x - 2} cy={y - 2} r={5} fill="#5d4c80" /></g>)}
        <Sign />
        {/* lantai basah */}
        <rect y={914} width={W} height={166} fill="#0b0716" /><g clipPath="url(#fc)"><g transform="translate(0 1552) scale(1 -.74)" opacity={0.55}><Sign refl /></g>
          <ellipse cx={540} cy={960} rx={700} ry={90} fill="url(#gp)" opacity={pu * 0.8} />{Array.from({length: 24}, (_, i) => { const y = 924 + i * 6.8, s = wave(t, 2, i * 0.17) * 24; return <path key={i} d={`M${(i * 97) % 300 + s} ${y}h${360 + ((i * 53) % 500)}M${900 + ((i * 71) % 300) - s} ${y + 3}h${200 + ((i * 37) % 400)}`} stroke="#0b0716" strokeWidth={3.4} opacity={0.65} />; })}<rect y={914} width={W} height={166} fill="url(#fl)" /></g>
        <path d={`M0 914H${W}`} stroke="#4b3870" strokeWidth={4} opacity={0.7} />
        {/* percikan elektrik semasa tiub hidup */}
        {TUBES.map((q, i) => { const u = (((t - q.p * 0.62 - 0.22) % 1) + 1) % 1; if (u > 0.06) return null; const [x, y] = q.d.slice(1).split(/[CLM ]/).map(Number), k = u / 0.06; return Array.from({length: 7}, (_, j) => <circle key={`${i}-${j}`} cx={x + Math.cos(j * 1.7 + i) * 70 * k} cy={y + Math.sin(j * 1.7 + i) * 50 * k + 90 * k * k} r={4 * (1 - k)} fill="#fff4c8" />); })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
