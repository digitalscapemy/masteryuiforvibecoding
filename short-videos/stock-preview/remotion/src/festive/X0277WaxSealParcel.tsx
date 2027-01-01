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

/** lilin meterai dituang dan dicop atas bungkusan | lilin meleleh merebak, cop turun | meja kayu pucat | atas serong | still life eko | kraf, merah | kiri */
export const X0277WaxSealParcel: React.FC = () => {
  const t = useT();
  const cx = 1290, cy = 640, ws = win(t, 0.02, 0.1, 0.34, 0.42), gr = seg(t, 0.1, 0.36), fade = 1 - seg(t, 0.93, 0.985), st = win(t, 0.4, 0.5, 0.6, 0.72), prs = seg(t, 0.49, 0.52), R1 = (8 + 128 * gr + 14 * prs), blob = (r: number, m = 1) => S(N(18).map((i) => { const a = (i / 18) * TAU, q = r * (1 + m * (0.05 * Math.sin(i * 2.3) + 0.05 * Math.cos(i * 1.1 + 2))); return [q * Math.cos(a), q * 0.86 * Math.sin(a)]; }));
  const drip = (k: number) => fr(t * 14 + k);
  return <Sv bg="#e8dcc8"><defs><R id="b" x={0.6} y={0.45} r={0.85} s="0 #fbf4e6, .6 #ebdfca, 1 #c4b294" /><G id="kr" d="0 0 1 1" s="0 #d3a878, .5 #c2935f, 1 #a87c4c" /><R id="wx" x={0.38} y={0.3} r={0.85} s="0 #f0575a, .45 #c21f2b, 1 #7a0c18" /><G id="br" s="0 #8a5c12, .25 #ffe9a8, .5 #dba93c, .8 #a8761c, 1 #6b450c" /><G id="wd" s="0 #4a1f14, .3 #a8563a, .6 #7a3524, 1 #3a170e" /></defs><rect width={W} height={H} fill="url(#b)" />{N(12).map((i) => <path key={i} d={S(N(6).map((q) => [q * 390, i * 94 + 12 * Math.sin(q * 1.7 + i)]), false)} stroke="#cbb993" strokeWidth={4} fill="none" opacity={0.5} />)}
    <g transform={rot(-5, 1290, 600)}><rect x={820} y={250} width={940} height={720} rx={8} fill="#6b5232" opacity={0.35} transform="translate(18 28)" /><rect x={820} y={250} width={940} height={720} rx={8} fill="url(#kr)" />{rnd(5, 120, 4).map((q, i) => <path key={i} d={`M${830 + q[0] * 920} ${260 + q[1] * 700}l${6 + q[2] * 20} ${(q[3] - 0.5) * 10}`} stroke={i % 2 ? '#8f6636' : '#e8c79a'} strokeWidth={2.5} opacity={0.5} />)}<path d="M820 250L1290 660L1760 250" fill="#cfa271" stroke="#9a7040" strokeWidth={5} /><path d="M820 970L1180 560M1760 970L1400 560" stroke="#9a7040" strokeWidth={4} opacity={0.6} />
      <path d="M800 800H1780M1560 236V984" stroke="#7a5a34" strokeWidth={14} /><path d="M800 796H1780M1556 236V984" stroke="#e9d5ac" strokeWidth={8} strokeDasharray="12 5" /></g>
    {[[1560, 820, 20], [1640, 850, -30]].map(([x, y, a], i) => <g key={i} transform={tr(x, y, 1, a + 2 * wave(t, 1, i / 2))}><path d="M0 0Q-90 -40 -190 -20" stroke="#4d6b3c" strokeWidth={6} fill="none" />{N(13).map((k) => <path key={k} d={`M${-10 - k * 14} ${-6 - 16 * Math.sin(k * 0.24)}l-14 ${k % 2 ? 30 : -32}`} stroke={k % 3 ? '#4f7a4a' : '#7fa46a'} strokeWidth={7} strokeLinecap="round" />)}</g>)}<circle cx={1556} cy={796} r={18} fill="#c21f2b" /><circle cx={1584} cy={812} r={15} fill="#e0444c" />
    {gr > 0.01 && <g transform={tr(cx, cy, Math.max(0.001, fade))} opacity={cl(fade * 3)}><path d={blob(R1)} fill="#5a3a1c" opacity={0.4} transform="translate(8 14)" /><path d={blob(R1)} fill="url(#wx)" /><path d={`M${-R1 * 0.66} ${-R1 * 0.34}Q${-R1 * 0.4} ${-R1 * 0.68} ${R1 * 0.1} ${-R1 * 0.7}`} stroke="#ffb0ac" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />{prs > 0.02 && <g opacity={prs}><ellipse rx={104} ry={88} fill="#a8172a" /><ellipse rx={104} ry={88} fill="none" stroke="#6b0a16" strokeWidth={7} /><path d="M-86 50A104 88 0 0 0 86 50" stroke="#ff8a86" strokeWidth={6} fill="none" /><g transform="scale(1 .85)"><path d={P(star(2, 4, 66, 28, 6))} fill="#ff8a86" /><path d={P(star(0, 0, 66, 28, 6))} fill="#c8283a" stroke="#6b0a16" strokeWidth={4} /></g>{N(12).map((i) => <circle key={i} cx={88 * Math.cos(i * 0.5236)} cy={74 * Math.sin(i * 0.5236)} r={4.5} fill="#ff8a86" />)}</g>}</g>}
    {ws > 0.01 && <g>{[0, 0.5].map((k) => { const q = drip(k); return ws > 0.95 ? <ellipse key={k} cx={cx} cy={lp(338, cy - 10, q * q)} rx={10} ry={10 + 12 * q} fill="#c21f2b" /> : null; })}<g transform={`translate(${cx} ${330 - 420 * (1 - ws)}) rotate(34)`}><rect x={-24} y={-330} width={48} height={330} rx={8} fill="#c21f2b" /><rect x={-16} y={-320} width={11} height={300} rx={5} fill="#f0686a" /><path d="M-24 -8Q0 26 24 -8Z" fill="#a01522" /></g><path d={`M${cx - 20} ${350 - 420 * (1 - ws)}Q${cx - 26 + 8 * wave(t, 9)} ${420 - 420 * (1 - ws)} ${cx + 30} ${440 - 420 * (1 - ws)}`} stroke="none" fill="none" /></g>}
    {st > 0.01 && <g transform={`translate(${cx} ${cy - 620 * (1 - st)})`}><ellipse cy={18} rx={120} ry={60} fill="#3b2008" opacity={0.3 * st} /><path d="M-106 -40V0A106 60 0 0 0 106 0V-40Z" fill="url(#br)" /><ellipse cy={-40} rx={106} ry={50} fill="#e9c05a" /><path d="M-34 -50H34L26 -120H-26Z" fill="url(#br)" /><path d="M-30 -120Q-66 -220 -48 -300Q-40 -370 0 -372Q40 -370 48 -300Q66 -220 30 -120Z" fill="url(#wd)" /><path d="M-26 -160Q-46 -240 -26 -320" stroke="#e9a88a" strokeWidth={10} fill="none" opacity={0.7} strokeLinecap="round" /></g>}
  </Sv>;
};
