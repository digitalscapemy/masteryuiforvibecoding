import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** bintang bersinar atas pekan Bethlehem | sinar berdenyut, lampu rumah hidup | padang pasir malam | jauh | papercut berlapis | indigo, emas | kiri */
export const X0351BethlehemStarTown: React.FC = () => {
  const t = useT();
  const sx = 1330, sy = 260, ps = 1 + 0.06 * wave(t, 2), ly = (pts: number[][], c: string) => <><path d={P([...pts, [1960, 1100], [-40, 1100]])} fill="#050a24" opacity={0.45} transform="translate(0 -12)" /><path d={P([...pts, [1960, 1100], [-40, 1100]])} fill={c} /></>;
  const Hs = (x: number, y: number, w: number, h: number, c: string, k: number, i: number) => <g key={i}><path d={`M${x} ${y}V${y - h}${k === 1 ? `Q${x + w / 2} ${y - h - w * 0.62} ${x + w} ${y - h}` : `H${x + w}`}V${y}Z`} fill="#050a24" opacity={0.4} transform="translate(7 -7)" /><path d={`M${x} ${y}V${y - h}${k === 1 ? `Q${x + w / 2} ${y - h - w * 0.62} ${x + w} ${y - h}` : `H${x + w}`}V${y}Z`} fill={c} />{k !== 1 && <path d={`M${x - 5} ${y - h}h${w + 10}v-12h${-w - 10}z`} fill={mix(c, '#ffffff', 0.12)} />}{k === 2 && <path d={`M${x + w * 0.3} ${y - h - 12}v-34h${w * 0.4}v34z`} fill={c} />}{[0.24, 0.62].map((f, j) => (i + j) % 3 ? <path key={j} d={`M${x + w * f} ${y - h * 0.34}v-20q9 -14 18 0v20z`} fill="#ffcf6a" opacity={0.45 + 0.5 * (0.5 + 0.5 * wave(t, 1, (i * 0.37 + j * 0.2) % 1))} /> : null)}</g>;
  return <Sv bg="#101a4a"><defs><G id="b" v s="0 #0a1236, .6 #1f3478, 1 #4f5fa8" /><R id="g" s="0 #fff6d0 .95, .12 #ffe39a .6, .4 #ffcf6a .18, 1 #ffcf6a 0" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(4, 120, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 720} r={1.2 + q[2] * 2.6} fill="#fff3d0" opacity={0.45 + 0.5 * wave(t, 1 + (i % 3), q[3])} />)}
    <circle cx={sx} cy={sy} r={620 * ps} fill="url(#g)" />{N(16).map((i) => { const a = (i / 16) * TAU, l = (i % 4 === 0 ? 300 : i % 2 ? 110 : 180) * (1 + 0.14 * wave(t, 2, i / 7)); return <path key={i} d={`M0 ${-l}L9 0H-9Z`} fill="#fff3c4" opacity={0.5} transform={`translate(${sx} ${sy}) ${rot((a * 180) / Math.PI)}`} />; })}<path d={`M${sx - 10} ${sy}L${sx} ${sy + 560 + 30 * wave(t, 2)}L${sx + 10} ${sy}Z`} fill="#fff3c4" opacity={0.75} /><path d={P(star(sx, sy, 92 * ps, 20, 4))} fill="#fffbe6" /><path d={P(star(sx, sy, 54 * ps, 18, 4, Math.PI / 4))} fill="#ffe9a8" />
    {ly(N(21).map((i) => [i * 100 - 40, 700 + 40 * Math.sin(i * 0.7) + 24 * Math.sin(i * 1.9)]), '#2a3f86')}{N(15).map((i) => { const w = 76 + ((i * 37) % 50), x = 620 + i * 88; return Hs(x, 830, w, 70 + ((i * 53) % 80), ['#4a5aa0', '#3f5096', '#5566aa'][i % 3], i % 4 === 1 ? 1 : 0, i); })}{ly(N(21).map((i) => [i * 100 - 40, 810 + 20 * Math.sin(i * 0.9 + 1)]), '#1f3070')}{N(13).map((i) => { const w = 100 + ((i * 41) % 60), x = 480 + i * 118; return Hs(x, 940, w, 84 + ((i * 47) % 96), ['#33447f', '#2a3a74', '#3d4f8e'][i % 3], [0, 2, 1, 0, 2][i % 5], i + 20); })}
    {[[360, 900, 1], [520, 950, 0.8], [1800, 930, 1.1]].map(([x, y, s], i) => <g key={i} transform={tr(x, y, s, 1.5 * wave(t, 1, i / 3))}><path d="M-8 60Q4 -60 0 -170H14Q20 -60 14 60Z" fill="#16225a" />{[-170, -135, -100, -60, -25, 5].map((a, k) => <path key={a} d="M0 0Q60 -40 116 6Q60 -18 0 0Z" fill={k % 2 ? '#1f2f6e' : '#16225a'} transform={`translate(6 -168) rotate(${a + 4 * wave(t, 2, k / 6)})`} />)}</g>)}
    {ly(N(21).map((i) => [i * 100 - 40, 960 + 26 * Math.sin(i * 0.6 + 2)]), '#101c4c')}{N(7).map((i) => { const k = fr(i / 7 + t), x = -60 + k * 1250; return null; })}
  </Sv>;
};
