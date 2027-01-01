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

/** wilayah jubin heksagon menyala dari nod ke nod. */
export const U0706HexTileRegions: React.FC = () => { const t = useT(); const s = 62, I = (x: N, y: N, z: N) => [960 + x, 590 + y * 0.56 - z]; const hx: N[][] = []; for (let r = -8; r <= 8; r++) for (let q = -11; q <= 11; q++) { const x = (q + (r & 1) * 0.5) * s * 1.732, y = r * s * 1.5; const d = Math.hypot(x / 1060, y / 790); const nz = Math.sin(q * 0.9 + r * 0.6) + Math.cos(q * 0.5 - r * 0.8); if (d < 0.86 + nz * 0.09) hx.push([x, y, nz, q, r]); } const nd = [[-520, -130], [180, -330], [560, 190], [-120, 330]]; hx.sort((a, b) => a[1] - b[1]);
  return <><Sv><defs><LG id="s" c={['#0c2f3a', '#14505a']} /></defs><rect width={W} height={H} fill="url(#s)" />
    {hx.map(([x, y, nz, q, r], i) => { let w = 0, isN = false; nd.forEach(([a, b], k) => { const d = Math.hypot(x - a, y - b); w = Math.max(w, pulse(d / 1500, md(t * 2 + k * 0.25), 0.035) * Math.max(0, 1 - d / 900)); if (d < 54) isN = true; }); const z = 12 + (nz > 0.6 ? (nz - 0.6) * 26 : 0) + w * 54 + (isN ? 40 : 0), base = isN ? '#ff8a4a' : nz > 0.9 ? '#f0d9a0' : nz > -0.2 ? '#4fb0a3' : '#2f8a8c', c = mx(base, '#fff3c4', w * 0.95); const p = ra(6, (k) => { const a = (k + 0.5) / 6 * TAU; return [x + Math.cos(a) * s * 0.94, y + Math.sin(a) * s * 0.94]; }); const T = p.map((v) => I(v[0], v[1], z)), B = p.map((v) => I(v[0], v[1], -26)); return <g key={i}><path d={pg([T[0], T[1], B[1], B[0]])} fill={mx(c, '#06202a', 0.5)} /><path d={pg([T[1], T[2], B[2], B[1]])} fill={mx(c, '#06202a', 0.34)} /><path d={pg([T[5], T[0], B[0], B[5]])} fill={mx(c, '#06202a', 0.6)} /><path d={pg([T[2], T[3], B[3], B[2]])} fill={mx(c, '#06202a', 0.28)} /><path d={pg(T)} fill={c} stroke={mx(c, '#ffffff', 0.35)} strokeWidth={2} />{isN ? (() => { const o = I(x, y, z); return <g transform={`translate(${o[0]} ${o[1]})`}>{[0, 1, 2].map((k) => <g key={k}><path d={`M-26 ${-k * 19 - 2}v-14l26 -9l26 9v14l-26 9Z`} fill={['#fff', '#ffe3cf', '#fff'][k]} stroke="#8a3f1a" strokeWidth={2.5} /><circle cx={12} cy={-k * 19 - 2} r={3} fill={wave(t, 5, k * 0.3) > 0 ? '#23b58c' : '#ff8a4a'} /></g>)}</g>; })() : (q * 7 + r * 13) % 9 === 0 && nz > 0.1 ? (() => { const o = I(x, y, z); return <g transform={`translate(${o[0]} ${o[1]})`}><path d="M-14 0L0 -34L14 0Z" fill="#1f6a5f" /><path d="M0 -34L14 0H0Z" fill="#124a45" /></g>; })() : null}</g>; })}
    {nd.map(([x, y], i) => { const o = I(x, y, 130), b = nd[(i + 1) % 4], p = I(b[0], b[1], 130), m = [(o[0] + p[0]) / 2, Math.min(o[1], p[1]) - 150]; return <g key={i}><path d={`M${o.join(' ')}Q${m.join(' ')} ${p.join(' ')}`} stroke="#ffcf9f" strokeWidth={5} fill="none" strokeDasharray="4 16" strokeLinecap="round" strokeDashoffset={-20 * 9 * t} /></g>; })}
  </Sv><Gr a={0.05} /></>; };
