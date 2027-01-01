import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';
import {mod, rnd, arr, rally, swing, Svg} from './bm';

const P16 = (rows: string[], pal: Record<string, string>, x: number, y: number, k: string, f = false) => rows.flatMap((r, j) => r.split('').map((c, i) => (c === '.' ? null : <rect key={`${k}${i},${j}`} x={(x + (f ? r.length - 1 - i : i)) * 15} y={(y + j) * 15} width={15.4} height={15.4} fill={pal[c]} />)));
const RK = ['..aaaa..', '.awbwba.', 'abwbwbwa', 'awbwbwba', 'abwbwbwa', 'awbwbwba', '.awbwba.', '..aaaa..', '...cc...', '...cc...', '...cc...', '...cc...', '...dd...', '...dd...', '...dd...', '...dd...'], RT = ['..........aaaa..', '.........awbwba.', '........abwbwbwa', '........awbwbwba', '........abwbwbwa', '.........wbwba..', '........caaaa...', '.......cc.......', '......cc........', '.....cc.........', '....cc..........', '..dcc...........', '.ddd............', 'ddd.............', 'dd..............'], SHR = ['wwww....', 'wgwwwr..', 'wwgwwrcc', 'wgwwwrcc', 'wwww.r..'];
export const P0555PixelCourtRally: React.FC = () => {
  const t = useT(), tk = Math.floor(mod(t) * 100) / 100, n = 4, s = rally(tk, n, 24, 101, 37, 24, 0.13), a = swing(tk, n, 0), b = swing(tk, n, 1), st = Math.floor(mod(t) * 20);
  const pa = {a: '#ff4f5e', w: '#f4f7e8', b: '#8fa59a', c: '#dfe6d5', d: '#ffb52e'}, pb = {...pa, a: '#3fb8ff', d: '#ff7ad9'};
  const R = (x: number, y: number, w: number, h: number, c: string, k: string | number) => <rect key={k} x={x * 15} y={y * 15} width={w * 15} height={h * 15} fill={c} />;
  return (
    <AbsoluteFill><Svg bg="#0d1b1e">
      <g shapeRendering="crispEdges">{R(0, 0, 128, 72, '#10242b', 'bg')}{arr(5, (j) => arr(33, (i) => { const q = rnd(i * 7 + j * 90), on = (Math.floor(st / 2) + i + j) % 4 === 0; return R(i * 4 - 1 + (j % 2) * 2, 15 + j * 4 - (on ? 1 : 0), 3, 3, ['#1f4a4f', '#2a5f5a', '#245058', '#37706a'][Math.floor(q() * 4)], `${i}-${j}`); }))}
        {R(0, 36, 128, 3, '#f0c93c', 'rail')}{R(0, 39, 128, 33, '#1f8f5a', 'fl')}{arr(16, (i) => R(i * 8, 39, 4, 33, '#23995f', `s${i}`))}{R(6, 62, 116, 1, '#f4f7e8', 'l1')}{R(6, 68, 116, 1, '#f4f7e8', 'l2')}{R(20, 42, 1, 27, '#f4f7e8', 'l3')}{R(107, 42, 1, 27, '#f4f7e8', 'l4')}{R(20, 42, 88, 1, '#f4f7e8', 'l5')}
        {R(63, 33, 2, 33, '#ffb52e', 'p')}{R(60, 32, 8, 2, '#f4f7e8', 'tp')}{arr(6, (j) => arr(4, (i) => R(60 + i * 2 + (j % 2), 35 + j * 2, 1, 1, '#bcd6c8', `n${i}${j}`)))}
        {P16(a > 0.35 ? RT : RK, pa, a > 0.35 ? 15 : 13, a > 0.35 ? 40 : 38 - (a < -0.4 ? 2 : 0), 'a')}{P16(b > 0.35 ? RT : RK, pb, b > 0.35 ? 97 : 107, b > 0.35 ? 40 : 38 - (b < -0.4 ? 2 : 0), 'b', true)}
        {P16(SHR, {w: '#ffffff', g: '#a9bdb5', r: '#ff4f5e', c: '#ffe6b5'}, Math.round(s.x) - 4, Math.round(s.y) - 4, 's', s.side === 1)}{R(Math.round(s.x) - 2, 65, 5, 1, '#15683f', 'sh')}
        {arr(11, (i) => R(8 + i * 4, 5, 3, 3, i < (st % 20) / 2 ? '#ff4f5e' : '#2a3f42', `h${i}`))}{arr(11, (i) => R(77 + i * 4, 5, 3, 3, i < ((st + 9) % 20) / 2 ? '#3fb8ff' : '#2a3f42', `k${i}`))}{R(61, 4, 2, 2, '#ffb52e', 'c1')}{R(61, 8, 2, 2, '#ffb52e', 'c2')}</g>
      <path d={arr(72, (i) => `M0 ${i * 15 + 0.5}H${W}`).join('') + arr(128, (i) => `M${i * 15 + 0.5} 0V${H}`).join('')} stroke="#000" strokeWidth={1.6} opacity={0.13} />
    </Svg></AbsoluteFill>
  );
};
