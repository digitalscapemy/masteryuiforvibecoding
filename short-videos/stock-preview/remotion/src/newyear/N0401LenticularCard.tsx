import React from 'react';
import {TAU, useT} from '../lib';
import {ez, fr, LG, RG, row, Svg} from './N0401Kit';

/** Kad lentikular: 72 kanta menegak; lebar jalur imej B setiap kanta ikut sudut condong, gelombang dari kiri ke kanan. */
const N = 72, X0 = 300, CW = 1320, Y0 = 300, CH = 560;
export const N0401LenticularCard: React.FC = () => {
  const t = fr(useT() + 0.5), tilt = Math.sin(TAU * t);
  const u = (i: number) => { const k = (i / N) * 0.13; return ez(t, 0.1 + k, 0.24 + k) * (1 - ez(t, 0.8 + k, 0.94 + k)); };
  const A = row('R', '2027', 960, 400, 200, 360, 76), B = row('R', '2028', 960, 400, 200, 360, 76);
  const tf = `translate(960 580) rotate(${-3 + tilt * 1.5}) skewX(${tilt * 4}) scale(${1 - 0.04 * Math.abs(tilt)} 1) translate(-960 -580)`;
  const star = (cx: number, cy: number, n: number, r: number, c: string, w: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU + 0.2; return <path key={i} d={`M${cx + r * 0.35 * Math.cos(a)} ${cy + r * 0.35 * Math.sin(a)}L${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`} stroke={c} strokeWidth={w} strokeLinecap="round" />; });
  return (
    <Svg bg="#eceaf1">
      <defs>
        <RG i="bg" s={['#ffffff', '#f0eef5@0.5', '#d3cfdd']} c={[0.45, 0.3, 0.9]} />
        <LG i="a" s={['#0bb7d6', '#0a6fb8']} v={[0, 0, 1, 1]} /><LG i="b" s={['#ff4fa0', '#d3156f@0.6', '#8d1467']} v={[0, 0, 1, 1]} />
        <LG i="sh" s={['#ffffff/0', '#ffffff/0.55@0.5', '#ffffff/0']} v={[0, 0, 1, 0]} />
        <pattern id="lens" width={CW / N} height="20" x={X0} patternUnits="userSpaceOnUse"><rect width={4} height="20" fill="#fff" opacity="0.34" /><rect x={CW / N - 4.5} width={4.5} height="20" fill="#14041f" opacity="0.3" /></pattern>
        <RG i="soft" s={['#2b1738/0.5', '#2b1738/0.22@0.6', '#2b1738/0']} />
        <clipPath id="card"><rect x={X0} y={Y0} width={CW} height={CH} rx={34} /></clipPath>
        <clipPath id="st">{Array.from({length: N}, (_, i) => <rect key={i} x={X0 + (i * CW) / N} y={Y0} width={Math.max(0.01, (u(i) * CW) / N + (u(i) > 0.999 ? 0.4 : 0))} height={CH} />)}</clipPath>
      </defs>
      <rect width={1920} height={1080} fill="url(#bg)" />
      <ellipse cx={980 + tilt * 30} cy={900} rx={820} ry={95} fill="url(#soft)" />
      <g transform={tf}>
        <rect x={X0 + 10} y={Y0 + 14} width={CW} height={CH} rx={34} fill="#4a2b57" opacity={0.55} />
        <g clipPath="url(#card)">
          <rect x={X0} y={Y0} width={CW} height={CH} fill="url(#a)" />
          {star(430, 420, 14, 190, '#ffffff55', 9)}{star(1500, 760, 12, 170, '#ffffff44', 9)}
          {A.map((g) => <g key={g.i} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={g.d} stroke="#053a68" strokeWidth={66} transform="translate(9 11)" /><path d={g.d} stroke="#e9fbff" strokeWidth={60} /></g>)}
          <g clipPath="url(#st)">
            <rect x={X0} y={Y0} width={CW} height={CH} fill="url(#b)" />
            {star(430, 420, 20, 300, '#ffe36a', 11)}{star(1500, 720, 22, 320, '#7ef0ff', 10)}{star(980, 330, 16, 220, '#ffffff', 7)}
            {B.map((g) => <g key={g.i} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={g.d} stroke="#4d0641" strokeWidth={70} transform="translate(9 12)" /><path d={g.d} stroke="#fff6c9" strokeWidth={62} /><path d={g.d} stroke="#ffd23f" strokeWidth={26} /></g>)}
          </g>
          <rect x={X0} y={Y0} width={CW} height={CH} fill="url(#lens)" />
          <rect x={X0 - 400 + (CW + 500) * (0.5 + 0.5 * Math.sin(TAU * (t + 0.1)))} y={Y0} width={360} height={CH} fill="url(#sh)" opacity={0.8} />
        </g>
        <rect x={X0} y={Y0} width={CW} height={CH} rx={34} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={5} />
      </g>
    </Svg>
  );
};
