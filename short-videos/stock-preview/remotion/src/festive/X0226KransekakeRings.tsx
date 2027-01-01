import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** menara kek gelang badam Norway | gelang demi gelang bertindan | meja fjord | sisi | geometri minimal Nordic | putih, biru, merah | kiri */
export const X0226KransekakeRings: React.FC = () => {
  const t = useT();
  const n = 13, cx = 1330, by = 880, h = 50;
  const Ring = (i: number, y: number, o: number, sh: number) => { const r = 270 - i * 19.5, ry = r * 0.23, zig = (s: number) => { const m = Math.round(r / 9), L = N(m * 2 + 1).map((k) => { const a = (k / (m * 2)) * Math.PI; return [-(r + 2) * Math.cos(a), ry * Math.sin(a) + (k % 2 ? h * 0.72 : h * 0.12)]; }); return P(L, false); }; return <g key={i} transform={`translate(${cx} ${y}) scale(${1 + sh * 0.05} ${1 - sh * 0.12})`} opacity={o}><path d={`M${-r} 0A${r} ${ry} 0 0 1 ${r} 0V${h * 0.84}A${r} ${ry} 0 0 1 ${-r} ${h * 0.84}Z`} fill="url(#k)" /><ellipse rx={r} ry={ry} fill="#f6d08e" />{r > 60 && <ellipse rx={r - 46} ry={ry * 0.62} cy={3} fill="#a8692c" />}<path d={zig(1)} stroke="#fff" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>; };
  return <Sv bg="#dfeaf0"><defs><G id="b" v s="0 #eef5f8, .6 #dbe7ee, 1 #b9cedb" /><G id="k" s="0 #b87430, .3 #eab868, .6 #d99c48, 1 #9c5b22" /></defs><rect width={W} height={H} fill="url(#b)" />
    <path d="M0 720L210 470L330 590L560 330L760 600L900 500L1130 720L1400 520L1640 700L1920 480V900H0Z" fill="#a9c3d2" /><path d="M560 330L640 436L580 420L540 460L490 410ZM210 470L262 522L214 516L180 540L150 541ZM1920 480L1810 568L1880 560L1920 590Z" fill="#f7fbfd" /><path d="M0 820L260 640L520 800L820 690L1100 830L1500 700L1920 820V920H0Z" fill="#86a9bd" />
    <rect y={820} width={W} height={260} fill="#4f7f9b" />{N(9).map((i) => <path key={i} d={`M${fr(i * 0.37 + t) * 2300 - 300} ${846 + i * 26}h${160 + (i % 3) * 60}`} stroke="#a8cbdc" strokeWidth={5} strokeLinecap="round" opacity={0.6} />)}
    <rect x={840} y={926} width={1080} height={154} fill="#c8333c" /><path d={N(13).map((i) => `M${870 + i * 84} 1003l24 -38l24 38l-24 38z`).join('')} fill="#fff" /><path d="M840 942H1920M840 1064H1920" stroke="#fff" strokeWidth={6} /><rect x={820} y={910} width={1100} height={20} fill="#a8242e" />
    <ellipse cx={cx} cy={920} rx={350} ry={36} fill="#7c1b22" opacity={0.4} /><ellipse cx={cx} cy={906} rx={350} ry={60} fill="#fff" /><ellipse cx={cx} cy={902} rx={326} ry={50} fill="#eaf1f5" stroke="#2f5f86" strokeWidth={5} />
    {N(n).map((i) => { const s = 0.03 + i * 0.038, e = 0.74 + (n - 1 - i) * 0.0155, k = cl((t - s) / 0.06), l = cl((t - e) / 0.05), y = by - 24 - i * h * 0.86 - (1 - k * k) * 560 - l * l * 560; const o = t < s ? 0 : cl(k * 5) * cl((1 - l) * 4), sh = Math.sin(cl((t - s - 0.055) / 0.05) * Math.PI); return o > 0 ? Ring(i, y, o, sh) : null; })}
    {(() => { const o = win(t, 0.55, 0.6, 0.7, 0.74), y = by - 30 - n * h * 0.86; return <g transform={`translate(${cx} ${y}) scale(${Math.max(0.001, o)})`}><path d="M0 10V-100" stroke="#8a5a2c" strokeWidth={8} /><path d={P(star(0, -116, 44, 18, 5, 0.1 * wave(t, 3)))} fill="#f2b632" stroke="#c98a14" strokeWidth={4} /></g>; })()}
    <Snow p={fall(t, 6, 60)} o={0.9} />
  </Sv>;
};
