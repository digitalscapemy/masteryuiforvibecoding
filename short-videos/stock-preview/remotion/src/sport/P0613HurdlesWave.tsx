import React from 'react';
import {useT} from '../lib';
import {ease, fr, G, iso, pl, seq, Sv} from './P0601StartCorral';

const p = iso(930, 330, 74);
/** sudut pagar: 0 tegak, 1 rebah ke +x */
const Hurdle: React.FC<{x: number; y: number; k: number; c: string}> = ({x, y, k, c}) => {
  const a = k * 1.5, Q = (v: number, z: number) => p(x + Math.sin(a) * z, y + v, Math.cos(a) * z + 0.02), w = 1.5, h = 1.12;
  const bar = (z0: number, z1: number, v0: number, v1: number) => pl([Q(v0, z0), Q(v1, z0), Q(v1, z1), Q(v0, z1)]);
  return (
    <g>
      <path d={pl([p(x, y), p(x, y + w), p(x + 0.5 + Math.sin(a) * h, y + w), p(x + 0.5 + Math.sin(a) * h, y)])} fill="#3c8f86" opacity={0.16} />
      {[0, w].map((v) => <path key={v} d={pl([p(x, y + v), p(x - 0.75, y + v)], false)} stroke="#5b6b86" strokeWidth={10} strokeLinecap="round" />)}
      {[0.04, w - 0.04].map((v) => <path key={v} d={pl([Q(v, 0), Q(v, h)], false)} stroke="#73839d" strokeWidth={10} strokeLinecap="round" />)}
      <path d={bar(h - 0.3, h, -0.05, w + 0.05)} fill="#fff" stroke="#e4e9f0" strokeWidth={2} />
      {seq(5, (i) => i % 2 === 0 && <path key={i} d={bar(h - 0.3, h, -0.05 + i * 0.32, 0.27 + i * 0.32)} fill={c} />)}
      <path d={bar(h - 0.03, h + 0.02, -0.05, w + 0.05)} fill="#2e3a52" opacity={0.5} />
    </g>
  );
};
/** Barisan pagar lompat rebah dan bangun bergelombang. */
export const P0613HurdlesWave: React.FC = () => {
  const t = useT() + 0.3, up = (d: number) => { const u = fr(t * 2 - d); return u < 0.16 ? ease(u / 0.16) : u < 0.5 ? 1 : 1 - ease((u - 0.5) / 0.22) + (u > 0.62 ? 0.09 * Math.sin((u - 0.62) * 50) * Math.exp(-(u - 0.62) * 22) : 0); };
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#d9f4ea'], [1, '#a9dfd2']]} /></defs>
      <rect width={1920} height={1080} fill="url(#b)" />
      <path d={pl([p(-14, -4.6), p(18, -4.6), p(18, 6.6), p(-14, 6.6)])} fill="#f5a9b8" />
      <path d={pl([p(-14, 6.6), p(18, 6.6), p(18, 6.6, -0.5), p(-14, 6.6, -0.5)])} fill="#cf7f93" />
      {seq(6, (i) => <path key={i} d={pl([p(-14, -4.6 + i * 2.24), p(18, -4.6 + i * 2.24), p(18, -4.52 + i * 2.24), p(-14, -4.52 + i * 2.24)])} fill="#fff" />)}
      {seq(5, (l) => seq(7, (i) => { const q = p(-10 + i * 4.2 + 1.9, -4.6 + l * 2.24 + 1.12); return <path key={`${l}${i}`} d={`M${q[0] - 20} ${q[1] - 18}l34 16l-34 2Z`} fill="#fff" opacity={0.28} />; }))}
      {seq(9, (d) => d).flatMap((i) => seq(5, (l) => ({i, l}))).sort((a, b) => a.i * 2.1 + a.l * 2.24 - b.i * 2.1 - b.l * 2.24).map(({i, l}) => <Hurdle key={`${i}${l}`} x={-9 + i * 2.7} y={-4.23 + l * 2.24} k={up(i * 0.085 + l * 0.05)} c={['#ff6f7d', '#ffb447', '#4fb8b0', '#7a86e0', '#ff6f7d'][l]} />)}
    </Sv>
  );
};
