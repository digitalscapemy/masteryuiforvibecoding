import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Risograph dua warna: barisan badan kapsul diisi serbuk dari ayak yang bergerak, penutup turun, kapsul siap naik dan barisan baru masuk. */
const B = '#23408f', O = '#ff7a2f', PA = '#f7f0df', r = mulberry32(287);
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const N = 9, X = Array.from({length: N}, (_, i) => 320 + i * 160);
const GR = Array.from({length: 520}, () => [r() * W, r() * H, 0.8 + r() * 2, r()]);
export const D287CapsuleFiller: React.FC = () => {
  const t = useT(), c = (t * 2 + 0.36) % 1, HY = 700;
  const sweep = sm(0.06, 0.46, c), hx = 140 + sweep * 1640, hop = sm(0.0, 0.06, c) * (1 - sm(0.46, 0.54, c)), cap = sm(0.52, 0.66, c), out = sm(0.76, 0.98, c);
  const body = (fill: number) => <g><path d="M-44 0V120A44 44 0 0 0 44 120V0Z" fill={PA} /><clipPath id="none" />{fill > 0.01 && <path d={`M-44 ${150 - fill * 138}Q0 ${138 - fill * 138} 44 ${150 - fill * 138}V120A44 44 0 0 1 -44 120Z`} fill={O} />}<path d="M10 0H44V120A44 44 0 0 1 10 162Z" fill="url(#d1)" /><path d="M-44 0V120A44 44 0 0 0 44 120V0Z" fill="none" stroke={B} strokeWidth={9} /><path d="M-26 20V112" stroke={PA} strokeWidth={9} strokeLinecap="round" /></g>;
  const lid = <g><path d="M-51 0V-66A51 51 0 0 1 51 -66V0Z" fill={B} /><path d="M-32 -18V-66A32 32 0 0 1 -16 -94" stroke={PA} strokeWidth={10} strokeLinecap="round" fill="none" /><path d="M14 0H51V-66A51 51 0 0 0 14 -116Z" fill="url(#d2)" /></g>;
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="d1" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="6" cy="6" r="3.2" fill={B} /></pattern><pattern id="d2" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="6" cy="6" r="2.8" fill={O} /></pattern><pattern id="d3" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="10" cy="10" r="4.6" fill={O} /></pattern></defs>
        <rect width={W} height={H} fill={PA} />
        <circle cx={1500} cy={300} r={260} fill={O} opacity={0.9} /><path d="M1240 300A260 260 0 0 0 1760 300Z" fill="url(#d1)" opacity={0.6} /><path d="M0 0H760L520 420H0Z" fill="url(#d3)" opacity={0.5} />
        {/* kapsul: badan dalam lubang papan */}
        {X.map((x, i) => {
          const f = sm(x - 60, x + 70, hx - 20) * 1, fl = c < 0.5 ? f : 1, u = sm(0.76 + i * 0.012, 0.9 + i * 0.012, c), nw = 0; void nw; void out;
          return (
            <g key={i}>
              {/* barisan baru naik dari bawah papan apabila yang lama keluar */}
              <g transform={`translate(${x} ${HY - 136 - u * 760}) rotate(${u * (i % 2 ? 24 : -24)})`}>{body(fl)}<g transform={`translate(0 ${26 - (1 - cap) * 330 - (1 - cap) * 0})`} opacity={sm(0.5, 0.53, c)}>{lid}</g></g>
              <g transform={`translate(${x} ${HY - 136 + (1 - sm(0.86, 0.985, c)) * 320})`} opacity={c > 0.86 ? 1 : 0}>{body(0)}</g>
            </g>
          );
        })}
        {/* aliran serbuk */}
        {hop > 0.02 && Array.from({length: 90}, (_, i) => {const v = (t * 14 + i * 0.6180339) % 1, x = hx + (((i * 47) % 130) - 65) * (1 - v * 0.2), y = 392 + v * (HY - 530); return <circle key={i} cx={x} cy={y} r={4 + (i % 3) * 2} fill={i % 5 ? O : B} opacity={hop} />;})}
        {/* papan */}
        <path d={`M150 ${HY}H1770L1840 ${HY + 220}H80Z`} fill={PA} stroke={B} strokeWidth={11} strokeLinejoin="round" /><path d={`M150 ${HY}H1770L1790 ${HY + 62}H130Z`} fill={O} /><path d={`M110 ${HY + 124}H1810L1840 ${HY + 220}H80Z`} fill="url(#d1)" /><path d={`M150 ${HY}H1770L1840 ${HY + 220}H80Z`} fill="none" stroke={B} strokeWidth={11} strokeLinejoin="round" transform="translate(5 -5)" />
        {X.map((x, i) => <g key={i}><path d={`M${x - 58} ${HY}A58 17 0 0 0 ${x + 58} ${HY}Z`} fill={B} /><circle cx={x + (x - 960) * 0.03} cy={HY + 94} r={13} fill={sm(x - 60, x + 70, hx - 20) > 0.5 && c < 0.8 ? O : PA} stroke={B} strokeWidth={7} /></g>)}
        {/* ayak bergerak atas rel */}
        <path d="M60 250H1860" stroke={B} strokeWidth={15} strokeLinecap="round" /><path d="M60 250H1860" stroke={PA} strokeWidth={4} strokeDasharray="6 26" strokeLinecap="round" />
        <g transform={`translate(${(c < 0.56 ? hx : 1780 - sm(0.56, 0.96, c) * 1640) + (hop > 0.1 ? wave(t, 60) * 4 : 0)} 0)`}><path d="M-34 232H34V268H-34Z" fill={B} /><path d="M-130 268H130L104 380H-104Z" fill={PA} stroke={B} strokeWidth={10} strokeLinejoin="round" /><path d={`M-124 ${290 + 8 * wave(t, 6)}Q-40 ${270 - 8 * wave(t, 6)} 20 286T124 290L104 376H-104Z`} fill={O} /><path d="M30 274H124L100 376H30Z" fill="url(#d1)" opacity={0.8} />{Array.from({length: 9}, (_, i) => <rect key={i} x={-94 + i * 22} y={372} width={12} height={17} fill={B} />)}<circle cx={-20} cy={228} r={22} fill={O} stroke={B} strokeWidth={9} /><circle cx={24} cy={228} r={22} fill={O} stroke={B} strokeWidth={9} /></g>
        <path d="M0 970H1920V1080H0Z" fill={B} /><path d="M0 970H1920V992H0Z" fill="url(#d2)" />
        {GR.map(([x, y, s, k], i) => <circle key={i} cx={x} cy={y} r={s} fill={k > 0.4 ? PA : B} opacity={k > 0.4 ? 0.7 : 0.25} />)}
      </svg>
    </AbsoluteFill>
  );
};
