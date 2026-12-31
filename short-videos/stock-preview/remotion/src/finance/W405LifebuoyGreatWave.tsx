import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetak kayu Jepun: pelampung membawa syiling naik turun ombak besar yang menggulung. */
const N = 48;
const sea = (y: number, a: number, k: number, ph: number, t: number) => Array.from({length: N + 1}, (_, i) => { const x = -40 + (i * 2000) / N; return [x, y + Math.sin((x / 2000) * TAU * k - TAU * (t + ph)) * a + Math.sin((x / 2000) * TAU * (k + 2) - TAU * (2 * t + ph)) * a * 0.28] as const; });
const line = (p: readonly (readonly [number, number])[]) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
const FOAM = (() => { const r = mulberry32(6); return Array.from({length: 46}, () => ({a: r(), d: r(), s: 4 + r() * 11, p: r()})); })();
const claw = (x: number, y: number, s: number, r: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C-26 -14 -38 6 -30 22C-44 18 -58 34 -46 50C-54 50 -60 62 -50 72C-36 66 -34 52 -26 46C-24 58 -14 66 -4 60C-10 48 -4 38 6 36C10 46 22 48 28 40C18 34 20 18 30 10Z" fill="#f7efdb" stroke="#17305a" strokeWidth={4} strokeLinejoin="round" /></g>;
export const W405LifebuoyGreatWave: React.FC = () => {
  const t = useT(), b = wave(t, 1), c = wave(t, 1, 0.25);
  const back = sea(760, 34, 2, 0.1, t), mid = sea(860, 44, 2, 0.5, t), front = sea(980, 34, 3, 0.2, t);
  const bx = 1130, yi = mid[Math.round(((bx + 40) / 2000) * N)][1], sl = Math.atan2(mid[30][1] - mid[27][1], mid[30][0] - mid[27][0]) * 57.3;
  const wv = `translate(${b * 16} ${c * 14}) rotate(${b * 1.6} 200 900)`;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9b98d" /><stop offset="0.3" stopColor="#efdcb8" /><stop offset="0.7" stopColor="#f3d9b4" /><stop offset="1" stopColor="#e8a27a" /></linearGradient>
        <linearGradient id="w1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f74a5" /><stop offset="1" stopColor="#17305a" /></linearGradient><linearGradient id="w2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b5a92" /><stop offset="1" stopColor="#10244a" /></linearGradient>
        <pattern id="gr" width="260" height="22" patternUnits="userSpaceOnUse"><path d="M0 4Q65 0 130 5T260 4M0 14Q80 19 150 13T260 14" stroke="#7b5530" strokeWidth={1.4} fill="none" opacity={0.16} /></pattern></defs>
      <rect width={W} height={H} fill="url(#s)" />
      <circle cx={1500} cy={330} r={120} fill="#df6338" /><g fill="none" stroke="#c98b5e" strokeWidth={5} opacity={0.7}>{[0, 1, 2].map((i) => <path key={i} d={`M${1180 + i * 60 + wave(t, 1, i * 0.2) * 26} ${330 + i * 36}h${360 - i * 50}q30 0 30 16t30 16h${150}`} strokeLinecap="round" />)}</g>
      <path d="M1130 742L1240 640L1284 610L1318 622L1450 742Z" fill="#6f86a0" /><path d="M1222 656L1284 610L1318 622L1356 656L1334 650L1316 668L1290 646L1262 668L1246 652Z" fill="#f7efdb" />
      <path d={line(back) + `V${H}H-40Z`} fill="#8fb0bd" /><path d={line(back)} stroke="#17305a" strokeWidth={5} fill="none" /><path d={line(back)} transform="translate(0 26)" stroke="#f7efdb" strokeWidth={5} fill="none" opacity={0.7} />
      <g transform={wv}>
        <path d="M-120 1100V560C-40 330 150 170 380 170C540 172 660 262 690 392C634 336 560 330 512 372C450 430 470 560 560 660C660 770 800 830 980 880V1100Z" fill="url(#w1)" stroke="#10244a" strokeWidth={6} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-100 + i * 10} ${1040 + i * 5}C${-60 + i * 34} ${520 + i * 34} ${150 + i * 26} ${230 + i * 24} ${392 + i * 7} ${212 + i * 20}`} stroke={i % 2 ? '#8fc0d6' : '#f7efdb'} strokeWidth={i % 2 ? 13 : 7} fill="none" opacity={0.85} strokeDasharray="190 26" strokeDashoffset={-216 * 2 * t + i * 40} />)}
        <path d="M512 372C450 430 470 560 560 660C660 770 800 830 980 880L700 900C520 820 400 640 430 470C440 420 470 380 512 372Z" fill="#17305a" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${500 - i * 12} ${400 + i * 20}C${446 - i * 10} ${500 + i * 20} ${500 - i * 8} ${660 + i * 16} ${760 - i * 30} ${830 + i * 14}`} stroke="#5e95b9" strokeWidth={6} fill="none" />)}
        <path d="M150 238C260 168 420 140 540 186C640 224 700 300 702 404C660 352 620 326 570 332C540 276 470 246 400 250C300 214 220 226 150 238Z" fill="#f7efdb" stroke="#17305a" strokeWidth={5} />
        {[[690, 392, 1.15, 12], [636, 338, 1.05, 24], [580, 336, 1, 34], [530, 300, 0.9, 40], [470, 262, 0.86, 44], [404, 254, 0.78, 50], [330, 240, 0.7, 60], [720, 330, 0.8, -14], [690, 270, 0.75, -30], [636, 214, 0.7, -50]].map(([x, y, s, r], k) => claw(x + wave(t, 2, k * 0.13) * 5, y + wave(t, 2, k * 0.1 + 0.25) * 6, s, r + wave(t, 2, k * 0.17) * 7, k))}
      </g>
      {FOAM.map((f, i) => { const u = (t * (f.p > 0.6 ? 2 : 1) + f.p) % 1, x = 600 + f.a * 260 + u * 190 * (0.3 + f.d), y = 250 + f.a * 110 - Math.sin(u * 2.4) * 110 * f.d + u * u * 430; return <circle key={i} cx={x} cy={y} r={f.s * Math.sin(u * Math.PI)} fill="#f7efdb" stroke="#17305a" strokeWidth={2.5} />; })}
      <g transform={`translate(${bx} ${yi - 26}) rotate(${sl * 0.9 + b * 4})`}>
        <ellipse cy={0} rx={196} ry={66} fill="#10244a" /><g transform="translate(0 -40)"><ellipse cy={-6} rx={120} ry={34} fill="#8a4a24" />{[[-52, -8], [54, -8], [0, 4], [-50, -30], [52, -30], [2, -22], [0, -48], [2, -72]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y - 14})`}><path d="M-54 0A54 18 0 0 0 54 0V18A54 18 0 0 1 -54 18Z" fill="#b8731f" stroke="#10244a" strokeWidth={4} /><ellipse rx={54} ry={18} fill="#edb84a" stroke="#10244a" strokeWidth={4} /><ellipse rx={34} ry={10} fill="none" stroke="#a9681c" strokeWidth={4} /></g>)}</g>
        <path d="M-190 -20C-190 50 190 50 190 -20C190 -44 150 -58 118 -62C140 -44 134 -10 0 -8C-134 -10 -140 -44 -118 -62C-150 -58 -190 -44 -190 -20Z" fill="#f7efdb" stroke="#10244a" strokeWidth={6} />
        {[[-190, -128], [-60, 60], [128, 190]].map(([a, z], i) => <path key={i} d={i === 1 ? 'M-52 -10C-20 -7 20 -7 52 -10L62 28C20 33 -20 33 -62 28Z' : i ? 'M126 -38L180 -46C196 -32 194 0 160 12L112 -16C124 -22 130 -30 126 -38Z' : 'M-126 -38L-180 -46C-196 -32 -194 0 -160 12L-112 -16C-124 -22 -130 -30 -126 -38Z'} fill="#d9482b" stroke="#10244a" strokeWidth={5} data-a={a + z} />)}
        <path d="M-160 12C-110 74 -70 24 0 32S110 74 160 12" stroke="#c9995b" strokeWidth={9} fill="none" />
      </g>
      {[[mid, 'url(#w2)', 1], [front, '#10244a', 2]].map(([p, f, k]) => { const q = p as ReturnType<typeof sea>; return <g key={String(k)}><path d={line(q) + `V${H}H-40Z`} fill={f as string} /><path d={line(q)} stroke="#f7efdb" strokeWidth={10} fill="none" strokeDasharray="60 14 120 20" /><path d={line(q)} transform="translate(0 30)" stroke="#6ea2c0" strokeWidth={7} fill="none" /><path d={line(q)} transform="translate(0 56)" stroke="#6ea2c0" strokeWidth={4} fill="none" opacity={0.7} strokeDasharray="200 60" /></g>; })}
      <rect width={W} height={H} fill="url(#gr)" />
    </svg></AbsoluteFill>
  );
};
