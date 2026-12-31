import React from 'react';
import {f1, H, mod, mulberry32, sm, Svg, times, useT, W, wave} from './K401CounterchangeCamels';

/** Cukil kayu hitam-putih-merah: haluan pinisi menjulang di pelabuhan Paotere, takal mengangkat guni beras, kapal naik turun ikut air. */
const K = '#16130f', P = '#f4ecdb', R = '#cf2f22';
const Ship: React.FC<{x: number; s: number; t: number; ph: number; red: boolean; f?: number}> = ({x, s, t, ph, red, f = 1}) => {
  const cut = (n: number, sd: number) => { const r = mulberry32(sd); return times(n, (i) => { const v = (i + 0.5) / n, y = -330 + v * 480, w0 = -300 + v * 90, w1 = 118 - v * 150; let d = ''; let X = w0 + r() * 40; while (X < w1) { const l = 40 + r() * 120; d += `M${f1(X)} ${f1(y + (X + 300) * -0.13)}l${f1(l)} ${f1(-l * 0.13)}`; X += l + 14 + r() * 26; } return d; }).join(''); };
  return (
    <g transform={`translate(${x} ${f1(850 + 13 * wave(t, 1, ph))}) rotate(${f1(1.1 * wave(t, 1, ph + 0.25))}) scale(${s * f} ${s})`}>
      {/* tiang dan tali */}
      <path d="M-190 -330V-900M40 -380V-960" stroke={K} strokeWidth={24} /><path d="M-184 -330V-900M46 -380V-960" stroke={P} strokeWidth={5} strokeDasharray="60 14" /><path d="M40 -940L320 -500M40 -800L250 -470M-190 -880L40 -640M40 -940L-190 -560M-190 -880L-330 -380M-190 -760L-300 -360M40 -700L120 -400" stroke={K} strokeWidth={6} />
      {/* layar tergulung */}
      <path d="M-176 -420Q-60 -470 26 -440L26 -404Q-60 -430 -176 -384Z" fill={P} stroke={K} strokeWidth={7} /><path d="M-150 -424l8 34M-110 -436l6 36M-70 -444l4 36M-30 -448l2 36" stroke={K} strokeWidth={6} /><path d="M-190 -700Q-120 -680 -92 -620L-190 -470Z" fill={red ? R : P} stroke={K} strokeWidth={7} strokeLinejoin="round" />
      {/* cucur */}
      <path d="M110 -392L340 -520" stroke={K} strokeWidth={24} strokeLinecap="round" /><path d="M116 -398L332 -518" stroke={P} strokeWidth={5} />
      {/* lambung */}
      <path d="M-330 -330L150 -400C140 -240 80 -60 -20 150H-300C-250 60 -300 -200 -330 -330Z" fill={K} /><path d={cut(17, red ? 3 : 8)} stroke={P} strokeWidth={6} strokeLinecap="round" /><path d="M-332 -334L152 -404L148 -368L-326 -296Z" fill={red ? R : P} stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M-318 -262L142 -332L136 -300L-312 -234Z" fill={red ? P : R} stroke={K} strokeWidth={7} strokeLinejoin="round" />
      <path d="M96 -300C74 -210 50 -120 -4 0" stroke={P} strokeWidth={10} fill="none" /><circle cx={40} cy={-250} r={20} fill={P} stroke={K} strokeWidth={7} /><circle cx={40} cy={-250} r={8} fill={K} />{times(6, (i) => <path key={i} d={`M${-290 + i * 72} ${-340 - i * 10.4}v-42`} stroke={K} strokeWidth={9} />)}<path d="M-300 -386L90 -444" stroke={K} strokeWidth={11} />
    </g>
  );
};
const Sack: React.FC<{x: number; y: number; a?: number}> = ({x, y, a = 0}) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})`}><path d="M-54 -26C-66 -40 -50 -46 -40 -36H40C50 -46 66 -40 54 -26C62 0 60 20 50 34C20 42 -20 42 -50 34C-60 20 -62 0 -54 -26Z" fill={P} stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d="M-40 -36Q-30 -26 -40 -10M40 -36Q30 -26 40 -10M-30 10h60M-24 22h48" stroke={K} strokeWidth={5} fill="none" /><path d="M0 -20C-12 -12 -12 -2 0 6C12 -2 12 -12 0 -20Z" fill={R} /></g>;
export const K485PaotereTimber: React.FC = () => {
  const t = useT(), r = mulberry32(12), u = 0.5 - 0.5 * Math.cos(6.28318 * t), hy = 860 - 470 * sm(u * 1.15 - 0.07), hx = 760;
  return (
    <Svg bg={P}>
      <path d={times(40, (i) => { const y = 14 + i * 15; let d = '', x = -30 + r() * 60; while (x < W) { const l = 50 + r() * 160 - i * 1.6; d += `M${f1(x)} ${y}q${f1(l / 2)} ${f1(-5 + r() * 8)} ${f1(l)} 0`; x += l + 26 + i * 4 + r() * 60; } return d; }).join('')} stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.55} transform={`translate(${f1(14 * wave(t, 1))} 0)`} />
      <circle cx={420} cy={330} r={170} fill={P} /><circle cx={420} cy={330} r={150} fill={R} /><g transform={`rotate(${f1(t * 20)} 420 330)`}>{times(36, (i) => <path key={i} transform={`translate(420 330) rotate(${i * 10})`} d={`M-3 -176L0 ${i % 2 ? -232 : -206}L3 -176Z`} fill={K} stroke={K} strokeWidth={5} strokeLinejoin="round" />)}</g>
      <Ship x={1700} s={0.78} t={t} ph={0.5} red={false} /><Ship x={1330} s={0.94} t={t} ph={0.2} red /><Ship x={1020} s={0.6} t={t} ph={0.75} red={false} />
      {/* air */}
      <path d={`M640 ${H}V886` + times(22, (i) => `q15 ${f1(-15 - 6 * wave(t, 2, i * 0.13))} 30 0t30 0`).join('') + `V${H}Z`} fill={K} />{times(9, (i) => <path key={i} d={`M${640 + (i % 2) * 40} ${910 + i * 20}` + times(11, (k) => `q30 ${f1(-13 - 4 * wave(t, 2, k * 0.12 + i * 0.15))} 60 0t60 0`).join('')} stroke={i === 3 || i === 6 ? R : P} strokeWidth={6} fill="none" strokeDasharray={`${70 + (i % 3) * 30} 26`} strokeLinecap="round" />)}
      {/* jeti */}
      <path d={`M0 ${H}V880H690V${H}Z`} fill={P} stroke={K} strokeWidth={9} />{times(6, (i) => <path key={i} d={`M0 ${912 + i * 32}H690`} stroke={K} strokeWidth={6} />)}<path d={times(40, () => { const x = r() * 640, y = 884 + Math.floor(r() * 6) * 32; return `M${f1(x)} ${f1(y + 12)}h${f1(20 + r() * 60)}`; }).join('')} stroke={K} strokeWidth={4} strokeLinecap="round" />{[90, 380, 660].map((x) => <path key={x} d={`M${x} 880V1090`} stroke={K} strokeWidth={26} />)}
      {/* kren takal */}
      <path d="M470 880L560 420L700 330" stroke={K} strokeWidth={24} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M476 870L566 424L700 338" stroke={P} strokeWidth={5} fill="none" /><path d="M560 420L330 880M560 420L700 330L620 600" stroke={K} strokeWidth={8} fill="none" /><g transform={`translate(714 336) rotate(${f1(u * 540)})`}><circle r={30} fill={P} stroke={K} strokeWidth={9} /><path d="M0 -24V24M-24 0H24" stroke={K} strokeWidth={7} /></g>
      <g transform={`rotate(${f1(3.4 * wave(t, 2))} ${f1(hx - 16)} 340)`}><path d={`M${f1(hx - 16)} 340V${f1(hy - 110)}`} stroke={K} strokeWidth={6} /><path d={`M${f1(hx - 16)} ${f1(hy - 112)}L${f1(hx - 84)} ${f1(hy)}M${f1(hx - 16)} ${f1(hy - 112)}L${f1(hx + 52)} ${f1(hy)}`} stroke={K} strokeWidth={6} /><Sack x={hx - 16} y={hy - 62} a={2} /><Sack x={hx - 58} y={hy - 4} a={-3} /><Sack x={hx + 28} y={hy - 2} a={4} /></g>
      {/* timbunan guni */}
      {[[84, 850, 0], [204, 848, 3], [140, 782, -4], [262, 786, 5], [198, 718, 0]].map(([x, y, a], i) => <Sack key={i} x={x} y={y} a={a} />)}
      {times(5, (i) => { const x = mod(i * 0.07 + t) * 2300 - 160, y = 130 + i * 24, w = 16 * wave(t, 8, i * 0.17); return <path key={i} d={`M${f1(x - 40)} ${f1(y - w)}Q${f1(x - 14)} ${f1(y - 12)} ${f1(x)} ${f1(y)}Q${f1(x + 14)} ${f1(y - 12)} ${f1(x + 40)} ${f1(y - w)}Q${f1(x + 10)} ${f1(y + 4)} ${f1(x)} ${f1(y + 10)}Q${f1(x - 10)} ${f1(y + 4)} ${f1(x - 40)} ${f1(y - w)}Z`} fill={K} />; })}
      <rect x={13} y={13} width={W - 26} height={H - 26} fill="none" stroke={K} strokeWidth={26} />
    </Svg>
  );
};
