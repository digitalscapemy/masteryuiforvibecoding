import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Suprematisme: bidang geometri melayang, bersatu menjadi kambing Boer, kemudian berpisah. */
const RD = '#c8321f', K = '#161413', CR = '#f1e9d8', WH = '#fffaf0', YL = '#e7ab2c', BL = '#1f4f8f';
type S = [string, string, number, number, number]; // laluan, warna, serak x,y, putaran
const P: S[] = [
  ['M-250 -60L230 -90L250 130L-240 120Z', WH, 180, 300, 14], ['M-250 -60L-110 -68L-116 122L-240 120Z', '#e4dac4', -420, 210, -50],
  ['M-236 110H-176L-190 380H-216Z', K, -300, 260, 60], ['M-120 116H-70L-70 380H-98Z', '#3d3835', -120, 340, -40], ['M120 124H176L172 380H144Z', K, 260, 300, 30], ['M210 120H252L262 380H236Z', '#3d3835', 480, 240, -70],
  ['M170 -120L300 -250L380 -190L250 60Z', WH, 420, -120, 40], ['M280 -300L420 -310L470 -190L360 -130L270 -190Z', RD, 380, -330, -60], ['M420 -270L580 -170L556 -104L430 -150Z', RD, 620, -60, 80], ['M530 -190L596 -160L572 -100L516 -124Z', '#8d1f13', 700, 90, 20],
  ['M300 -300L240 -210L262 -90L322 -180Z', '#8d1f13', 120, -420, 90], ['M300 -310C260 -420 170 -440 90 -400C160 -390 220 -360 250 -290Z', K, -60, -420, 70], ['M350 -316C340 -420 260 -490 170 -480C240 -450 290 -390 306 -310Z', '#3d3835', 220, -480, -60],
  ['M-250 -60L-330 -130L-300 -150L-232 -90Z', K, -560, -120, 120], ['M540 -100L580 -30L520 -106Z', K, 760, 240, -90],
];
const BGS: [number, number, number, number, number, string][] = [[180, 210, 420, 34, -24, K], [330, 330, 190, 60, -24, RD], [1660, 820, 520, 26, -24, K], [1500, 900, 210, 110, -24, YL], [1740, 220, 130, 130, 20, BL], [240, 860, 120, 260, 32, YL], [420, 760, 360, 16, 32, K], [980, 110, 320, 14, -24, RD], [1180, 180, 90, 40, -24, K], [80, 560, 60, 60, 10, RD]];
export const G0033BoerSuprematist: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: CR}}><Svg>
      <circle cx={700} cy={470} r={330} fill={YL} opacity={0.9} /><circle cx={700 + wave(t, 1) * 30} cy={470 + wave(t, 1, 0.25) * 30} r={330} fill="none" stroke={K} strokeWidth={5} />
      {BGS.map(([x, y, w, h, a, c], i) => <rect key={i} x={-w / 2} y={-h / 2} width={w} height={h} fill={c} transform={`translate(${x + wave(t, 1, i * 0.13) * 46} ${y + wave(t, 1, i * 0.13 + 0.25) * 34}) rotate(${a + wave(t, 1, i * 0.2) * 9})`} />)}
      <path d={`M60 980L1860 ${700 + wave(t, 1) * 20}`} stroke={K} strokeWidth={7} /><path d={`M300 1040L1900 ${770 + wave(t, 1, 0.2) * 20}`} stroke={RD} strokeWidth={3} />
      <g transform={`translate(760 ${640 + wave(t, 2) * 6}) scale(1.14)`}>{P.map(([d, c, x, y, r], i) => { const o = i * 0.008, e = 1 - gate(t, 0.03 + o, 0.24 + o, 0.74 + o, 0.9 + o), q = e * e * (3 - 2 * e), nd = i >= 7 && i <= 12 || i === 14 ? wave(t, 3) * 3 * (1 - q) : 0; return <g key={i} transform={`translate(${x * q * 1.05} ${y * q * 0.9}) rotate(${nd} 290 -200)`}><g transform={`rotate(${r * q} ${i < 2 ? 0 : 150} 0)`}><path d={d} fill={c} stroke={c === WH ? K : 'none'} strokeWidth={4} strokeLinejoin="round" /></g></g>; })}
        {(() => { const q = gate(t, 0.18, 0.28, 0.72, 0.78), b = Math.abs(((t * 3) % 1) - 0.5) < 0.03 ? 0.1 : 1; return <g opacity={q} transform={`rotate(${wave(t, 3) * 3} 290 -200)`}><circle cx={408} cy={-232} r={22} fill={WH} /><ellipse cx={412} cy={-230} rx={12} ry={12 * b} fill={K} /><path d="M548 -142L572 -150" stroke={CR} strokeWidth={7} /></g>; })()}</g>
      <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={K} strokeWidth={4} />
    </Svg></AbsoluteFill>
  );
};
