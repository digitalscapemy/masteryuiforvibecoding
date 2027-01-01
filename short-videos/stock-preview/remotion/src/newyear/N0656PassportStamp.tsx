import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const GU = (cx: number, cy: number, R: number, k: number, n: number) => `M${Array.from({length: 181}, (_, i) => { const a = (i / 180) * TAU, q = R * (0.72 + 0.28 * Math.sin(a * k + n)); return `${(cx + Math.cos(a) * q).toFixed(1)} ${(cy + Math.sin(a) * q).toFixed(1)}`; }).join('L')}Z`;
/** Cop getah menekan angka 2028 pada muka surat pasport, cetakan riso. */
export const N0656PassportStamp: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5), dn = ss(0.1, 0.17, T) * (1 - ss(0.24, 0.34, T)), ink = T > 0.17 ? 1 - ss(0.88, 0.99, T) : 0, sx = 960 + 60 * (1 - dn) + 620 * ss(0.34, 0.5, T) * (1 - ss(0.96, 1, T) * 0) - 620 * ss(0, 0.1, T) * 0, px = T < 0.1 ? 1640 - 620 * ss(0, 0.1, T) : sx, py = 480 - 330 * (1 - dn) - 70;
  return (
    <AbsoluteFill style={{background: '#2c4a8f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="h" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={6} cy={6} r={3} fill="#1d2f63" /></pattern></defs>
<rect width={W} height={H} fill="#e9573f" /><rect width={W} height={H} fill="url(#h)" opacity={0.3} />
<g transform="translate(960 560) rotate(-4)"><path d="M-820 -430H820V460H-820Z" fill="#1d2f63" opacity={0.5} transform="translate(20 26)" /><path d="M-820 -430H820V460H-820Z" fill="#1d2f63" /><path d="M-796 -410H-6Q0 -400 6 -410H796V436H6Q0 446 -6 436H-796Z" fill="#fbf1dc" /><path d="M-60 -408H60V438H-60Z" fill="url(#h)" opacity={0.18} /><path d="M0 -404V440" stroke="#1d2f63" strokeWidth={4} opacity={0.5} />
  {[0, 1, 2, 3, 4].map((i) => <path key={i} d={GU(0, 20, 250 + i * 34, 12 + i, i)} stroke="#e9573f" strokeWidth={2.5} fill="none" opacity={0.3} />)}{Array.from({length: 12}, (_, i) => <path key={i} d={`M-780 ${-380 + i * 70}${'q24 -16 48 0t48 0'.repeat(16)}`} stroke="#2c4a8f" strokeWidth={2} fill="none" opacity={0.28} />)}
  <g transform="translate(-560 -240) rotate(-14)" opacity={0.75} stroke="#2c4a8f" fill="none" strokeWidth={8}><circle r={110} /><circle r={88} strokeWidth={4} /><path d="M-60 20L60 -20L36 -34L-10 -18L-40 -50L-56 -44L-36 -8L-62 0Z" fill="#2c4a8f" strokeWidth={2} /></g><g transform="translate(590 290) rotate(12)" opacity={0.7} stroke="#e9573f" fill="none" strokeWidth={8}><path d="M-110 -70H110V70H-110Z" /><path d="M-80 30Q-40 0 0 30T80 30M-40 0V-44L20 0Z" strokeWidth={6} /></g><g transform="translate(-570 290) rotate(8)" opacity={0.6} stroke="#e9573f" fill="none" strokeWidth={8}><path d="M0 -100L110 90H-110Z" /><path d="M-40 60L0 -10L40 60" strokeWidth={6} /></g>
  <g opacity={ink}><path d="M-420 -190Q-420 -220 -390 -220H390Q420 -220 420 -190V190Q420 220 390 220H-390Q-420 220 -420 190Z" fill="none" stroke="#2c4a8f" strokeWidth={17} /><rect x={-390} y={-190} width={780} height={380} rx={14} fill="none" stroke="#2c4a8f" strokeWidth={6} />{YR.map((d, n) => <g key={n} transform={`translate(${-345 + n * 180} -128) scale(1.45 1.6)`}><path d={BF[d]} fillRule="evenodd" fill="#2c4a8f" /></g>)}{Array.from({length: 60}, (_, i) => <circle key={i} cx={-400 + (i * 137) % 800} cy={-200 + (i * 61) % 400} r={2 + (i % 4) * 1.5} fill="#fbf1dc" opacity={0.85} />)}</g></g>
<g transform={`translate(${px} ${py}) rotate(-4)`}><ellipse cx={60 * (1 - dn)} cy={300 + 330 * (1 - dn)} rx={430} ry={120} fill="#1d2f63" opacity={0.28 * (1 - dn * 0.6)} /><g transform="translate(0 0)"><path d="M-430 120H430V250H-430Z" fill="#8f3a24" /><path d="M-430 120H430V250H-430Z" fill="url(#h)" opacity={0.4} /><path d="M-430 232H430V276H-430Z" fill="#1d2f63" /><path d="M-430 120H430L400 74H-400Z" fill="#c46a3c" /><path d="M-90 90C-70 20 -60 -40 -84 -100C-120 -220 120 -220 84 -100C60 -40 70 20 90 90Z" fill="#c46a3c" /><path d="M20 90C40 20 30 -40 40 -100C60 -170 20 -190 0 -190C120 -210 110 -140 84 -100C60 -40 70 20 90 90Z" fill="url(#h)" opacity={0.6} /><path d="M-60 -140Q-50 -176 -14 -180" stroke="#fbf1dc" strokeWidth={12} fill="none" strokeLinecap="round" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
