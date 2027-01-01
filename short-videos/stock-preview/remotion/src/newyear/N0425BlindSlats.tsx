import React from 'react';
import {TAU, useT, wave} from '../lib';
import {ez, fr, LG, RG, Svg} from './N0401Kit';

/** 15 bilah mendatar: separuh pusingan bergelombang atas ke bawah menukar imej kota malam kepada laut pagi. Imej dipotong ikut bilah. */
const N = 15, HH = 64, TOP = 60;
export const N0425BlindSlats: React.FC = () => {
  const t = fr(useT() + 0.5);
  const night = <g><rect width={1920} height={1080} fill="url(#n)" /><circle cx={1480} cy={260} r={110} fill="#f6edc9" /><circle cx={1440} cy={230} r={18} fill="#e0d2a0" /><circle cx={1510} cy={290} r={26} fill="#e0d2a0" />{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={80 + ((i * 131) % 380)} r={2 + (i % 3) * 1.6} fill="#fff" />)}{Array.from({length: 16}, (_, i) => { const h = 240 + ((i * 149) % 380), x = i * 122 - 10; return <g key={i}><rect x={x} y={1080 - h} width={112} height={h} fill={i % 2 ? '#1a1f5c' : '#10143f'} />{Array.from({length: Math.floor(h / 62)}, (_, k) => [0, 1, 2].map((m) => (i * 3 + k * 5 + m * 7) % 4 ? <rect key={`${k}${m}`} x={x + 16 + m * 30} y={1104 - h + k * 62} width={18} height={30} fill="#ffc64a" /> : null))}</g>; })}</g>;
  const day = <g><rect width={1920} height={1080} fill="url(#d)" /><circle cx={960} cy={560} r={360} fill="#fff" opacity={0.25} /><circle cx={960} cy={560} r={240} fill="#fff" opacity={0.35} /><circle cx={960} cy={560} r={150} fill="#fff6cf" /><rect y={600} width={1920} height={480} fill="url(#s)" />{Array.from({length: 11}, (_, i) => <rect key={i} x={960 - 170 + i * 9 - ((i * 53) % 60)} y={622 + i * 38} width={340 - i * 18 + ((i * 53) % 120)} height={15} rx={8} fill="#fff6cf" opacity={0.85} />)}<path d="M330 600H610L570 660H380ZM470 590V370L600 580ZM455 590V420L370 580Z" fill="#b8344a" />{[[1380, 300], [1500, 250], [1630, 330]].map(([x, y]) => <path key={x} d={`M${x - 50} ${y - 24}Q${x - 20} ${y - 30} ${x} ${y}Q${x + 20} ${y - 30} ${x + 50} ${y - 24}`} stroke="#7a2c4c" strokeWidth={11} fill="none" strokeLinecap="round" />)}</g>;
  return (
    <Svg bg="#201a2e">
      <defs><LG i="n" s={['#0b0e38', '#2b2f86']} /><LG i="d" s={['#f2705f', '#fdb36b@0.35', '#ffe3a6@0.56']} /><LG i="s" s={['#f2a25e', '#3b9bb0@0.45', '#176a86']} /><LG i="sl" s={['#ffffff/0.34', '#ffffff/0.06@0.3', '#000000/0@0.55', '#000000/0.38']} /><RG i="amb" s={['#ffcf8a/0.5', '#ffcf8a/0']} /></defs>
      <rect width={1920} height={1080} fill="#14101f" />
      {Array.from({length: N}, (_, i) => { const k = i * 0.014, a = ez(t, 0.06 + k, 0.24 + k) + ez(t, 0.72 + k, 0.9 + k) - 0.0, c = Math.cos(Math.PI * a), s = Math.sin(Math.PI * a), dayOn = a > 0.5 && a < 1.5, y = TOP + i * HH, h = Math.max(0.025, Math.abs(c)), lift = 1.1 * wave(t, 2, i * 0.05) * (1 - Math.abs(s)); return <g key={i} transform={`translate(0 ${y + HH / 2 + lift}) scale(1 ${h.toFixed(4)})`}>
        <clipPath id={`c${i}`}><rect x={60} y={-HH / 2 + 1} width={1800} height={HH - 2} rx={5} /></clipPath><g clipPath={`url(#c${i})`}><g transform={`translate(0 ${-(y + HH / 2)})`}>{dayOn ? day : night}</g><rect x={60} y={-HH / 2} width={1800} height={HH} fill="url(#sl)" /><rect x={60} y={-HH / 2} width={1800} height={HH} fill={s > 0 ? '#fff' : '#000'} opacity={0.3 * Math.abs(s)} /></g></g>; })}
      {[330, 960, 1590].map((x) => <g key={x}><path d={`M${x} 40V1040`} stroke="#f2ead8" strokeWidth={7} /><path d={`M${x + 5} 40V1040`} stroke="#000" strokeOpacity={0.35} strokeWidth={4} /></g>)}
      <rect x={30} width={1860} height={56} fill="#f2ead8" /><rect x={30} y={46} width={1860} height={12} fill="#b8ad95" /><rect x={50} y={TOP + N * HH} width={1820} height={30} rx={8} fill="#f2ead8" />
      <g transform={`rotate(${2.4 * wave(t, 1)} 1800 50)`}><path d="M1800 50V760" stroke="#fff8e6" strokeWidth={6} /><path d="M1786 760H1814L1822 830H1778Z" fill="#c98d55" /></g>
      <rect width={34} height={1080} fill="#3a3150" /><rect x={1886} width={34} height={1080} fill="#3a3150" /><ellipse cx={960} cy={1080} rx={1100} ry={200} fill="url(#amb)" opacity={0.4 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.1) / 0.75))) + 0 * TAU} />
    </Svg>
  );
};
