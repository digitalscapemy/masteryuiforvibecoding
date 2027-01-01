import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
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
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** kompas loyang atas salji | jarum mencari bintang utara, penutup berkilat | salji malam | atas | peta vintaj loyang | sepia, biru | kiri */
export const X0322CompassNorthStar: React.FC = () => {
  const t = useT();
  const na = 34 * Math.sin(TAU * 2 * t) * (0.5 + 0.5 * Math.cos(TAU * t)) + 5 * wave(t, 5), cx = 1290, cy = 560, sh = wave(t, 1);
  return <Sv bg="#9fb8d6"><defs><R id="b" x={0.66} y={0.45} r={0.9} s="0 #f4f9ff, .5 #c6d8ec, 1 #5f7fab" /><G id="br" d="0 0 1 1" s="0 #fff2bf, .3 #d9a340, .6 #8a5c18, .85 #e0b455, 1 #6b430e" /><R id="di" x={0.42} y={0.36} r={0.75} s="0 #fffaf0, .7 #f1e2c2, 1 #c9ab78" /><R id="gl" x={0.35} y={0.3} r={0.8} s="0 #ffffff .5, .5 #ffffff .05, 1 #5f7fab .28" /></defs><rect width={W} height={H} fill="url(#b)" />
    {rnd(3, 60, 4).map((q, i) => <ellipse key={i} cx={q[0] * 1920} cy={q[1] * 1080} rx={60 + q[2] * 160} ry={12 + q[3] * 30} fill={i % 2 ? '#fff' : '#8fabcc'} opacity={0.2} transform={rot(-12, q[0] * 1920, q[1] * 1080)} />)}{rnd(8, 150, 3).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 1080} r={1.5 + q[2] * 3} fill="#fff" opacity={0.5 + 0.5 * wave(t, 2, q[2])} />)}
    {N(9).map((i) => { const x = 120 + i * 84, y = 860 - i * 34 + (i % 2) * 46; return <g key={i} transform={tr(x, y, 0.8, 62)}><ellipse rx={22} ry={40} fill="#8fa9c9" opacity={0.65} /><path d="M-18 -24A22 40 0 0 1 18 -24" stroke="#fff" strokeWidth={6} fill="none" /></g>; })}
    <path d={S(N(26).map((i) => { const a = (i / 26) * TAU, r = 420 + 16 * Math.sin(i * 2.7); return [cx + 14 + r * Math.cos(a), cy + 30 + r * Math.sin(a)]; }))} fill="#7f9cc2" opacity={0.55} /><g><path d={`M${cx - 60} ${cy - 360}Q${cx} ${cy - 400} ${cx + 60} ${cy - 360}V${cy - 400}H${cx - 60}Z`} fill="url(#br)" /><circle cx={cx} cy={cy - 440} r={54} fill="none" stroke="url(#br)" strokeWidth={22} /><path d={`M${cx + 40} ${cy - 470}Q${cx + 180} ${cy - 560} ${cx + 320} ${cy - 500}T${cx + 660} ${cy - 540}`} stroke="#c99a3c" strokeWidth={13} strokeDasharray="17 9" fill="none" strokeLinecap="round" /></g>
    <circle cx={cx} cy={cy} r={380} fill="url(#br)" /><circle cx={cx} cy={cy} r={352} fill="#6b430e" /><circle cx={cx} cy={cy} r={342} fill="url(#br)" /><circle cx={cx} cy={cy} r={318} fill="#3b260a" /><circle cx={cx} cy={cy} r={310} fill="url(#di)" />
    <g transform={`translate(${cx} ${cy})`}>{N(72).map((i) => <path key={i} d={`M0 ${-298}V${i % 6 ? -284 : -266}`} stroke="#5c4020" strokeWidth={i % 6 ? 3 : 7} transform={rot(i * 5)} />)}<circle r={252} fill="none" stroke="#5c4020" strokeWidth={3} /><circle r={150} fill="none" stroke="#a8842f" strokeWidth={4} />{[45, 135, 225, 315].map((a) => <g key={a} transform={rot(a)}><path d="M0 -190L26 -26L0 0Z" fill="#8a6a30" /><path d="M0 -190L-26 -26L0 0Z" fill="#e0c180" /></g>)}{[0, 90, 180, 270].map((a) => <g key={a} transform={rot(a)}><path d="M0 -246L36 -36L0 0Z" fill={a ? '#274a78' : '#a82a2e'} /><path d="M0 -246L-36 -36L0 0Z" fill={a ? '#7fa3cc' : '#ef7a6a'} /></g>)}{N(16).map((i) => <circle key={i} cx={232 * Math.sin(i * 0.3927)} cy={-232 * Math.cos(i * 0.3927)} r={i % 2 ? 4 : 0} fill="#5c4020" />)}
      <g transform={`translate(8 14) ${rot(na)}`} opacity={0.25}><path d="M0 -262L26 0L0 262L-26 0Z" fill="#000" /></g><g transform={rot(na)}><path d="M0 -268L26 0H-26Z" fill="#d8303a" /><path d="M0 -268L26 0H0Z" fill="#8f1420" /><path d="M0 268L26 0H-26Z" fill="#e9eef4" /><path d="M0 268L26 0H0Z" fill="#9aa8b8" /><path d={P(star(0, -206, 20, 8, 4))} fill="#fff" /></g><circle r={32} fill="url(#br)" stroke="#5c3a0c" strokeWidth={5} /><circle r={10} fill="#5c3a0c" /></g>
    <circle cx={cx} cy={cy} r={310} fill="url(#gl)" /><path d={`M${cx - 250 + 30 * sh} ${cy - 80}A270 270 0 0 1 ${cx - 60 + 30 * sh} ${cy - 262}L${cx - 30 + 30 * sh} ${cy - 210}A220 220 0 0 0 ${cx - 200 + 30 * sh} ${cy - 50}Z`} fill="#fff" opacity={0.4} /><path d={P(star(cx - 262, cy - 262, 70 * (0.5 + 0.5 * wave(t, 2)), 7, 4))} fill="#fff" />
    <path d={P(star(430, 260, 130 + 16 * wave(t, 2), 15, 4))} fill="#fff" opacity={0.85} /><path d={P(star(430, 260, 66, 13, 4, Math.PI / 4))} fill="#fff" opacity={0.75} /><Snow p={fall(t, 5, 60)} />
  </Sv>;
};
