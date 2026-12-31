import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph tiga dakwat: jelapang lumpur Sahel; bumbung jerami terangkat bergilir dan bijirin memancut keluar. */
const O = '#ff7a3d', B = '#2b4bb3', P = '#ff8fb0', PA = '#fbf3df', Y = '#ffc845';
const wob = (d: string) => d;
const Granary: React.FC<{x: number; y: number; s: number; t: number; p: number; k: number}> = ({x, y, s, t, p, k}) => {
  const a = Math.max(0, Math.sin(TAU * (t * 1 - p))) ** 1.4, up = a * 170, tip = a * (k ? -9 : 9), sq = 1 + 0.02 * wave(t, 2, p);
  const body = 'M-150 0C-176 -90 -172 -210 -132 -286C-96 -312 96 -312 132 -286C172 -210 176 -90 150 0Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={26} cy={6} rx={190} ry={26} fill={B} opacity={0.75} />
      {[-104, -36, 36, 104].map((q) => <path key={q} d={`M${q - 22} 26Q${q} -34 ${q + 22} 26Z`} fill={B} />)}
      <g transform={`scale(${sq} ${1 / sq})`}>
        <path d={body} fill={O} /><path d={body} fill="url(#ht)" style={{mixBlendMode: 'multiply'}} />
        <path d="M60 -304C96 -302 122 -294 132 -286C172 -210 176 -90 150 0H66C108 -90 104 -214 60 -304Z" fill="url(#hb)" />
        <path d="M-120 -250C-146 -180 -146 -100 -130 -30" stroke={PA} strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.8} />
        {[-232, -150, -68].map((yy, j) => [-96, -48, 0, 48, 96].map((q) => <path key={yy + '-' + q} d={`M${q + (j % 2) * 20 - 12} ${yy}h26v11h-26Z`} fill={B} />))}
        <path d="M-38 -214H38V-128H-38Z" fill={B} transform="translate(5 5)" /><path d="M-38 -214H38V-128H-38Z" fill={P} /><path d="M-24 -200H24M-24 -186H24M-24 -172H24M-24 -158H24M-24 -144H24M0 -210V-132" stroke={B} strokeWidth={5} /><circle cx={27} cy={-171} r={5} fill={PA} />
        <ellipse cy={-292} rx={134} ry={30} fill={B} /><path d={`M-118 -292C-70 ${-330 - a * 34} 70 ${-330 - a * 34} 118 -292C70 -272 -70 -272 -118 -292Z`} fill={Y} />{Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 3), q = (r() - 0.5) * 190; return <ellipse key={i} cx={q} cy={-296 - (1 - Math.abs(q) / 100) * (18 + a * 24) * r()} rx={9} ry={6} fill={i % 3 ? O : PA} />; })}
      </g>
      {/* bijirin memancut */}
      {Array.from({length: 24}, (_, i) => { const r = mulberry32(i + 70), u = (t * 5 + r()) % 1, an = -Math.PI / 2 + (r() - 0.5) * 1.7, v = (130 + r() * 170) * a; return a < 0.05 ? null : <ellipse key={i} cx={Math.cos(an) * v * u * 1.2 + (r() - 0.5) * 80} cy={-306 + Math.sin(an) * v * 2 * u * (1 - u) * 1.5} rx={10} ry={6.6} fill={i % 3 === 0 ? O : Y} stroke={B} strokeWidth={2} transform={`rotate(${r() * 180} ${Math.cos(an) * v * u * 1.2} ${-306 + Math.sin(an) * v * 3 * u * (1 - u)})`} opacity={Math.min(1, Math.sin(Math.PI * u) * 4)} />; })}
      {/* bumbung jerami */}
      <g transform={`translate(0 ${-292 - up}) rotate(${tip})`}>
        <path d="M-196 34C-140 -40 -60 -150 0 -236C60 -150 140 -40 196 34L170 46L150 28L124 52L98 34L70 56L42 36L14 58L-14 38L-42 58L-70 36L-98 54L-124 32L-150 48L-172 28Z" fill={B} transform="translate(7 6)" /><path d="M-196 34C-140 -40 -60 -150 0 -236C60 -150 140 -40 196 34L170 46L150 28L124 52L98 34L70 56L42 36L14 58L-14 38L-42 58L-70 36L-98 54L-124 32L-150 48L-172 28Z" fill={Y} />
        <path d="M0 -236C60 -150 140 -40 196 34L170 46L150 28L124 52L98 34L70 56C60 -40 34 -150 0 -236Z" fill="url(#ho)" />
        {Array.from({length: 11}, (_, i) => { const q = (i - 5) * 31; return <path key={i} d={`M${q * 0.12} -196C${q * 0.5} -110 ${q * 0.84} -40 ${q} 20`} stroke={i % 2 ? O : B} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
        <path d="M-60 -136Q0 -112 60 -136M-116 -62Q0 -22 116 -62" stroke={B} strokeWidth={7} fill="none" /><path d="M-15 -222L-8 -262H8L15 -222Z" fill={P} stroke={B} strokeWidth={4} /><circle cy={-272} r={13} fill={O} stroke={B} strokeWidth={4} />
      </g>
    </g>
  );
};

export const F238MudGranary: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ht" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={7} cy={7} r={2.5} fill={P} /></pattern>
          <pattern id="hb" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={6} cy={6} r={3.3} fill={B} /></pattern>
          <pattern id="ho" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx={6} cy={6} r={3} fill={O} /></pattern>
          {[0, 1, 2, 3].map((i) => <pattern key={i} id={`d${i}`} width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle cx={9} cy={9} r={7.4 - i * 1.7} fill={P} /></pattern>)}
        </defs>
        <rect width={W} height={H} fill={PA} />
        {/* langit halftone bertingkat */}
        {[0, 1, 2, 3].map((i) => <rect key={i} y={660 - i * 116 - 116} width={W} height={117} fill={`url(#d${i})`} opacity={0.85} />)}
        <circle cx={360} cy={330} r={150} fill={Y} /><g transform={`rotate(${t * 15} 360 330)`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15} 360 330)`} d="M354 160H366L363 112H357Z" fill={O} />)}</g><circle cx={366} cy={336} r={150} fill="none" stroke={O} strokeWidth={5} />
        {/* kampung jauh */}
        <path d={wob('M0 700C240 660 420 690 640 676C900 660 1200 700 1500 672C1700 660 1820 676 1920 668V1080H0Z')} fill={P} />
        {[[560, 0.34], [660, 0.44], [1780, 0.42], [1860, 0.32], [90, 0.4], [196, 0.3]].map(([x, s], i) => <g key={i} transform={`translate(${x} 700) scale(${s})`}><path d="M-120 0V-190H120V0Z" fill={O} /><path d="M30 0V-190H120V0Z" fill="url(#hb)" /><path d="M-180 -180L0 -360L180 -180Z" fill={B} /><path d="M-30 0V-90Q0 -120 30 -90V0Z" fill={B} /></g>)}
        {/* pokok baobab */}
        <g transform="translate(1660 770)"><path d="M-52 0C-40 -90 -66 -170 -48 -240C-90 -270 -130 -280 -160 -330C-110 -300 -70 -296 -40 -292C-50 -330 -76 -360 -80 -400C-50 -360 -30 -330 -10 -300C0 -340 20 -380 60 -400C36 -360 20 -330 20 -290C60 -300 100 -310 140 -350C120 -290 76 -262 44 -236C66 -160 46 -90 60 0Z" fill={B} />{[[-170, -340], [-90, -414], [64, -414], [146, -358], [0, -340]].map(([x, y], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.2) * 5} ${y})`}><ellipse rx={64} ry={34} fill={O} /><ellipse cx={5} cy={5} rx={64} ry={34} fill="url(#hb)" opacity={0.6} /></g>)}</g>
        <path d="M0 800C300 770 620 806 960 784C1320 760 1640 806 1920 780V1080H0Z" fill={Y} /><path d="M0 900C360 868 700 910 1040 886C1400 862 1700 900 1920 880V1080H0Z" fill="url(#ho)" />
        <Granary x={820} y={870} s={0.94} t={t} p={0.36} k={0} /><Granary x={1420} y={890} s={1} t={t} p={0.68} k={1} /><Granary x={1110} y={968} s={1.24} t={t} p={0.02} k={0} />
        {/* periuk dan bakul */}
        {[[560, 960, 1], [650, 996, 0.8], [1640, 980, 0.95]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={8} cy={4} rx={64} ry={12} fill={B} opacity={0.75} /><path d="M-44 0C-76 -40 -60 -88 -30 -102H30C60 -88 76 -40 44 0Z" fill={i === 1 ? P : O} /><path d="M12 0H44C76 -40 60 -88 30 -102H18C40 -60 40 -30 12 0Z" fill="url(#hb)" /><ellipse cy={-104} rx={36} ry={10} fill={B} /><path d="M-54 -56L-36 -44L-18 -56L0 -44L18 -56L36 -44L54 -56" stroke={PA} strokeWidth={6} fill="none" /></g>)}
        {/* ayam mutiara berjalan */}
        {[0, 1, 2].map((i) => { const u = (t + i * 0.06) % 1, x = -80 + u * 2080 - i * 10, st = Math.sin(TAU * (t * 22 + i * 0.3)); return <g key={i} transform={`translate(${x} ${1030 + i * 8 - Math.abs(st) * 5}) scale(0.9)`}><path d={`M-6 -4L${-10 + st * 12} 22M8 -4L${8 - st * 12} 22`} stroke={O} strokeWidth={5} strokeLinecap="round" /><path d="M-52 -34C-40 -70 10 -76 30 -50C40 -50 40 -70 46 -82C58 -88 66 -78 62 -68L74 -62L60 -58C56 -30 30 -2 0 0C-30 0 -48 -14 -52 -34Z" fill={B} />{Array.from({length: 13}, (_, j) => { const r = mulberry32(j + 2); return <circle key={j} cx={-36 + r() * 60} cy={-50 + r() * 38} r={2.6} fill={PA} />; })}<path d="M46 -84L52 -98L58 -84Z" fill={O} /></g>; })}
        {/* burung kecil */}
        {Array.from({length: 7}, (_, i) => { const r = mulberry32(i + 7), x = 1000 + r() * 700 + Math.sin(TAU * (t + r())) * 90, y = 120 + r() * 220 + Math.sin(TAU * (t * 2 + r())) * 20, f = Math.sin(TAU * (t * 10 + r())) * 14; return <path key={i} d={`M${x - 30} ${y - f}Q${x - 12} ${y - 14} ${x} ${y}Q${x + 12} ${y - 14} ${x + 30} ${y - f}Q${x + 12} ${y - 2} ${x} ${y + 8}Q${x - 12} ${y - 2} ${x - 30} ${y - f}Z`} fill={B} />; })}
        {/* bintik dakwat hilang */}
        {Array.from({length: 260}, (_, i) => { const r = mulberry32(i + 2000); return <circle key={i} cx={r() * W} cy={r() * H} r={0.8 + r() * 1.8} fill={PA} opacity={0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
