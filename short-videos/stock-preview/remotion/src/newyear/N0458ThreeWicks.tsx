import React from 'react';
import {useT, wave} from '../lib';
import {cl, Ctx, Cv, ez, fr, glow, LG, RG, row, Svg} from './N0401Kit';

/** Tiga lilin padam bergilir; apabila bilik gelap, 2028 berongga pada dinding batu menyala dari dalam; kemudian lilin hidup semula. */
const X = [620, 960, 1300], HT = [300, 250, 210];
export const N0458ThreeWicks: React.FC = () => {
  const t = fr(useT() + 0.66), out = X.map((_, i) => 0.06 + i * 0.1), re = X.map((_, i) => 0.86 + i * 0.035), on = X.map((_, i) => 1 - ez(t, out[i], out[i] + 0.02) + ez(t, re[i], re[i] + 0.03)), yr = ez(t, 0.34, 0.46) * (1 - ez(t, 0.82, 0.92)), amb = (on[0] + on[1] + on[2]) / 3;
  const flame = (c: Ctx, x: number, y: number, s: number, k: number) => { const a = (7 * wave(t, 8, k) + 4 * wave(t, 15, k)) * s, h = (1 + 0.07 * wave(t, 11, k)) * s; c.fillStyle = '#ff9a2a'; c.beginPath(); c.moveTo(x, y + 6); c.bezierCurveTo(x - 30 * s, y, x - 26 * s, y - 50 * h, x + a, y - 128 * h); c.bezierCurveTo(x + 30 * s, y - 50 * h, x + 30 * s, y, x, y + 6); c.fill(); c.fillStyle = '#fff6d2'; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x - 15 * s, y - 4, x - 13 * s, y - 34 * h, x + a * 0.6, y - 82 * h); c.bezierCurveTo(x + 16 * s, y - 34 * h, x + 15 * s, y - 4, x, y); c.fill(); };
  return (<>
    <Svg bg="#0c0908" abs>
      <defs><RG i="wl" s={['#7a5f4a', '#3a2b22@0.5', '#140e0b']} c={[0.5, 0.42, 0.72]} /><LG i="sh" s={['#8a6a4e', '#3a2a1e']} /><LG i="wx" s={['#8a6238', '#f0d8a8@0.4', '#fff0cf@0.55', '#8a6238']} v={[0, 0, 1, 0]} /><RG i="lit" s={['#fff6d2', '#ffc24a@0.6', '#f08a1a']} c={[0.5, 0.5, 0.7]} /></defs>
      <rect width={1920} height={1080} fill="#0c0908" /><rect width={1920} height={1080} fill="url(#wl)" opacity={0.25 + 0.75 * amb} />
      {Array.from({length: 8}, (_, r) => Array.from({length: 10}, (_, c) => <rect key={`${r}${c}`} x={c * 212 - (r % 2) * 106 + 4} y={r * 106 + 4} width={204} height={98} rx={7} fill={(r * 3 + c) % 3 ? '#00000022' : '#ffffff0c'} stroke="#0c0908" strokeOpacity={0.6} strokeWidth={5} />))}
      {row('R', '2028', 960, 190, 200, 300, 110).map((g) => <g key={g.i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={g.d} stroke="#0a0706" strokeWidth={58} /><path d={g.d} stroke="url(#lit)" strokeWidth={46} opacity={yr * (0.92 + 0.08 * wave(t, 9, g.i * 0.2))} /><path d={g.d} stroke="#000" strokeOpacity={0.4} strokeWidth={10} transform="translate(-20 -20)" opacity={0.5} /><path d={g.d} stroke="#fff" strokeWidth={9} opacity={yr * 0.7} /></g>)}
      <rect y={880} width={1920} height={200} fill="url(#sh)" opacity={0.3 + 0.7 * Math.max(amb, yr * 0.7)} /><path d="M0 884H1920" stroke="#d9a878" strokeWidth={5} opacity={0.2 + 0.5 * amb} />
      {X.map((x, i) => <g key={x}><ellipse cx={x} cy={896} rx={96} ry={15} fill="#050303" opacity={0.7} /><path d={`M${x - 46} ${890 - HT[i]}Q${x} ${902 - HT[i]} ${x + 46} ${886 - HT[i]}V886Q${x} 900 ${x - 46} 886Z`} fill="url(#wx)" /><rect x={x - 46} y={880 - HT[i]} width={92} height={HT[i] + 10} fill="#0c0908" opacity={0.62 * (1 - Math.max(on[i], 0.35 * amb + 0.45 * yr))} /><path d={`M${x + 20} ${890 - HT[i]}q20 40 12 ${70 + i * 20}q-14 10 -16 -10Z`} fill="#fff0cf" opacity={0.3 + 0.6 * on[i]} /><path d={`M${x} ${896 - HT[i]}q4 -16 0 -30`} stroke="#120c08" strokeWidth={8} strokeLinecap="round" fill="none" /></g>)}
    </Svg>
    <Cv abs draw={(c) => { c.globalCompositeOperation = 'lighter'; X.forEach((x, i) => { if (on[i] > 0.01) { glow(c, x, 810 - HT[i], 520, '#ff9a3a', 0.5 * on[i]); glow(c, x, 820 - HT[i], 170, '#ffd28a', 0.7 * on[i]); } }); if (yr > 0) { glow(c, 960, 340, 980, '#ff9a2a', 0.42 * yr); for (const g of [-450, -150, 150, 450]) glow(c, 960 + g, 345, 300, '#ffb84a', 0.4 * yr); }
      c.globalCompositeOperation = 'source-over'; X.forEach((x, i) => { if (on[i] > 0.01) flame(c, x, 866 - HT[i], on[i], i * 0.3); const u = cl((t - out[i] - 0.01) / 0.3); if (u > 0 && u < 1) for (let k = 0; k < 40; k++) { const v = k / 40, y = 850 - HT[i] - 640 * u * v, xx = x + 46 * v * Math.sin(v * 7 + t * 40 + i) + 20 * Math.sin(v * 16 + i); glow(c, xx, y, 16 + 54 * v * u, '#cfc4b8', 0.2 * (1 - u) * (1 - v * 0.6)); } });
    }} />
  </>);
};
