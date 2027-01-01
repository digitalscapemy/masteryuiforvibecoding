import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** pelan mekanisme kotak muzik dan gear | gear berputar, garis terlukis | kertas pelan | depan | blueprint | biru, putih | kanan */
export const X0289JackBoxBlueprint: React.FC = () => {
  const t = useT();
  const a = 360 * t, ge = (x: number, y: number, n: number, sp: number, off = 0) => { const r = n * 6.5, L = N(n * 4).map((i) => { const b = (i / (n * 4)) * TAU, q = r + [0, 13, 13, 0][i % 4]; return [q * Math.cos(b), q * Math.sin(b)]; }); return <g transform={`translate(${x} ${y}) ${rot(sp * a + off)}`}><path d={P(L)} fill="#123f86" fillOpacity={0.55} /><circle r={r * 0.78} />{N(5).map((i) => <path key={i} d={`M0 ${-r * 0.24}V${-r * 0.78}`} transform={rot(i * 72)} />)}<circle r={r * 0.22} /><circle r={6} fill="#dcecff" /></g>; };
  const dl = (d: string, p: number, k: number) => { const s = seg(t, p, p + 0.12) - seg(t, 0.86, 0.96); return <path key={k} d={d} pathLength={1} strokeDasharray={`${s} 2`} opacity={s > 0.01 ? 1 : 0} />; };
  return <Sv bg="#0f3a80"><defs><R id="b" x={0.35} r={0.9} s="0 #1c56ab, .6 #124291, 1 #0a2a62" /></defs><rect width={W} height={H} fill="url(#b)" /><path d={N(49).map((i) => `M${i * 40} 0V1080`).join('') + N(28).map((i) => `M0 ${i * 40}H1920`).join('')} stroke="#4f86d0" strokeWidth={1.2} opacity={0.35} /><path d={N(13).map((i) => `M${i * 160} 0V1080`).join('') + N(8).map((i) => `M0 ${i * 160}H1920`).join('')} stroke="#6fa0e0" strokeWidth={2} opacity={0.35} /><rect x={40} y={40} width={1840} height={1000} fill="none" stroke="#cfe2ff" strokeWidth={4} opacity={0.7} />
    <g fill="none" stroke="#dcecff" strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round"><path d="M170 300H1130V860H170Z" /><path d="M200 330H1100V830H200Z" strokeWidth={2.5} strokeDasharray="14 9" />
      {ge(360, 620, 24, 1)}{ge(360 + 24 * 6.5 + 12 * 6.5 + 7, 620, 12, -2, 15)}{ge(360, 620 - 24 * 6.5 - 12 * 6.5 - 7, 12, -2, 15)}
      <rect x={690} y={470} width={350} height={200} fill="#123f86" fillOpacity={0.55} />{N(8).map((r) => N(9).map((c) => { const q = fr(((r * 5 + c * 3) % 11) / 11 + t * 2), y = 470 + 100 - 100 * Math.cos(q * Math.PI); return (r * 7 + c * 5) % 3 ? <circle key={`${r}${c}`} cx={720 + c * 36} cy={y} r={5} fill="#dcecff" opacity={Math.sin(q * Math.PI)} /> : null; }))}<path d="M594 590H690M594 550H690M1040 560H1130" /><path d={N(12).map((i) => `M${706 + i * 28} 690V${800 - i * 5}`).join('')} strokeWidth={9} /><path d="M696 800H1046V826H696Z" />
      <path d={P(N(160).map((i) => { const u = i / 159, b = u * TAU * 6 + 0, r = 12 + u * (62 + 8 * wave(t, 1)); return [960 + r * Math.cos(b - TAU * t), 385 + r * 0.62 * Math.sin(b - TAU * t)]; }), false)} strokeWidth={3} />
      <g transform="translate(360 300)"><path d="M0 0V-70" /><g transform={`translate(0 -70) scale(${Math.cos(TAU * 2 * t) * 0.9 + 0.001} 1)`}><path d="M0 0Q-70 0 -64 -50Q-40 -84 0 -30Q40 -84 64 -50Q70 0 0 0Z" /></g></g></g>
    <g fill="none" stroke="#ffe08a" strokeWidth={3.5} strokeLinecap="round">{dl('M170 920H1130M170 900V940M1130 900V940M190 912L170 920L190 928M1110 912L1130 920L1110 928', 0.04, 0)}{dl('M110 300V860M90 300H130M90 860H130M102 320L110 300L118 320M102 840L110 860L118 840', 0.12, 1)}{dl('M690 440H1040M690 428V452M1040 428V452', 0.2, 2)}{dl('M360 620L250 510M250 510H190', 0.28, 3)}{dl('M1000 740L1210 700H1290', 0.36, 4)}{dl('M960 385L1200 250H1290', 0.44, 5)}{dl('M540 620L640 950H760', 0.52, 6)}</g>
    <g stroke="#dcecff" strokeWidth={3} fill="none" opacity={0.85}>{[[1420, 300], [1420, 560]].map(([x, y], i) => <g key={i} transform={`translate(${x + 140} ${y})`}><path d="M-120 -60L0 -120L120 -60L0 0ZM-120 -60V70L0 130V0M120 -60V70L0 130" />{i ? <g transform="translate(60 40)"><path d={`M0 0L${26 * Math.cos(TAU * t)} ${-26 * Math.sin(TAU * t)}`} /><circle r={30} /></g> : <path d="M-120 -60L-60 -150L60 -210L0 -120" />}</g>)}</g>
    <g fill="#dcecff" opacity={0.7}>{N(5).map((i) => <rect key={i} x={1400} y={820 + i * 32} width={[300, 240, 330, 200, 270][i] * win(t, 0.3 + i * 0.06, 0.4 + i * 0.06, 0.88, 0.96)} height={9} />)}</g>
  </Sv>;
};
