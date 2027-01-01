import React from 'react';
import {useT} from '../lib';
import {clamp, ease, fr, pl, seq, Sv} from './P0601StartCorral';

const C = ['#ff7f63', '#fff1dc', '#2f7f68', '#f9c784'], S = 240;
const OUT = 'M-26 92C-46 88 -50 56 -44 24C-40 2 -44 -14 -52 -34C-62 -66 -46 -102 -10 -106C28 -108 50 -76 46 -40C44 -16 32 2 28 26C26 52 22 90 -4 94C-12 95 -20 94 -26 92Z';
/** Corak ulang tapak kasut; petak berputar suku pusingan bergilir. */
export const P0763SoleprintPattern: React.FC = () => {
  const t = useT();
  const sole = (k: number, a: string, b: string) => <g><path d={OUT} fill={a} /><g fill="none" stroke={b} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">{k % 4 === 0 ? seq(5, (i) => <path key={i} d={`M${-34 + Math.max(0, i - 2) * 3} ${-66 + i * 20 - (i > 2 ? 0 : 0)}l17 -11l17 11l17 -11l15 9`} />) : k % 4 === 1 ? [26, 15].map((R) => <circle key={R} cx={-4} cy={-58} r={R} />) : k % 4 === 2 ? seq(4, (i) => <path key={i} d={`M-36 ${-76 + i * 19}q34 17 66 0`} />) : <><path d={pl([[-4, -88], [24, -58], [-4, -28], [-32, -58]])} /><path d={pl([[-4, -70], [8, -58], [-4, -46], [-16, -58]])} /></>}{k % 2 ? <path d="M-34 34h46M-32 52h42M-26 70h32" /> : <circle cx={-10} cy={56} r={19} />}{k % 4 > 0 && <path d="M-38 -12l15 -9l15 9l15 -9l13 7" />}</g></g>;
  return (
    <Sv bg={C[1]}>
      {seq(8, (i) => seq(5, (j) => { const k = (i * 3 + j * 5) % 4, kk = (i + j * 2) % 4, ph = fr(((i + j) % 4) / 4 + (i % 2) * 0.125), st = seq(4, (q) => ease(clamp((fr(t - ph + 1) * 4 - q) / 0.42))).reduce((a, b) => a + b, 0) - 0, rot = 90 * st, bg = C[(i + j * 2 + (i * j) % 2) % 4], fg = bg === C[1] ? (k % 2 ? C[0] : C[2]) : bg === C[3] ? C[2] : C[1], sh = Math.abs(Math.sin(st * Math.PI)); return <g key={`${i}${j}`} transform={`translate(${i * S + S / 2} ${j * S + S / 2 - 60})`}><rect x={-S / 2} y={-S / 2} width={S + 1} height={S + 1} fill={bg} /><path d={`M${-S / 2} ${-S / 2}h34a34 34 0 0 1 -34 34ZM${S / 2} ${S / 2}h-34a34 34 0 0 1 34 -34ZM${S / 2} ${-S / 2}v34a34 34 0 0 1 -34 -34ZM${-S / 2} ${S / 2}v-34a34 34 0 0 1 34 34Z`} fill={fg} opacity={0.5} /><circle r={104} fill={fg} opacity={0.14} /><g transform={`rotate(${rot + 24}) scale(${1 - 0.09 * sh})`}><g transform="scale(.94)">{sole(kk, fg, bg)}</g></g></g>; }))}
    </Sv>
  );
};
