import React from 'react';
import {f1, H, mulberry32, Rg, Svg, times, upDown, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Lukisan rakyat atas hitam: dua ayam jantan bercermin, pokok bunga tumbuh dari pasu tengah lalu menguncup semula. */
const Fl: React.FC<{x: number; y: number; s: number; c: string; c2: string; k: number; a: number}> = ({x, y, s, c, c2, k, a}) => (k < 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${f1(s * k * 100) / 100}) rotate(${f1(a)})`}>{times(8, (i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -12C-22 -26 -22 -56 0 -66C22 -56 22 -26 0 -12Z" fill={i % 2 ? c : c2} />)}{times(8, (i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -24V-46" stroke="#fff7e2" strokeWidth={4} strokeLinecap="round" />)}<circle r={19} fill="#ffd23f" /><circle r={9} fill="#e8472b" /></g>);
const leaf = 'M0 0C-20 -16 -22 -48 0 -72C22 -48 20 -16 0 0Z';
const Rooster: React.FC<{t: number}> = ({t}) => {
  const n = 3 * wave(t, 2), T = ['#2f7fd1', '#e8472b', '#ffd23f', '#1fa36b', '#ff8fb0'];
  return (
    <g>
      {times(5, (i) => <g key={i} transform={`translate(-104 -6) rotate(${f1(-86 + i * 25 + (4 + i) * 0.9 * wave(t, 1, -i * 0.08))})`}><path d="M0 10C-26 -60 -18 -150 44 -214C58 -140 48 -60 26 6Z" fill={T[i]} /><path d="M8 -10C0 -70 10 -130 36 -172" stroke="#fff7e2" strokeWidth={5} strokeDasharray="2 13" strokeLinecap="round" fill="none" /></g>)}
      <path d="M-22 96L-28 176M34 96L36 176M-28 176h-26M-28 176h20M36 176h26M36 176h-20" stroke="#ffb02e" strokeWidth={12} strokeLinecap="round" />
      <path d="M-128 -20C-118 60 -56 118 20 112C92 106 128 44 122 -20C118 -70 122 -110 128 -140L64 -146C54 -84 10 -46 -44 -42C-84 -40 -112 -40 -128 -20Z" fill="#e8472b" />
      <path d="M-70 -14C-60 44 8 58 58 16C28 10 8 -18 -8 -34C-32 -34 -56 -28 -70 -14Z" fill="#2f7fd1" />{times(4, (i) => <path key={i} d={`M${-52 + i * 24} ${-8 + i * 2}q6 24 26 30`} stroke="#fff7e2" strokeWidth={6} strokeLinecap="round" fill="none" />)}
      {times(6, (i) => <path key={i} transform={`translate(${66 + (i % 3) * 22} ${-92 + Math.floor(i / 3) * 40})`} d="M-11 0Q0 26 11 0Z" fill="#ffd23f" />)}
      {times(5, (i) => <circle key={i} cx={-6 + i * 24} cy={84 - Math.abs(i - 2) * 6} r={7} fill="#ffd23f" />)}
      <g transform={`rotate(${f1(n)} 96 -140)`}><circle cx={96} cy={-164} r={40} fill="#e8472b" /><path d="M62 -188C50 -226 78 -236 84 -212C88 -246 114 -244 112 -214C126 -236 144 -220 130 -190Z" fill="#ffd23f" /><path d="M130 -176L176 -160L130 -146Z" fill="#ffb02e" /><path d="M116 -134C112 -104 138 -96 138 -124Z" fill="#ff8fb0" /><circle cx={106} cy={-170} r={10} fill="#fff7e2" /><circle cx={108} cy={-170} r={5} fill="#14110f" /></g>
    </g>
  );
};
export const K433FolkRoosters: React.FC = () => {
  const t = useT(), r = mulberry32(6), g = (d: number) => 0.12 + 0.88 * upDown((t + 0.4) % 1, 0.03 + d, 0.2 + d, 0.66 + d * 0.6, 0.86 + d * 0.6);
  const Side = () => (
    <g>
      <g transform="translate(-540 742) scale(1.2)"><Rooster t={t} /></g>
      <path d={`M0 640C-30 560 -110 540 ${-190} 470M0 700C-60 640 -130 650 -200 640M0 590C-10 500 -60 450 -96 372`} stroke="#1fa36b" strokeWidth={11} fill="none" strokeLinecap="round" />
      {[[-70, 548, -50, 0.1], [-128, 512, 20, 0.14], [-96, 648, -110, 0.12], [-150, 650, -20, 0.16], [-32, 470, -70, 0.18], [-64, 424, 30, 0.2]].map(([x, y, a, d], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${f1(a + 6 * wave(t, 1, i * 0.17))}) scale(${f1(g(d) * 100) / 100})`}><path d={leaf} fill={i % 2 ? '#7cc46a' : '#1fa36b'} /><path d="M0 -12V-54" stroke="#fff7e2" strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" /></g>)}
      <Fl x={-206} y={452} s={0.95} c="#2f7fd1" c2="#6db6f2" k={g(0.1)} a={20 * wave(t, 1)} /><Fl x={-222} y={640} s={0.72} c="#ff8fb0" c2="#e8472b" k={g(0.06)} a={-20 * wave(t, 1)} /><Fl x={-104} y={356} s={0.8} c="#ffb02e" c2="#ffd23f" k={g(0.14)} a={20 * wave(t, 1, 0.3)} />
      {times(9, (i) => <g key={i} transform={`translate(${-60 - i * 112} 960)`}><path d="M-44 0Q0 -58 44 0Z" fill={['#e8472b', '#2f7fd1', '#1fa36b'][i % 3]} /><circle cy={-14} r={7} fill="#fff7e2" /><circle cx={56} cy={-8} r={8} fill="#ffd23f" /></g>)}
    </g>
  );
  return (
    <Svg bg="#14110f">
      <defs><Rg id="bg" cx={0.5} cy={0.6} r={0.7} s={[[0, '#2c241f'], [1, '#0d0b0a']]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <path d={times(80, () => { const y = r() * H; return `M0 ${f1(y)}h${W}`; }).join('')} stroke="#fff" strokeOpacity={0.018} strokeWidth={3} />
      <rect y={960} width={W} height={12} fill="#ffd23f" /><rect y={972} width={W} height={108} fill="#1b3f33" />{times(33, (i) => <path key={i} d={`M${i * 60 - 20} 1052l20 -40l20 40z`} fill={i % 2 ? '#e8472b' : '#ffd23f'} />)}
      <g transform="translate(960 0)"><Side /><g transform="scale(-1 1)"><Side /></g>
        <path d="M0 860V330" stroke="#1fa36b" strokeWidth={15} strokeLinecap="round" /><Fl x={0} y={318} s={1.3} c="#e8472b" c2="#ff8fb0" k={g(0.18)} a={14 * wave(t, 1)} /><Fl x={0} y={560} s={0.7} c="#ffd23f" c2="#ffb02e" k={g(0.05)} a={-14 * wave(t, 1)} />
        <path d="M-74 846H74L52 960H-52Z" fill="#2f7fd1" /><rect x={-86} y={826} width={172} height={30} rx={10} fill="#ffd23f" />{times(5, (i) => <circle key={i} cx={-48 + i * 24} cy={902} r={8} fill="#fff7e2" />)}<path d="M-58 926Q0 948 58 926" stroke="#e8472b" strokeWidth={8} fill="none" />
      </g>
      <Vig o={0.4} />
    </Svg>
  );
};
