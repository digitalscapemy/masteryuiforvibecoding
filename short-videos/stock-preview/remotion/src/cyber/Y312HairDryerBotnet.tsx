import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster vintage: pengering rambut pintar meniup aliran blok data dan paket merah. */
const BL = (() => { const r = mulberry32(31); return Array.from({length: 74}, (_, i) => ({p: r(), v: (r() - 0.5) * 2, k: 1 + Math.floor(r() * 3), s: 14 + r() * 32, q: r(), bad: i % 5 === 0, c: ['#f6ead0', '#f4b04a', '#1f6f6b', '#e9d3a5'][i % 4]})); })();
const RAYS = Array.from({length: 24}, (_, i) => i);

export const Y312HairDryerBotnet: React.FC = () => {
  const t = useT(), jit = wave(t, 16) * 2;
  return (
    <AbsoluteFill style={{background: '#8fcbb6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="ht" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6.5" cy="6.5" r="3.1" fill="#7c2318" /></pattern><pattern id="hg" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6.5" cy="6.5" r="2.2" fill="#5fa794" /></pattern></defs>
        <rect width={W} height={H} fill="#9ed4c0" />
        <g transform={`rotate(${t * 15} 560 440)`}>{RAYS.map((i) => <path key={i} d={`M560 440L${560 + Math.cos((i / 24) * TAU) * 2200} ${440 + Math.sin((i / 24) * TAU) * 2200}L${560 + Math.cos(((i + 0.5) / 24) * TAU) * 2200} ${440 + Math.sin(((i + 0.5) / 24) * TAU) * 2200}Z`} fill="#86c4ae" />)}</g>
        <rect width={W} height={H} fill="url(#hg)" opacity={0.35} />
        <circle cx={560} cy={440} r={396} fill="#f6ead0" /><circle cx={560} cy={440} r={396} fill="none" stroke="#1f5f5c" strokeWidth={8} /><circle cx={560} cy={440} r={420} fill="none" stroke="#1f5f5c" strokeWidth={3} />
        {/* kaunter */}
        <path d="M0 930H1920V1080H0Z" fill="#1f5f5c" /><path d="M0 930H1920V946H0Z" fill="#f4b04a" />{Array.from({length: 33}, (_, i) => <path key={i} d={`M${i * 60} 946h30v30h-30zM${i * 60 + 30} 976h30v30h-30zM${i * 60} 1006h30v30h-30zM${i * 60 + 30} 1036h30v44h-30z`} fill="#2f7a74" />)}
        {/* kon angin */}
        <path d={`M902 336Q1300 ${220 + 16 * wave(t, 2)} 1920 ${90 + 26 * wave(t, 1)}V${800 + 26 * wave(t, 1, 0.3)}Q1300 ${660 + 16 * wave(t, 2, 0.2)} 902 544Z`} fill="#fff6df" opacity={0.42} />
        {[-3, -2, -1, 0, 1, 2, 3].map((j) => <path key={j} d={`M910 ${440 + j * 30}Q1360 ${440 + j * 62 + 14 * wave(t, 2, j * 0.1)} 1930 ${440 + j * 108 + 24 * wave(t, 1, j * 0.13)}`} fill="none" stroke={j % 2 ? '#1f5f5c' : '#fffaf0'} strokeWidth={6} strokeLinecap="round" strokeDasharray="120 180" strokeDashoffset={-t * 300 * 5 - j * 70} opacity={0.8} />)}
        {BL.map((b, i) => { const k = (t * b.k + b.p) % 1, x = 900 + k * 1080, sp = 86 + k * 290, y = 440 + b.v * sp + Math.sin(k * 9 + b.q * 6) * 20, s = b.s * Math.min(1, k * 8) * (0.7 + k * 0.7); return <g key={i} transform={`translate(${x} ${y}) rotate(${b.q * 360 + k * 360 * (i % 2 ? 1 : -1)})`}>{b.bad ? <><path d={`M0 ${-s * 1.25}L${s * 1.15} ${s * 0.8}H${-s * 1.15}Z`} fill="#c93a26" stroke="#7c2318" strokeWidth={5} strokeLinejoin="round" /><path d={`M0 ${-s * 0.5}V${s * 0.18}M0 ${s * 0.48}v2`} stroke="#fff6df" strokeWidth={s * 0.2} strokeLinecap="round" /></> : <><rect x={-s / 2} y={-s / 2} width={s} height={s} rx={4} fill={b.c} stroke="#1f5f5c" strokeWidth={4} /></>}</g>; })}
        {/* kord */}
        <path d={`M438 900C430 990 330 1010 250 985S130 900 60 960S-20 1050 -40 1040`} fill="none" stroke="#7c2318" strokeWidth={20} strokeLinecap="round" /><path d="M438 900C430 990 330 1010 250 985S130 900 60 960S-20 1050 -40 1040" fill="none" stroke="#f4b04a" strokeWidth={6} strokeDasharray="26 34" strokeDashoffset={-t * 60 * 6} />
        {/* pengering */}
        <g transform={`translate(${jit} ${jit * 0.4})`}>
          <path d="M400 600L512 590L500 880Q498 916 460 918H424Q388 914 390 880Z" fill="#c93a26" stroke="#5e1a12" strokeWidth={9} strokeLinejoin="round" /><path d="M470 596L512 590L500 880Q498 916 460 918Z" fill="url(#ht)" opacity={0.6} />
          <rect x={414} y={660} width={34} height={86} rx={17} fill="#f6ead0" stroke="#5e1a12" strokeWidth={6} /><rect x={419} y={666 + 34 * (0.5 + 0.5 * wave(t, 2))} width={24} height={30} rx={12} fill="#1f5f5c" />
          <path d="M716 342L892 318Q908 316 908 334V546Q908 564 892 562L716 538Z" fill="#f6ead0" stroke="#5e1a12" strokeWidth={9} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${748 + i * 38} ${344 - i * 4}V${536 + i * 4}`} stroke="#d2a964" strokeWidth={9} />)}<rect x={888} y={316} width={34} height={248} rx={12} fill="#f4b04a" stroke="#5e1a12" strokeWidth={8} />
          <path d="M452 236C590 220 700 290 728 334V546C700 590 590 660 452 644C330 630 246 550 246 440S330 250 452 236Z" fill="#c93a26" stroke="#5e1a12" strokeWidth={10} /><path d="M330 590C420 660 600 650 728 520V546C700 590 590 660 452 644C400 638 360 620 330 590Z" fill="url(#ht)" /><path d="M352 300C420 250 540 250 620 286" stroke="#ff9d7c" strokeWidth={20} strokeLinecap="round" fill="none" />
          <circle cx={438} cy={440} r={132} fill="#f6ead0" stroke="#5e1a12" strokeWidth={9} /><circle cx={438} cy={440} r={108} fill="#1f5f5c" />
          {[0, 1].map((g) => <g key={g} transform={`translate(438 440) rotate(${-t * 360 * 14 + g * 14})`} opacity={g ? 0.4 : 1}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 0C22 -30 34 -70 12 -100C-8 -92 -18 -50 0 0Z" transform={`rotate(${a})`} fill="#f4b04a" />)}</g>)}
          {[40, 74, 106].map((r) => <circle key={r} cx={438} cy={440} r={r} fill="none" stroke="#f6ead0" strokeWidth={6} />)}<path d="M438 334V546M332 440H544" stroke="#f6ead0" strokeWidth={6} /><circle cx={438} cy={440} r={24} fill="#c93a26" stroke="#5e1a12" strokeWidth={6} />
          <g transform="translate(640 440)" fill="none" stroke="#fff6df" strokeWidth={10} strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M${-14 - i * 14} ${-14 - i * 15}A${20 + i * 20} ${20 + i * 20} 0 0 1 ${14 + i * 14} ${-14 - i * 15}`} opacity={0.3 + 0.7 * Math.max(0, wave(t, 5, -i / 5))} />)}<circle r={4} cy={4} /></g>
        </g>
        <path d="M34 34H1886V1046H34Z" fill="none" stroke="#f6ead0" strokeWidth={12} /><path d="M54 54H1866V1026H54Z" fill="none" stroke="#f6ead0" strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
