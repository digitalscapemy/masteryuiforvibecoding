import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {cl, dig, ez, fr, LG, RG, row, Svg} from './N0401Kit';

/** Belon foil: lapisan stroke bertingkat = isipadu; 3, 2, 1 mengembang dan kempis bergilir, kemudian empat belon 2028. */
const CF = (() => { const r = mulberry32(5); return Array.from({length: 60}, () => [r(), r(), r(), 1 + Math.floor(r() * 2), r()]); })();
export const N0467FoilCountdown: React.FC = () => {
  const t = fr(useT() + 0.7);
  const bal = (d: string, x: number, y: number, w: number, a: number, rot: number, k: string, pal: string[]) => a > 0.01 && <g key={k} transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.35 + 0.65 * a} ${0.2 + 0.8 * a})`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#a85a50" strokeOpacity={0.25} strokeWidth={w * a} transform="translate(26 40)" />{[[1, pal[0]], [0.86, pal[1]], [0.66, pal[2]], [0.42, pal[3]]].map(([q, c], i) => <path key={i} d={d} stroke={c as string} strokeWidth={w * (q as number) * (0.3 + 0.7 * a)} transform={`translate(${-i * w * 0.035} ${-i * w * 0.05})`} />)}<path d={d} stroke="#fff" strokeWidth={w * 0.09} transform={`translate(${-w * 0.2} ${-w * 0.24})`} opacity={0.85} strokeDasharray={`${w * 1.1} ${w * 0.7} ${w * 0.3} ${w * 1.6}`} strokeDashoffset={w * 7.4 * t} />{a < 0.95 && <path d={d} stroke={pal[0]} strokeWidth={5} strokeDasharray="4 30" opacity={1 - a} />}</g>;
  const RG1 = ['#b5533f', '#e08c74', '#f4b8a2', '#ffdccc'], GD = ['#a8701c', '#dba544', '#f4d084', '#fff0c4'];
  const big = (c: string, i: number) => { const s = i * 0.14, a = ez(t, s, s + 0.045) * (1 - ez(t, s + 0.11, s + 0.145)), wob = 1 + 0.06 * Math.sin((t - s) * 90) * Math.exp(-(t - s) * 26); return bal(dig('R', c, -130, -190, 260, 380), 960, 500 + 10 * wave(t, 3), 128, cl(a * wob), 3 * wave(t, 2), c + i, i % 2 ? GD : RG1); };
  return (
    <Svg bg="#fbd9cb">
      <defs><RG i="bg" s={['#fff1e9', '#fbd8c9@0.55', '#eeae9b']} c={[0.45, 0.4, 0.8]} /><RG i="sh" s={['#a85a50/0.4', '#a85a50/0']} /><LG i="fl" s={['#f6c6b5', '#e59f8c']} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" /><path d="M0 860Q960 820 1920 860V1080H0Z" fill="url(#fl)" />
      {CF.map(([a, b, c, k, e], i) => { const u = fr(b + t * k), on = ez(t, 0.44, 0.5) * (1 - ez(t, 0.92, 0.99)); return <rect key={i} x={-9} y={-6} width={18} height={12} rx={3} transform={`translate(${a * 1920 + 50 * Math.sin(TAU * (u + c))} ${1120 * u - 20}) rotate(${360 * (u * 2 + e)}) scale(1 ${Math.cos(TAU * (3 * u + c)).toFixed(2)})`} fill={['#dba544', '#e08c74', '#fff', '#c97a66'][i % 4]} opacity={on} />; })}
      {big('3', 0)}{big('2', 1)}{big('1', 2)}
      {row('R', '2028', 960, -150, 200, 300, 168).map((g) => { const s = 0.43 + g.i * 0.03, a = ez(t, s, s + 0.06) * (1 - ez(t, 0.93 + g.i * 0.012, 0.965 + g.i * 0.012)); return bal(dig('R', '2028'[g.i], -100, -150, 200, 300), g.x + 100, 480 + 16 * wave(t, 2, g.i * 0.22), 104, a, 3.5 * wave(t, 1, g.i * 0.27), `y${g.i}`, g.i % 2 ? GD : RG1); })}
      <ellipse cx={960} cy={930} rx={t > 0.43 && t < 0.97 ? 760 : 260} ry={34} fill="url(#sh)" />
    </Svg>
  );
};
