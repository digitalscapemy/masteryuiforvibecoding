import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Sapuan dakwat: lembu Wagyu berbaring, salji menimbus belakang, matahari merah, dahan pain. */
const K = '#17171a';
const SN = R(3, 210, (r) => [r() * W, r(), 1 + Math.floor(r() * 3), 2 + r() * 7, r()]);
const DRY = R(7, 120, (r) => [r(), r(), r(), r()]);
const BODY = [700, 820, 720, 690, 800, 600, 940, 560, 1120, 556, 1270, 520, 1370, 540, 1440, 640, 1450, 760, 1410, 860, 1250, 900, 1000, 910, 800, 900];
const PINE = R(11, 90, (r) => [r(), r(), r()]);
export const G0011WagyuSnow: React.FC = () => {
  const t = useT(), br = wave(t, 3) * 5, hd = wave(t, 1) * 3, ear = gate(t * 3, 0.6, 0.66, 0.7, 0.8) * wave(t, 24) * 14, chew = wave(t, 9) * 5, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.4) / 0.02);
  const back = [736, 690, 800, 602 - br, 940, 560 - br, 1120, 556 - br, 1250, 524 - br * 0.5];
  return (
    <AbsoluteFill style={{background: '#f4f1ea'}}><Svg>
      <defs>{rg('wsh', [[0, '#8b9096', 0.5], [0.7, '#8b9096', 0.16], [1, '#8b9096', 0]])}{rg('dk', [[0, '#3c3d44'], [0.6, '#1d1d22'], [1, '#121215']])}</defs>
      <circle cx={1500} cy={300} r={118} fill="#c9372c" /><circle cx={1486} cy={290} r={122} fill="none" stroke="#c9372c" strokeWidth={7} opacity={0.35} strokeDasharray="500 60 80 40" />
      <ellipse cx={500} cy={760} rx={900} ry={240} fill="url(#wsh)" /><path d="M-40 720C160 560 300 640 420 520S640 560 820 680S1300 640 1960 720V800H-40Z" fill="#8b9096" opacity={0.2} /><path d="M-40 760C240 650 420 700 620 690S1400 700 1960 760V830H-40Z" fill="#6f757d" opacity={0.16} />
      <g transform={`rotate(${wave(t, 1, 0.3) * 1.2} -40 120)`}><path d={tube([-60, 90, 160, 130, 330, 220, 520, 250, 700, 340], [34, 26, 18, 11, 3])} fill={K} /><path d={tube([300, 205, 420, 150, 560, 150], [14, 8, 3])} fill={K} /><path d={PINE.map(([a, b, c]) => { const br2 = a < 0.33 ? [150, 130] : a < 0.66 ? [540, 255] : [430, 150], an = Math.PI * (1.05 + b * 0.9), l = 50 + c * 74, ox = (c - 0.5) * 190; return `M${br2[0] + ox} ${br2[1] + 14}l${Math.cos(an) * l} ${Math.sin(an) * l}`; }).join('')} stroke={K} strokeWidth={4} strokeLinecap="round" opacity={0.86} /><path d="M40 92Q150 96 250 168M330 208Q440 232 540 244M320 190Q410 142 520 140" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" /></g>
      <ellipse cx={1090} cy={912} rx={560} ry={60} fill="#6f757d" opacity={0.3} />
      <path d={tube([724, 720, 660, 790, 690, 880, 800, 906], [22, 15, 12, 22])} fill={K} />
      <path d={sm([...BODY.slice(0, 2), 720, 690, ...back.slice(2), ...BODY.slice(12)])} fill="url(#dk)" />
      <path d={DRY.map(([a, b, c, e]) => { const x = 740 + a * 640, y = 600 + b * 270; return `M${x} ${y}q${20 + c * 40} ${10 + e * 26} ${26 + c * 50} ${50 + e * 50}`; }).join('')} stroke="#7b7d86" strokeWidth={2.4} fill="none" opacity={0.4} strokeLinecap="round" />
      <path d="M900 640C980 720 960 820 880 890M1230 610C1180 700 1210 820 1290 890" stroke="#000" strokeWidth={16} opacity={0.35} fill="none" strokeLinecap="round" />
      <path d={tube([860, 850, 960, 892, 1080, 900, 1130, 890], [44, 30, 18, 20])} fill="#26262b" /><path d={tube([1300, 850, 1240, 900, 1140, 912, 1090, 906], [42, 27, 18, 20])} fill="#26262b" />
      <path d={sm([744, 700, 790, 606 - br, 930, 556 - br, 1120, 548 - br, 1256, 516 - br * 0.5, 1240, 544 - br, 1120, 582 - br, 940, 592 - br, 820, 636 - br])} fill="#fbfbf8" /><path d={hairs([760, 690, 820, 636, 940, 592, 1120, 582, 1240, 544], 60, 24, 4, 0, false)} transform="translate(0 6)" stroke="#fbfbf8" strokeWidth={4} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${hd} 1360 600)`}>
        <path d={tube([1400, 470, 1440, 430, 1438, 384], [16, 12, 3])} fill="#cfc8b8" stroke={K} strokeWidth={5} /><path d={tube([1332, 476, 1296, 440, 1300, 392], [16, 12, 3])} fill="#cfc8b8" stroke={K} strokeWidth={5} />
        {[-1, 1].map((s) => <path key={s} d={sm([1366 + s * 60, 500, 1366 + s * 130, 492 - ear, 1366 + s * 176, 526 - ear * 1.4, 1366 + s * 150, 560 - ear, 1366 + s * 70, 556])} fill={K} />)}
        <path d={sym([0, 456, 52, 462, 86, 520, 84, 600, 60, 690, 62, 752, 36, 790, 0, 796], 1366)} fill={K} stroke="#f4f1ea" strokeWidth={4} />
        <path d="M1330 470q-10 34 4 60M1352 464q-2 40 6 72M1376 464q4 40 -4 70M1400 470q12 30 0 62" stroke="#85868e" strokeWidth={4} fill="none" strokeLinecap="round" />
        {[-1, 1].map((s) => <g key={s}><path d={`M${1366 + s * 74} 590Q${1366 + s * 50} ${572 - 8 * (1 - bl)} ${1366 + s * 28} 592`} stroke="#d9d4c8" strokeWidth={4} fill="none" strokeLinecap="round" />{bl < 0.5 && <><ellipse cx={1366 + s * 52} cy={594} rx={15} ry={12} fill="#000" /><circle cx={1366 + s * 52 - 4} cy={589} r={4} fill="#fff" /></>}</g>)}
        <path d={sym([0, 716, 44, 720, 56, 752, 34, 788, 0, 794], 1366)} fill="#55565e" />{[-1, 1].map((s) => <path key={s} d={sm([1366 + s * 16, 746, 1366 + s * 34, 740, 1366 + s * 40, 754, 1366 + s * 24, 764])} fill="#000" />)}<path d={`M1336 ${778 + chew}Q1366 ${790 + chew} 1396 ${778 + chew}`} stroke="#000" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={sm([1318, 470, 1340, 444, 1392, 444, 1414, 470, 1390, 478, 1366, 466, 1340, 480])} fill="#fbfbf8" />
      </g>
      <path d="M-40 930C260 880 560 930 820 912S1400 900 1960 936V1100H-40Z" fill="#fdfcf8" /><path d="M-40 1000C300 960 700 1010 1100 984S1700 990 1960 1006" stroke="#8b9096" strokeWidth={5} opacity={0.3} fill="none" />
      {R(21, 26, (r, i) => { const x = r() * W, h = 30 + r() * 90; return <path key={i} d={`M${x} ${950 + r() * 60}q${4} ${-h * 0.6} ${14 + wave(t, 1, x / 900) * 8} ${-h}`} stroke={K} strokeWidth={3} fill="none" opacity={0.6} />; })}
      {SN.map(([x, p, k, r, q], i) => <circle key={i} cx={x + wave(t, k, q) * 26 + 20} cy={((t * k + p) % 1) * 1140 - 30} r={r} fill={i % 5 === 0 ? '#b9bdc3' : '#fff'} opacity={0.9} />)}
    </Svg></AbsoluteFill>
  );
};
