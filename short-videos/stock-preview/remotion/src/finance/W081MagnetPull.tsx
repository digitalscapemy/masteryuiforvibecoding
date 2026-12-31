import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pop-art: magnet ladam di kiri menyentak syiling dari timbunan di kanan; syiling melekat pada kutub kemudian timbunan bertambah lagi. */
const r = mulberry32(181), K = '#141414', MX = 430, MY = 500;
const PILE = [[1330, 930], [1430, 940], [1530, 930], [1630, 940], [1730, 930], [1380, 880], [1480, 886], [1580, 880], [1680, 888], [1430, 832], [1530, 830], [1630, 836], [1480, 786], [1580, 784], [1530, 740]];
const FLY = Array.from({length: 16}, (_, i) => ({p: i / 16, k: 1, s: PILE[(i * 7) % 15], q: i % 2 ? 1 : -1, w: (r() - 0.5) * 260, sp: r() * TAU, o: (r() - 0.5) * 90}));
const Coin: React.FC<{x: number; y: number; a: number; s?: number; sq?: number}> = ({x, y, a, s = 1, sq = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * sq})`}><circle r={54} cx={6} cy={8} fill={K} /><circle r={52} fill="#ffcf1f" stroke={K} strokeWidth={9} /><path d="M-34 38A52 52 0 0 0 50 -14L36 -8A40 40 0 0 1 -26 26Z" fill="#ff9d1f" /><circle r={31} fill="none" stroke={K} strokeWidth={6} /><path d="M0 -15L15 0L0 15L-15 0Z" fill={K} /><path d="M-36 -16A40 40 0 0 1 -14 -38" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" /></g>;
export const W081MagnetPull: React.FC = () => {
  const t = useT(), jig = 5 * wave(t, 16) + 4 * wave(t, 23), rot = 3 * wave(t, 2);
  const f = FLY.map((c, i) => { const u = (t * 2 + c.p) % 1, e = u < 0.18 ? 0 : ((u - 0.18) / 0.62), g = Math.min(1, e) ** 2.4, tx = MX + 250, ty = MY + c.q * 150 + c.o * 0.6, x = c.s[0] + (tx - c.s[0]) * g, y = c.s[1] + (ty - c.s[1]) * g - 210 * Math.sin(g * Math.PI) + c.w * Math.sin(g * Math.PI) * 0.4, out = u > 0.86 ? 1 - (u - 0.86) / 0.14 : 1, sh = u < 0.18 ? 6 * wave(t, 60, i / 7) * (u / 0.18) : 0; return {i, x: x + sh, y, s: Math.min(1, u * 14) * out, a: 420 * g + i * 30, e: g, v: g > 0.02 && g < 1}; });
  return (
    <AbsoluteFill style={{background: '#20b6e8'}}>
      <svg width={W} height={H}>
        <defs><pattern id="w81d" width={30} height={30} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={15} cy={15} r={7.5} fill="#0f8fc4" /></pattern><pattern id="w81r" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={9} cy={9} r={5.6} fill="#a80f1c" /></pattern></defs>
        {Array.from({length: 18}, (_, i) => { const a = ((i * 20 - t * 40) * Math.PI) / 180, b = a + 0.17; return <path key={i} d={`M${MX} ${MY}L${MX + 2400 * Math.cos(a)} ${MY + 2400 * Math.sin(a)}L${MX + 2400 * Math.cos(b)} ${MY + 2400 * Math.sin(b)}Z`} fill="#4fcdf5" />; })}
        <path d="M0 1080V760Q500 940 1000 830T1920 780V1080Z" fill="url(#w81d)" />
        {[0, 1, 2, 3].map((i) => { const u = 1 - ((t * 4 + i / 4) % 1), R = 150 + u * 720; return <g key={i} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={Math.sin((1 - u) * Math.PI) * 0.9}><path d={`M${MX + 200 + R * 0.75} ${MY - R * 0.55}Q${MX + 200 + R * 1.1} ${MY} ${MX + 200 + R * 0.75} ${MY + R * 0.55}`} strokeDasharray="60 26" /></g>; })}
        <path d="M1190 1000H1870" stroke={K} strokeWidth={16} strokeLinecap="round" /><path d="M1250 1030H1800M1330 1056H1700" stroke={K} strokeWidth={9} strokeLinecap="round" />
        {PILE.map((p, i) => <Coin key={i} x={p[0]} y={p[1] + 3 * wave(t, 8, i * 0.3)} a={((i * 53) % 60) - 30} sq={0.94} />)}
        {f.filter((c) => c.v).map((c) => { const n = 3; return <g key={'l' + c.i} stroke={K} strokeWidth={8} strokeLinecap="round">{Array.from({length: n}, (_, j) => <path key={j} d={`M${c.x + 74} ${c.y - 26 + j * 26}l${(60 + 90 * c.e) * (j === 1 ? 1.3 : 1)} ${10 + 26 * (1 - c.e)}`} />)}</g>; })}
        {f.map((c) => c.s > 0.02 && <Coin key={c.i} x={c.x} y={c.y} a={c.a} s={c.s} />)}
        <g transform={`translate(${MX + jig} ${MY}) rotate(${rot})`}>
          <path d="M230 -230H-10A230 230 0 0 0 -10 230H230V84H-10A84 84 0 0 1 -10 -84H230Z" fill={K} transform="translate(18 22)" /><path d="M230 -230H-10A230 230 0 0 0 -10 230H230V84H-10A84 84 0 0 1 -10 -84H230Z" fill="#ee1f2d" stroke={K} strokeWidth={15} strokeLinejoin="round" />
          <path d="M-236 40A230 230 0 0 0 -10 222H120V170H-10A170 170 0 0 1 -180 20Z" fill="url(#w81r)" /><path d="M120 -230H230V-84H120ZM120 84H230V230H120Z" fill="#f4f4f4" stroke={K} strokeWidth={15} strokeLinejoin="round" /><path d="M200 -222V-92M200 92V222" stroke="#b9c0c6" strokeWidth={26} /><path d="M-196 -70A200 200 0 0 1 -60 -192" stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" />
        </g>
        {[-1, 1].map((d) => [0, 1, 2].map((i) => { const k = 0.5 + 0.5 * wave(t, 12, i * 0.2); return <path key={`${d}${i}`} transform={`translate(${MX + 262} ${MY + d * 157 + (i - 1) * 50}) scale(${0.7 + 0.5 * k})`} d="M0 0L34 -14L26 2L62 -2L18 22L24 6Z" fill="#fff" stroke={K} strokeWidth={6} strokeLinejoin="round" />; }))}
      </svg>
    </AbsoluteFill>
  );
};
