import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {G, mix, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(4), BK = seq(46, () => ({x: r() * W, y: 60 + r() * 470, s: 18 + r() * 52, c: ['#ffd98a', '#ffb36b', '#9fe0c9', '#fff1c9', '#ff9d8a'][Math.floor(r() * 5)], p: r()}));
/** Makro pita penamat satin merah beralun di hadapan balapan kabur. */
export const P0603FinishTape: React.FC = () => {
  const t = useT(), N = 110, sag = (u: number) => 42 * Math.sin(Math.PI * u);
  const y = (u: number) => 660 + sag(u) + Math.sin(Math.PI * u) * (34 * Math.sin(TAU * (1.6 * u - 2 * t)) + 13 * Math.sin(TAU * (3.7 * u - 3 * t + 0.2)));
  const tw = (u: number) => Math.sin(TAU * (1.6 * u - 2 * t) + 0.9) * 0.55 + 0.45 * Math.sin(TAU * (3.7 * u - 3 * t));
  return (
    <Sv>
      <defs><G id="b" s={[[0, '#173f3c'], [0.5, '#4f8a63'], [0.58, '#c0603f'], [1, '#7c2f25']]} /><G id="v" r s={[[0.4, '#000', 0], [1, '#06110f', 0.6]]} a={[0.5, 0.5, 0.75]} /><G id="post" a={[0, 0, 1, 0]} s={[[0, '#8d99a3'], [0.3, '#fff'], [0.7, '#c3ccd3'], [1, '#6f7b85']]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {BK.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.s} fill={b.c} opacity={0.12 + 0.12 * (1 + wave(t, 1 + (i % 3), b.p))} />)}
      {seq(8, (i) => <path key={i} d={pl([[960 + (i - 3.5) * 120, 600], [960 + (i - 3.5) * 120 + 8, 600], [960 + (i - 3.5) * 620 + 60, 1080], [960 + (i - 3.5) * 620, 1080]])} fill="#ffe9dc" opacity={0.28} />)}
      <rect width={W} height={H} fill="url(#v)" />
      {seq(N, (i) => {
        const a = i / N, b = (i + 1.15) / N, x0 = 130 + a * 1660, x1 = 130 + b * 1660, s = tw((a + b) / 2), h = 96 + 10 * s, sh = (s + 1) / 2;
        const col = s > 0.55 ? mix('#f2413a', '#ffb3a0', (s - 0.55) * 2) : mix('#6e0d1a', '#f2413a', sh * 1.25);
        return <g key={i}><path d={pl([[x0, y(a) - h / 2], [x1, y(b) - h / 2], [x1, y(b) + h / 2], [x0, y(a) + h / 2]])} fill={col} />
          {[-0.4, 0.4].map((e) => <path key={e} d={pl([[x0, y(a) + h * e - 4], [x1, y(b) + h * e - 4], [x1, y(b) + h * e + 4], [x0, y(a) + h * e + 4]])} fill={mix('#a06a1d', '#ffe9a6', sh)} />)}</g>;
      })}
      {[100, 1790].map((x, i) => <g key={i}><rect x={x} y={330} width={46} height={760} fill="url(#post)" /><circle cx={x + 23} cy={326} r={36} fill="#e5b64a" /><circle cx={x + 13} cy={314} r={12} fill="#fff3c4" /><rect x={x - 7} y={596} width={60} height={128} rx={10} fill="#26343b" /><rect x={x - 1} y={606} width={10} height={108} rx={5} fill="#5b6c74" /></g>)}
    </Sv>
  );
};
