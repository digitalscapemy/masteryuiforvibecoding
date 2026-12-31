import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph dua dakwat: kekapis mengatup kulit dan melompat merentas dasar pasir. */
const CO = '#ff5f4e', BL = '#1f5fa8', PA = '#f7efe0';
const r = mulberry32(33);
const GR = Array.from({length: 700}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2.4, c: r()}));
const fan = (R: number) => { const p = ['M-26 6']; const n = 9; for (let i = 0; i <= n; i++) { const a = Math.PI * (1.0 - i / n), x = Math.cos(a) * R, y = -Math.sin(a) * R * 0.98; if (!i) p.push(`L${x} ${y}`); else { const m = Math.PI * (1.0 - (i - 0.5) / n); p.push(`Q${Math.cos(m) * R * 1.14} ${-Math.sin(m) * R * 1.12} ${x.toFixed(1)} ${y.toFixed(1)}`); } } return p.join('') + 'L26 6Z'; };
const Shell: React.FC<{k: number; f: string; under?: boolean}> = ({k, f, under}) => (
  <g transform={`scale(1 ${k})`}><path d="M-64 14L-30 -34H30L64 14Z" fill={f} /><path d={fan(150)} fill={f} />{Array.from({length: 10}, (_, i) => { const a = Math.PI * (1 - i / 9); return <path key={i} d={`M0 0L${Math.cos(a) * 146} ${-Math.sin(a) * 143}`} stroke={under ? BL : PA} strokeWidth={under ? 4 : 6} opacity={under ? 0.5 : 0.95} />; })}{[70, 108].map((R) => <path key={R} d={fan(R)} fill="none" stroke={under ? BL : PA} strokeWidth={3} opacity={0.6} />)}</g>
);
/** Lintasan melompat: 4 lompatan merentas skrin, satu kitar penuh. */
const Scallop: React.FC<{t: number; ph: number; s: number; y: number; hop: number; flip?: boolean}> = ({t, ph, s, y, hop, flip}) => {
  const u = (t + ph) % 1, n = 4, f = (u * n) % 1, adv = Math.floor(u * n) + (1 - Math.pow(1 - f, 2.2)) ; // laju selepas katup
  const x0 = -260 + (adv / n) * (W + 520), x = flip ? W - x0 : x0, up = Math.sin(Math.min(1, f * 1.02) * Math.PI) ** 0.9;
  const open = f < 0.12 ? 1 - f / 0.12 : f < 0.45 ? 0 : (0.5 - 0.5 * Math.cos(((f - 0.45) / 0.55) * Math.PI)); // katup di awal lompatan
  const g = 0.1 + open * 0.9;
  const rot = (-3 - 19 * Math.cos(TAU * f)) * (flip ? -1 : 1);
  return (
    <g>
      <ellipse cx={x} cy={y + 34} rx={140 * s * (1 - up * 0.45)} ry={20 * s * (1 - up * 0.4)} fill={BL} opacity={0.5 - up * 0.25} style={{mixBlendMode: 'multiply'}} />
      {/* jet air dari engsel */}
      {Array.from({length: 7}, (_, i) => { const q = Math.max(0, Math.min(1, (f - 0.06) / 0.5)), d = (i - 3) * 9; return q > 0 && q < 1 ? <circle key={i} cx={x - (flip ? -1 : 1) * (90 + q * (130 + i * 12)) * s} cy={y - 60 * s - up * hop + 40 * s + d * (1 + q * 2)} r={(13 - Math.abs(i - 3) * 2) * s * (1 - q)} fill="none" stroke={BL} strokeWidth={5} /> : null; })}
      <g transform={`translate(${x} ${y - 40 * s - up * hop}) rotate(${rot}) scale(${s})`}>
        <g transform="rotate(6) scale(1 -1)"><Shell k={0.22 + g * 0.22} f="#ff9d87" under /></g>
        <g transform="translate(0 2)"><path d={`M-138 0Q0 ${-70 * g} 138 0Q0 ${60 * g} -138 0Z`} fill={BL} />{Array.from({length: 13}, (_, i) => { const q = -1 + (i / 12) * 2; return <circle key={i} cx={q * 122} cy={(1 - q * q) * 24 * g + 2} r={5.5 * Math.min(1, g * 2)} fill={PA} />; })}</g>
        <g transform={`translate(0 -4) rotate(${-8 * g})`}><Shell k={0.42 + g * 0.42} f={CO} /></g>
      </g>
    </g>
  );
};
export const F322ScallopSwim: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: PA}}>
      <defs>
        <pattern id="d1" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="8" cy="8" r="4.6" fill={BL} /></pattern><pattern id="d2" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="8" cy="8" r="2.6" fill={BL} /></pattern><pattern id="d3" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="7" cy="7" r="3.4" fill={CO} /></pattern>
      </defs>
      <rect width={W} height={H} fill={PA} />
      <g style={{mixBlendMode: 'multiply'}}>
        {/* jalur laut berlapis yang beralun */}
        {[0, 1, 2].map((j) => <path key={j} d={`M-20 ${[430, 560, 690][j]}` + Array.from({length: 49}, (_, i) => `L${-20 + i * 41} ${([430, 560, 690][j] + 20 * Math.sin(TAU * (i / 48 * (2 + j) - (j % 2 ? 1 : 2) * t + j * 0.3))).toFixed(1)}`).join('') + 'V1100H-20Z'} fill={j === 0 ? 'url(#d2)' : j === 1 ? '#9cc3e0' : '#5f97cb'} opacity={j ? 0.65 : 0.8} />)}
      </g>
      {/* rumpai laut */}
      {[[120, 1.1], [330, 0.8], [1530, 0.9], [1770, 1.2], [1000, 0.65]].map(([x, s], i) => <g key={i} transform={`translate(${x} 880) scale(${s})`} style={{mixBlendMode: 'multiply'}}>{[-60, -20, 20, 60].map((d, k) => { const w = wave(t, 2, i * 0.2 + k * 0.1) * 36, h = 230 + ((k * 61 + i * 37) % 130); return <path key={k} d={`M${d} 20C${d - 30} ${-h * 0.4} ${d + 34 + w * 0.5} ${-h * 0.6} ${d + w} ${-h}C${d + 50 + w * 0.5} ${-h * 0.55} ${d + 14} ${-h * 0.35} ${d + 26} 20Z`} fill={k % 2 ? CO : BL} opacity={0.75} />; })}</g>)}
      {/* pasir */}
      <path d="M0 850C300 810 620 880 980 850C1320 822 1620 880 1920 838V1080H0Z" fill="#ffc9a8" /><path d="M0 930C360 900 700 960 1100 925C1460 895 1700 950 1920 920V1080H0Z" fill="url(#d3)" opacity={0.9} />
      {[[250, 905], [700, 1000], [1240, 900], [1640, 1010], [1000, 1040]].map(([x, y], i) => <path key={i} d={`M${x} ${y}q50 -20 100 0t100 0t100 0`} stroke={CO} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />)}
      {[[480, 945, 1], [1420, 960, 1.2], [860, 905, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${i * 25})`}>{Array.from({length: 5}, (_, k) => <path key={k} transform={`rotate(${k * 72})`} d="M-13 0C-9 -26 -4 -44 0 -50C4 -44 9 -26 13 0Z" fill={BL} stroke={BL} strokeWidth={6} strokeLinejoin="round" />)}{Array.from({length: 5}, (_, k) => <path key={k} transform={`rotate(${k * 72})`} d="M0 -6V-36" stroke={PA} strokeWidth={5} strokeDasharray="1 9" strokeLinecap="round" />)}</g>)}
      <g opacity={0.55}><Scallop t={t} ph={0.55} s={0.55} y={780} hop={150} flip /></g>
      <Scallop t={t} ph={0.5} s={1.55} y={900} hop={330} /><Scallop t={t} ph={0.02} s={1.0} y={1000} hop={220} />
      {/* dakwat tersasar + butir */}
      {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.c > 0.66 ? BL : g.c > 0.33 ? CO : '#fff'} opacity={0.22} />)}
    </svg>
  );
};
void H;
