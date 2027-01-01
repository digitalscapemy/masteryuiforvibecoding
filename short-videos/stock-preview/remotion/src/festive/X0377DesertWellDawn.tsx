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
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** telaga batu di gurun fajar | timba turun naik, langit bertukar | gurun | sisi | low-poly | peach, ungu | atas */
export const X0377DesertWellDawn: React.FC = () => {
  const t = useT();
  const d = 0.5 - 0.5 * Math.cos(t * TAU), k = d, by = lp(600, 860, 0.5 - 0.5 * Math.cos(t * TAU * 2)), tri = React.useMemo(() => { const r = rnd(31, 300, 2), pt = (i: number, j: number) => { const q = r[(j * 17 + i) % 300]; return [i * 130 - 60 + (q[0] - 0.5) * 70, j * 100 + (j ? (q[1] - 0.5) * 60 : -20)]; }, o: {p: number[][]; y: number; s: number}[] = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 16; i++) { const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), e = pt(i, j + 1); o.push({p: [a, b, e], y: (a[1] + b[1] + e[1]) / 3, s: r[(i * 7 + j) % 300][0]}, {p: [b, c, e], y: (b[1] + c[1] + e[1]) / 3, s: r[(i * 11 + j * 3) % 300][1]}); } return o; }, []);
  const sky = (y: number, s: number) => { const u = cl(y / 680), nA = mix('#2f2a66', '#e08a9a', u), nB = mix('#8fb0e0', '#ffd9a8', u); return mix(mix(nA, nB, k), '#ffffff', s * 0.12); }, F = (p: number[][], c: string, i: number | string) => <path key={i} d={P(p)} fill={c} stroke={c} strokeWidth={1.2} />, sh = (c: string, n: string) => mix(n, c, 0.35 + 0.65 * k);
  const dune = (pts: number[][], a: string, b: string, n: string, key: string) => <g key={key}>{pts.slice(1).map((p, i) => { const q = pts[i]; return <g key={i}>{F([q, p, [p[0], 1100]], sh(i % 2 ? a : b, n), `a${i}`)}{F([q, [p[0], 1100], [q[0], 1100]], sh(i % 2 ? b : a, n), `b${i}`)}</g>; })}</g>;
  return <Sv bg="#e0a090">{tri.map((q, i) => <path key={i} d={P(q.p)} fill={sky(q.y, q.s)} stroke={sky(q.y, q.s)} strokeWidth={1.5} />)}<g opacity={1 - k}>{rnd(5, 50, 3).map((q, i) => <path key={i} d={P(star(q[0] * 1920, q[1] * 420, 4 + q[2] * 6, 1.6, 4))} fill="#fff" />)}</g>
    {(() => { const sy = 690 - 130 * k, p = N(10).map((i) => [1420 + 90 * Math.cos((i / 10) * TAU), sy + 90 * Math.sin((i / 10) * TAU)]); return p.map((a, i) => F([[1420, sy], a, p[(i + 1) % 10]], ['#fff0c0', '#ffe2a0', '#ffd68a'][i % 3], i)); })()}
    {dune([[-20, 680], [240, 610], [520, 690], [820, 620], [1100, 690], [1420, 630], [1700, 700], [1940, 640]], '#e9a888', '#d98f7a', '#5c4a80', 'd1')}{dune([[-20, 790], [300, 730], [620, 800], [980, 740], [1340, 800], [1660, 740], [1940, 790]], '#f0bf90', '#dfa578', '#6b5284', 'd2')}{dune([[-20, 900], [420, 850], [900, 890], [1400, 846], [1940, 900]], '#f6d0a0', '#e9b886', '#7a5c88', 'd3')}
    {[[300, 860, 1.15], [1690, 870, 0.95]].map(([x, y, s], i) => <g key={i} transform={tr(x, y, s, 1.4 * wave(t, 1, i / 2))}>{N(6).map((j) => F([[-15 + j * 3, -j * 50], [15 + j * 3, -j * 50], [13 + j * 3 + 3, -j * 50 - 52], [-13 + j * 3 + 3, -j * 50 - 52]], sh(j % 2 ? '#a8764f' : '#8a5c3c', '#4a3458'), j))}{[-170, -130, -84, -30, 16, 56].map((a, j) => <g key={j} transform={`translate(18 -306) rotate(${a + 4 * wave(t, 2, j / 6)})`}>{F([[0, 0], [70, -34], [150, -4]], sh('#7fa05a', '#34486a'), 0)}{F([[0, 0], [70, 8], [150, -4]], sh('#5f8548', '#2a3a5c'), 1)}{F([[150, -4], [70, -34], [190, 30]], sh('#8fb066', '#3a5070'), 2)}</g>)}</g>)}
    <path d={P([[760, 960], [1200, 960], [1200 - 240 * (1 - k) - 60, 1030], [620 - 200 * (1 - k), 1030]])} fill={sh('#b98a70', '#4a3868')} opacity={0.5} />
    {F([[730, 560], [750, 560], [770, 840], [738, 840]], sh('#8a5c3c', '#3f2c50'), 'p1')}{F([[750, 560], [766, 560], [790, 840], [770, 840]], sh('#6b4328', '#33244a'), 'p2')}{F([[1170, 560], [1190, 560], [1182, 840], [1150, 840]], sh('#8a5c3c', '#3f2c50'), 'p3')}{F([[1154, 560], [1170, 560], [1150, 840], [1130, 840]], sh('#6b4328', '#33244a'), 'p4')}{F([[690, 550], [960, 520], [1230, 550], [1230, 580], [690, 580]], sh('#a8764f', '#4a3458'), 'b')}{F([[690, 580], [960, 560], [1230, 580]], sh('#c9946a', '#5a4268'), 'b2')}
    {F([[740, 836], [960, 800], [1180, 836], [960, 876]], sh('#4a3040', '#1f1a3a'), 'hole')}<path d={`M960 570V${by}`} stroke={sh('#e9c89a', '#7a6490')} strokeWidth={6} /><g>{F([[916, by], [1004, by], [990, by + 70], [930, by + 70]], sh('#a8764f', '#4a3458'), 'k1')}{F([[960, by], [1004, by], [990, by + 70], [956, by + 70]], sh('#8a5c3c', '#3f2c50'), 'k2')}{F([[916, by], [960, by - 12], [1004, by], [960, by + 12]], sh('#9fd0e0', '#4a6a9c'), 'k3')}<path d={`M918 ${by}Q960 ${by - 70} 1002 ${by}`} stroke={sh('#6b4328', '#33244a')} strokeWidth={6} fill="none" /></g><g>{N(5).map((i) => { const a = by < 790 ? 1 : 0, q = fr(t * 10 + i / 5); return <circle key={i} cx={936 + i * 12} cy={by + 74 + q * 60} r={4} fill={sh('#bfe6f0', '#6f8fc0')} opacity={a * (1 - q) * cl((790 - by) / 60)} />; })}</g>
    {N(8).map((i) => { const x0 = 740 + i * 55, x1 = x0 + 55, f = (x: number) => 836 + 40 * (1 - ((x - 960) / 220) ** 2); return N(3).map((j) => { const o = j * 44; return <g key={`${i}${j}`}>{F([[x0, f(x0) + o], [x1, f(x1) + o], [x1, f(x1) + o + 44]], sh(['#d9b48f', '#c9a07c', '#e6c6a2'][(i + j) % 3], '#5f4a78'), 1)}{F([[x0, f(x0) + o], [x1, f(x1) + o + 44], [x0, f(x0) + o + 44]], sh(['#c49a76', '#b98d6a', '#d3ae8a'][(i + j) % 3], '#54406c'), 2)}</g>; }); })}
  </Sv>;
};
