import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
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
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** kepala rusa kutub dengan tanduk berlampu | bernafas wap, mengelip, telinga bergerak | latar biru | depan | potret geometri | coklat, biru | sisi */
export const X0303ReindeerPortrait: React.FC = () => {
  const t = useT();
  const bl = 1 - 0.94 * pulse(t, 0.32, 0.01) - 0.94 * pulse(t, 0.36, 0.01) - 0.94 * pulse(t, 0.8, 0.01), br = wave(t, 2), er = 9 * pulse(t, 0.55, 0.02) - 7 * pulse(t, 0.6, 0.02) + 2 * wave(t, 1), cx = 960;
  const AN = [[[70, 300], [120, 220], [150, 130], [140, 40]], [[112, 232], [180, 210], [226, 150], [232, 80]], [[146, 150], [210, 110], [236, 40]], [[84, 282], [140, 282], [190, 262]], [[186, 204], [250, 190], [290, 140]]];
  const bulbs = AN.flatMap((b, j) => b.slice(1).map((p, i) => ({x: p[0], y: p[1], k: j * 3 + i})));
  return <Sv bg="#1f4a7a"><defs><R id="b" y={0.5} r={0.75} s="0 #5a9fd0, .5 #2b6399, 1 #123057" /><G id="f1" v s="0 #a86a42, 1 #7c4628" /></defs><rect width={W} height={H} fill="url(#b)" />{N(7).map((i) => <path key={i} d={P(star(cx, 560, 420 + i * 130, 300 + i * 100, 12, (i % 2 ? 1 : -1) * TAU * t / 12))} fill="none" stroke="#fff" strokeWidth={3} opacity={0.1} />)}
    <g transform={`translate(0 ${5 * br})`}><path d={P([[cx - 190, 1100], [cx - 130, 760], [cx, 860], [cx + 130, 760], [cx + 190, 1100]])} fill="#6b3a20" /><path d={P([[cx - 90, 1100], [cx - 100, 800], [cx, 880], [cx + 100, 800], [cx + 90, 1100]])} fill="#f3e2c8" /><path d={P([[cx, 880], [cx + 100, 800], [cx + 90, 1100], [cx, 1100]])} fill="#d9c0a0" />
      {[-1, 1].map((s) => <g key={s} transform={`translate(${cx} 0) scale(${s} 1)`}><g fill="none" strokeLinecap="round" strokeLinejoin="round">{AN.map((b, i) => <path key={i} d={S(b.map((p) => [p[0], p[1]]), false)} stroke="#e9d2a8" strokeWidth={30 - i * 2.5} />)}{AN.map((b, i) => <path key={`i${i}`} d={S(b.map((p) => [p[0] - 4, p[1]]), false)} stroke="#c9a873" strokeWidth={7} />)}<path d={S([[96, 276], [150, 250], [140, 170], [200, 180], [180, 110], [236, 110], [216, 50]], false)} stroke="#1a2f4a" strokeWidth={4} /></g>{bulbs.map((q, i) => { const on = 0.5 + 0.5 * wave(t, 3, q.k / 7), c = ['#ff5a5a', '#ffd25e', '#5fe0a0', '#6fc0ff'][q.k % 4]; return <g key={i}><circle cx={q.x} cy={q.y} r={44} fill={c} opacity={0.3 * on} /><circle cx={q.x} cy={q.y} r={14} fill={mix('#5a4a50', c, 0.35 + 0.65 * on)} /><circle cx={q.x - 4} cy={q.y - 5} r={4} fill="#fff" opacity={on} /></g>; })}
        <g transform={rot(er * (s > 0 ? 1 : 0.4), 120, 400)}><path d={P([[104, 380], [250, 320], [296, 360], [230, 440], [120, 450]])} fill="#8a5232" /><path d={P([[130, 396], [236, 348], [266, 368], [216, 424], [136, 434]])} fill="#e0a890" /></g></g>)}
      <path d={P([[cx, 310], [cx - 120, 360], [cx - 142, 480], [cx - 96, 640], [cx - 74, 760], [cx, 800]])} fill="#a86a42" /><path d={P([[cx, 310], [cx + 120, 360], [cx + 142, 480], [cx + 96, 640], [cx + 74, 760], [cx, 800]])} fill="#8f5634" /><path d={P([[cx, 310], [cx - 60, 400], [cx, 620], [cx + 60, 400]])} fill="#c98a5c" /><path d={P([[cx, 310], [cx + 60, 400], [cx, 620]])} fill="#b57749" /><path d={P([[cx - 96, 640], [cx - 40, 610], [cx, 650], [cx + 40, 610], [cx + 96, 640], [cx + 74, 760], [cx, 806], [cx - 74, 760]])} fill="#f3e2c8" /><path d={P([[cx, 650], [cx + 40, 610], [cx + 96, 640], [cx + 74, 760], [cx, 806]])} fill="#dcc4a4" />
      {[-1, 1].map((s) => <g key={s} transform={`translate(${cx + s * 88} 500) scale(${s} ${Math.max(0.06, bl)})`}><ellipse rx={27} ry={31} fill="#1a0f12" /><circle cx={7} cy={-11} r={9} fill="#fff" /><circle cx={-8} cy={10} r={4} fill="#fff" opacity={0.6} /></g>)}<path d={P([[cx - 44, 690], [cx - 26, 664], [cx + 26, 664], [cx + 44, 690], [cx, 734]])} fill="#3a1f22" /><path d={P([[cx - 26, 676], [cx - 16, 668], [cx + 8, 668], [cx - 4, 680]])} fill="#8a5a60" /><path d={`M${cx} 734V758M${cx - 30} 768L${cx} 758L${cx + 30} 768`} stroke="#3a1f22" strokeWidth={7} fill="none" strokeLinecap="round" /><path d={P([[cx - 130, 800], [cx, 890], [cx + 130, 800], [cx + 138, 850], [cx, 946], [cx - 138, 850]])} fill="#d8383f" /><circle cx={cx} cy={930} r={34} fill="#ffd25e" /><path d={`M${cx - 34} 934H${cx + 34}`} stroke="#a8741c" strokeWidth={6} /></g>
    {N(12).map((i) => { const k = fr(i / 12 + t * 2 * 1), o = Math.max(0, Math.sin(TAU * (2 * (t) - 0.1))), s = i % 2 ? 1 : -1; return <circle key={i} cx={cx + s * (30 + 190 * k)} cy={700 + 10 * Math.sin(i) - 30 * k} r={12 + 50 * k} fill="#fff" opacity={0.34 * (1 - k) * Math.sin(Math.min(1, k * 3) * 1.57)} />; })}<Snow p={fall(t, 7, 90)} k={1.3} />
  </Sv>;
};
