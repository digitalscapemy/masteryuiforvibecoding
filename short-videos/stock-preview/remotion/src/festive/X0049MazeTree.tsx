import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const Q = 38, OX = 640, OY = 210, ROWS = [1, 2, 3, 4, 3, 4, 5, 6, 7, 5, 6, 7, 8, 9, 10, 1, 1];
const cw = ROWS.map((n) => n); const inM = (i: number, j: number) => j >= 0 && j < ROWS.length && i >= -cw[j] && i < cw[j];
const key = (i: number, j: number) => i * 100 + j;
const {open, path} = (() => { const r = mulberry32(99), open = new Set<string>(), seen = new Set<number>([key(0, 16)]), st = [[0, 16]], par = new Map<number, number[]>(); while (st.length) { const c = st[st.length - 1], n = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [c[0] + a, c[1] + b]).filter(([a, b]) => inM(a, b) && !seen.has(key(a, b))); if (!n.length) { st.pop(); continue; } const d = n[Math.floor(r() * n.length)]; seen.add(key(d[0], d[1])); par.set(key(d[0], d[1]), c); open.add([...c, ...d].join()); open.add([...d, ...c].join()); st.push(d); } const path = [[-1 + 1, 0]]; while (!(path[0][0] === 0 && path[0][1] === 16)) path.unshift(par.get(key(path[0][0], path[0][1]))!); return {open, path}; })();
const X = (i: number) => OX + i * Q + Q / 2, Y = (j: number) => OY + j * Q + Q / 2;
const WL = (() => { let d = ''; const e = (i: number, j: number, a: number, b: number) => inM(a, b) && open.has([i, j, a, b].join()); for (let j = 0; j < ROWS.length; j++) for (let i = -cw[j]; i < cw[j]; i++) { const x = OX + i * Q, y = OY + j * Q; if (!e(i, j, i, j - 1) && !(j === 0 && i === 0)) d += `M${x} ${y}h${Q}`; if (!e(i, j, i - 1, j)) d += `M${x} ${y}v${Q}`; if (!inM(i + 1, j)) d += `M${x + Q} ${y}v${Q}`; if (!inM(i, j + 1) && !(j === 16 && i === 0)) d += `M${x} ${y + Q}h${Q}`; } return d; })();
const PP = [[X(0), Y(17) + 10], ...path.map(([i, j]) => [X(i), Y(j)]), [X(0), OY - 40]], LEN = PP.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - PP[i][0], p[1] - PP[i][1]), 0);
const along = (u: number) => { let L = cl(u) * LEN; for (let i = 1; i < PP.length; i++) { const s = Math.hypot(PP[i][0] - PP[i - 1][0], PP[i][1] - PP[i - 1][1]); if (L <= s) return [PP[i - 1][0] + ((PP[i][0] - PP[i - 1][0]) * L) / s, PP[i - 1][1] + ((PP[i][1] - PP[i - 1][1]) * L) / s]; L -= s; } return PP[PP.length - 1]; };
export const X0049MazeTree: React.FC = () => {
  const t = useT();

  const u = mod(t + 0.55), a = cl((u - 0.04) / 0.7), b = ss(0.84, 0.97, u), p = along(a), hit = pulse(u, 0.77, 0.04), pd = poly(PP, false);
  return (
    <Svg bg="#0d3a2c">
      <defs><RG id="b" c={['#1f6b4e', '#124534 .55', '#07241b']} x={0.34} y={0.5} r={0.85} /><RG id="g" c={['#fff6cf 0 1', '#ffcf5a .25 .7', '#ffb83a 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(7).map((i) => <circle key={i} cx={OX} cy={540} r={440 + i * 170} fill="none" stroke="#8fd6b0" strokeWidth={2} strokeDasharray="4 22" opacity={0.16} transform={`rotate(${(i % 2 ? 1 : -1) * t * 360 / 12 * 0} ${OX} 540)`} strokeDashoffset={(i % 2 ? 1 : -1) * t * 26 * 6} />)}
      <path d={WL} stroke="#04140f" strokeWidth={9} strokeLinecap="round" opacity={0.5} transform="translate(5 8)" />
      <path d={pd} pathLength={1} fill="none" stroke="#ffcf5a" strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${Math.max(0, a - b)} 2`} strokeDashoffset={-b} opacity={0.2} /><path d={pd} pathLength={1} fill="none" stroke="#ffd978" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${Math.max(0, a - b)} 2`} strokeDashoffset={-b} opacity={a - b > 0.001 ? 1 : 0} />
      <path d={WL} stroke="#f3f0df" strokeWidth={6.5} strokeLinecap="round" />
      {[[-4, 14, '#e5484a'], [5, 13, '#5ab8e8'], [-7, 13, '#ffcf5a'], [2, 9, '#e5484a'], [-3, 8, '#5ab8e8'], [1, 4, '#ffcf5a'], [-2, 3, '#e5484a'], [8, 14, '#e5484a'], [-9, 14, '#5ab8e8'], [4, 11, '#ffcf5a']].map(([i, j, c], k) => <circle key={k} cx={X(+i)} cy={Y(+j)} r={9 + 2 * wave(t, 2, k * 0.13)} fill={c as string} />)}
      {a < 1 && a > 0 && <><circle cx={p[0]} cy={p[1]} r={64} fill="url(#g)" /><circle cx={p[0]} cy={p[1]} r={12} fill="#fffbe8" /></>}
      <circle cx={OX + Q / 2} cy={130} r={110 + 140 * hit} fill="url(#g)" opacity={0.45 + 0.55 * hit} /><path d={star(OX + Q / 2, 130, 58 + 16 * hit, 25 + 6 * hit)} fill={mix('#e2b04a', '#fff3b8', Math.max(hit, a >= 1 ? 1 - b : 0))} stroke="#f3f0df" strokeWidth={5} strokeLinejoin="round" />
      {seq(14).map((i) => { const k = cl((u - 0.75) / 0.14), q = (i / 14) * TAU; return k > 0 && k < 1 && <path key={i} d={`M${OX + 19 + Math.cos(q) * (70 + k * 120)} ${130 + Math.sin(q) * (70 + k * 120)}l${Math.cos(q) * 26 * (1 - k)} ${Math.sin(q) * 26 * (1 - k)}`} stroke="#ffe39a" strokeWidth={6} strokeLinecap="round" opacity={1 - k} />; })}
    </Svg>
  );
};
