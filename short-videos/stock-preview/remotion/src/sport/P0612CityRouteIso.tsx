import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {Box, fr, G, iso, mix, pl, seq, Sv} from './P0601StartCorral';

const p = iso(1060, 96, 46), r = mulberry32(33), N = 5, CELL = 4;
type B = {x: number; y: number; w: number; d: number; h: number; c: string; k: number};
const BL: B[] = [];
for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { if ((i === 2 && j === 2) || (i === 4 && j === 0)) continue; const c = ['#ffffff', '#f4f1ea', '#ffe3a1', '#cfe6f5', '#ffffff'][Math.floor(r() * 5)]; if (r() > 0.45) BL.push({x: i * CELL + 0.75, y: j * CELL + 0.75, w: 2.5, d: 2.5, h: 1.2 + r() * 2.6, c, k: r()}); else { BL.push({x: i * CELL + 0.75, y: j * CELL + 0.75, w: 1.15, d: 2.5, h: 0.9 + r() * 2.6, c, k: r()}); BL.push({x: i * CELL + 2.1, y: j * CELL + 0.75, w: 1.15, d: 2.5, h: 0.8 + r() * 1.6, c: '#ffd98a', k: r()}); } }
BL.sort((a, b) => a.x + a.y - b.x - b.y);
const RT = [[0, 20], [0, 8], [8, 8], [8, 0], [16, 0], [16, 12], [20, 12], [20, 20], [12, 20], [12, 16], [4, 16], [4, 20], [0, 20]];
const SEG = RT.slice(1).map((b, i) => ({a: RT[i], b, l: Math.hypot(b[0] - RT[i][0], b[1] - RT[i][1])})), LEN = SEG.reduce((s, q) => s + q.l, 0);
const at = (u: number) => { let d = fr(u) * LEN; for (const q of SEG) { if (d <= q.l) return [q.a[0] + ((q.b[0] - q.a[0]) * d) / q.l, q.a[1] + ((q.b[1] - q.a[1]) * d) / q.l]; d -= q.l; } return RT[0]; };
/** Blok bandar mainan isometrik dengan jalur laluan biru mengalir. */
export const P0612CityRouteIso: React.FC = () => {
  const t = useT(), route = pl(RT.map(([x, y]) => p(x, y)), false);
  const tree = (x: number, y: number, k: number) => { const q = p(x, y), b = 1.6 * wave(t, 2, k); return <g key={`${x},${y}`}><ellipse cx={q[0] + 8} cy={q[1] + 3} rx={18} ry={8} fill="#7f95a8" opacity={0.35} /><path d={`M${q[0]} ${q[1]}v-16`} stroke="#9b7653" strokeWidth={5} /><circle cx={q[0] + b} cy={q[1] - 28} r={17} fill="#5cb98a" /><circle cx={q[0] - 5 + b} cy={q[1] - 33} r={9} fill="#86d6a8" /></g>; };
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#e7f2fa'], [1, '#bcd6e8']]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      <path d={pl([p(-1.4, -1.4, -1.2), p(21.4, -1.4, -1.2), p(21.4, 21.4, -1.2), p(-1.4, 21.4, -1.2)])} fill="#7d9cb5" opacity={0.35} transform="translate(0 46)" />
      <Box p={p} a={[-1.2, -1.2, -0.9]} s={[22.4, 22.4, 0.9]} c={['#dbe3ea', '#a9bccb', '#c2d0dc']} />
      {seq(N, (i) => seq(N, (j) => <Box key={`${i}${j}`} p={p} a={[i * CELL + 0.45, j * CELL + 0.45, 0]} s={[3.1, 3.1, 0.12]} c={[i === 2 && j === 2 ? '#8fd7a8' : i === 4 && j === 0 ? '#8fd7a8' : '#f3f6f8', '#b9c8d4', '#cfdae3']} />))}
      <path d={route} stroke="#1c62c8" strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={route} stroke="#3f92ff" strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={route} stroke="#fff" strokeWidth={5} fill="none" strokeDasharray="22 26" strokeDashoffset={-48 * 20 * t} strokeLinejoin="round" />
      {seq(6, (i) => { const a = at(t + i / 6), q = p(a[0], a[1], 0.5); return <g key={i}><circle cx={q[0]} cy={q[1]} r={17} fill="#ffc42e" /><circle cx={q[0] - 5} cy={q[1] - 6} r={6} fill="#fff3c2" /></g>; })}
      {/* padang + kolam */}
      <path d={pl(seq(24, (i) => p(10 - 0.1 + Math.cos(i / 24 * 6.283) * 1.0, 10 + Math.sin(i / 24 * 6.283) * 0.8, 0.14)))} fill="#5cc3ea" />{seq(2, (i) => { const u = fr(t * 2 + i / 2); return <path key={i} d={pl(seq(24, (k) => p(9.9 + Math.cos(k / 24 * 6.283) * 0.9 * u, 10 + Math.sin(k / 24 * 6.283) * 0.7 * u, 0.15)))} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - u} />; })}
      {[[8.8, 8.8], [11.2, 8.9], [8.8, 11.2], [11.2, 11.2], [16.9, 1], [18.8, 1.1], [17, 3], [19, 3]].map(([x, y], i) => tree(x, y, i * 0.17))}
      {BL.map((b, i) => { const h = b.h * (1 + 0.035 * wave(t, 2, b.k)); return <g key={i}><path d={pl([p(b.x + b.w, b.y + b.d), p(b.x + b.w + h * 0.5, b.y + b.d), p(b.x + b.w + h * 0.5, b.y), p(b.x + b.w, b.y)])} fill="#6d8aa3" opacity={0.22} /><Box p={p} a={[b.x, b.y, 0.12]} s={[b.w, b.d, h]} c={[mix(b.c, '#ffffff', 0.4), mix(b.c, '#5f86a8', 0.42), mix(b.c, '#5f86a8', 0.2)]} />
        {seq(Math.floor(h / 0.55), (k) => <path key={k} d={pl([p(b.x + 0.2, b.y + b.d, 0.45 + k * 0.55), p(b.x + b.w - 0.2, b.y + b.d, 0.45 + k * 0.55), p(b.x + b.w - 0.2, b.y + b.d, 0.68 + k * 0.55), p(b.x + 0.2, b.y + b.d, 0.68 + k * 0.55)])} fill={fr(b.k * 7 + k * 0.37 + Math.floor(1) * 0) > 0.5 ? '#3f6f9c' : '#ffd267'} opacity={0.75} />)}</g>; })}
      {/* gerbang mula */}
      {(() => { const a = p(-0.5, 20.3), b = p(-0.5, 20.3, 2.3), c = p(1.3, 20.3, 2.3), d = p(1.3, 20.3), e = p(-0.5, 20.3, 1.6), f = p(1.3, 20.3, 1.6); return <g><path d={pl([a, b, c, d], false)} stroke="#e3473a" strokeWidth={10} fill="none" strokeLinejoin="round" /><path d={pl([b, c, f, e])} fill="#ff6b55" />{seq(4, (i) => <path key={i} d={pl([p(-0.5 + i * 0.45, 20.3, 1.6), p(-0.275 + i * 0.45, 20.3, 1.6), p(-0.275 + i * 0.45, 20.3, 1.85), p(-0.5 + i * 0.45, 20.3, 1.85)])} fill="#fff" />)}</g>; })()}
    </Sv>
  );
};
