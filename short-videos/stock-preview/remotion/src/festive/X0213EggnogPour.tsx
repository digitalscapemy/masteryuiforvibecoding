import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** eggnog dituang ke gelas bertangkai | aliran krim, buih naik, pala jatuh | kaunter hijau | sisi | flat grafik tebal | krim, hijau tua | kiri */
export const X0213EggnogPour: React.FC = () => {
  const t = useT();
  const f = win(t, 0.12, 0.56, 0.78, 0.98), on = win(t, 0.06, 0.12, 0.54, 0.6), gx = 1330, top = lp(850, 452, f), wv = 7 * wave(t, 6) * (0.3 + on), tilt = lp(0, 40, win(t, 0, 0.1, 0.56, 0.68));
  const wd = (y: number) => 200 - 60 * ((y - 400) / 460) ** 2 * 1.3, w0 = wd(top);
  return <Sv bg="#0f4b3a"><defs><R id="b" x={0.69} y={0.5} r={0.7} s="0 #1f7a5b, 1 #0c3d30" /><clipPath id="g"><path d="M1130 400Q1124 700 1236 850Q1280 886 1330 886Q1380 886 1424 850Q1536 700 1530 400Z" /></clipPath></defs>
    <rect width={W} height={H} fill="url(#b)" /><circle cx={1330} cy={560} r={450} fill="#2a8f6b" opacity={0.35} />
    {rnd(4, 26, 4).map((q, i) => <path key={i} d={P(star(q[0] * 1920, q[1] * 900, 9 + q[2] * 14, 3, 4, 0))} fill="#f3d79a" opacity={0.25 + 0.3 * (1 + wave(t, 1 + (i % 3), q[3]))} />)}
    <rect y={990} width={W} height={90} fill="#0a3026" /><ellipse cx={gx} cy={1004} rx={260} ry={20} fill="#051c16" opacity={0.5} />
    <g clipPath="url(#g)"><rect x={1100} y={380} width={460} height={520} fill="#9fd8c4" opacity={0.22} />
      <path d={`M1100 ${top + wv}Q1215 ${top - 16 - wv} 1330 ${top + wv}T1560 ${top + wv}V900H1100Z`} fill="#f7dfa6" /><path d={`M1100 ${top + 40 + wv}Q1215 ${top + 24} 1330 ${top + 40}T1560 ${top + 40}V900H1100Z`} fill="#f0cd84" />
      {rnd(7, 24, 4).map((q, i) => { const k = fr(q[1] + t * 3), y = lp(870, top + 20, k); return y > top ? <circle key={i} cx={gx + (q[0] - 0.5) * 230} cy={y} r={4 + q[2] * 9} fill="#fff3d0" opacity={0.7 * Math.sin(k * Math.PI)} /> : null; })}
      {N(11).map((i) => <circle key={i} cx={gx - 200 + i * 40} cy={top + 4 + wv * (i % 2 ? 1 : -1)} r={26 * cl(f * 6)} fill="#fff8e6" />)}</g>
    {on > 0.01 && <path d={`M1190 240Q1290 286 ${gx - 18 * on} 420V${top + 6}H${gx + 18 * on}V410Q1310 236 1196 226Z`} fill="#f7dfa6" opacity={on > 0.3 ? 1 : on * 3} />}
    <path d="M1130 400Q1124 700 1236 850Q1280 886 1330 886Q1380 886 1424 850Q1536 700 1530 400" fill="none" stroke="#d8f3e8" strokeWidth={12} strokeLinecap="round" /><path d="M1172 440Q1172 660 1246 790" stroke="#fff" strokeWidth={14} opacity={0.55} fill="none" strokeLinecap="round" /><path d="M1330 886V960M1216 984Q1330 930 1444 984Z" stroke="#d8f3e8" strokeWidth={16} fill="#bfe8d8" strokeLinejoin="round" />
    <path d="M1470 470L1600 250" stroke="#7a3f1c" strokeWidth={26} strokeLinecap="round" /><path d="M1466 462L1594 246" stroke="#b56a34" strokeWidth={8} strokeLinecap="round" />
    <g transform={`translate(${1136 + 1.5 * tilt} 236) ${rot(tilt)}`}><path d="M0 -6L-60 -44Q-250 -60 -330 -40L-350 210Q-340 250 -300 252H-90Q-50 250 -46 210L-40 40Z" fill="#cfeee2" opacity={0.35} /><path d={`M-338 60L-44 ${30 + 30 * (1 - f)}L-46 210Q-50 250 -90 252H-300Q-340 250 -350 210Z`} fill="#f7dfa6" /><path d="M0 -6L-60 -44Q-250 -60 -330 -40L-350 210Q-340 250 -300 252H-90Q-50 250 -46 210L-40 40Z" fill="none" stroke="#d8f3e8" strokeWidth={12} strokeLinejoin="round" /><path d="M-340 20Q-460 20 -450 120Q-440 200 -346 180" stroke="#d8f3e8" strokeWidth={22} fill="none" /></g>
    {rnd(12, 40, 4).map((q, i) => { const k = fr(q[1] + t * 2), y = 180 + k * (top - 180); return <rect key={i} x={1350 + q[0] * 150} y={y} width={6} height={6} fill="#8a4a1f" opacity={win(t, 0.5, 0.56, 0.72, 0.78) * cl((1 - k) * 9)} transform={rot(q[3] * 90 + 360 * t, 1350 + q[0] * 150, y)} />; })}
    <g transform={`translate(${gx} ${top - 8})`} opacity={win(t, 0.58, 0.64, 0.76, 0.8)}>{rnd(13, 26, 3).map((q, i) => <circle key={i} cx={(q[0] - 0.5) * 2 * w0 * 0.7} cy={-10 + q[1] * 16} r={2 + q[2] * 4} fill="#8a4a1f" />)}</g>
  </Sv>;
};
