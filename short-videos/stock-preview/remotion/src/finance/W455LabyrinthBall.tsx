import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Labirin kayu isometrik: bola merah menggelek melalui laluan ke pusat dan kembali; dulang condong ikut gerakan. */
const M = ['###############', '#...#.....#...#', '#.#.#.###.#.#.#', '#.#...#.#...#.#', '#.#####.#####.#', '#.....#.....#.#', '#####.#.###.#.#', '#...#...#...#.#', '#.#.#####.###.#', '#.#.....#.....#', '#.#####.#####.#', '#.#...#.....#.#', '#.#.#.#####.#.#', '#...#.........#', '###############'];
const N = 15;
const PATH = (() => { const s = [1, 1], g = [7, 7], key = (a: number[]) => a[0] + ',' + a[1], prev: Record<string, number[] | null> = {[key(s)]: null}, q = [s]; let far = s; const tgt: number[] = g; while (q.length) { const c = q.shift()!; far = c; if (c[0] === tgt[0] && c[1] === tgt[1]) break; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = [c[0] + dx, c[1] + dy]; if (M[n[1]][n[0]] === '.' && !(key(n) in prev)) { prev[key(n)] = c; q.push(n); } } } const o: number[][] = []; let c: number[] | null = far; while (c) { o.unshift(c); c = prev[key(c)]; } return o; })();
const LEN = PATH.length - 1;
export const W455LabyrinthBall: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(6.2832 * t), s = u * LEN, i = Math.min(LEN - 1, Math.floor(s)), f = s - i, e = f, bx = PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * e, by = PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * e;
  // arah purata untuk kecondongan
  const look = (d: number) => { const q = Math.min(LEN, Math.max(0, s + d)), k = Math.min(LEN - 1, Math.floor(q)), g = q - k; return [PATH[k][0] + (PATH[k + 1][0] - PATH[k][0]) * g, PATH[k][1] + (PATH[k + 1][1] - PATH[k][1]) * g]; };
  const dir = Math.sin(6.2832 * t), a = look(-1.6), b = look(1.6), tx = (b[0] - a[0]) * 0.02 * dir, ty = (b[1] - a[1]) * 0.02 * dir;
  const UX = 48, UY = 27, OX = 840, OY = 180;
  const P = (x: number, y: number, z = 0) => { const X = x - N / 2, Y = y - N / 2, zz = z + (X * tx + Y * ty) * -40; return `${(OX + (X - Y) * UX).toFixed(1)} ${(OY + 420 + (X + Y) * UY - zz).toFixed(1)}`; };
  const pl = (...p: string[]) => 'M' + p.join('L') + 'Z';
  const WH = 27, items: {k: number; el: React.ReactNode}[] = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (M[y][x] === '#') { const lt = (x * 7 + y * 3) % 3; const nb = (dx: number, dy: number) => M[y + dy]?.[x + dx] === '#'; items.push({k: x + y, el: <g key={`${x}_${y}`}>{!nb(0, 1) && <path d={pl(P(x, y + 1, 0), P(x + 1, y + 1, 0), P(x + 1, y + 1, WH), P(x, y + 1, WH))} fill="#b9793f" />}{!nb(1, 0) && <path d={pl(P(x + 1, y, 0), P(x + 1, y + 1, 0), P(x + 1, y + 1, WH), P(x + 1, y, WH))} fill="#8a5229" />}<path d={pl(P(x, y, WH), P(x + 1, y, WH), P(x + 1, y + 1, WH), P(x, y + 1, WH))} fill={['#eec48c', '#e8bb80', '#f2cc98'][lt]} stroke={['#eec48c', '#e8bb80', '#f2cc98'][lt]} strokeWidth={1.2} /></g>}); }
  const [cx, cy] = P(bx + 0.5, by + 0.5, 16).split(' ').map(Number), roll = s * 115;
  items.push({k: bx + by + 0.35, el: <g key="ball"><ellipse cx={cx + 10} cy={cy + 17} rx={22} ry={10} fill="#4a2a12" opacity={0.5} /><circle cx={cx} cy={cy} r={27} fill="url(#bl)" /><g transform={`translate(${cx} ${cy}) rotate(${roll})`} opacity={0.35}><path d="M-27 0A27 11 0 0 0 27 0" stroke="#fff" strokeWidth={3} fill="none" /></g><circle cx={cx - 7} cy={cy - 9} r={7} fill="#fff" opacity={0.9} /></g>});
  items.sort((p, q) => p.k - q.k);
  const trail = Array.from({length: 26}, (_, k) => { const q = look(-(k + 1) * 0.32 * Math.sign(dir || 1)); return P(q[0] + 0.5, q[1] + 0.5, 1); });
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.42" cy="0.45" r="0.85"><stop offset="0" stopColor="#7fae9f" /><stop offset="1" stopColor="#2f5f58" /></radialGradient><radialGradient id="bl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ff9a84" /><stop offset="0.5" stopColor="#dd3427" /><stop offset="1" stopColor="#7d100f" /></radialGradient><radialGradient id="sh"><stop offset="0.3" stopColor="#0c2622" stopOpacity="0.65" /><stop offset="1" stopColor="#0c2622" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={OX + 60} cy={OY + 520} rx={860} ry={440} fill="url(#sh)" />
      {[[1660, 260, 90], [1760, 820, 130], [1500, 960, 60]].map(([x, y, r], k) => <g key={k} opacity={0.5}><circle cx={x} cy={y} r={r + 5 * wave(t, 1, k * 0.3)} fill="none" stroke="#a9d1c4" strokeWidth={6} /><circle cx={x} cy={y} r={r * 0.55 + 5 * wave(t, 1, k * 0.3 + 0.2)} fill="none" stroke="#a9d1c4" strokeWidth={4} /></g>)}
      <path d={pl(P(-0.7, N + 0.7, 0), P(N + 0.7, N + 0.7, 0), P(N + 0.7, N + 0.7, -54), P(-0.7, N + 0.7, -54))} fill="#8a5229" /><path d={pl(P(N + 0.7, -0.7, 0), P(N + 0.7, N + 0.7, 0), P(N + 0.7, N + 0.7, -54), P(N + 0.7, -0.7, -54))} fill="#5e3519" /><path d={pl(P(-0.7, -0.7), P(N + 0.7, -0.7), P(N + 0.7, N + 0.7), P(-0.7, N + 0.7))} fill="#c98a4e" /><path d={pl(P(0, 0), P(N, 0), P(N, N), P(0, N))} fill="#7a4822" />
      {Array.from({length: 14}, (_, k) => <path key={k} d={`M${P(0.2, k + 1)}L${P(N - 0.2, k + 1.2)}`} stroke="#92592e" strokeWidth={3} opacity={0.6} />)}
      <path d={'M' + PATH.map((p) => P(p[0] + 0.5, p[1] + 0.5, 1)).join('L')} stroke="#f2cc98" strokeWidth={5} strokeDasharray="3 15" strokeLinecap="round" fill="none" opacity={0.6} />{trail.map((p, k) => <circle key={k} cx={+p.split(' ')[0]} cy={+p.split(' ')[1]} r={9 - k * 0.32} fill="#ff6a50" opacity={0.42 * (1 - k / 26) * Math.min(1, Math.abs(dir) * 2)} />)}
      {(() => { const [gx, gy] = P(7.5, 7.5, 1).split(' ').map(Number); return <g>{[0, 1].map((k) => { const v = (t * 3 + k / 2) % 1; return <ellipse key={k} cx={gx} cy={gy} rx={12 + 26 * v} ry={(12 + 26 * v) * 0.56} fill="none" stroke="#ffe08a" strokeWidth={5 * (1 - v)} />; })}<ellipse cx={gx} cy={gy} rx={16} ry={9} fill="#ffd15c" /></g>; })()}
      {items.map((q) => q.el)}
    </svg></AbsoluteFill>
  );
};
