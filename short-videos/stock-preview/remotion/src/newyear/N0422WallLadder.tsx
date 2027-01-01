import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {fr, LG, lerp, RG, Svg} from './N0401Kit';

/** Tembok memisahkan musim sejuk kelabu dan padang cerah; belon merah bertali mendaki tangga, melintasi puncak, hanyut ke kanan. */
const SN = (() => { const r = mulberry32(5); return Array.from({length: 110}, () => [r() * 880, r(), 2 + r() * 5, 1 + Math.floor(r() * 3), r()]); })();
const FW = (() => { const r = mulberry32(11); return Array.from({length: 90}, () => { const k = r(); return [1010 + r() * 930, 830 + k * 240, 0.5 + k, r(), Math.floor(r() * 4)]; }).sort((a, b) => a[1] - b[1]); })();
export const N0422WallLadder: React.FC = () => {
  const t = useT(), u = fr(t + 0.42), path = (v: number): [number, number] => v < 0.55 ? [lerp(560, 850, v / 0.55) + 10 * Math.sin(TAU * v * 4), lerp(860, 190, v / 0.55)] : [lerp(850, 2060, (v - 0.55) / 0.45), 190 - 90 * Math.sin((Math.PI * (v - 0.55)) / 0.45) + 20 * Math.sin(TAU * v * 3)];
  const [bx, by] = path(u), op = Math.min(1, u * 14);
  return (
    <Svg bg="#aab4bb">
      <defs><LG i="l" s={['#8b979f', '#c9d0d3']} /><LG i="r" s={['#4cc3ee', '#c8f0f2']} /><LG i="w" s={['#8d8580', '#c8bcb0@0.5', '#f2e3c8']} v={[0, 0, 1, 0]} /><RG i="s" s={['#fffbe0', '#fff0a0/0.6@0.3', '#fff0a0/0']} /><RG i="b" s={['#ff9a86', '#ee3d35@0.5', '#a8161c']} c={[0.35, 0.3, 0.8]} /><LG i="g" s={['#9ad655', '#4f9c3a']} /></defs>
      <rect width={960} height={1080} fill="url(#l)" /><rect x={960} width={960} height={1080} fill="url(#r)" />
      <circle cx={1620} cy={230} r={420} fill="url(#s)" /><circle cx={1620} cy={230} r={92} fill="#fff6c4" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1000 + fr(t + i / 3) * 1200 - 60} ${150 + i * 130}) scale(${1 - i * 0.2})`} fill="#fff" opacity={0.95 * Math.sin(Math.PI * fr(t + i / 3))}><ellipse rx={120} ry={30} /><ellipse cx={-34} cy={-26} rx={54} ry={38} /><ellipse cx={36} cy={-32} rx={64} ry={44} /></g>)}
      <path d="M0 800Q300 740 600 790T960 770V1080H0Z" fill="#dfe4e6" /><path d="M0 880Q400 820 960 880V1080H0Z" fill="#f4f7f8" />
      {[[130, 830, 1.1], [330, 850, 0.8]].map(([x, y, s], i) => <path key={i} d="M0 0V-240M0 -80L-70 -170M0 -120L64 -200M0 -170L-36 -230M-44 -136L-90 -150M40 -170L84 -176" transform={`translate(${x} ${y}) scale(${s}) rotate(${0.8 * wave(t, 2, i * 0.3)})`} stroke="#5e676e" strokeWidth={11} strokeLinecap="round" fill="none" />)}
      <path d="M960 760Q1300 650 1600 740T1920 710V1080H960Z" fill="#a9dd7c" /><path d="M960 820Q1340 740 1920 840V1080H960Z" fill="url(#g)" />
      <g transform="translate(1720 800)"><rect x={-16} y={-120} width={32} height={140} fill="#7a4e33" />{[[0, -210, 110], [-80, -160, 74], [84, -170, 80]].map(([x, y, r], i) => <circle key={i} cx={x + 4 * wave(t, 2, i * 0.3)} cy={y} r={r} fill={['#3f9d4a', '#55b257', '#348a42'][i]} />)}</g>
      {FW.map(([x, y, s, p, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${7 * wave(t, 2, p)}) scale(${s})`}><path d="M0 0V-46" stroke="#2f7d35" strokeWidth={5} />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={12 * Math.cos(k * 1.256)} cy={-52 + 12 * Math.sin(k * 1.256)} r={9} fill={['#ff6f7d', '#ffd23f', '#ffffff', '#b06ae8'][c]} />)}<circle cy={-52} r={7} fill="#f59a1c" /></g>)}
      {SN.map(([x, p, s, k, o], i) => { const v = fr(p + t * k); return <circle key={i} cx={Math.min(900, x + 30 * Math.sin(TAU * (v + o)))} cy={-20 + 1100 * v} r={s} fill="#fff" opacity={0.85} />; })}
      {/* tembok + tangga */}
      <rect x={890} y={250} width={150} height={800} fill="url(#w)" />{Array.from({length: 13}, (_, i) => <g key={i}><path d={`M890 ${310 + i * 60}H1040`} stroke="#6f655f" strokeOpacity={0.5} strokeWidth={4} /><path d={`M${i % 2 ? 940 : 990} ${250 + i * 60}v60`} stroke="#6f655f" strokeOpacity={0.5} strokeWidth={4} /></g>)}<rect x={876} y={228} width={178} height={34} rx={4} fill="#e9dccb" /><path d="M876 228H960V216Q920 196 876 220Z" fill="#fff" /><path d="M900 1046Q960 1010 1040 1052V1080H880Z" fill="#8a9a8a" />
      <g stroke="#8a5a34" strokeLinecap="round"><path d="M540 1010L838 190M620 1030L912 210" stroke="#4a2f1a" strokeWidth={22} opacity={0.25} transform="translate(14 8)" /><path d="M540 1010L838 190M620 1030L912 210" strokeWidth={20} stroke="#a8703f" />{Array.from({length: 11}, (_, i) => { const v = 0.06 + i * 0.083; return <path key={i} d={`M${lerp(540, 838, v)} ${lerp(1010, 190, v)}L${lerp(620, 912, v)} ${lerp(1030, 210, v)}`} strokeWidth={15} stroke="#c98d55" />; })}</g>
      <g transform={`translate(${bx} ${by}) rotate(${7 * Math.sin(TAU * u * 4)})`} opacity={op}><path d={`M0 74Q${16 * wave(t, 4)} 120 0 168`} stroke="#5b4a44" strokeWidth={4} fill="none" /><path d="M0 -76C56 -76 76 -34 66 8C56 46 20 66 0 74C-20 66 -56 46 -66 8C-76 -34 -56 -76 0 -76Z" fill="url(#b)" /><path d="M-10 84L0 70L10 84Z" fill="#a8161c" /><ellipse cx={-26} cy={-34} rx={12} ry={20} fill="#fff" opacity={0.6} transform="rotate(25 -26 -34)" /></g>
    </Svg>
  );
};
