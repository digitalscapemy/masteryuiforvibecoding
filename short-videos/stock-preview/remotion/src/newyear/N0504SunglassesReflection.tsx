import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {cl, fr, hold, LG, RG, row, Svg} from './N0401Kit';

/** Cermin mata hitam pada meja kaca; kanta memantul letupan neon bergilir dan 2028 (20 di kiri, 28 di kanan); pantulan pada meja. */
const B: [number, number, number, number, string][] = [[0.0, 560, 380, 120, '#ff3d9a'], [0.12, 1330, 350, 140, '#35e6ff'], [0.72, 720, 440, 130, '#ffe14a'], [0.8, 1180, 430, 120, '#9a6aff'], [0.9, 1420, 400, 120, '#5cff9a']];
const DU = (() => { const r = mulberry32(8); return Array.from({length: 40}, () => [r() * 1920, r() * 1080, 1 + r() * 2.5, r()]); })();
const L1 = 'M330 330Q560 290 850 330Q890 340 884 400Q866 600 640 620Q400 620 346 470Q320 390 330 330Z', L2 = 'M1590 330Q1360 290 1070 330Q1030 340 1036 400Q1054 600 1280 620Q1520 620 1574 470Q1600 390 1590 330Z';
export const N0504SunglassesReflection: React.FC = () => {
  const t = fr(useT() + 0.48), y8 = hold(t, 0.28, 0.36, 0.66, 0.74);
  const refl = <g><rect x={300} y={280} width={1320} height={360} fill="url(#ls)" /><path d="M300 560L360 520V560H420V500H460V560H540V470H580V560H660V530H740V560H820V490H860V560H1060V510H1110V560H1200V460H1240V560H1330V520H1400V560H1480V500H1520V560H1620V640H300Z" fill="#0a0620" />
    {B.map(([s, x, y, R, c], k) => { const u = fr(t - s) / 0.24; if (u >= 1) return null; const e = 1 - (1 - u) ** 3, f = 1 - u ** 2; return <g key={k} opacity={f}><circle cx={x} cy={y} r={R * 1.2 * e} fill={c} opacity={0.14} />{Array.from({length: 26}, (_, i) => { const a = (i * TAU) / 26, r = R * e * (i % 2 ? 1 : 0.68), q = 24 * u * u; return <path key={i} d={`M${x + r * 0.55 * Math.cos(a)} ${y + r * 0.55 * Math.sin(a) + q * 0.5}L${x + r * Math.cos(a)} ${y + r * Math.sin(a) + q}`} stroke={i % 2 ? c : '#fff'} strokeWidth={5} strokeLinecap="round" />; })}</g>; })}
    {[['20', 612], ['28', 1308]].map(([s, x], j) => row('R', s as string, x as number, 372, 104, 160, 74).map((g) => <g key={`${j}${g.i}`} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={y8}><path d={g.d} stroke={j ? '#35e6ff' : '#ff3d9a'} strokeWidth={46} opacity={0.22} /><path d={g.d} stroke={(g.i + j) % 2 ? '#35e6ff' : '#ff3d9a'} strokeWidth={26} /><path d={g.d} stroke="#fff" strokeWidth={10} opacity={0.75 + 0.25 * wave(t, 6, g.i * 0.3 + j * 0.15)} /></g>))}</g>;
  const sg = <g><path d="M300 300Q250 300 190 250M1620 300Q1670 300 1730 250" stroke="#0a0a10" strokeWidth={34} strokeLinecap="round" /><g clipPath="url(#l1)">{refl}</g><g clipPath="url(#l2)">{refl}</g><path d={L1} fill="url(#gl)" /><path d={L2} fill="url(#gl)" /><path d={L1} fill="none" stroke="#101018" strokeWidth={34} /><path d={L2} fill="none" stroke="#101018" strokeWidth={34} /><path d="M876 352Q960 300 1044 352L1036 400Q960 350 884 400Z" fill="#101018" /><path d="M330 318Q560 276 850 318M1590 318Q1360 276 1070 318" stroke="#5a5a6e" strokeWidth={7} fill="none" strokeLinecap="round" />{[346, 1574].map((x) => <circle key={x} cx={x} cy={334} r={9} fill="#d9d9e6" />)}</g>;
  return (
    <Svg bg="#0b0718">
      <defs><LG i="bg" s={['#2a0f4a', '#150a2e@0.55', '#07040f']} /><LG i="ls" s={['#12083a', '#3a1470@0.6', '#ff5a8a']} /><LG i="gl" s={['#ffffff/0.28', '#ffffff/0.02@0.4', '#ffffff/0']} v={[0, 0, 0.6, 1]} /><clipPath id="l1"><path d={L1} /></clipPath><clipPath id="l2"><path d={L2} /></clipPath><LG i="fd" s={['#0b0718/0.45', '#0b0718/1']} v={[0, 660, 0, 980]} u /><RG i="p" s={['#ff3d9a/0.4', '#ff3d9a/0']} /><RG i="q" s={['#35e6ff/0.35', '#35e6ff/0']} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" /><ellipse cx={500} cy={640} rx={820} ry={360} fill="url(#p)" opacity={0.6 + 0.25 * wave(t, 2)} /><ellipse cx={1420} cy={640} rx={820} ry={360} fill="url(#q)" opacity={0.6 + 0.25 * wave(t, 2, 0.5)} />
      <rect y={644} width={1920} height={440} fill="#0d0820" opacity={0.7} /><path d="M0 644H1920" stroke="#6a4aa8" strokeWidth={2} opacity={0.5} />
      <g transform="translate(0 1290) scale(1 -1)" opacity={0.55}>{sg}</g><rect y={640} width={1920} height={440} fill="url(#fd)" />{Array.from({length: 7}, (_, i) => <rect key={i} x={260 + i * 210 + 30 * wave(t, 1, i * 0.2)} y={690 + i * 36} width={150} height={3} fill="#fff" opacity={0.08} />)}
      {sg}{DU.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill="#fff" opacity={0.2 + 0.2 * wave(t, 2, p)} />)}{0 * cl(0)}
    </Svg>
  );
};
