import React from 'react';
import {useT, wave} from '../lib';
import {dig, ez, fr, LG, lerp, RG, Svg} from './N0401Kit';

/** Pelabel timbul: jalur merah keluar setapak setiap picit (4 picitan), digit 2 0 2 8 tertera timbul putih. */
const ST = 205;
export const N0415LabelEmbosser: React.FC = () => {
  const t = fr(useT() + 0.58), k = [0, 1, 2, 3].map((i) => ez(t, 0.05 + i * 0.1, 0.11 + i * 0.1)), n = k.reduce((a, b) => a + b, 0), press = [0, 1, 2, 3].reduce((a, i) => a + Math.exp(-(((t - 0.055 - i * 0.1) / 0.022) ** 2)), 0);
  const out = ez(t, 0.84, 0.96), L = 90 + n * ST, dx = -out * 1500, hx = 1190, hy = 560;
  return (
    <Svg bg="#f4c9b8">
      <defs><LG i="bg" s={['#f9ddd0', '#eeb9a5']} v={[0, 0, 1, 1]} /><LG i="tp" s={['#f0463c', '#cf2320@0.5', '#a81613']} /><LG i="bk" s={['#4a4d58', '#23252d@0.5', '#14151a']} v={[0, 0, 0.3, 1]} /><LG i="cr" s={['#ffffff', '#a9afba@0.5', '#5b606c']} /><RG i="wh" s={['#5d616e', '#2b2d36@0.6', '#15161b']} c={[0.4, 0.35, 0.7]} /><RG i="sh" s={['#7a3a24/0.5', '#7a3a24/0']} /><LG i="rl" s={['#ffb000', '#e07f00']} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" />{[[170, 150, 250, '#fff6ee'], [1700, 940, 320, '#f7d9c9'], [300, 960, 180, '#f7d9c9']].map(([x, y, r, c], i) => <circle key={i} cx={+x} cy={+y} r={+r} fill={c as string} opacity={0.6} />)}
      <ellipse cx={1380} cy={880} rx={520} ry={60} fill="url(#sh)" />
      {/* jalur */}
      <g transform={`translate(${dx} 0)`}><path d={`M${hx - L} ${hy - 92}H${hx + 20}V${hy + 92}H${hx - L}Z`} fill="#7a3a24" opacity={0.35} transform="translate(8 26)" /><path d={`M${hx - L} ${hy - 92}H${hx + 20}V${hy + 92}H${hx - L}Z`} fill="url(#tp)" /><path d={`M${hx - L} ${hy - 78}H${hx + 20}M${hx - L} ${hy + 80}H${hx + 20}`} stroke="#ff8a80" strokeWidth={5} opacity={0.6} />
        {[0, 1, 2, 3].map((i) => { const x = hx - n * ST + i * ST + (i - 3) * 0 + 50, v = n - i; return v > 0.55 && <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={dig('R', '2028'[i], x - 20, hy - 58, 82, 116)} stroke="#7e0f0d" strokeWidth={31} transform="translate(3 5)" /><path d={dig('R', '2028'[i], x - 20, hy - 58, 82, 116)} stroke="#fff4ef" strokeWidth={25} /><path d={dig('R', '2028'[i], x - 20, hy - 58, 82, 116)} stroke="#ffffff" strokeWidth={7} transform="translate(-4 -5)" /></g>; })}
        <path d={`M${hx - L} ${hy - 92}l-22 18l22 19l-22 18l22 19l-22 18l22 19l-22 18l22 19l-22 18l22 18Z`} fill="url(#tp)" /></g>
      {/* badan */}
      <path d={`M1330 ${700 - press * 0}L1700 ${860 - press * 50}Q1760 ${890 - press * 52} 1740 ${930 - press * 54}Q1716 ${960 - press * 54} 1660 ${934 - press * 50}L1250 740Z`} fill="url(#bk)" stroke="#0c0d10" strokeWidth={4} /><path d={`M1380 742L1680 ${872 - press * 50}`} stroke="#8c91a0" strokeWidth={9} strokeLinecap="round" opacity={0.5} />
      <path d="M1150 440Q1150 400 1200 396H1500Q1700 400 1800 540Q1850 620 1800 690Q1760 720 1690 690Q1560 640 1440 690L1240 716Q1150 716 1150 660Z" fill="url(#bk)" stroke="#0c0d10" strokeWidth={4} /><path d="M1186 426H1490Q1660 430 1764 552" stroke="#8c91a0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.55} />
      <rect x={1136} y={456} width={64} height={208} rx={12} fill="url(#cr)" /><rect x={1156} y={470} width={12} height={180} fill="#3a3e48" />
      <circle cx={1660} cy={600} r={70} fill="#0c0d10" /><circle cx={1660} cy={600} r={54} fill="url(#rl)" /><g transform={`rotate(${n * 64 + out * 104} 1660 600)`}>{[0, 60, 120].map((a) => <path key={a} d="M1620 600H1700" stroke="#a85c00" strokeWidth={9} transform={`rotate(${a} 1660 600)`} />)}</g>
      <g transform={`translate(1400 420) scale(1 0.62)`}><circle r={232} fill="#0c0d10" cy={22} /><circle r={232} fill="url(#wh)" /><g transform={`rotate(${(n - press * 0.1) * 60 + out * 120})`}>{Array.from({length: 30}, (_, i) => <g key={i} transform={`rotate(${i * 12})`}><rect x={-9} y={-226} width={18} height={30} rx={4} fill="#14151a" /><circle cy={-166} r={i % 5 ? 7 : 14} fill={i % 5 ? '#c9ccd6' : '#ff6a5c'} /></g>)}<circle r={118} fill="#3b3e49" /><circle r={118} fill="none" stroke="#8c91a0" strokeWidth={5} />{[0, 90, 180, 270].map((a) => <rect key={a} x={-13} y={-104} width={26} height={70} rx={10} fill="#1d1f26" transform={`rotate(${a})`} />)}</g><circle r={30} fill="url(#cr)" /></g>
      <circle cx={1168} cy={440} r={lerp(0, 46, Math.min(1, press))} fill="none" stroke="#fff" strokeWidth={6} opacity={0.5 * (1 - Math.min(1, press))} />
      <g transform={`translate(1750 ${250 + 6 * wave(t, 1)})`}><rect x={-60} y={-60} width={120} height={120} rx={60} fill="#cf2320" /><circle r={22} fill="#eeb9a5" /><circle r={60} fill="none" stroke="#ff8a80" strokeWidth={5} /></g>
    </Svg>
  );
};
