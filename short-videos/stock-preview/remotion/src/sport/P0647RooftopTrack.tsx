import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {Box, fr, G, iso, mix, pl, seq, Sv} from './P0601StartCorral';

const p = iso(1040, 130, 50), r = mulberry32(271);
const ov = (u: number, d: number, z = 0) => { const L = 7, R = 3.3 + d, c = [7, 6.4], per = 2 * L + TAU * 3.3; let q = fr(u) * per; if (q < L) return p(c[0] - L / 2 + q, c[1] - R, z); q -= L; if (q < Math.PI * 3.3) { const a = -Math.PI / 2 + q / 3.3; return p(c[0] + L / 2 + Math.cos(a) * R, c[1] + Math.sin(a) * R, z); } q -= Math.PI * 3.3; if (q < L) return p(c[0] + L / 2 - q, c[1] + R, z); q -= L; const a = Math.PI / 2 + q / 3.3; return p(c[0] - L / 2 + Math.cos(a) * R, c[1] + Math.sin(a) * R, z); };
const ring = (d: number) => pl(seq(90, (i) => ov(i / 90, d)));
const TW = [[-9, -4, 4, 4, 3], [-9, 3, 4, 4, -2], [-8.5, 10, 4, 5, -5], [-3, -7, 5, 4, 4.4], [4, -8, 4, 4, 1.6], [10, -7, 5, 4, 3.6], [17, -5, 4, 5, -1.5], [18, 3, 4, 5, -6], [18, 11, 4, 5, -7.5], [-5, 17, 5, 4, -9], [3, 18, 5, 4, -10], [11, 18, 5, 4, -11]].map(([x, y, w, d, h]) => ({x, y, w, d, h, s: r()})).sort((a, b) => a.x + a.y - b.x - b.y);
/** Balapan di bumbung pencakar langit, isometrik waktu senja. */
export const P0647RooftopTrack: React.FC = () => {
  const t = useT();
  const Tower = ({x, y, w, d, h, s}: {x: number; y: number; w: number; d: number; h: number; s: number}) => { const b = -24, c = mix('#4b4f92', '#8a5c9c', s); return <g><Box p={p} a={[x, y, b]} s={[w, d, h - b]} c={[mix(c, '#ffc9b0', 0.35), mix(c, '#1c1c4a', 0.4), mix(c, '#1c1c4a', 0.1)]} />{seq(14, (k) => { const z = h - 1 - k * 1.25; return <g key={k}>{seq(3, (j) => { const on = fr(s * 7 + k * 0.37 + j * 0.61) > 0.4, o = on ? 0.75 + 0.25 * wave(t, 1 + ((k + j) % 3), s + k * 0.2) : 0.16; return <g key={j}><path d={pl([p(x + 0.4 + (j * (w - 0.5)) / 3, y + d, z), p(x + 0.4 + (j * (w - 0.5)) / 3 + 0.8, y + d, z), p(x + 1.2 + (j * (w - 0.5)) / 3, y + d, z - 0.7), p(x + 0.4 + (j * (w - 0.5)) / 3, y + d, z - 0.7)])} fill="#ffd58a" opacity={o * 0.9} /><path d={pl([p(x + w, y + 0.4 + (j * (d - 0.5)) / 3, z), p(x + w, y + 1.2 + (j * (d - 0.5)) / 3, z), p(x + w, y + 1.2 + (j * (d - 0.5)) / 3, z - 0.7), p(x + w, y + 0.4 + (j * (d - 0.5)) / 3, z - 0.7)])} fill="#ffe3b0" opacity={on ? 0.9 - o * 0.3 : 0.16} /></g>; })}</g>; })}{s > 0.55 && <path d={pl([p(x + w / 2, y + d / 2, h), p(x + w / 2, y + d / 2, h + 2.4)], false)} stroke="#d9c4e6" strokeWidth={5} />}{s > 0.55 && <circle cx={p(x + w / 2, y + d / 2, h + 2.4)[0]} cy={p(x + w / 2, y + d / 2, h + 2.4)[1]} r={8} fill="#ff5a5a" opacity={0.5 + 0.5 * wave(t, 3, s)} />}</g>; };
  return (
    <Sv>
      <defs><G id="b" s={[[0, '#3d4a9c'], [0.5, '#a5689f'], [1, '#f0927a']]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {TW.filter((q) => q.x + q.y < 15).map((q, i) => <Tower key={i} {...q} />)}
      <Box p={p} a={[-1, 0.2, -26]} s={[16.2, 12.6, 25.6]} c={['#6c71b8', '#34366f', '#4a4c8c']} />
      {seq(11, (k) => seq(8, (j) => { const on = fr(k * 0.43 + j * 0.71) > 0.35; return <g key={`${k}${j}`}><path d={pl([p(-0.4 + j * 2, 12.8, -1.8 - k * 1.4), p(1.1 + j * 2, 12.8, -1.8 - k * 1.4), p(1.1 + j * 2, 12.8, -2.6 - k * 1.4), p(-0.4 + j * 2, 12.8, -2.6 - k * 1.4)])} fill="#ffd58a" opacity={on ? 0.65 + 0.3 * wave(t, 1 + (j % 3), k * 0.3) : 0.12} />{j < 6 && <path d={pl([p(15.2, 0.8 + j * 2, -1.8 - k * 1.4), p(15.2, 2.3 + j * 2, -1.8 - k * 1.4), p(15.2, 2.3 + j * 2, -2.6 - k * 1.4), p(15.2, 0.8 + j * 2, -2.6 - k * 1.4)])} fill="#ffe3b0" opacity={on ? 0.8 : 0.14} />}</g>; }))}
      <Box p={p} a={[-1.2, 0, -0.5]} s={[16.6, 13, 0.5]} c={['#dfe3f4', '#8d90c0', '#b0b3da']} />
      <path d={pl([p(-0.9, 0.3), p(15.1, 0.3), p(15.1, 12.7), p(-0.9, 12.7)])} fill="#5f9d7c" />
      <path d={ring(1.9) + ring(-1.2)} fillRule="evenodd" fill="#d8583f" />{seq(5, (i) => <path key={i} d={ring(-1.2 + i * 0.775)} fill="none" stroke="#fff" strokeWidth={4} />)}
      <path d={ring(-1.35)} fill="#77b78f" />{[0, 1, 2, 3].map((i) => { const q = p(4.6 + i * 1.6, 6.4); return <g key={i}><ellipse cx={q[0] + 8} cy={q[1] + 4} rx={26} ry={13} fill="#2b5a48" opacity={0.35} /><circle cx={q[0] + 2 * wave(t, 2, i * 0.2)} cy={q[1] - 22} r={25} fill="#3f8a63" /><circle cx={q[0] - 7 + 2 * wave(t, 2, i * 0.2)} cy={q[1] - 30} r={13} fill="#6cb98a" /></g>; })}
      {seq(4, (l) => seq(16, (k) => { const u = fr(t + l * 0.21) - k * 0.011, d = -0.81 + l * 0.775, a = ov(u, d - 0.3, 0.02), b = ov(u, d + 0.3, 0.02), c = ov(u - 0.0125, d + 0.3, 0.02), e = ov(u - 0.0125, d - 0.3, 0.02); return <path key={`${l}${k}`} d={pl([a, b, c, e])} fill="#fff3b8" opacity={(1 - k / 16) * 0.95} />; }))}
      {/* pagar kaca + lampu sudut */}
      <path d={pl([p(-1.1, 12.9), p(15.3, 12.9), p(15.3, 12.9, 0.9), p(-1.1, 12.9, 0.9)])} fill="#dff0ff" opacity={0.25} /><path d={pl([p(15.3, 0.1), p(15.3, 12.9), p(15.3, 12.9, 0.9), p(15.3, 0.1, 0.9)])} fill="#dff0ff" opacity={0.3} /><path d={pl([p(-1.1, 12.9, 0.9), p(15.3, 12.9, 0.9), p(15.3, 0.1, 0.9)], false)} stroke="#fff" strokeWidth={4} fill="none" />
      {[[-0.8, 0.4], [14.9, 0.4], [-0.8, 12.5], [14.9, 12.5]].map(([x, y], i) => { const a = p(x, y), b = p(x, y, 2.4); return <g key={i}><path d={`M${a[0]} ${a[1]}V${b[1]}`} stroke="#e9ecff" strokeWidth={7} /><circle cx={b[0]} cy={b[1]} r={46} fill="#fff1c4" opacity={0.25 + 0.06 * wave(t, 2, i / 4)} /><circle cx={b[0]} cy={b[1]} r={13} fill="#fffbe8" /></g>; })}
      {TW.filter((q) => q.x + q.y >= 15).map((q, i) => <Tower key={i} {...q} />)}
      {seq(3, (i) => <ellipse key={i} cx={fr(t + i / 3) * 2700 - 390} cy={1010 - i * 30} rx={380} ry={46} fill="#ffd9c8" opacity={0.28} />)}
    </Sv>
  );
};
