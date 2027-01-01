import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** kura-kura cip menarik diri dan keluar dari cangkerang | kepala masuk keluar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const N = (n: number) => Array.from({length: n}, (_, i) => i);

const S0: React.FC = () => {
  const t = useT();
const P = 15, q = Math.floor(t * 120) / 120, px = (x: number, y: number, w: number, h: number, c: string, k: string | number) => <rect key={k} x={Math.round(x) * P} y={Math.round(y) * P} width={w * P + 0.5} height={h * P + 0.5} fill={c} />, hide = trap(q, 0.34, 0.4, 0.62, 0.7), wk = hide < 0.05 ? 1 : 0, st = Math.floor(mod(q * 20) * 2) * wk, TX = 44, TY = 40, hx = Math.round(-13 * hide), lg = Math.round(4 * hide), tide = Math.round(3 * wave(q, 2)), bl = mod(q * 5) > 0.92, SK = ['#5fb5e8', '#7cc6ee', '#9ad6f2', '#bce6f5', '#dcf3f5'];
return <g shapeRendering="crispEdges">
  {SK.map((c, i) => px(0, i * 8, 128, 8, c, `s${i}`))}{N(28).map((i) => px(i * 5 + (Math.floor(i / 14) * 2), 8 + (i % 4) * 8 - 1, 2, 1, SK[Math.min(4, i % 4)], `d${i}`))}{[[98, 9, 10], [97, 10, 12], [96, 11, 14], [96, 20, 14], [97, 21, 12], [98, 22, 10]].map(([x, y, w], i) => px(x, y, w, 1, '#fff2a8', `u${i}`))}{px(96, 12, 14, 8, '#fff2a8', 'u')}
  {N(3).map((i) => { const x = mod(i * 50 + 150 * q, 150) - 20, y = 6 + i * 6; return <g key={i}>{px(x, y + 2, 18, 3, '#fff', 0)}{px(x + 3, y, 10, 2, '#fff', 1)}{px(x + 2, y + 5, 14, 1, '#dff1f8', 2)}</g>; })}
  {px(0, 36, 128, 10, '#2f8fc9', 'o')}{N(20).map((i) => px(mod(i * 13 + 130 * q, 130) - 2, 37 + (i * 3) % 8, 4, 1, i % 2 ? '#7fd0ee' : '#1f78b5', `w${i}`))}{px(0, 45 + tide, 128, 5, '#8fe0ee', 'f')}{N(32).map((i) => px(i * 4, 47 + tide + (i % 2), 4, 2, '#fff', `g${i}`))}<rect y={(50 + tide) * P} width={W} height={H} fill="#d9b878" />{px(0, 54, 128, 20, '#f2d79a', 'b')}{N(46).map((i) => px((i * 37) % 128, 55 + (i * 7) % 17, 1 + (i % 2), 1, i % 3 ? '#d9b878' : '#fff0c4', `n${i}`))}
  {N(14).map((i) => px(112 + Math.round(Math.sin(i / 5) * 3), 54 - i * 2, 3, 2, i % 2 ? '#8a5a34' : '#a87044', `p${i}`))}{[[-1, 0], [1, 0], [-1, 1], [1, 1]].map(([d, l], k) => N(9).map((i) => px(114 + d * i * (l ? 1 : 2) + (wave(q, 2) > 0 ? (i > 5 ? 1 : 0) : 0), 27 + Math.round(i * i * (l ? 0.16 : 0.1)) - (l ? 0 : 2), 2, 2, k % 2 ? '#3fae5a' : '#2f8f4a', `l${k}${i}`)))}{px(112, 28, 2, 2, '#6b3f26', 'c1')}{px(115, 29, 2, 2, '#6b3f26', 'c2')}
  <ellipse cx={(TX + 15) * P} cy={(TY + 21.5) * P} rx={20 * P} ry={1.3 * P} fill="#c9a460" />{px(TX - 4 + lg, TY + 14, 4, 2, '#5fc46a', 'tl')}{[[2, 0], [22, 1]].map(([x, k]) => <g key={k}>{px(TX + x + (st ? 1 : 0) + (k ? -lg : lg), TY + 15, 5, 6 - lg, '#3f9a52', 0)}{px(TX + x + 4 - (st ? 2 : 0) + (k ? -lg : lg) * 0.5, TY + 15, 5, 6 - lg, '#5fc46a', 1)}{px(TX + x + 4 - (st ? 2 : 0) + (k ? -lg : lg) * 0.5, TY + 20 - lg, 5, 1, '#3f9a52', 2)}</g>)}
  {hide < 0.96 && <g>{px(TX + 29 + hx, TY + 8, 6, 5, '#5fc46a', 0)}{px(TX + 32 + hx, TY + 3, 10, 9, '#5fc46a', 1)}{px(TX + 33 + hx, TY + 2, 8, 1, '#7fd98a', 2)}{px(TX + 42 + hx, TY + 6, 1, 4, '#5fc46a', 3)}{px(TX + 38 + hx, TY + (bl ? 6 : 5), 2, bl ? 1 : 3, '#17324a', 4)}{px(TX + 37 + hx, TY + 10, 5, 1, '#3f9a52', 5)}{px(TX + 34 + hx, TY + 7, 2, 1, '#ff9a8a', 6)}</g>}
  {[[8, 0, 14], [5, 1, 20], [3, 2, 24], [2, 3, 26], [1, 4, 28], [0, 5, 30], [0, 6, 30], [-1, 7, 32], [-1, 8, 32], [-1, 9, 32], [-1, 10, 32], [-2, 11, 34], [-2, 12, 34]].map(([x, y, w], i) => px(TX + x, TY + y, w, 1, i < 2 ? '#3f8f6a' : i > 10 ? '#1f5a45' : '#2c7558', `h${i}`))}{px(TX - 3, TY + 13, 36, 2, '#f2c45a', 'rim')}{px(TX - 3, TY + 15, 36, 1, '#c9922e', 'rm2')}{px(TX + 9, TY + 3, 12, 8, '#17324a', 'ch')}{px(TX + 11, TY + 5, 8, 4, hide > 0.5 ? '#ff8f5a' : '#5ff0c8', 'cc')}{px(TX + 12, TY + 5, 2, 1, '#fff', 'cg')}{N(3).map((i) => <g key={i}>{px(TX + 6 - (i % 2), TY + 4 + i * 2, 3 + (i % 2), 1, '#f2c45a', 0)}{px(TX + 21, TY + 4 + i * 2, 3 + (i % 2) * 2, 1, '#f2c45a', 1)}</g>)}{[0, 1].map((i) => <g key={i}>{px(TX + 12 + i * 5, TY + 1, 1, 2, '#f2c45a', 0)}</g>)}
  {hide > 0.9 && N(3).map((i) => { const z = mod(q * 8 + i / 3); return <g key={i} opacity={z < 0.8 ? 1 : 0}>{px(TX + 15 - 20 - z * 6 - i, TY - 2 - i * 2 + 8 - z * 6, 1, 2, '#fff', 0)}{px(TX + 15 + 20 + z * 6 + i, TY - 2 - i * 2 + 8 - z * 6, 1, 2, '#fff', 1)}</g>; })}{[[12, 62], [88, 65], [24, 68]].map(([x, y], i) => <g key={i}>{px(x, y, 5, 2, ['#ff9a8a', '#fff', '#c9a8f0'][i], 0)}{px(x + 1, y - 1, 3, 1, ['#ffc0b4', '#f2e6d8', '#e0ccf7'][i], 1)}{px(x + 2, y, 1, 2, '#d98a7a', 2)}</g>)}
</g>;
};

export const Z0790TurtleShield: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
