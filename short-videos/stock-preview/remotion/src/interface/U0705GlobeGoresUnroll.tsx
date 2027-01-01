import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** glob dikupas menjadi jalur peta dengan nod tepi. */
const LD: [N, N, N, N][] = [[-100, 45, 34, 22], [-88, 20, 14, 12], [-62, -12, 20, 22], [-68, -38, 9, 16], [10, 50, 22, 12], [18, 8, 26, 26], [26, -20, 13, 16], [60, 55, 44, 16], [80, 24, 15, 15], [108, 36, 26, 16], [134, -25, 21, 12], [112, 2, 14, 7], [-40, 72, 13, 8]];
export const U0705GlobeGoresUnroll: React.FC = () => { const t = useT(); const k = 0.5 - 0.5 * Math.cos(TAU * t), n = 12, cx = 960, cy = 590, R = 330; const spin = TAU * t; const gores = ra(n, (g) => { const l0 = -180 + g * 30, l1 = l0 + 30, fl = 118 * (g - (n - 1) / 2); const pt = (lo: N, la: N) => { const a = la * Math.PI / 180, L = lo * Math.PI / 180 + 0, sx = Math.sin(L * (1 - k * 0) + 0) * Math.cos(a) * R, sy = -Math.sin(a) * R, z = Math.cos(L) * Math.cos(a); const w = (lo - (l0 + l1) / 2) / 15, fx = fl + w * 58 * Math.cos(a), fy = -la / 90 * 330; return [cx + lp(sx, fx, k), cy + lp(sy, fy, k), z]; }; const mz = Math.cos((l0 + 15) * Math.PI / 180); return {g, mz, vis: k > 0.12 || mz > -0.1, pt, l0, l1}; }).sort((a, b) => a.mz - b.mz);
  const nodes: [N, N][] = [[-118, 35], [-78, 40], [-48, -22], [2, 50], [30, -28], [78, 22], [104, 2], [138, 36], [150, -33]];
  return <><Sv><defs><LG id="s" c={['#f7ecd2', '#f0d9ae']} /><RG id="g" c="#ff6a4a" a={0.9} m="#fff2c0" /></defs><rect width={W} height={H} fill="url(#s)" />{ra(7, (i) => <path key={i} d={`M0 ${100 + i * 150}H1920`} stroke="#e3c78f" strokeWidth={3} strokeDasharray="4 16" strokeLinecap="round" />)}<ellipse cx={cx} cy={965} rx={lp(300, 760, k)} ry={24} fill="#b58f4f" opacity={0.35} />
    <g opacity={1 - k * 1.6 > 0 ? 1 - k * 1.6 : 0}><path d={`M${cx} ${cy + 330}V960M${cx - 120} 970H${cx + 120}`} stroke="#8a5f2a" strokeWidth={20} strokeLinecap="round" /><path d={`M${cx - 60} ${cy - 372}A377 377 0 0 1 ${cx + 60} ${cy + 372}`} stroke="#8a5f2a" strokeWidth={16} fill="none" /></g>
    {gores.map(({g, mz, pt, l0, l1, vis}) => { if (!vis && mz < -0.3) return null; const e = [...ra(19, (i) => pt(l0, -90 + i * 10)), ...ra(19, (i) => pt(l1, 90 - i * 10))]; const sh = cl((1 - mz) * 0.3 * (1 - k)); const o = mz < 0 ? cl(k * 5) : 1; return <g key={g} opacity={o}><defs><clipPath id={'c' + g}><path d={pg(e)} /></clipPath></defs><path d={pg(e)} fill={mx('#3fa7ad', '#124a5c', sh)} /><g clipPath={`url(#c${g})`}>{LD.map(([lo, la, w, h], i) => { if (lo + w < l0 || lo - w > l1) return null; const p = ra(20, (q) => { const a = q / 20 * TAU, r = 1 + 0.16 * Math.sin(a * 3 + i) + 0.1 * Math.sin(a * 5 + i * 2); return pt(cl(lo + Math.cos(a) * w * r, l0 - 2, l1 + 2), la + Math.sin(a) * h * r); }); return <path key={i} d={pg(p)} fill={mx(['#f2c069', '#e9a552', '#d9c27a'][i % 3], '#5c3a1a', sh)} />; })}{[-60, -30, 0, 30, 60].map((la) => <path key={la} d={pg(ra(5, (q) => pt(lp(l0, l1, q / 4), la)), false)} stroke="#fff" strokeOpacity={0.3} strokeWidth={3} fill="none" />)}</g><path d={pg(e)} fill="none" stroke="#fdf6e3" strokeWidth={lp(2, 6, k)} strokeLinejoin="round" /></g>; })}
    {nodes.map(([lo, la], i) => { const g = Math.floor((lo + 180) / 30), G = gores.find((q) => q.g === g)!, p = G.pt(lo, la), o = cl((p[2] > 0 ? 1 : k * 4)), b = pulse(md(t * 3), i / 9, 0.08); return <g key={i} opacity={o} transform={`translate(${p[0]} ${p[1]})`}><circle r={46} fill="url(#g)" opacity={0.25 + b * 0.75} /><circle r={11} fill="#d9402f" stroke="#fff" strokeWidth={4} /><circle r={11 + b * 34} fill="none" stroke="#d9402f" strokeWidth={4} opacity={b} /></g>; })}
  </Sv><Gr a={0.08} /></>; };
