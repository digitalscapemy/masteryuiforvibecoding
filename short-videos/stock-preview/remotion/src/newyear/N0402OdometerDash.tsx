import React from 'react';
import {TAU, useT, wave} from '../lib';
import {dig, ez, fr, LG, RG, Svg} from './N0401Kit';

/** Gelendong angka sebagai silinder: posisi R·sin, mampat cos. Gelendong akhir sentiasa maju (7,8,7,8…). */
const R = 175, step = TAU / 6.2;
export const N0402OdometerDash: React.FC = () => {
  const t = fr(useT() + 0.5), last = ez(t, 0.08, 0.3) + ez(t, 0.86, 0.98), need = -118 + 190 * (0.5 - 0.5 * Math.cos(TAU * t)) + 1.2 * wave(t, 9);
  const wheel = (x: number, seq: (k: number) => string, p: number, dark: boolean) => <g key={x}>
    <rect x={x - 92} y={440} width={184} height={280} fill={dark ? 'url(#drumD)' : 'url(#drum)'} />
    {[-2, -1, 0, 1, 2].map((q) => { const k = Math.round(p) + q, a = (k - p) * step; if (Math.abs(a) > 1.45) return null; const s = Math.cos(a); return <path key={q} transform={`translate(${x} ${580 + R * Math.sin(a) * 1.02}) scale(1 ${s.toFixed(3)})`} d={dig('R', seq(k), -44, -78, 88, 156)} fill="none" stroke={dark ? '#f5efe0' : '#1b1612'} strokeWidth={27} strokeLinejoin="round" strokeLinecap="round" opacity={0.35 + 0.65 * s} />; })}
    <rect x={x - 92} y={440} width={184} height={280} fill="url(#cyl)" /><rect x={x + 90} y={440} width={6} height={280} fill="#0a0807" />
  </g>;
  return (
    <Svg bg="#1c1512">
      <defs>
        <LG i="dash" s={['#5b1f1a', '#8c2f22@0.3', '#4b1612@0.75', '#1e0a08']} /><RG i="face" s={['#fbf3df', '#efe1c1@0.7', '#c9b48a']} c={[0.45, 0.4, 0.62]} />
        <LG i="chr" s={['#ffffff', '#9aa0a8@0.3', '#35383f@0.52', '#d8dde4@0.7', '#6c7078']} v={[0, 0, 0.3, 1]} /><LG i="drum" s={['#e9dcc0', '#fffaf0@0.5', '#e0d2b4']} /><LG i="drumD" s={['#241d19', '#3a302a@0.5', '#1c1613']} />
        <LG i="cyl" s={['#000000/0.85', '#000000/0.15@0.25', '#ffffff/0.14@0.42', '#000000/0.1@0.68', '#000000/0.9']} />
        <LG i="gl" s={['#ffffff/0.3', '#ffffff/0.04@0.45', '#ffffff/0']} v={[0, 0, 0.7, 1]} /><RG i="amb" s={['#ffb35a/0.5', '#ffb35a/0']} />
      </defs>
      <rect width={1920} height={1080} fill="url(#dash)" />
      {Array.from({length: 40}, (_, i) => <path key={i} d={`M0 ${i * 28 + 5}Q960 ${i * 28 - 16} 1920 ${i * 28 + 5}`} stroke="#2a0c0a" strokeOpacity={0.18} strokeWidth={2} fill="none" />)}
      <circle cx={1180} cy={470} r={720} fill="url(#chr)" /><circle cx={1180} cy={470} r={682} fill="#15100d" /><circle cx={1180} cy={470} r={668} fill="url(#face)" />
      {Array.from({length: 61}, (_, i) => { const a = ((-118 + (i * 236) / 60 - 90) * Math.PI) / 180, b = i % 5 === 0, r = b ? 560 : 592; return <path key={i} d={`M${1180 + r * Math.cos(a)} ${470 + r * Math.sin(a)}L${1180 + 630 * Math.cos(a)} ${470 + 630 * Math.sin(a)}`} stroke={i > 48 ? '#b3261e' : '#2b211a'} strokeWidth={b ? 13 : 5} />; })}
      {Array.from({length: 13}, (_, i) => { const a = ((-118 + (i * 236) / 12 - 90) * Math.PI) / 180; return <circle key={i} cx={1180 + 515 * Math.cos(a)} cy={470 + 515 * Math.sin(a)} r={i % 2 ? 7 : 13} fill={i > 9 ? '#b3261e' : '#2b211a'} />; })}
      <g transform={`rotate(${need} 1180 400)`}><path d="M1168 470L1176 -80H1184L1192 470Z" fill="#000" opacity={0.2} transform="translate(14 12)" /><path d="M1166 470L1177 -96H1183L1194 470Z" fill="#c8271d" /></g>
      <circle cx={1180} cy={400} r={58} fill="url(#chr)" /><circle cx={1180} cy={400} r={34} fill="#221a16" />
      <rect x={760} y={414} width={840} height={332} rx={38} fill="url(#chr)" /><rect x={778} y={430} width={804} height={300} rx={26} fill="#0d0a08" />
      <clipPath id="w"><rect x={790} y={440} width={780} height={280} rx={16} /></clipPath>
      <g clipPath="url(#w)">
        {wheel(886, () => '2', 0, true)}{wheel(1082, () => '0', 0, true)}{wheel(1278, () => '2', 0, true)}{wheel(1474, (k) => (((k % 2) + 2) % 2 ? '8' : '7'), last, false)}
        <path d="M790 440H1570V500L790 640Z" fill="url(#gl)" />
      </g>
      <circle cx={190} cy={830} r={210} fill="url(#chr)" /><circle cx={190} cy={830} r={188} fill="url(#face)" />
      {Array.from({length: 9}, (_, i) => { const a = Math.PI * (1.15 + i * 0.0875 * 1); return <path key={i} d={`M${190 + 140 * Math.cos(a)} ${860 + 140 * Math.sin(a)}L${190 + 168 * Math.cos(a)} ${860 + 168 * Math.sin(a)}`} stroke="#2b211a" strokeWidth={7} />; })}
      <path d="M182 870L188 720H192L198 870Z" fill="#c8271d" transform={`rotate(${18 + 6 * wave(t, 2)} 190 860)`} /><circle cx={190} cy={860} r={22} fill="#221a16" />
      <circle cx={130} cy={180} r={46} fill="url(#chr)" /><circle cx={130} cy={180} r={33} fill={ez(t, 0.28, 0.32) * (1 - ez(t, 0.86, 0.9)) > 0.5 ? '#ffb13c' : '#6e3b12'} /><circle cx={130} cy={180} r={170} fill="url(#amb)" opacity={ez(t, 0.26, 0.32) * (1 - ez(t, 0.86, 0.92))} />
      <path d="M0 0H1920V90Q960 210 0 60Z" fill="#000" opacity={0.35} />
    </Svg>
  );
};
