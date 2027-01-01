// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** rak mini rumah atas meja | lampu kelip, tumbuhan dan cawan wap | sudut rumah | depan | cat air gradien | hangat, hijau | kanan */
export const U0507HomelabShelf: React.FC = () => {
  const t = useT();
  const lf = (x, y, r, l, c, p) => <path key={`${x}${r}`} d={`M0 0C${-l * 0.28} ${-l * 0.3} ${-l * 0.2} ${-l * 0.8} 0 ${-l}C${l * 0.2} ${-l * 0.8} ${l * 0.28} ${-l * 0.3} 0 0Z`} fill={c} transform={`translate(${x} ${y}) rotate(${r + 2.5 * wave(t, 1, p)})`} />;
  return (
    <AbsoluteFill style={{background: '#f1dcc0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wl" d c="#f9ead2,#eccfa9,#d9b184" /><RG id="lg" c="#fff0b8dd,#ffe09a66,#ffe09a00" /><LG id="dk" c="#a8683d,#7c4727" /><LG id="rk" h c="#4b5160,#353a47" /><LG id="sh" h c="#5b3b2200,#5b3b2244" /><pattern id="wc" width="380" height="380" patternUnits="userSpaceOnUse"><circle cx="100" cy="90" r="110" fill="#fff" opacity=".12" /><circle cx="290" cy="270" r="120" fill="#b0703c" opacity=".06" /></pattern></defs>
        <rect width={W} height={H} fill="url(#wl)" /><rect width={W} height={H} fill="url(#wc)" /><circle cx={300} cy={330} r={620} fill="url(#lg)" opacity={0.85 + 0.06 * wave(t, 2)} />
        <rect y={850} width={W} height={230} fill="url(#dk)" /><rect y={850} width={W} height={16} fill="#c98a58" />{A(5, (i) => <path key={i} d={`M0 ${900 + i * 40}Q600 ${890 + i * 42} 1200 ${902 + i * 40}T1920 ${896 + i * 41}`} stroke="#5f3319" strokeWidth={4} opacity={0.35} fill="none" />)}
        <g><path d="M300 840V470" stroke="#3a3f4c" strokeWidth={14} /><ellipse cx={300} cy={850} rx={90} ry={16} fill="#3a3f4c" /><path d="M190 480L240 310H360L410 480Z" fill="#f2b454" /><path d="M190 480L240 310H290L270 480Z" fill="#ffd98a" /><ellipse cx={300} cy={480} rx={110} ry={14} fill="#fff3cf" /></g>
        <g transform="translate(480 300)"><rect x={10} y={20} width={480} height={548} rx={22} fill="#5b3b22" opacity={0.25} /><rect width={480} height={550} rx={22} fill="url(#rk)" /><rect x={28} y={26} width={424} height={498} rx={10} fill="#22262f" />
          <g transform="translate(40 40)"><rect width={400} height={74} rx={10} fill="#dfe3e8" />{A(12, (i) => <g key={i}><rect x={18 + i * 25} y={34} width={19} height={18} rx={3} fill="#4b5160" /><rect x={20 + i * 25} y={22} width={6} height={6} fill={wave(t, 4 + (i % 4) * 2, i * 0.41) > 0 ? '#3fdc8f' : '#8f98a5'} /></g>)}<rect x={336} y={28} width={44} height={22} rx={6} fill="#f2b454" /></g>
          {A(6, (i) => <path key={i} d={`M${70 + i * 50} 112Q${76 + i * 46} ${150 + (i % 3) * 8} ${80 + i * 44} 172`} stroke={['#f2803c', '#4b9fd8', '#f2c94c'][i % 3]} strokeWidth={9} fill="none" strokeLinecap="round" />)}
          <g transform="translate(40 168)"><rect width={400} height={110} rx={10} fill="#3d4453" />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={16 + i * 74} y={14} width={64} height={82} rx={8} fill="#59617390" stroke="#747e92" strokeWidth={3} /><rect x={26 + i * 74} y={26} width={44} height={8} rx={4} fill="#22262f" /><circle cx={28 + i * 74} cy={82} r={5} fill="#5fb8ff" opacity={0.5 + 0.5 * wave(t, 5 + i, i * 0.27)} /></g>)}<circle cx={352} cy={55} r={24} fill="#22262f" /><circle cx={352} cy={55} r={15} fill="none" stroke="#3fdc8f" strokeWidth={5} opacity={0.7 + 0.3 * wave(t, 1)} /></g>
          <g transform="translate(40 292)"><rect width={400} height={92} rx={10} fill="#c9a77c" />{[0, 1, 2].map((i) => <g key={i}><rect x={18 + i * 126} y={16} width={108} height={60} rx={8} fill="#2f6b57" />{A(4, (j) => <rect key={j} x={28 + i * 126 + j * 15} y={26} width={10} height={18} fill="#1a3d31" />)}<circle cx={110 + i * 126} cy={62} r={5} fill="#ff7b5a" opacity={wave(t, 7, i / 3) > 0 ? 1 : 0.3} /></g>)}</g>
          <g transform="translate(40 398)"><rect width={400} height={112} rx={10} fill="#3d4453" />{[0, 1].map((i) => <g key={i} transform={`translate(${74 + i * 116} 56)`}><circle r={44} fill="#22262f" /><g transform={`rotate(${360 * t * 9})`}>{A(7, (j) => <path key={j} d="M0 0Q22 -12 30 -30Q8 -36 0 0Z" fill="#8f98a5" transform={`rotate(${j * 51.43})`} />)}</g><circle r={10} fill="#59617c" /></g>)}{A(5, (i) => <rect key={i} x={262} y={20 + i * 16} width={118 * (0.35 + 0.6 * Math.abs(wave(t, 1 + (i % 2), i * 0.2)))} height={9} rx={4} fill={['#3fdc8f', '#5fb8ff', '#f2c94c', '#ff7b5a', '#b08cff'][i]} />)}</g></g>
        <g>{[-52, -26, 0, 26, 50].map((r, i) => lf(560 + i * 8, 300, r, 130 + (i % 2) * 40, i % 2 ? '#5f9a6a' : '#86b87a', i / 5))}<path d="M510 300H640L626 300H524Z" fill="#c9653f" /></g>
        <g transform="translate(1100 850)"><path d="M-70 -120H70V-30Q70 0 40 0H-40Q-70 0 -70 -30Z" fill="#fff6e6" /><path d="M70 -100Q116 -98 112 -60Q108 -28 68 -34" stroke="#fff6e6" strokeWidth={16} fill="none" /><path d="M-70 -84H70V-62H-70Z" fill="#d9704a" />{[0, 1, 2].map((i) => <path key={i} d={'M' + A(12, (k) => `${-34 + i * 34 + 11 * Math.sin(k * 0.65 - TAU * t * 2 + i)} ${-136 - k * 11}`).join('L')} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.45} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
