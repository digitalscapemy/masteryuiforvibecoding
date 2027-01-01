import React from 'react';
import {TAU, useT} from '../lib';
import {clamp, fr, G, pl, seq, Sv} from './P0601StartCorral';

/** Terowong chevron arah larian kuning-hitam melaju ke depan. */
export const P0761ChevronTunnel: React.FC = () => {
  const t = useT(), N = 11, VX = 960 + 70 * Math.sin(TAU * t), VY = 540 + 36 * Math.sin(TAU * 2 * t);
  const P = (x: number, y: number, z: number) => { const s = 0.05 * Math.pow(44, z), m = clamp(s, 0, 1); return [VX + (960 - VX) * m + x * 960 * s, VY + (540 - VY) * m + y * 540 * s]; };
  const WL = [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]], D = 1.25 / N;
  return (
    <Sv bg="#ffc91a">
      <defs>{WL.map(([a, b, c, d], k) => <G key={k} id={`w${k}`} a={k === 0 ? [0, 0, 0, 1] : k === 1 ? [1, 0, 0, 0] : k === 2 ? [0, 1, 0, 0] : [0, 0, 1, 0]} s={[[0, k % 2 ? '#ffb80a' : '#ffd23c'], [1, k % 2 ? '#e89a00' : '#ffb50a']]} />)}<G id="gl" r s={[[0, '#fffbe6'], [0.4, '#fff0b0', 0.9], [1, '#ffe27a', 0]]} /></defs>
      {WL.map(([a, b, c, d], k) => <path key={k} d={pl([P(a, b, 1.2), P(c, d, 1.2), P(c, d, -0.3), P(a, b, -0.3)])} fill={`url(#w${k})`} />)}
      {seq(N + 5, (i) => (i - 2 + fr(t * 6)) / N).map((z, i) => WL.map(([a, b, c, d], k) => { const mx = (a + c) / 2, my = (b + d) / 2, e = z + 0.52 / N; return <path key={`${i}${k}`} d={pl([P(a, b, z), P(mx, my, z + D), P(c, d, z), P(c, d, e), P(mx, my, e + D), P(a, b, e)])} fill={k % 2 ? '#16130f' : '#231d15'} />; }))}
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y], i) => <path key={i} d={pl([P(x, y, 1.2), P(x, y, 0)], false)} stroke="#ffe98a" strokeWidth={5} opacity={0.8} />)}
      <ellipse cx={VX} cy={VY} rx={210} ry={130} fill="url(#gl)" />
    </Sv>
  );
};
