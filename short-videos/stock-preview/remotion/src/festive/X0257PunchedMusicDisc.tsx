import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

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

/** cakera muzik logam berlubang | cakera berputar atas mesin | kotak kayu antik | tiga suku | ukiran antik | tembaga, hijau | kanan */
export const X0257PunchedMusicDisc: React.FC = () => {
  const t = useT();
  const cx = 680, cy = 470, R0 = 350, sq = 0.94, rings = N(9).map((r) => ({r: 110 + r * 26, n: 9 + r * 3}));
  return <Sv bg="#23382f"><defs><R id="b" x={0.35} y={0.45} r={0.85} s="0 #4a6b5a, .5 #2c463a, 1 #12201a" /><R id="d" x={0.38} y={0.3} r={0.85} s="0 #ffe2b0, .35 #e29a56, .75 #a95a26, 1 #6b300f" /><G id="w" v s="0 #8a4d28, 1 #4a2410" /><G id="br" d="0 0 1 1" s="0 #fff0b8, .5 #d99e38, 1 #8a5a12" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(12).map((i) => <path key={i} d={`M${i * 170 + 40} 0V900`} stroke="#5f8570" strokeWidth={2} opacity={0.35} />)}{N(12).map((i) => N(6).map((j) => <path key={`${i}${j}`} d={`M${i * 170 + 40} ${j * 160 + 40}q24 -34 0 -60q-24 26 0 60M${i * 170 + 40} ${j * 160 + 40}q34 -4 44 -34q-36 -2 -44 34M${i * 170 + 40} ${j * 160 + 40}q-34 -4 -44 -34q36 -2 44 34`} fill="#5f8570" opacity={0.28} />))}
    <rect y={900} width={W} height={180} fill="#3b1e10" /><rect y={900} width={W} height={12} fill="#7a4526" /><ellipse cx={cx} cy={962} rx={560} ry={34} fill="#0d0604" opacity={0.6} />
    <path d={`M${cx - 440} 60H${cx + 440}V860H${cx - 440}Z`} fill="url(#w)" stroke="#2a1408" strokeWidth={8} /><path d={`M${cx - 404} 94H${cx + 404}V842H${cx - 404}Z`} fill="#1b0f0a" />{N(5).map((i) => <path key={i} d={`M${cx - 430} ${110 + i * 160}q10 60 0 120M${cx + 424} ${110 + i * 160}q10 60 0 120`} stroke="#b5733f" strokeWidth={4} fill="none" />)}
    <path d={`M${cx - 500} 850H${cx + 500}V956H${cx - 500}Z`} fill="url(#w)" stroke="#2a1408" strokeWidth={8} />{N(7).map((i) => <path key={i} d={`M${cx - 420 + i * 140} 903l30 -24l30 24l-30 24z`} fill="none" stroke="url(#br)" strokeWidth={6} />)}
    <g transform={`translate(${cx} ${cy})`}><circle r={R0 + 10} fill="#000" opacity={0.5} cx={12} cy={16} /><g transform={rot(360 * t)}><circle r={R0} fill="url(#d)" /><path d={N(72).map((i) => { const a = (i / 72) * TAU; return `M${(R0 - 12) * Math.cos(a)} ${(R0 - 12) * Math.sin(a)}L${(R0 - 2) * Math.cos(a)} ${(R0 - 2) * Math.sin(a)}`; }).join('')} stroke="#4a2208" strokeWidth={6} />
      {rings.map(({r, n}, j) => rnd(j + 40, n, 2).map((q, i) => { const a = ((i + q[0] * 0.5) / n) * 360, l = 8 + Math.floor(q[1] * 3) * 9; return <rect key={`${j}${i}`} x={-l / 2} y={-r - 5} width={l} height={11} rx={4} fill="#1b0f0a" transform={rot(a)} />; }))}{N(6).map((i) => <path key={i} d="M0 -40Q30 -64 0 -92Q-30 -64 0 -40Z" fill="#8a4216" stroke="#ffe2b0" strokeWidth={3} transform={rot(i * 60)} />)}<circle r={26} fill="url(#br)" stroke="#5c3608" strokeWidth={5} /></g>
      <path d={`M-210 -250A${R0 - 24} ${R0 - 24} 0 0 1 60 -322L40 -120A130 130 0 0 0 -90 -96Z`} fill="#fff" opacity={0.13} /><path d={`M210 250A${R0 - 24} ${R0 - 24} 0 0 1 -60 322L-40 120A130 130 0 0 0 90 96Z`} fill="#fff" opacity={0.08} /></g>
    <rect x={cx - 380} y={cy - 24} width={760} height={48} rx={8} fill="url(#br)" stroke="#5c3608" strokeWidth={5} /><path d={`M${cx - 370} ${cy - 14}H${cx + 370}`} stroke="#fff6d2" strokeWidth={5} opacity={0.7} /><circle cx={cx} cy={cy} r={34} fill="#fff0b8" stroke="#5c3608" strokeWidth={6} /><circle cx={cx} cy={cy} r={12} fill="#5c3608" />
    {rings.map(({r}, j) => <g key={j} transform={`translate(${cx + r} ${cy}) ${rot(-360 * t * (4 + (j % 3)))}`}><path d={P(star(0, 0, 14, 7, 8))} fill="#e9edf0" stroke="#4a5560" strokeWidth={2} /></g>)}
    {N(8).map((i) => { const k = fr(i / 8 + t), x = 1120 + k * 620, y = 420 + 70 * Math.sin(TAU * (k + i * 0.13)) - 120 * k; return <g key={i} transform={tr(x, y, 0.8 + 0.5 * Math.sin(k * 3), 12 * Math.sin(TAU * k + i))} opacity={0.85 * Math.sin(k * Math.PI)}><ellipse rx={20} ry={15} fill="#e9b65c" transform="rotate(-20)" /><path d={i % 2 ? 'M17 -4V-84Q46 -70 42 -38' : 'M17 -4V-84H76V-16'} stroke="#e9b65c" strokeWidth={7} fill="none" />{i % 2 ? null : <ellipse cx={59} cy={-12} rx={20} ry={15} fill="#e9b65c" transform="rotate(-20 59 -12)" />}</g>; })}
  </Sv>;
};
