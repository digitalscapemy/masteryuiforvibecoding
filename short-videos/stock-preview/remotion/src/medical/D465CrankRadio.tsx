import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro: radio kecemasan solar dan engkol di meja kem, engkol berputar, jarum penala bergerak, gelombang siaran di langit. Ruang teks atas. */
const G = '#5f6b34', GD = '#434d22', GL = '#8f9b55', R = '#cf4527', C = '#f4e4bd', K = '#2a2417', Y = '#e9a93a';
export const D465CrankRadio: React.FC = () => {
  const t = useT(), a = t * TAU * 5, hx = Math.cos(a), hy = Math.sin(a), nd = wave(t, 1) * 0.5 + 0.18 * wave(t, 3, 0.2), AX = 640, AY = 250;
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="gr" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="2" cy="2" r="1.3" fill="#6b4a1c" /></pattern><clipPath id="sp"><circle cx={760} cy={640} r={118} /></clipPath></defs>
      {Array.from({length: 20}, (_, i) => { const q = (i / 20) * TAU + (t * TAU) / 20, q2 = q + TAU / 40; return <path key={i} d={`M${AX} ${AY}L${AX + 2300 * Math.cos(q)} ${AY + 2300 * Math.sin(q)}L${AX + 2300 * Math.cos(q2)} ${AY + 2300 * Math.sin(q2)}Z`} fill="#efd6a0" />; })}
      {[0, 1, 2, 3, 4].map((i) => { const u = (t * 3 + i / 5) % 1, r = 40 + u * 430; return <circle key={i} cx={AX} cy={AY} r={r} fill="none" stroke={R} strokeWidth={15 * (1 - u) + 2} opacity={0.75 * (1 - u)} />; })}
      <path d="M0 700L200 560L380 660L600 500L860 650L1120 540L1400 670L1640 560L1920 690V860H0Z" fill="#b9a868" /><path d="M0 760L240 680L500 750L820 680L1200 760L1560 690L1920 770V880H0Z" fill="#8a8a4c" />
      {Array.from({length: 16}, (_, i) => { const r = mulberry32(i + 5), x = i * 124 + r() * 40, s = 0.7 + r() * 0.6; if (x > 420 && x < 1500) return null; return <g key={i} transform={`translate(${x} 850) scale(${s})`}><path d="M0 -190L58 -30H-58Z" fill={GD} /><path d="M0 -190L58 -30H6Z" fill="#363e1b" /><path d="M-7 0H7V-32H-7Z" fill={K} /></g>; })}
      <path d="M0 846H1920V1080H0Z" fill="#8a4a26" /><path d="M0 846H1920V866H0Z" fill="#b8693a" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${900 + i * 48}C500 ${888 + i * 50} 1200 ${914 + i * 46} 1920 ${896 + i * 50}`} stroke="#6b3518" strokeWidth={5} fill="none" opacity={0.6} />)}
      {/* antena dari bumbung radio */}
      <path d={`M700 420L${AX} ${AY}`} stroke={K} strokeWidth={13} strokeLinecap="round" /><path d={`M690 390L${AX} ${AY}`} stroke="#c9c2a5" strokeWidth={5} strokeLinecap="round" /><circle cx={AX} cy={AY} r={16} fill={R} stroke={K} strokeWidth={6} />
      <ellipse cx={980} cy={884} rx={480} ry={24} fill={K} opacity={0.5} />
      {/* pemegang + panel solar */}
      <path d="M760 420V366Q760 340 786 340H1174Q1200 340 1200 366V420" stroke={K} strokeWidth={34} fill="none" strokeLinejoin="round" /><path d="M760 420V366Q760 340 786 340H1174Q1200 340 1200 366V420" stroke={GL} strokeWidth={17} fill="none" strokeLinejoin="round" />
      <path d="M700 420H1290L1320 470H660Z" fill={K} /><path d="M714 428H1276L1296 462H690Z" fill="#2f4f7a" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${790 + i * 72} 428L${782 + i * 76} 462`} stroke="#8fb4d9" strokeWidth={4} />)}<path d="M704 445H1286" stroke="#8fb4d9" strokeWidth={4} /><path d={`M${730 + ((t * 2) % 1) * 460} 428h46l-10 34h-50Z`} fill="#fff" opacity={0.4 * Math.sin(Math.PI * ((t * 2) % 1))} />
      {/* badan */}
      <rect x={590} y={466} width={800} height={400} rx={46} fill={K} /><rect x={604} y={480} width={772} height={372} rx={36} fill={G} /><path d="M1200 480H1340Q1376 480 1376 516V816Q1376 852 1340 852H1200Z" fill={GD} /><path d="M630 498H1180" stroke={GL} strokeWidth={13} strokeLinecap="round" />
      <circle cx={760} cy={640} r={136} fill={K} /><circle cx={760} cy={640} r={122} fill={C} /><g clipPath="url(#sp)">{Array.from({length: 11}, (_, i) => Array.from({length: 11}, (_, j) => { const x = 650 + i * 22 + (j % 2) * 11, y = 530 + j * 22, d = Math.hypot(x - 760, y - 640), v = 1 + 0.4 * Math.sin(d / 16 - TAU * t * 10); return <circle key={`${i}${j}`} cx={x} cy={y} r={6.4 * v} fill={K} />; }))}</g>
      {/* dail */}
      <rect x={930} y={520} width={300} height={136} rx={16} fill={K} /><rect x={942} y={532} width={276} height={112} rx={9} fill={Y} />{Array.from({length: 19}, (_, i) => <path key={i} d={`M${962 + i * 13.2} 552V${i % 3 ? 574 : 590}`} stroke={K} strokeWidth={i % 3 ? 4 : 6} />)}<path d="M962 614H1200" stroke={K} strokeWidth={5} opacity={0.6} /><path d={`M${1080 + nd * 170} 540V638`} stroke={R} strokeWidth={10} strokeLinecap="round" />
      {[960, 1056, 1152].map((x, i) => <g key={x} transform={`translate(${x + 20} 742)`}><circle r={43} fill={K} /><circle r={34} fill={i === 1 ? R : C} /><path d="M0 -8V-28" stroke={K} strokeWidth={9} strokeLinecap="round" transform={`rotate(${i === 0 ? nd * 150 : i === 1 ? 30 : wave(t, 2) * 40})`} /></g>)}
      <circle cx={630 + 30} cy={820} r={11} fill={R} opacity={0.55 + 0.45 * wave(t, 5)} /><rect x={690} y={808} width={150} height={24} rx={12} fill={K} /><rect x={694} y={812} width={60 + 40 * (0.5 + 0.5 * wave(t, 1, 0.4))} height={16} rx={8} fill={Y} />
      {/* lampu suluh sisi kiri */}
      <path d="M590 560H540L510 536V700L540 676H590Z" fill={K} /><path d="M584 572H546L526 556V680L546 664H584Z" fill={GL} /><path d="M508 560Q486 618 508 676Z" fill="#fff2b8" stroke={K} strokeWidth={7} />
      {/* engkol sisi kanan: lengan berputar dilihat serong */}
      <g transform="translate(1400 660)"><rect x={-26} y={-26} width={52} height={52} rx={9} fill={K} /><path d={`M20 0L${54 + hx * 42} ${hy * 138}`} stroke={K} strokeWidth={40} strokeLinecap="round" /><path d={`M20 0L${54 + hx * 42} ${hy * 138}`} stroke="#c9c2a5" strokeWidth={19} strokeLinecap="round" /><g transform={`translate(${54 + hx * 42} ${hy * 138})`}><rect x={-14} y={-27} width={122} height={54} rx={24} fill={K} /><rect x={-4} y={-17} width={102} height={34} rx={16} fill={R} /><path d="M10 -9H78" stroke="#f08a6c" strokeWidth={7} strokeLinecap="round" /></g></g>
      {/* cawan besi */}
      <g transform="translate(240 900)"><ellipse cx={14} cy={6} rx={96} ry={15} fill={K} opacity={0.5} /><path d="M-70 -120H70L62 0H-62Z" fill={C} stroke={K} strokeWidth={11} strokeLinejoin="round" /><path d="M26 -120H70L62 0H24Z" fill="#d9c591" /><path d="M-74 -120H74" stroke={R} strokeWidth={15} strokeLinecap="round" /><path d="M68 -96C120 -100 118 -30 64 -34" stroke={K} strokeWidth={14} fill="none" />{[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1; return <path key={i} d={`M${-28 + i * 28} ${-140 - u * 60}q-14 -16 0 -32t0 -32`} stroke={C} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.9 * Math.sin(Math.PI * u)} />; })}</g>
      <rect width={W} height={H} fill="url(#gr)" opacity={0.17} />
    </svg></AbsoluteFill>
  );
};
