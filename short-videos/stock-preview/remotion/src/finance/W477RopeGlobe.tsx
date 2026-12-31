import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Linocut: glob diikat tali tebal; simpulan ditarik ketat, glob terhimpit, kemudian longgar. */
const K = '#1b1614', C = '#f3e6cd', R = '#c8321f';
const CX = 760, CY = 540, RR = 330;
const CONT = ['M-190 -170C-160 -230 -70 -250 -30 -206C-4 -160 -66 -140 -60 -100C-56 -60 -110 -50 -128 -16C-150 -6 -160 -70 -188 -84C-216 -104 -214 -136 -190 -170Z', 'M-100 24C-54 -2 6 36 -4 84C-6 130 -46 160 -58 216C-76 230 -104 180 -104 132C-124 94 -126 48 -100 24Z', 'M44 -210C104 -246 206 -186 226 -122C244 -74 184 -84 176 -46C158 -10 112 -36 102 -72C66 -70 34 -104 50 -134C70 -160 30 -190 44 -210Z', 'M92 6C146 -18 214 20 202 76C194 130 152 196 126 188C98 172 108 124 80 106C52 80 54 26 92 6Z'];
export const W477RopeGlobe: React.FC = () => {
  const t = useT(), q = 0.5 - 0.5 * Math.cos(TAU * t), pull = q * q * (3 - 2 * q), sx = 1 - 0.13 * pull, sy = 1 + 0.05 * pull, tr = pull > 0.8 ? wave(t, 40) * 2.4 : 0, rnd = mulberry32(4);
  // kontur glob dengan pinggang terhimpit di tali
  const pr = (a: number, k = 1) => { const c = Math.cos(a), s = Math.sin(a), n = 1 - 0.12 * pull * (Math.exp(-(((s + 0.06) / 0.2) ** 2)) + Math.exp(-((c / 0.2) ** 2)) * 0.7) + 0.05 * pull; return [c * RR * k * n * sx, s * RR * k * n * sy]; };
  const ring = 'M' + Array.from({length: 120}, (_, i) => pr((i / 120) * TAU).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
  const rope = (d: string, w = 46) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={K} strokeWidth={w + 14} /><path d={d} stroke={C} strokeWidth={w} /><path d={d} stroke={R} strokeLinecap="butt" strokeWidth={w} strokeDasharray="17 15" strokeDashoffset={-64 * pull} /><path d={d} stroke={K} strokeLinecap="butt" strokeWidth={w} strokeDasharray="4 28" strokeDashoffset={-64 * pull + 8} /></g>;
  const eL = pr(Math.PI - 0.05), eR = pr(0.05), eT = pr(-Math.PI / 2), eB = pr(Math.PI / 2), kx = 40 - 10 * pull, ky = -14, L = 210 * pull, wob = 26 * (1 - pull);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="g"><path d={ring} /></clipPath></defs><rect width={W} height={H} fill={C} />
      {Array.from({length: 150}, (_, i) => { const x = rnd() * W, y = rnd() * H, l = 20 + rnd() * 70, d = Math.hypot(x - CX, y - CY); return d < 420 ? null : <path key={i} d={`M${x} ${y}l${((x - CX) / d) * l} ${((y - CY) / d) * l}`} stroke={i % 4 ? '#ddcaa6' : R} strokeWidth={6} strokeLinecap="round" opacity={i % 4 ? 1 : 0.25 + 0.6 * pull} />; })}
      <path d="M0 930C300 910 700 940 1100 926S1700 918 1920 932V1080H0Z" fill={K} />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${(i * 151) % 1920} ${958 + ((i * 31) % 100)}h${50 + (i % 5) * 26}`} stroke={C} strokeWidth={5} strokeLinecap="round" opacity={0.75} />)}
      <g transform={`translate(${CX + tr} ${CY})`}>
        <ellipse cy={394} rx={300} ry={26} fill={K} /><path d={`M-120 392L-70 ${RR * sy - 8}H70L120 392Z`} fill={K} />
        <path d={ring} fill={C} stroke={K} strokeWidth={15} /><g clipPath="url(#g)"><g transform={`scale(${sx} ${sy})`}>{Array.from({length: 27}, (_, i) => <path key={i} d={`M${-340 + ((i * 47) % 60)} ${-318 + i * 24.5}q170 ${14 - i} 340 0t340 0`} stroke={K} strokeWidth={4.5} fill="none" strokeDasharray={`${50 + (i % 4) * 26} ${14 + (i % 3) * 7}`} />)}{CONT.map((d, i) => <g key={i}><path d={d} fill={C} stroke={C} strokeWidth={24} strokeLinejoin="round" /><path d={d} fill={R} stroke={K} strokeWidth={9} strokeLinejoin="round" /></g>)}{Array.from({length: 26}, (_, i) => <path key={i} d={`M${-180 + ((i * 83) % 390)} ${-190 + ((i * 59) % 370)}l22 -9`} stroke={C} strokeWidth={5} strokeLinecap="round" opacity={0.0} />)}<path d="M330 -330A330 330 0 0 1 120 330A430 430 0 0 0 330 -330Z" fill={K} opacity={0.88} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${318 - Math.abs(i - 7) * 13} ${-230 + i * 33}l-${70 - Math.abs(i - 7) * 4} 6`} stroke={C} strokeWidth={6} strokeLinecap="round" />)}</g></g>
        {/* tali menegak + mendatar */}
        {rope(`M${eT[0] + 6} ${eT[1]}C${40 + wob} ${-190} ${kx + 14} -90 ${kx} ${ky}C${kx - 14} 90 ${30 + wob} 200 ${eB[0] + 4} ${eB[1]}`)}
        {rope(`M${eL[0]} ${eL[1] - 20}C-220 ${46 + wob} -110 ${40 + wob} ${kx} ${ky}C190 ${44 + wob} 260 ${26 + wob} ${eR[0]} ${eR[1] - 24}`)}
        {/* hujung ditarik */}
        {rope(`M${kx} ${ky}C${130} ${-80 - 20 * pull} ${330 + L * 0.5} ${-150 - 30 * pull} ${470 + L} ${-196 - 40 * pull}`)}{rope(`M${kx} ${ky}C${150} ${70 + 10 * pull} ${330 + L * 0.5} ${150} ${450 + L} ${206 + 24 * pull}`)}
        {[[470 + L, -196 - 40 * pull, -18], [450 + L, 206 + 24 * pull, 14]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} stroke={K} strokeWidth={7} strokeLinecap="round"><circle r={40} fill={C} strokeWidth={12} /><path d="M-22 -20Q0 -6 22 -22M-30 4Q0 18 30 2M-18 26Q0 32 18 24" fill="none" /></g>)}
        {/* simpulan */}
        <g transform={`translate(${kx} ${ky}) scale(${1.06 - 0.16 * pull})`}><path d="M-66 -34C-60 -76 62 -78 68 -32C76 -8 72 34 60 48C30 74 -44 72 -62 46C-78 22 -76 -10 -66 -34Z" fill={K} /><path d="M-54 -28C-46 -58 46 -60 54 -26C22 -40 -20 -38 -54 -28Z" fill={C} /><path d="M-58 -8C-30 -26 34 -26 60 -4C62 14 60 22 56 30C30 8 -30 6 -58 24Z" fill={R} /><path d="M-52 38C-24 22 24 24 48 42C20 58 -30 56 -52 38Z" fill={C} /></g>
      </g>
      {pull > 0.55 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${CX - 400 - i * 6} ${CY - 90 + i * 56}l-${54 + 10 * wave(t, 12, i * 0.2)} ${-12 + i * 8}`} stroke={K} strokeWidth={13} strokeLinecap="round" opacity={Math.min(1, (pull - 0.55) * 4)} />)}
    </svg></AbsoluteFill>
  );
};
