import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** gula-gula reben berlipat | lipatan beralun bergerak seperti gelombang | latar mint | sisi | garis gelombang 3D | pelangi lembut | atas */
export const X0218RibbonCandy: React.FC = () => {
  const t = useT();
  const col = ['#ff8fa8', '#fff4f0', '#ffd36e', '#fff4f0', '#7fd6b8', '#fff4f0', '#8fb8ff', '#fff4f0', '#c79bf2'], M = 260, cyc = 5;
  const pt = (u: number, v: number) => { const a = TAU * (u * cyc - t), x = -60 + u * 2040 + 108 * Math.sin(2 * a), y = 700 + 165 * Math.cos(a) + 26 * Math.sin(TAU * (u * 2 + t)); return [x + v * 90, y - v * 150]; };
  const segs: React.ReactNode[] = [];
  const order = N(M).map((i) => ({i, d: Math.cos(TAU * ((i / M) * cyc - t) * 2)})).sort((a, b) => a.d - b.d);
  order.forEach(({i, d}) => { const u = i / M, u2 = (i + 1.35) / M; col.forEach((c, k) => { const v = k / col.length - 0.5, w = (k + 1.03) / col.length - 0.5; segs.push(<path key={`${i}-${k}`} d={P([pt(u, v), pt(u2, v), pt(u2, w), pt(u, w)])} fill={mix(c, d > 0 ? '#ffffff' : '#7a3a68', d > 0 ? 0.3 * d ** 6 : -0.36 * d)} />); }); });
  return <Sv bg="#bfeede"><defs><R id="b" x={0.5} y={0.35} r={0.8} s="0 #e6fbf3, .6 #bfeede, 1 #8ed3bf" /></defs><rect width={W} height={H} fill="url(#b)" />
    {rnd(6, 24, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 1080 + 16 * wave(t, 1, q[2])} r={10 + q[3] * 50} fill="#fff" opacity={0.2} />)}
    <ellipse cx={960} cy={985} rx={1000} ry={44} fill="#4c9a86" opacity={0.3} />{segs}
  </Sv>;
};
