import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Ruang negatif: kambing Valais Blackneck hitam dan putih; latar bertukar melalui sapuan bulat. */
const K = '#131313', Wt = '#f7f5ef', YL = '#ffc21f';
const BODY = [700, 420, 850, 380, 1060, 372, 1260, 380, 1420, 420, 1470, 520, 1450, 660, 1400, 740, 1220, 770, 1000, 770, 840, 760, 730, 690, 680, 560];
const HEAD = [560, 250, 640, 250, 720, 330, 800, 400, 800, 620, 740, 690, 690, 560, 620, 470, 540, 480, 470, 500, 430, 480, 430, 440, 480, 370, 520, 290];
export const G0038ValaisBlackneck: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 2, r1 = ease((t - 0.1) / 0.2) * 2300, r2 = ease((t - 0.6) / 0.2) * 2300, ear = wave(t, 3) * 7, bell = wave(t, 4) * 12, MID = 950;
  const hair = (x0: number, x1: number, y: number, n: number, L: number, s: number) => R(s, n, (r, i) => { const x = x0 + ((i + r()) / n) * (x1 - x0), l = L * (0.7 + r() * 0.6), sw = wave(t, 2, -x / 900) * 16; return `M${x - 9} ${y - 20}Q${x - 6 + sw * 0.3} ${y + l * 0.5} ${x + sw} ${y + l}Q${x + 10 + sw * 0.3} ${y + l * 0.5} ${x + 11} ${y - 20}Z`; }).join('');
  const goat = (fl: boolean) => { const F = K, B = Wt, legs = (x: number, c: string) => <g><path d={tube([x, 700, x - 4, 830, x, 960], [44, 26, 24])} fill={c} /><path d={`M${x - 30} 990l8 -38h46l8 38z`} fill={c === K ? '#2b2b2b' : '#d8d3c6'} /></g>; return <g transform="translate(95 99) scale(.9)">
    {legs(1290, B)}{legs(1390, B)}{legs(790, F)}{legs(880, F)}
    <clipPath id={'l' + fl}><rect x={0} y={0} width={MID} height={1080} /></clipPath><clipPath id={'r' + fl}><rect x={MID} y={0} width={1000} height={1080} /></clipPath>
    <g clipPath={`url(#r${fl})`}><path d={sm(BODY)} fill={B} /><path d={hair(940, 1460, 740, 30, 130, 4)} fill={B} /><path d={tube([1440, 440, 1510, 380, 1540, 320 + wave(t, 5) * 12], [24, 22, 8])} fill={B} /></g>
    <g clipPath={`url(#l${fl})`}><path d={sm(BODY)} fill={F} /><path d={hair(700, 960, 730, 16, 140, 5)} fill={F} /></g>
    <g transform={`rotate(${nd} 800 560)`}><path d={tube([610, 270, 640, 160, 740, 80, 880, 70, 960, 130], [30, 30, 25, 17, 3])} fill={fl ? '#c9c4b6' : '#4a4a4a'} /><path d={tube([580, 276, 580, 160, 660, 50, 800, 10, 900, 50], [30, 30, 25, 17, 3])} fill={F} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${556 + i * 34} ${190 - i * 40}l${46} ${18 - i * 2}`} stroke={fl ? '#6b6b6b' : Wt} strokeWidth={5} strokeLinecap="round" />)}
      <path d={sm(HEAD)} fill={F} /><path d={sm([620, 320, 700, 330 + ear, 790, 380 + ear, 760, 420 + ear, 660, 400])} fill={F} stroke={Wt} strokeWidth={5} /><path d={hair(590, 800, 560, 12, 130, 8)} fill={F} /><path d={`M470 496Q480 590 ${520 + wave(t, 2) * 14} 640Q556 580 546 486Z`} fill={F} />
      <ellipse cx={556} cy={352} rx={17} ry={14} fill={YL} /><rect x={546} y={348} width={21} height={8} rx={4} fill={K} /><path d="M440 452q12 -2 18 -12M444 482q26 2 44 -10" stroke={Wt} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M640 560Q720 640 800 600" stroke={YL} strokeWidth={24} fill="none" strokeLinecap="round" /><g transform={`rotate(${bell} 720 630)`}><path d="M690 620H750L776 720H664Z" fill={YL} /><path d="M690 640L676 706" stroke="#fff3c4" strokeWidth={8} strokeLinecap="round" /><circle cx={720} cy={730} r={13} fill="#c98a0a" /></g></g></g>; };
  const scene = (inv: boolean) => <g><rect width={MID} height={H} fill={inv ? '#e9b11a' : Wt} /><rect x={MID} width={W - MID} height={H} fill={inv ? '#1d3f8f' : K} /><path d={`M0 990H${MID}V1080H0Z`} fill={inv ? '#c98f0f' : '#dedace'} /><path d={`M${MID} 990H1920V1080H${MID}Z`} fill={inv ? '#142c66' : '#2a2a2a'} />{goat(inv)}</g>;
  return <AbsoluteFill><Svg>{scene(false)}<clipPath id="c1"><path d={`M${720 - r1} 620a${r1} ${r1} 0 1 0 ${2 * r1} 0a${r1} ${r1} 0 1 0 ${-2 * r1} 0`} /></clipPath>{r1 > 1 && r2 < 2299 && <g clipPath="url(#c1)">{scene(true)}</g>}{r2 > 1 && <><clipPath id="c2"><path d={`M${720 - r2} 620a${r2} ${r2} 0 1 0 ${2 * r2} 0a${r2} ${r2} 0 1 0 ${-2 * r2} 0`} /></clipPath><g clipPath="url(#c2)">{scene(false)}</g></>}</Svg></AbsoluteFill>;
};
