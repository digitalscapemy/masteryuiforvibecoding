import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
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

/** angsa porselin berputar atas cermin | berputar, pantulan, riak cahaya | kotak baldu | depan | porselin lembut | merah jambu, putih | sisi */
export const X0256SwanMusicBox: React.FC = () => {
  const t = useT();
  const cx = 960, a = TAU * (t + 0.1), sw = (i: number) => { const b = a + i * Math.PI, x = cx + 190 * Math.cos(b), z = Math.sin(b), y = 730 + 44 * z, f = -Math.sin(b), s = 0.86 + 0.16 * z; return {x, y, z, s, f}; };
  const Swan = <g><path d="M-104 -10Q-120 -66 -60 -84Q20 -96 70 -60Q100 -40 96 -6Q60 20 -20 18Q-84 16 -104 -10Z" fill="url(#po)" /><path d="M-96 -30Q-140 -60 -150 -96Q-110 -84 -60 -84Z" fill="#fff" /><path d="M66 -50Q120 -90 92 -150Q74 -200 116 -222Q150 -232 160 -200Q140 -206 128 -192Q112 -170 128 -126Q142 -60 90 -16Z" fill="url(#po)" /><path d="M150 -214L186 -196L154 -190Z" fill="#f2a03c" /><path d="M150 -214Q146 -200 156 -190L146 -192Q142 -208 150 -214Z" fill="#4a2a3a" /><circle cx={138} cy={-208} r={4} fill="#4a2a3a" /><path d="M-130 -76Q-60 -130 40 -76Q10 -28 -50 -26Q-110 -34 -130 -76Z" fill="#fff" /><path d="M-116 -72Q-50 -84 10 -62M-100 -56Q-50 -62 -6 -46M-80 -42Q-46 -46 -20 -36" stroke="#e8c3d2" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-60 -2Q0 10 60 -6" stroke="#e9b64e" strokeWidth={4} fill="none" /></g>;
  const s2 = [sw(0), sw(1)].sort((p, q) => p.z - q.z);
  return <Sv bg="#f4c4cf"><defs><R id="b" y={0.45} r={0.8} s="0 #fff0ee, .5 #f7ccd4, 1 #cf8498" /><G id="po" v s="0 #ffffff, .6 #fff4f4, 1 #e6bccb" /><R id="mi" x={0.5} y={0.4} r={0.6} s="0 #fdf4fb, .6 #dcc6e6, 1 #ab8fc0" /><G id="ve" v s="0 #a32a55, 1 #6e1538" /><G id="go" v s="0 #fff2c4, .5 #e6b34a, 1 #a8741c" /><clipPath id="m"><ellipse cx={cx} cy={750} rx={330} ry={92} /></clipPath><R id="gl" s="0 #fff .8, 1 #fff 0" /></defs><rect width={W} height={H} fill="url(#b)" />
    {rnd(5, 26, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 900 + 14 * wave(t, 1, q[3])} r={14 + q[2] * 60} fill="#fff" opacity={0.16} />)}<rect y={950} width={W} height={130} fill="#dd97a9" /><ellipse cx={cx} cy={972} rx={560} ry={36} fill="#8a3a55" opacity={0.4} />
    <path d={`M${cx - 440} 640L${cx - 400} 150Q${cx - 396} 110 ${cx - 350} 108H${cx + 350}Q${cx + 396} 110 ${cx + 400} 150L${cx + 440} 640Z`} fill="url(#go)" /><path d={`M${cx - 414} 630L${cx - 378} 160Q${cx - 376} 132 ${cx - 346} 132H${cx + 346}Q${cx + 376} 132 ${cx + 378} 160L${cx + 414} 630Z`} fill="url(#ve)" />{N(5).map((j) => N(9).map((i) => { const y = 180 + j * 96, x = cx + (i - 4) * 84 + (j % 2) * 42; return Math.abs(x - cx) < 350 ? <g key={`${i}${j}`}><path d={`M${x - 42} ${y}L${x} ${y - 48}L${x + 42} ${y}L${x} ${y + 48}Z`} fill="none" stroke="#5c0f2e" strokeWidth={4} /><circle cx={x} cy={y - 48} r={7} fill="#f0c8d4" /></g> : null; }))}<ellipse cx={cx} cy={370} rx={210} ry={170} fill="url(#go)" /><ellipse cx={cx} cy={370} rx={190} ry={152} fill="#f3e6f5" /><path d={`M${cx - 120} 440L${cx + 20} 250M${cx - 70} 460L${cx + 80} 260`} stroke="#fff" strokeWidth={22} opacity={0.7 + 0.25 * wave(t, 1)} strokeLinecap="round" />
    <path d={`M${cx - 440} 640H${cx + 440}L${cx + 480} 780H${cx - 480}Z`} fill="url(#ve)" /><ellipse cx={cx} cy={750} rx={346} ry={102} fill="url(#go)" /><ellipse cx={cx} cy={750} rx={330} ry={92} fill="url(#mi)" />
    <g clipPath="url(#m)">{N(3).map((i) => { const k = fr(i / 3 + t * 2); return <ellipse key={i} cx={cx} cy={750} rx={330 * k} ry={92 * k} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5 * (1 - k)} />; })}{s2.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y + 12}) scale(${q.s * (Math.abs(q.f) < 0.16 ? 0.16 * Math.sign(q.f || 1) : q.f)} ${-q.s * 0.62})`} opacity={0.34}>{Swan}</g>)}</g>
    <path d={`M${cx - 480} 780H${cx + 480}V930Q${cx + 480} 960 ${cx + 450} 960H${cx - 450}Q${cx - 480} 960 ${cx - 480} 930Z`} fill="#fff4f2" /><path d={`M${cx - 490} 768H${cx + 490}V792H${cx - 490}ZM${cx - 490} 940H${cx + 490}V962H${cx - 490}Z`} fill="url(#go)" />{[-330, -165, 0, 165, 330].map((x) => <g key={x} transform={tr(cx + x, 866)}>{N(5).map((k) => <ellipse key={k} cy={-20} rx={14} ry={22} fill="#f29ab0" transform={rot(k * 72)} />)}<circle r={9} fill="#e6b34a" /><path d="M36 6Q66 -20 90 6Q60 24 36 6ZM-36 6Q-66 -20 -90 6Q-60 24 -36 6Z" fill="#8cc3a4" /></g>)}
    {s2.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s * (Math.abs(q.f) < 0.16 ? 0.16 * Math.sign(q.f || 1) : q.f)} ${q.s})`}>{Swan}</g>)}
    {rnd(9, 36, 5).map((q, i) => { const k = fr(q[1] + t); return <path key={i} d={P(star(560 + q[0] * 800 + 30 * wave(t, 1, q[2]), 760 - k * 700, 6 + q[3] * 14, 2.5, 4))} fill="#fff" opacity={Math.sin(k * Math.PI) * (0.5 + 0.5 * wave(t, 3, q[4]))} />; })}
  </Sv>;
};
