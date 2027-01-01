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

/** kotak mancis berisi hutan mini | laci menggelongsor keluar, pokok kertas berdiri | meja gelap | atas serong | satin dan benang | merah wain, hijau | atas */
export const X0275MatchboxDiorama: React.FC = () => {
  const t = useT();
  const o = win(t, 0.06, 0.34, 0.72, 0.96), x0 = 420, y0 = 500, w = 620, h = 330, dx = o * 560, pop = seg(o, 0.55, 1), tre = (x: number, y: number, s: number, c: string, d: number) => { const p = cl(pop * 1.6 - d); return <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s} ${s * (p + 0.12 * Math.sin(p * Math.PI))})`}><path d="M0 -190L40 -120H22L58 -56H30L74 10H-74L-30 -56H-58L-22 -120H-40Z" fill="#06121f" opacity={0.3} transform="translate(8 4)" /><path d="M0 -190L40 -120H22L58 -56H30L74 10H-74L-30 -56H-58L-22 -120H-40Z" fill={c} /><path d="M0 -190L0 10H-74L-30 -56H-58L-22 -120H-40Z" fill="#fff" opacity={0.12} /></g>; };
  const dX = x0 + dx;
  return <Sv bg="#1a1420"><defs><R id="b" x={0.55} y={0.62} r={0.75} s="0 #5a3a4a, .5 #2e1f2e, 1 #130d17" /><G id="sk" v s="0 #1b2a5c, 1 #4a6aa8" /><R id="mg" s="0 #fff0b8 .9, .4 #ffe08a .3, 1 #ffe08a 0" /><G id="bx" v s="0 #c9343c, 1 #96202c" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(4, 60, 4).map((q, i) => <path key={i} d={`M${q[0] * 1920} ${640 + q[1] * 440}q60 -6 ${90 + q[2] * 160} 0`} stroke="#7a5464" strokeWidth={3} opacity={0.25} fill="none" />)}
    <path d={`M${x0 + 20} ${y0 + h + 40}H${dX + w + 40}L${dX + w + 10} ${y0 + h + 70}H${x0 + 60}Z`} fill="#000" opacity={0.45} />
    <g><path d={`M${dX} ${y0}H${dX + w}V${y0 + h}H${dX}Z`} fill="url(#sk)" /><ellipse cx={dX + w * 0.72} cy={y0 + 90} rx={200} ry={170} fill="url(#mg)" opacity={o} /><g opacity={o}><circle cx={dX + w * 0.72} cy={y0 + 90 - 40 * pop} r={50} fill="#fff3c4" /><circle cx={dX + w * 0.7} cy={y0 + 78 - 40 * pop} r={9} fill="#f0d88a" /></g>{rnd(8, 20, 3).map((q, i) => <circle key={i} cx={dX + q[0] * w} cy={y0 + q[1] * 170} r={2 + q[2] * 3} fill="#fff" opacity={0.5 + 0.5 * wave(t, 2, q[2])} />)}
      <path d={`M${dX} ${y0 + 190}Q${dX + 160} ${y0 + 130} ${dX + 320} ${y0 + 190}T${dX + w} ${y0 + 170}V${y0 + h}H${dX}Z`} fill="#a9c4ea" /><g>{tre(dX + 130, y0 + 200, 0.9, '#2f6a7a', 0.1)}{tre(dX + 300, y0 + 196, 0.75, '#3a7d8a', 0.3)}{tre(dX + 540, y0 + 200, 0.95, '#2f6a7a', 0.2)}</g><path d={`M${dX} ${y0 + 250}Q${dX + 200} ${y0 + 190} ${dX + 400} ${y0 + 240}T${dX + w} ${y0 + 230}V${y0 + h}H${dX}Z`} fill="#dce8fa" />
      {(() => { const p = cl(pop * 1.6 - 0.4); return <g transform={`translate(${dX + 420} ${y0 + 262}) scale(1 ${p})`}><path d="M-50 0V-40Q-60 -80 -20 -82H20L34 -118Q40 -132 62 -126L72 -114L50 -102L40 -56V0H30V-40H-28L-36 0Z" fill="#8a4a2c" /><path d={`M44 -128Q34 -160 20 -168M42 -148L58 -170M52 -128Q66 -150 84 -154M62 -142L66 -168`} stroke="#c98a5a" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={54} cy={-118} r={3} fill="#1b0d08" /></g>; })()}
      {tre(dX + 70, y0 + 290, 1.05, '#3f9a82', 0.5)}{tre(dX + 230, y0 + 300, 0.85, '#58b59a', 0.6)}{tre(dX + 570, y0 + 296, 1, '#3f9a82', 0.45)}<path d={`M${dX} ${y0 + 300}Q${dX + 300} ${y0 + 270} ${dX + w} ${y0 + 296}V${y0 + h}H${dX}Z`} fill="#fff" />
      <path d={`M${dX} ${y0}H${dX + w}V${y0 + h}H${dX}Z`} fill="none" stroke="#e6d3b0" strokeWidth={14} /><path d={`M${dX - 7} ${y0 + h}H${dX + w + 7}L${dX + w} ${y0 + h + 44}H${dX}Z`} fill="#cbb48c" /><path d={`M${dX + w + 7} ${y0 - 7}V${y0 + h}L${dX + w} ${y0 + h + 44}V${y0}Z`} fill="#b39a70" /></g>
    {o > 0.02 && rnd(6, 26, 4).map((q, i) => { const k = fr(q[1] + t * 2); return <circle key={i} cx={dX + q[0] * w} cy={y0 + 220 - k * 420} r={2 + q[2] * 4} fill="#ffe9a8" opacity={pop * Math.sin(k * Math.PI)} />; })}
    <path d={`M${x0 - 20} ${y0 - 22}H${x0 + w + 10}V${y0 + h + 14}H${x0 - 20}Z`} fill="url(#bx)" /><path d={`M${x0 - 20} ${y0 + h + 14}H${x0 + w + 10}V${y0 + h + 62}H${x0 - 20}Z`} fill="#4a2a2c" /><path d={`M${x0 - 20} ${y0 + h + 24}H${x0 + w + 10}`} stroke="#7a5a50" strokeWidth={24} strokeDasharray="5 6" opacity={0.55} /><rect x={x0 + 8} y={y0 + 6} width={w - 26} height={h - 20} fill="none" stroke="#f0c96a" strokeWidth={7} /><rect x={x0 + 24} y={y0 + 22} width={w - 58} height={h - 52} fill="none" stroke="#f0c96a" strokeWidth={2.5} /><circle cx={x0 + w / 2 - 5} cy={y0 + h / 2 - 4} r={98} fill="#f0c96a" /><circle cx={x0 + w / 2 - 5} cy={y0 + h / 2 - 4} r={84} fill="#7c1822" /><path d={P(star(x0 + w / 2 - 5, y0 + h / 2 - 4, 72, 24, 8, TAU * t / 8))} fill="#f0c96a" />{[-1, 1].map((s) => <path key={s} d={`M${x0 + w / 2 - 5 + s * 130} ${y0 + h / 2 - 4}q${s * 40} -50 ${s * 90} 0q${s * -40} 50 ${s * -90} 0`} fill="none" stroke="#f0c96a" strokeWidth={6} />)}
  </Sv>;
};
