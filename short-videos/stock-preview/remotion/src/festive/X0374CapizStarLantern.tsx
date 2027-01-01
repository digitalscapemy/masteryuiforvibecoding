import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** lentera bintang kapis Filipina | warna berkejaran dari pusat | beranda malam | depan | geometri radial | magenta, hijau, kuning | sisi */
export const X0374CapizStarLantern: React.FC = () => {
  const t = useT();
  const C = ['#ff2e8a', '#ffd23a', '#2fd67a', '#2fa8ff', '#ff7a2a', '#b04aff'], cx = 960, cy = 480;
  const cell = (pts: number[][], r: number, k: number, i: string) => { const ph = r * 0.9 - t * 6 + k * 0, a = ((Math.floor(ph) % 6) + 6) % 6, f = fr(ph), col = mix(C[a], C[(a + 1) % 6], seg(f, 0.72, 1)), br = 0.72 + 0.28 * Math.sin(TAU * (r * 0.5 - t * 3)); return <path key={i} d={P(pts)} fill={mix('#3a1f4a', col, br)} stroke="#f6e9d0" strokeWidth={4.5} strokeLinejoin="round" />; };
  const pol = (r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)], sw = 3.5 * wave(t, 1);
  return <Sv bg="#140a2e"><defs><R id="b" x={0.5} y={0.45} r={0.75} s="0 #5a2a7a, .5 #2a1450, 1 #10081f" /><R id="g" s={`0 ${C[0]} .5, 1 ${C[0]} 0`} /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(5, 46, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 1000} r={12 + q[2] * 34} fill={C[i % 6]} opacity={0.1 + 0.07 * wave(t, 1 + (i % 3), q[3])} />)}{[-1, 1].map((s) => <g key={s} transform={`translate(960 0) scale(${s} 1)`}>{[[960, 120, 150], [960, 40, 110], [960, 230, 170]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 3 * wave(t, 1, i / 3)})`}><path d="M0 0Q190 -70 380 20Q190 -20 0 14Z" fill="#1f4a3a" />{N(11).map((k) => <path key={k} d={`M${30 + k * 31} ${-10 - 24 * Math.sin(k * 0.3)}q36 30 30 84q-34 -40 -50 -78z`} fill={k % 2 ? '#1f4a3a' : '#2a6048'} />)}</g>)}</g>)}
    <path d="M0 90Q480 30 960 90T1920 90" stroke="#0a0614" strokeWidth={6} fill="none" />{N(24).map((i) => <circle key={i} cx={i * 83 + 8} cy={90 - 46 * Math.sin(((i * 83 + 8) / 960) * Math.PI) * (i * 83 < 960 ? 0.66 : -0.66)} r={10} fill={C[i % 6]} opacity={0.65 + 0.35 * wave(t, 3, i / 6)} />)}
    <g transform={rot(sw, 960, -200)}><path d="M960 60V160" stroke="#f6e9d0" strokeWidth={6} /><circle cx={cx} cy={cy} r={520} fill="url(#g)" opacity={0.5 + 0.15 * wave(t, 3)} />{[-1, 1].map((s) => { const [x, y] = pol(360, Math.PI / 2 + s * 0.62 - s * 0.0); return <g key={s} transform={`translate(${x} ${y}) rotate(${-sw * 1.2 + s * -4 + 4 * wave(t, 2, 0.2)})`}>{N(5).map((k) => <path key={k} d={`M${-28 + k * 14} 0L${-46 + k * 23} 220`} stroke={C[(k + 1) % 6]} strokeWidth={10} strokeLinecap="round" />)}{N(6).map((k) => <rect key={k} x={-38 - k * 1} y={50 + k * 24} width={76 + k * 2} height={6} fill="#f6e9d0" opacity={0.6} />)}<circle r={30} fill="#ffd23a" stroke="#f6e9d0" strokeWidth={5} /></g>; })}
      {N(20).map((i) => { const a = (i / 20) * TAU - Math.PI / 2, b = ((i + 1) / 20) * TAU - Math.PI / 2; return N(2).map((k) => cell([pol(318 + k * 36, a), pol(354 + k * 36, a), pol(k ? 408 : 360, (a + b) / 2), pol(354 + k * 36, b), pol(318 + k * 36, b)], 4.6 + k * 0.8, i, `r${i}${k}`)); })}
      {N(5).map((i) => { const a = (i / 5) * TAU - Math.PI / 2, da = Math.PI / 5; return [-1, 1].map((s) => { const Q = (u: number, v: number) => { const o = [0, 0], tip = pol(390, a), nk = pol(150, a + s * da); return [cx + o[0] + (tip[0] - cx) * u * (1 - v) + (nk[0] - cx) * v * 1, cy + o[1] + (tip[1] - cy) * u * (1 - v) + (nk[1] - cy) * v * 1]; }; return N(5).map((k) => { const tip = pol(390, a), nk = pol(150, a + s * da), m = (r: number) => [lp(cx, tip[0], r), lp(cy, tip[1], r)], e = (r: number) => { const b = [lp(nk[0], tip[0], r), lp(nk[1], tip[1], r)]; return b; }; void Q; const r0 = k / 5, r1 = (k + 1) / 5; return cell(k === 0 ? [[cx, cy], m(r1), e(0)] : [m(r0), m(r1), e(r1 === 1 ? 1 : (k + 0) / 5 + 0.0), e((k - 1) / 5)], k + 0.5, i, `s${i}${s}${k}`); }); }); })}
      {N(10).map((i) => { const a = (i / 10) * TAU - Math.PI / 2, b = ((i + 1) / 10) * TAU - Math.PI / 2; return cell([[cx, cy], pol(74, a), pol(82, (a + b) / 2), pol(74, b)], 0.2, i, `c${i}`); })}<circle cx={cx} cy={cy} r={22} fill="#fffbe6" /></g>
  </Sv>;
};
