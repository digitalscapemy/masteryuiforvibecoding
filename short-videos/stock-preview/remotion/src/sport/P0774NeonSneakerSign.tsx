import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, mix, seq, Sv} from './P0601StartCorral';

const r = mulberry32(1091), BK = seq(23 * 21, () => [r(), r()]);
const SHOE = ['M-250 60C-262 0 -254 -60 -236 -104C-214 -122 -176 -118 -150 -94C-126 -76 -96 -84 -70 -110C-52 -128 -24 -130 -4 -112C44 -62 110 -14 190 4C236 14 262 36 262 74', 'M-256 80H268Q276 118 236 122H-232Q-266 118 -256 80Z', 'M-60 -84L-14 -50M-24 -106L24 -70M8 -80L60 -46M44 -54L98 -22', 'M-180 40L-140 -20L-104 30L-66 -30L-30 24'];
/** Papan neon kasut larian tiga kedudukan menyala bergilir di dinding bata. */
export const P0774NeonSneakerSign: React.FC = () => {
  const t = useT(), st = Math.floor(t * 18) % 3, lc = fr(t * 18), on = (k: number) => (k === st ? Math.min(1, lc * 7) : k === (st + 2) % 3 ? Math.max(0, 1 - lc * 5) : 0), hum = 0.96 + 0.04 * wave(t, 40);
  const tube = (d: string, c: string, o: number, w = 11, key?: React.Key) => <g key={key} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#0c0a14" strokeWidth={w * 0.9} transform="translate(9 13)" opacity={0.45} /><path d={d} stroke={mix(c, '#1a1626', 0.72)} strokeWidth={w} opacity={0.9} />{o > 0.01 && <g opacity={o * hum}><path d={d} stroke={c} strokeWidth={w * 6} opacity={0.07} /><path d={d} stroke={c} strokeWidth={w * 3.6} opacity={0.13} /><path d={d} stroke={c} strokeWidth={w * 1.9} opacity={0.35} /><path d={d} stroke={mix(c, '#ffffff', 0.25)} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.42} opacity={0.95} /></g>}</g>;
  const POS = [[1080, 470, -17], [1210, 560, 0], [1340, 480, 15]];
  return (
    <Sv bg="#1b1420">
      <defs><G id="p" r s={[[0, '#ff3fa0', 0.55], [0.5, '#ff3fa0', 0.16], [1, '#ff3fa0', 0]]} /><G id="bl" r s={[[0, '#3fc8ff', 0.5], [0.5, '#3fc8ff', 0.14], [1, '#3fc8ff', 0]]} /><G id="v" r a={[0.62, 0.45, 0.8]} s={[[0, '#000', 0], [0.6, '#0a0612', 0.3], [1, '#05030a', 0.8]]} /></defs>
      {BK.map(([a, b], i) => { const x = i % 23, y = Math.floor(i / 23), X = x * 96 - (y % 2 ? 48 : 0) - 40, Y = y * 52; return <g key={i}><rect x={X + 3} y={Y + 3} width={90} height={46} rx={4} fill={mix('#5a2f3a', a > 0.5 ? '#7a4450' : '#3a1f2c', Math.abs(a - 0.5) * 1.5)} /><rect x={X + 3} y={Y + 3} width={90} height={5} rx={2} fill="#a06a74" opacity={0.18 + b * 0.16} />{b > 0.72 && <path d={`M${X + 18} ${Y + 32}h${20 + a * 30}`} stroke="#2a1520" strokeWidth={4} opacity={0.5} strokeLinecap="round" />}</g>; })}
      <circle cx={POS[st][0]} cy={POS[st][1]} r={620} fill="url(#p)" opacity={0.9 * Math.min(1, lc * 7)} /><circle cx={POS[(st + 2) % 3][0]} cy={POS[(st + 2) % 3][1]} r={620} fill="url(#p)" opacity={0.9 * Math.max(0, 1 - lc * 5)} /><ellipse cx={1210} cy={800} rx={800} ry={300} fill="url(#bl)" />
      <rect width={W} height={H} fill="url(#v)" />
      {/* rangka & kabel */}<path d="M1210 0V120M760 0Q770 60 800 130M1640 0Q1640 70 1610 130" stroke="#0c0a14" strokeWidth={9} fill="none" />
      {tube('M800 130H1620Q1700 130 1700 210V830Q1700 910 1620 910H800Q720 910 720 830V210Q720 130 800 130Z', '#3fc8ff', 1, 12)}
      {[0, 1, 2].map((k) => { const [x, y, a] = POS[k]; return <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>{SHOE.map((d, i) => tube(d, i === 3 ? '#ffe25a' : i === 1 ? '#3fc8ff' : '#ff3fa0', on(k), i > 1 ? 8 : 11, i))}</g>; })}
      {/* garis laju bergilir + landasan */}
      {seq(3, (i) => tube(`M${790 + i * 16} ${400 + i * 66}H${930 - i * 20}`, '#ff3fa0', 0.25 + 0.75 * Math.max(0, wave(t, 6, -i * 0.16)), 9, `s${i}`))}{seq(8, (i) => tube(`M${812 + i * 104} 800h54`, '#3fc8ff', fr(i / 8 + t * 6) > 0.5 ? 1 : 0.12, 11, `r${i}`))}
      {seq(3, (i) => tube(`M${1500 + i * 56} 250l30 30l-30 30`, '#ffe25a', Math.floor(t * 18) % 3 === i ? 1 : 0.1, 9, `a${i}`))}
      {[[760, 170], [1660, 170], [760, 870], [1660, 870]].map(([x, y], i) => <g key={i}><rect x={x - 11} y={y - 11} width={22} height={22} rx={5} fill="#2a2636" /><circle cx={x} cy={y} r={5} fill="#8f8aa0" /></g>)}{fr(TAU) < 0 ? <path d="M0 0" /> : null}
    </Sv>
  );
};
