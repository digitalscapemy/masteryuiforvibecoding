import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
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
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** kain baldu merah dengan tali pinggang hitam | baldu beralun, gesper berkilat | makro kain | makro | tekstil gradient | merah, hitam, emas | corak penuh */
export const X0315VelvetBeltBuckle: React.FC = () => {
  const t = useT();
  const cols = N(64), f = (x: number) => Math.sin(x * 0.0125 * 1 + TAU * t) * 0.6 + Math.sin(x * 0.0262 - TAU * t * 2 + 1) * 0.34 + Math.sin(x * 0.007 + TAU * t + 2) * 0.4, dy = (x: number) => 14 * Math.sin(x * 0.006 + TAU * t);
  const bp = (o: number) => N(49).map((i) => [i * 40, 540 + o + dy(i * 40)]);
  return <Sv bg="#a30f1f"><defs><G id="go" d="0 0 1 1" s="0 #fff6c8, .3 #e9b53c, .55 #fff0a8, .75 #b9801c, 1 #7a4f0c" /><G id="bt" v s="0 #3a3a42, .3 #15151a, .8 #0a0a0d, 1 #2c2c33" /><G id="v" v s="0 #2b0208 .45, .25 #2b0208 0, .75 #2b0208 0, 1 #2b0208 .5" /></defs>
    {cols.map((i) => { const x = i * 30, a = f(x), d = (f(x + 20) - f(x - 20)) * 1.6, c = mix(mix('#7a0614', '#e02a36', cl(0.5 + a * 0.45)), '#ff8a84', cl(d * 0.6 - 0.1)); return <rect key={i} x={x - 1} y={0} width={33} height={H} fill={c} />; })}
    {rnd(3, 700, 3).map((q, i) => { const x = q[0] * 1920; return <path key={i} d={`M${x} ${q[1] * 1080}l${5 * f(x)} ${9 + q[2] * 8}`} stroke={i % 2 ? '#ff9a92' : '#5c0410'} strokeWidth={2} opacity={0.22} />; })}
    <path d={P([...bp(-140), ...bp(150).reverse()])} fill="#2b0208" opacity={0.45} transform="translate(0 16)" /><path d={P([...bp(-138), ...bp(138).reverse()])} fill="url(#bt)" /><path d={P(bp(-112), false)} stroke="#c9ccd6" strokeWidth={5} strokeDasharray="20 13" fill="none" opacity={0.7} /><path d={P(bp(112), false)} stroke="#c9ccd6" strokeWidth={5} strokeDasharray="20 13" fill="none" opacity={0.7} /><path d={P(bp(-86), false)} stroke="#fff" strokeWidth={14} fill="none" opacity={0.14} />{[330, 450, 1470, 1590, 1710].map((x) => <g key={x}><ellipse cx={x} cy={540 + dy(x)} rx={17} ry={21} fill="#000" /><ellipse cx={x} cy={540 + dy(x)} rx={21} ry={25} fill="none" stroke="#e9b53c" strokeWidth={6} /></g>)}
    <g transform={`translate(960 ${540 + dy(960)}) rotate(${2.4 * Math.cos(960 * 0.006 + TAU * t)})`}><rect x={-250} y={-214} width={500} height={428} rx={54} fill="#2b0208" opacity={0.5} transform="translate(12 22)" /><path fillRule="evenodd" d="M-190 -220H190Q250 -220 250 -160V160Q250 220 190 220H-190Q-250 220 -250 160V-160Q-250 -220 -190 -220ZM-150 -138V138H150V-138Z" fill="url(#go)" stroke="#8a5c10" strokeWidth={5} /><path d="M-196 -200H190Q230 -200 232 -160" stroke="#fffbe0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.9} /><path d="M-170 -158H170V158H-170Z" fill="none" stroke="#8a5c10" strokeWidth={6} /><path d="M-170 -24H206Q230 -24 230 0Q230 24 206 24H-170Z" fill="url(#go)" stroke="#8a5c10" strokeWidth={5} /><path d="M-150 -12H200" stroke="#fffbe0" strokeWidth={7} strokeLinecap="round" />{[[-216, -186], [216, -186], [-216, 186], [216, 186]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={13} fill="#fff0a8" stroke="#8a5c10" strokeWidth={4} />)}</g>
    {[[-212, -196, 0], [206, 190, 0.4], [60, -206, 0.7]].map(([x, y, p], i) => <path key={i} d={P(star(960 + x, 540 + y + dy(960), 90 * pulse(t, p, 0.05) + 8 * (0.5 + 0.5 * wave(t, 2, p)), 7, 4))} fill="#fff" />)}<rect width={W} height={H} fill="url(#v)" />
  </Sv>;
};
