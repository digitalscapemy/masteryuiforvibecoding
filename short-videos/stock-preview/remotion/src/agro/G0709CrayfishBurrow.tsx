import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Linocut hadapan: krayfis simetri mengangkat sepit bergilir, sesungut menyapu, air berukir. */
const K = '#1a1311', RD = '#d23a22', P = '#f6ead0';
export const G0709CrayfishBurrow: React.FC = () => {
  const t = useT();
  const Claw = (s: number) => { const up = 13 * wave(t, 2, s > 0 ? 0 : 0.5), sn = 15 + 13 * Math.max(0, wave(t, 4, s > 0 ? 0.1 : 0.6)); return <g key={s} transform={`translate(${960 + s * 120} 720) scale(${s} 1) rotate(${-up})`}>
    <path d="M0 20Q90 60 150 10Q190 -30 176 -100" stroke={K} strokeWidth={74} fill="none" strokeLinecap="round" /><path d="M0 20Q90 60 150 10Q190 -30 176 -100" stroke={RD} strokeWidth={52} fill="none" strokeLinecap="round" />{[0.2, 0.5, 0.8].map((q) => <path key={q} d={`M${20 + q * 120} ${20 + 20 * hp(q)}q14 -18 30 -14`} stroke={P} strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <g transform="translate(176 -130)"><g transform={`rotate(${sn})`}><path d="M-10 20C60 10 110 -60 96 -190C70 -150 40 -110 0 -90Z" fill={RD} stroke={K} strokeWidth={12} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${34 + i * 15} ${-30 - i * 32}l18 6`} stroke={P} strokeWidth={7} strokeLinecap="round" />)}</g><g transform={`rotate(${-sn * 0.6})`}><path d="M10 24C-90 10 -120 -90 -70 -230C-50 -170 -20 -120 16 -84Z" fill={RD} stroke={K} strokeWidth={12} strokeLinejoin="round" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-62 + i * 7} ${-150 + i * 34}l34 ${10}`} stroke={P} strokeWidth={7} strokeLinecap="round" />)}{[0, 1, 2].map((i) => <circle key={i} cx={-34 + i * 14} cy={-60 + i * 22} r={7} fill={P} />)}</g><circle r={27} fill={RD} stroke={K} strokeWidth={10} /></g></g>; };
  return (
    <Sv bg={P}>
      {R(54, (i) => <path key={i} d={`M${(i * 283) % W} ${30 + ((i * 71) % 560)}q${30 + (i % 4) * 14} ${(i % 3) * 5 - 5} ${60 + (i % 4) * 28} 0`} stroke={RD} strokeWidth={4} fill="none" opacity={0.28} strokeLinecap="round" />)}
      {/* teberau */}
      {R(22, (i) => { const x = i < 11 ? 30 + i * 36 : 1500 + (i - 11) * 40, h = 420 + ((i * 53) % 260), s = 16 * wave(t, 1, i * 0.07); return <g key={i}><path d={`M${x} 930Q${x + s * 0.3} ${800 - h * 0.6} ${x + s} ${800 - h}`} stroke={K} strokeWidth={9} fill="none" />{i % 3 === 0 ? <path d={`M${x + s} ${800 - h - 90}v96`} stroke={i % 2 ? RD : K} strokeWidth={27} strokeLinecap="round" /> : <path d={`M${x + s * 0.5} ${800 - h * 0.7}q${40 * (i % 2 ? 1 : -1)} -60 ${86 * (i % 2 ? 1 : -1)} -70q${-30 * (i % 2 ? 1 : -1)} 50 ${-86 * (i % 2 ? 1 : -1)} 96z`} fill={K} />}</g>; })}
      {/* cerobong lumpur */}
      <path d="M560 1090C590 980 620 900 660 860C740 800 860 790 960 790C1060 790 1180 800 1260 860C1300 900 1330 980 1360 1090Z" fill={K} /><path d="M700 880C760 840 860 830 960 830C1060 830 1160 840 1220 880C1160 930 1060 944 960 944C860 944 760 930 700 880Z" fill="#3a2a24" />
      {R(40, (i) => { const a = Math.PI * (1.02 + 0.96 * (i / 39)), x = 960 + Math.cos(a) * 330, y = 940 + Math.sin(a) * 120; return <path key={i} d={`M${x} ${y}q${Math.cos(a) * 26 - 12} 16 ${Math.cos(a) * 40} ${50 + (i % 4) * 22}`} stroke={i % 4 ? P : RD} strokeWidth={7} fill="none" strokeLinecap="round" />; })}
      {/* badan belakang + ekor kipas tersembunyi */}
      {[-1, 1].map((s) => R(4, (i) => <path key={`${s}${i}`} d={`M${960 + s * (74 + i * 6)} ${800 + i * 16}l${s * (70 + i * 14)} ${-34 + i * 24 + 7 * wave(t, 4, i * 0.25 + (s > 0 ? 0.5 : 0))}l${s * 34} ${60 - i * 6}`} stroke={K} strokeWidth={19} fill="none" strokeLinecap="round" strokeLinejoin="round" />))}
      {Claw(-1)}{Claw(1)}
      {/* karapas hadapan */}
      <path d="M850 880C810 760 830 620 900 560L940 500L960 450L980 500L1020 560C1090 620 1110 760 1070 880C1040 920 880 920 850 880Z" fill={RD} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d="M960 470V880" stroke={K} strokeWidth={8} /><path d="M866 730Q960 790 1054 730" stroke={K} strokeWidth={9} fill="none" />{[-1, 1].map((s) => R(6, (i) => <path key={`${s}${i}`} d={`M${960 + s * (26 + i * 5)} ${600 + i * 22}q${s * 30} ${6} ${s * (44 + i * 4)} ${22}`} stroke={P} strokeWidth={6} fill="none" strokeLinecap="round" />))}{[-1, 1].map((s) => R(4, (i) => <path key={`b${s}${i}`} d={`M${960 + s * 24} ${792 + i * 24}h${s * (64 - i * 8)}`} stroke={P} strokeWidth={6} strokeLinecap="round" />))}
      {/* mata */}
      {[-1, 1].map((s) => <g key={s} transform={`translate(${960 + s * 66} ${548 + 4 * wave(t, 3, s * 0.2)})`}><path d={`M${-s * 20} 26L0 0`} stroke={K} strokeWidth={17} /><circle r={27} fill={K} stroke={P} strokeWidth={6} /><circle cx={s * 7 * wave(t, 1)} cy={-7} r={9} fill={P} /></g>)}
      {/* sesungut */}
      {[-1, 1].map((s) => [0, 1].map((i) => <path key={`${s}${i}`} d={`M${960 + s * 26} 520Q${960 + s * (150 + i * 90)} ${300 + i * 80 + 30 * wave(t, 2, i * 0.3)} ${960 + s * (330 + i * 190) + 30 * wave(t, 1, i * 0.2)} ${230 + i * 130 + 60 * wave(t, 2, i * 0.3 + 0.1)}`} stroke={i ? RD : K} strokeWidth={i ? 8 : 10} fill="none" strokeLinecap="round" />))}
      {/* air */}
      <path d={wl(-10, 640, 30, (x) => 900 + 8 * Math.sin(TAU * (x / 217 - 2 * t))) + 'L560 1090H-10Z'} fill={K} /><path d={wl(1280, W + 10, 30, (x) => 900 + 8 * Math.sin(TAU * (x / 217 - 2 * t))) + 'V1090H1360Z'} fill={K} />
      {R(7, (j) => [[-10, 560 - j * 2], [1340 + j * 4, W + 10]].map(([a, b], n) => <path key={`${j}${n}`} d={wl(a, b, 30, (x) => 926 + j * 24 + 7 * Math.sin(TAU * (x / 180 - (j % 2 ? 2 : -2) * t + j * 0.2)))} stroke={j % 3 === 1 ? RD : P} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray={`${70 + j * 8} ${30 + (j % 3) * 14}`} />))}
      <path d="M560 1090C590 980 620 900 660 860C700 950 720 1030 720 1090ZM1360 1090C1330 980 1300 900 1260 860C1220 950 1200 1030 1200 1090Z" fill={K} />
    </Sv>
  );
};
