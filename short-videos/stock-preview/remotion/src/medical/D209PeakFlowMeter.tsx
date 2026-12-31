import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Risograph: meter aliran puncak. Hembusan angin menolak penunjuk melalui zon merah, kuning, hijau; kemudian diset semula. */
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const r = mulberry32(19);
const GR = Array.from({length: 420}, () => [r() * W, r() * H, 1 + r() * 2.2]);
const B = '#2b4a9b', RD = '#f0523d', Y = '#ffc93c', PA = '#f6efdf';

export const D209PeakFlowMeter: React.FC = () => {
  const t = useT(), c = (t + 0.45) % 1;
  const n = c < 0.5 ? 1 - (1 - sm(0.1, 0.3, c)) ** 2 : 1 - sm(0.78, 0.95, c), wind = sm(0.08, 0.14, c) * (1 - sm(0.3, 0.46, c));
  const px = -300 + n * 560;
  const body = 'M-420 -92H330C400 -92 420 -60 420 -20V40C420 80 396 104 350 104H-420Z';
  const shape = (
    <>
      <path d={body} /><path d="M-420 -64H-560C-592 -64 -606 -44 -606 -20V32C-606 58 -590 76 -560 76H-420Z" />
      <path d="M40 100H190V400C190 440 172 452 140 452H92C58 452 40 440 40 400Z" />
    </>
  );
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="d1" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><circle cx="8" cy="8" r="4.4" fill={B} /></pattern>
          <pattern id="d2" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="11" cy="11" r="4.2" fill={RD} /></pattern>
          <pattern id="d3" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(10)"><path d="M0 6H12" stroke={B} strokeWidth={4} /></pattern>
        </defs>
        <rect width={W} height={H} fill={PA} />
        <circle cx={1370} cy={470} r={468} fill={Y} /><path d="M1370 938A468 468 0 0 1 902 470L1838 470A468 468 0 0 1 1370 938Z" fill="url(#d2)" opacity={0.55} />
        {/* angin hembusan */}
        {Array.from({length: 9}, (_, i) => {
          const y = 330 + i * 46, l = 200 + ((i * 97) % 240), u = (t * 5 + i * 0.37) % 1;
          return <path key={i} d={`M${40 + u * 520} ${y + 160 - i * 6}q${l * 0.25} ${-22 + (i % 3) * 14} ${l * 0.5} 0t${l * 0.5} 0`} stroke={i % 3 ? B : RD} strokeWidth={13} fill="none" strokeLinecap="round" opacity={wind * Math.sin(u * Math.PI)} />;
        })}
        <g transform="translate(1290 590) rotate(-14)">
          <g fill="url(#d1)" transform="translate(26 30)" opacity={0.85}>{shape}</g>
          <g fill={PA}>{shape}</g>
          <path d="M-420 48H420C414 84 392 104 350 104H-420Z" fill="url(#d1)" /><path d="M120 100H190V400C190 440 172 452 140 452H120Z" fill="url(#d3)" />
          <g fill="none" stroke={B} strokeWidth={11} transform="translate(5 -4)">{shape}</g>
          {/* mulut corong */}
          <path d="M-560 -64C-592 -64 -606 -44 -606 -20V32C-606 58 -590 76 -560 76Z" fill={RD} /><path d="M-470 -64V76M-446 -64V76" stroke={B} strokeWidth={8} />
          {/* slot + zon */}
          <rect x={-372} y={-46} width={712} height={66} rx={33} fill={B} />
          <rect x={-340} y={-30} width={190} height={34} fill={RD} /><rect x={-146} y={-30} width={190} height={34} fill={Y} /><rect x={48} y={-30} width={262} height={34} fill="#3fae7a" />
          {Array.from({length: 20}, (_, i) => <path key={i} d={`M${-330 + i * 33.6} ${-58}v${i % 5 ? -14 : -24}`} stroke={B} strokeWidth={7} strokeLinecap="round" />)}
          <g transform={`translate(${px} ${-13 + wind * wave(t, 40) * 2})`}><path d="M-22 -72H22V-10L0 22L-22 -10Z" fill={RD} transform="translate(-6 5)" opacity={0.8} /><path d="M-22 -72H22V-10L0 22L-22 -10Z" fill={PA} stroke={B} strokeWidth={9} strokeLinejoin="round" /><path d="M0 -58v32" stroke={B} strokeWidth={7} /></g>
          {/* lubang udara */}
          {[0, 1, 2, 3].map((i) => <rect key={i} x={250 + i * 32} y={48} width={14} height={34} rx={7} fill={B} />)}
          <g transform="translate(112 250)"><circle r={46} fill={PA} stroke={B} strokeWidth={9} /><path d="M0 22C-34 -2 -24 -28 -8 -22C-3 -20 0 -14 0 -10C0 -14 3 -20 8 -22C24 -28 34 -2 0 22Z" fill={RD} transform={`scale(${1 + 0.12 * Math.max(0, wave(t, 6))})`} /></g>
        </g>
        {GR.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} fill={i % 3 ? PA : B} opacity={i % 3 ? 0.75 : 0.22} />)}
      </svg>
    </AbsoluteFill>
  );
};
