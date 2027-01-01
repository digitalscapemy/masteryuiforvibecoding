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
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** biskut kepingan salji atas rak penyejuk | aising melukis simetri enam | rak dawai | atas | garis putih simetri | biru ais, coklat | corak tepi */
export const X0233SnowflakeCookies: React.FC = () => {
  const t = useT();
  const AR = [['M0 0V-140', 'M0 -60L-34 -94M0 -60L34 -94', 'M0 -96L-28 -124M0 -96L28 -124', 'M0 -30L-16 -46M0 -30L16 -46'], ['M0 0V-132', 'M0 -48L-40 -71V-104M0 -48L40 -71V-104', 'M-18 -120L0 -142L18 -120', 'M0 -84L-20 -96M0 -84L20 -96'], ['M0 0V-90', 'M0 -90L-24 -116L0 -142L24 -116Z', 'M0 -40Q-46 -56 -38 -104M0 -40Q46 -56 38 -104', 'M-52 -90V-90M52 -90V-90'], ['M0 0V-142', 'M0 -50Q-30 -60 -34 -90Q-10 -90 0 -66Q10 -90 34 -90Q30 -60 0 -50', 'M-24 -126Q0 -112 24 -126', 'M0 -26L-22 -38M0 -26L22 -38']];
  const pos: number[][] = []; N(3).forEach((r) => N(r % 2 ? 5 : 6).forEach((c) => pos.push([(r % 2 ? 320 : 160) + c * 352 - (r % 2 ? 0 : 80) + 40, 180 + r * 360])));
  return <Sv bg="#bfe0ee"><defs><R id="b" r={0.75} s="0 #e0f3fa, .6 #c2e3f0, 1 #8fc0d8" /><R id="c" x={0.42} y={0.36} r={0.7} s="0 #7a4629, .7 #5b301a, 1 #43210f" /></defs><rect width={W} height={H} fill="url(#b)" />
    {rnd(5, 60, 4).map((q, i) => <path key={i} d={`M${q[0] * 1920} ${q[1] * 1080}l${(q[2] - 0.5) * 300} ${(q[3] - 0.5) * 200}`} stroke="#fff" strokeWidth={2} opacity={0.35} />)}
    {pos.map(([x, y], i) => { const ph = i / pos.length, u = fr(t - ph), a = i * 11; return <g key={i} transform={tr(x, y, 1, a)}><circle cx={9} cy={14} r={172} fill="#4f86a3" opacity={0.4} /><path d={S(N(48).map((k) => { const b = (k / 48) * TAU, q = 170 + (k % 2 ? 4 : -3); return [q * Math.cos(b), q * Math.sin(b)]; }))} fill="url(#c)" /><circle r={160} fill="none" stroke="#8a5535" strokeWidth={3} opacity={0.6} />{rnd(i + 20, 26, 3).map((q, k) => <circle key={k} cx={(q[0] - 0.5) * 230} cy={(q[1] - 0.5) * 230} r={2 + q[2] * 3} fill={k % 2 ? '#381a0c' : '#9a6442'} opacity={0.5} />)}
      {AR[i % 4].map((d, j) => { const s = cl((u - 0.04 - j * 0.11) / 0.11), e = seg(u, 0.84, 0.97); return s > 0 && e < 1 ? <g key={j} opacity={1 - e}>{N(6).map((k) => <g key={k} transform={rot(k * 60)} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={d.includes('V-90M') ? undefined : `${s * 1.001} 2`}><path d={d} pathLength={1} stroke="#2b1207" strokeWidth={13} opacity={0.5} transform="translate(2 4)" /><path d={d} pathLength={1} stroke="#fdfeff" strokeWidth={11} opacity={d.includes('V-90M') ? s : 1} /></g>)}</g> : null; })}<circle r={13 * win(u, 0.02, 0.08, 0.86, 0.97)} fill="#fdfeff" /></g>; })}
    {rnd(11, 50, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 1080} r={2 + q[2] * 4} fill="#fff" opacity={0.5 + 0.4 * wave(t, 2, q[3])} />)}
  </Sv>;
};
