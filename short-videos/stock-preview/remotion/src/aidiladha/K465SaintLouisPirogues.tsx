import React from 'react';
import {f1, H, Lg, lit, mulberry32, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Pirogue Senegal berderet di pantai: haluan runcing tinggi dengan jalur corak; bergoyang berturutan seperti kekunci piano mengikut ombak. */
const P = [['#e23b3b', '#ffd23f', '#1f8a5b', '#fff7e4'], ['#1f6fb8', '#ffffff', '#e23b3b', '#ffd23f'], ['#ffd23f', '#1f8a5b', '#1b2f5a', '#e23b3b'], ['#1f8a5b', '#fff7e4', '#ffd23f', '#1b2f5a'], ['#f27a2c', '#1b2f5a', '#fff7e4', '#1f6fb8']];
/** badan perahu dari depan: mata lembing */
const HULL = 'M0 -560C34 -440 92 -240 96 -40C96 90 60 190 0 214C-60 190 -96 90 -96 -40C-92 -240 -34 -440 0 -560Z';
const Pir: React.FC<{i: number; t: number}> = ({i, t}) => {
  const c = P[i % 5], k = (i * 3) % 4;
  return (
    <g>
      <clipPath id={`h${i}`}><path d={HULL} /></clipPath>
      <path d={HULL} fill="#14263c" opacity={0.28} transform="translate(26 22)" /><path d={HULL} fill={c[0]} />
      <g clipPath={`url(#h${i})`}>
        <rect x={0} y={-600} width={120} height={900} fill="#000000" opacity={0.13} />
        {k === 0 && times(9, (n) => <path key={n} d={`M-110 ${-330 + n * 62}L0 ${-380 + n * 62}L110 ${-330 + n * 62}V${-302 + n * 62}L0 ${-352 + n * 62}L-110 ${-302 + n * 62}Z`} fill={c[1 + (n % 3)]} />)}
        {k === 1 && times(6, (n) => <g key={n} transform={`translate(0 ${-300 + n * 84})`}><rect x={-110} y={-40} width={220} height={60} fill={c[1 + (n % 3)]} />{times(5, (m) => <path key={m} transform={`translate(${-80 + m * 40} -10)`} d="M0 -20L17 0L0 20L-17 0Z" fill={c[(n + 2) % 4]} />)}</g>)}
        {k === 2 && times(5, (n) => <g key={n} transform={`translate(0 ${-250 + n * 98})`}><rect x={-110} y={-44} width={220} height={12} fill={c[1]} /><circle r={36} fill={c[1 + (n % 2)]} /><circle r={24} fill={c[3]} /><circle r={11} fill={c[0]} /><circle cx={-74} r={14} fill={c[2]} /><circle cx={74} r={14} fill={c[2]} /></g>)}
        {k === 3 && times(12, (n) => <g key={n}><rect x={-110} y={-340 + n * 46} width={220} height={23} fill={c[1 + (n % 3)]} />{times(8, (m) => <path key={m} d={`M${-96 + m * 27} ${-317 + n * 46}l13 -20l13 20z`} fill={c[(n + 3) % 4]} />)}</g>)}
        <path d="M-120 120Q0 176 120 120V240H-120Z" fill={lit(c[2], -0.2)} />
      </g>
      <path d="M0 -560V-330" stroke={lit(c[0], -0.4)} strokeWidth={9} /><g transform="translate(0 -10) scale(0.6 0.66)"><path d={HULL} fill={lit(c[0], 0.35)} stroke="#fff7e4" strokeWidth={9} /><path d={HULL} fill="#3a2416" transform="translate(0 6) scale(0.86 0.95)" /><path d="M-60 -190H60M-74 -70H74M-82 50H82" stroke="#b98250" strokeWidth={34} /><path d="M-60 -178H60M-74 -58H74M-82 62H82" stroke="#7a5030" strokeWidth={9} />{times(16, (n) => <path key={n} d={`M${-50 + (n % 6) * 20} ${104 + Math.floor(n / 6) * 24}q10 -16 20 0t20 0`} stroke={c[1]} strokeWidth={6} fill="none" />)}</g><path d={HULL} fill="none" stroke="#fff7e4" strokeWidth={7} strokeLinejoin="round" />
      <path d={`M0 -560V-640`} stroke="#5a3a22" strokeWidth={9} strokeLinecap="round" /><path d={`M3 -638Q36 ${f1(-650 + 10 * wave(t, 3, i * 0.2))} 74 ${f1(-630 + 12 * wave(t, 3, i * 0.2 + 0.2))}Q38 ${f1(-612 + 10 * wave(t, 3, i * 0.2))} 3 -594Z`} fill={c[1]} />
    </g>
  );
};
export const K465SaintLouisPirogues: React.FC = () => {
  const t = useT(), r = mulberry32(5);
  return (
    <Svg bg="#8fd6dc">
      <defs><Lg id="sk" s={[[0, '#ffe9b8'], [0.5, '#ffd08a'], [1, '#ffb27a']]} /><Lg id="se" s={[[0, '#4fb8c4'], [1, '#17788f']]} /><Lg id="sn" s={[[0, '#f6d9a0'], [1, '#dba964']]} /></defs>
      <rect width={W} height={330} fill="url(#sk)" /><circle cx={420} cy={290} r={104} fill="#fff3c8" />
      <rect y={320} width={W} height={520} fill="url(#se)" />
      {times(9, (i) => <path key={i} d={`M-60 ${346 + i * 48}` + times(12, () => `q42 ${-12 - i} 84 0t84 0`).join('')} transform={`translate(${f1((i % 2 ? -1 : 1) * 168 * ((t * (1 + (i % 2))) % 1) + (i % 2 ? 100 : -60))} 0)`} stroke={i % 2 ? '#a9e4e2' : '#e6fbf4'} strokeOpacity={0.55} strokeWidth={5 + i * 0.6} fill="none" strokeLinecap="round" />)}
      <path d={`M0 ${H}V${f1(812 + 12 * wave(t, 1))}` + times(17, (i) => `Q${i * 120 + 60} ${f1(790 + 14 * wave(t, 1, i * 0.12) + 8 * Math.sin(i))} ${(i + 1) * 120} ${f1(812 + 12 * wave(t, 1, (i + 1) * 0.0625 * 2))}`).join('') + `V${H}Z`} fill="#fffaf0" /><path d={`M0 ${H}V${f1(832 + 12 * wave(t, 1, -0.05))}` + times(17, (i) => `Q${i * 120 + 60} ${f1(814 + 14 * wave(t, 1, i * 0.12 - 0.05) + 8 * Math.sin(i))} ${(i + 1) * 120} ${f1(832 + 12 * wave(t, 1, (i + 1) * 0.125 - 0.05))}`).join('') + `V${H}Z`} fill="url(#sn)" />
      {times(9, (i) => { const x = 110 + i * 214, ph = -i / 9; return <g key={i} transform={`translate(${x} ${f1(916 + 10 * wave(t, 1, ph))}) rotate(${f1(-4 + (i % 3) * 3 + 6 * wave(t, 1, ph))} 0 190) scale(${i % 2 ? 0.86 : 0.98})`}><Pir i={i} t={t} /></g>; })}
      <path d={`M0 1064Q480 1046 960 1062T${W} 1056V${H}H0Z`} fill="#dba964" />{times(90, (i) => <circle key={i} cx={f1(r() * W)} cy={f1(1050 + r() * 30)} r={f1(1.5 + r() * 3)} fill={i % 2 ? '#fff1cc' : '#a87a3e'} opacity={0.6} />)}
      {times(5, (i) => { const x = ((i * 0.21 + t) % 1) * 2200 - 140, y = 110 + (i % 3) * 46 + 16 * wave(t, 2, i * 0.3), w = 15 * wave(t, 10, i * 0.27); return <path key={i} d={`M${f1(x - 34)} ${f1(y - w)}Q${f1(x - 14)} ${f1(y - 8 - w * 0.4)} ${f1(x)} ${f1(y)}Q${f1(x + 14)} ${f1(y - 8 - w * 0.4)} ${f1(x + 34)} ${f1(y - w)}`} stroke="#5a4a5a" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      <Vig c="#3a2410" o={0.28} />
    </Svg>
  );
};
