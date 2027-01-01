import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, arr, pts, Shuttle, Grain, Svg, LG} from './bm';

export const P0445LineJudgeCorner: React.FC = () => {
  const t = useT(), a = TAU * (0.11 + 0.055 * wave(t, 1)), L = 430 + 120 * wave(t, 1, 0.25), sx = Math.cos(a) * L, sy = Math.sin(a) * L * 0.75;
  const X = 1230, Y = 440, sh = (x: number, y: number, h: number) => [x + sx * h, y + sy * h];
  const seat = [[X - 130, Y - 120], [X + 130, Y - 120], [X + 130, Y + 120], [X - 130, Y + 120]], back = [[X - 130, Y - 140], [X + 130, Y - 140]];
  const poly = (p: number[][], f: string) => <path d={pts(p)} fill={f} />, S = '#8f2f35';
  const hull = (q: number[][], h: number) => q.map((p) => sh(p[0], p[1], h));
  return (
    <AbsoluteFill><Svg bg="#ef6a5b">
      <defs><LG id="g" x2={1} y2={1} s={[[0, '#f57e6c'], [1, '#e0574c']]} /></defs><rect width={W} height={H} fill="url(#g)" />
      <path d="M0 700H1560V0H1620V760H0Z" fill="#fff4e4" /><path d="M0 560H1560V590H0ZM1390 0H1420V700H1390Z" fill="#fff4e4" opacity={0.96} />
      <g opacity={0.55}>{seat.map((p, i) => { const e = sh(p[0], p[1], 0.45), d = Math.atan2(sy, sx) + Math.PI / 2, w = 9; return <path key={i} d={pts([[p[0] + Math.cos(d) * w, p[1] + Math.sin(d) * w], [e[0] + Math.cos(d) * w, e[1] + Math.sin(d) * w], [e[0] - Math.cos(d) * w, e[1] - Math.sin(d) * w], [p[0] - Math.cos(d) * w, p[1] - Math.sin(d) * w]])} fill={S} />; })}
        {poly(hull(seat, 0.45), S)}{poly([...hull(back, 0.45), ...hull([back[1], back[0]], 1)], S)}</g>
      {seat.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={13} fill="#23324f" />)}
      <rect x={X - 140} y={Y - 130} width={280} height={260} rx={36} fill="#2c4470" /><rect x={X - 140} y={Y - 130} width={280} height={240} rx={36} fill="#3a5a94" /><path d={arr(5, (i) => `M${X - 100 + i * 50} ${Y - 70}V${Y + 76}`).join('')} stroke="#2c4470" strokeWidth={12} strokeLinecap="round" />
      <rect x={X - 146} y={Y - 172} width={292} height={52} rx={22} fill="#23375e" /><rect x={X - 146} y={Y - 172} width={292} height={22} rx={11} fill="#5f84c4" />
      {(() => { const u = mod(t * 2), y = Math.abs(Math.sin(u * TAU)) * 0; void y; const q = [1480, 850], e = [q[0] + sx * 0.28, q[1] + sy * 0.28]; return <g><g transform={`translate(${e[0]} ${e[1]})`} opacity={0.55}><Shuttle x={0} y={0} s={2.9} rot={-150} tilt={0.2} spin={0.3} pal={{v: S, v2: S, ln: S, cork: S, cork2: S, band: S, th: S}} /></g><Shuttle x={q[0]} y={q[1]} s={2.9} rot={-150} tilt={0.2} spin={0.3} pal={{v: '#fffaf2', v2: '#efd3c4', ln: '#dba595', band: '#3a5a94', th: '#fff'}} /></g>; })()}
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
