import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Kartun mesin retro: sel plasma dibelah jadi kilang; gear berpusing, tali sawat mengeluarkan antibodi Y siap. */
const Y1 = 'M-9 -58V-14L-42 22L-30 34L0 4L30 34L42 22L9 -14V-58Z';
const gear = (n: number, R: number, d: number) => { let s = ''; for (let i = 0; i < n * 4; i++) { const a = (i / (n * 4)) * TAU, q = i % 4 < 2 ? R + d : R; s += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return s + 'Z'; };
const Gear: React.FC<{x: number; y: number; n: number; R: number; a: number; c: string; c2: string}> = ({x, y, n, R, a, c, c2}) => (<g transform={`translate(${x} ${y})`}><g transform={`rotate(${a})`}><path d={gear(n, R, 17)} fill={INK} transform="translate(5 7)" opacity={0.35} /><path d={gear(n, R, 17)} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle r={R * 0.68} fill={c2} stroke={INK} strokeWidth={5} />{[0, 72, 144, 216, 288].map((q) => <circle key={q} cx={R * 0.42} r={R * 0.13} transform={`rotate(${q})`} fill={INK} />)}<circle r={R * 0.16} fill={INK} /></g></g>);
const INK = '#3a1d5c', N = 6, SP = 150;

export const D327AntibodyFactory: React.FC = () => {
  const t = useT(), a = t * 360, mv = (t * N) % 1, k0 = mv < 0.5 ? 0 : (mv - 0.5) * 2, st = k0 * k0 * (3 - 2 * k0), stamp = Math.max(0, Math.sin(Math.min(1, mv * 2) * Math.PI));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="c"><path d="M110 640C80 420 330 270 640 300C860 250 1240 240 1500 330C1760 380 1870 560 1800 760C1760 960 1500 1010 1200 990C900 1030 560 1030 380 980C200 940 120 820 110 640Z" /></clipPath></defs>
      <rect width={W} height={H} fill="#ffd35c" />{Array.from({length: 30}, (_, i) => <path key={i} d={`M960 640L${960 + Math.cos((i / 30) * TAU) * 1500} ${640 + Math.sin((i / 30) * TAU) * 1500}L${960 + Math.cos(((i + 0.5) / 30) * TAU) * 1500} ${640 + Math.sin(((i + 0.5) / 30) * TAU) * 1500}Z`} fill="#ffe08a" />)}
      <path d="M110 640C80 420 330 270 640 300C860 250 1240 240 1500 330C1760 380 1870 560 1800 760C1760 960 1500 1010 1200 990C900 1030 560 1030 380 980C200 940 120 820 110 640Z" fill={INK} opacity={0.25} transform="translate(18 24)" /><path d="M110 640C80 420 330 270 640 300C860 250 1240 240 1500 330C1760 380 1870 560 1800 760C1760 960 1500 1010 1200 990C900 1030 560 1030 380 980C200 940 120 820 110 640Z" fill="#b98af0" stroke={INK} strokeWidth={34} strokeLinejoin="round" /><path d="M110 640C80 420 330 270 640 300C860 250 1240 240 1500 330C1760 380 1870 560 1800 760C1760 960 1500 1010 1200 990C900 1030 560 1030 380 980C200 940 120 820 110 640Z" fill="none" stroke="#8b55d1" strokeWidth={16} />
      <g clipPath="url(#c)">
        <rect x={0} y={560} width={W} height={520} fill="#a271e2" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 84} 560V1080`} stroke="#8b55d1" strokeWidth={4} opacity={0.6} />)}
        {/* nukleus = pejabat pelan */}
        <g transform="translate(390 560)"><circle r={176} fill="#6a35ab" stroke={INK} strokeWidth={9} /><circle r={146} fill="#7f49c2" />{[0, 1, 2].map((j) => <g key={j} transform={`translate(0 ${(j - 1) * 78})`}>{Array.from({length: 11}, (_, i) => { const u = i / 10, x = -104 + u * 208, s = Math.sin(u * TAU * 1.5 + TAU * (t * 2) + j), hgt = 24 * s; return <g key={i}><path d={`M${x} ${-hgt}V${hgt}`} stroke="#ffd35c" strokeWidth={5} /><circle cx={x} cy={-hgt} r={8} fill="#ff8d6b" /><circle cx={x} cy={hgt} r={8} fill="#8ff0d2" /></g>; })}</g>)}</g>
        <path d="M560 600C640 600 620 520 700 520" stroke={INK} strokeWidth={36} fill="none" /><path d="M560 600C640 600 620 520 700 520" stroke="#ffd35c" strokeWidth={22} fill="none" strokeDasharray="22 18" strokeDashoffset={-t * 400} />
        {/* mesin utama */}
        <rect x={690} y={390} width={560} height={270} rx={26} fill="#6a35ab" stroke={INK} strokeWidth={9} /><rect x={712} y={412} width={516} height={60} rx={14} fill="#8b55d1" />
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${760 + i * 62} 442)`}><circle r={20} fill="#fff4d6" stroke={INK} strokeWidth={5} /><path d="M0 0L0 -14" transform={`rotate(${60 * wave(t, 2, i * 0.2)})`} stroke="#e8503f" strokeWidth={5} strokeLinecap="round" /></g>)}
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1022 + i * 38} y={426} width={24} height={32} rx={6} fill={wave(t, 3, i * 0.18) > 0 ? '#8ff0d2' : '#4b2380'} stroke={INK} strokeWidth={4} />)}
        <Gear x={800} y={570} n={12} R={62} a={a} c="#ff8d6b" c2="#ffb59c" /><Gear x={938} y={556} n={12} R={62} a={-a + 15} c="#ffd35c" c2="#fff0b8" /><Gear x={1055} y={592} n={8} R={40} a={a * 1.5 + 8} c="#8ff0d2" c2="#d4fff1" /><Gear x={1160} y={560} n={9} R={46} a={-a} c="#ff8d6b" c2="#ffb59c" />
        {/* tali sawat */}
        <rect x={560} y={842} width={1300} height={52} rx={26} fill={INK} /><rect x={572} y={852} width={1280} height={32} rx={16} fill="#5b2f91" />{Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${600 + i * 122} 868) rotate(${(t * N * 180) % 360})`}><circle r={17} fill="#ffd35c" stroke={INK} strokeWidth={5} /><path d="M-10 0H10" stroke={INK} strokeWidth={5} /></g>)}
        {Array.from({length: 6}, (_, i) => <rect key={i} x={640 + i * 220} y={890} width={26} height={130} fill={INK} />)}
        {Array.from({length: 11}, (_, i) => { const x = 460 + (i + st) * SP, stage = i + st; return x < 540 ? null : <g key={i} transform={`translate(${x} 806)`}>{stage < 2.6 ? <g><path d="M-9 -58V34" stroke="none" /><rect x={-36} y={-12} width={30} height={46} rx={6} fill="#ff8d6b" stroke={INK} strokeWidth={5} /><rect x={4} y={-12} width={30} height={46} rx={6} fill="#8ff0d2" stroke={INK} strokeWidth={5} /></g> : <g transform={`rotate(180) translate(0 0)`}><path d={Y1} fill={stage < 4.6 ? '#fff4d6' : '#46c9b4'} stroke={INK} strokeWidth={6} strokeLinejoin="round" transform="translate(0 12)" />{stage >= 4.6 && <path d="M-34 32L-5 1M34 32L5 1" stroke="#ff8d6b" strokeWidth={8} strokeLinecap="round" transform="translate(0 12)" />}</g>}</g>; })}
        {/* penekan & penyembur */}
        {[[910, '#e8503f'], [1210, '#46c9b4']].map(([x, c], i) => <g key={i}><rect x={(x as number) - 16} y={650} width={32} height={46 + 40 * stamp} fill="#d9c4f5" stroke={INK} strokeWidth={5} /><path d={`M${(x as number) - 48} ${694 + 40 * stamp}h96v28h-96Z`} fill={c as string} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>)}
        <path d="M1250 480H1420V430" stroke={INK} strokeWidth={34} fill="none" /><path d="M1250 480H1420V430" stroke="#d9c4f5" strokeWidth={20} fill="none" />
        {/* mitokondria dandang */}
        {[[1560, 560, 1.1], [1400, 640, 0.0]].filter((q) => q[2]).map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-120} y={-70} width={240} height={140} rx={70} fill="#ff8d6b" stroke={INK} strokeWidth={9} /><path d={`M-88 ${20}C-70 -60 -50 -60 -44 10S-10 60 0 -10S40 -50 48 10S80 40 90 -20`} stroke="#fff4d6" strokeWidth={13} fill="none" strokeLinecap="round" strokeDasharray="26 14" strokeDashoffset={-t * 240} /></g>)}
      </g>
      {/* cerobong: antibodi keluar */}
      <path d="M1378 440V200H1462V440Z" fill="#6a35ab" stroke={INK} strokeWidth={9} /><rect x={1358} y={176} width={124} height={38} rx={10} fill="#ff8d6b" stroke={INK} strokeWidth={8} />
      {Array.from({length: 7}, (_, i) => { const q = (t * 1 + i / 7) % 1; return <g key={i} transform={`translate(${1420 + q * 440 + 20 * wave(t, 2, i * 0.3)} ${170 - Math.sin(q * 2.2) * 130 + q * 90}) rotate(${q * 240 - 30}) scale(${0.55 + 0.55 * q})`} opacity={Math.min(1, q * 9) * Math.min(1, (1 - q) * 6)}><path d={Y1} fill="#46c9b4" stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g>; })}
    </svg>
  );
};
