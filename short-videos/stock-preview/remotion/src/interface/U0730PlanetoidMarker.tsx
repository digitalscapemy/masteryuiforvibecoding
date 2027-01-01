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

/** Putar titik 3D (paksi y lalu x) dan unjur: [x, y, kedalaman, skala]. */
const p3 = (x: N, y: N, z: N, ry: N, rx: N, cx: N, cy: N, f = 1400): N[] => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = -x * Math.sin(ry) + z * Math.cos(ry), c = y * Math.cos(rx) - b * Math.sin(rx), d = y * Math.sin(rx) + b * Math.cos(rx), k = f / (f + d); return [cx + a * k, cy + c * k, d, k]; };

/** penanda bendera kosong pada planet kecil yang berputar. */
export const U0730PlanetoidMarker: React.FC = () => { const t = useT(); const R = 300, cx = 1180, cy = 620; const LA = [90, 54, 18, -18, -54, -90], V: N[][][] = LA.map((la, j) => ra(12, (i) => { const r = mulberry32(j * 40 + i + 3)(), a = la * Math.PI / 180, o = (i + (j % 2) * 0.5) / 12 * TAU, q = R * (0.93 + r * 0.14); return [Math.cos(a) * Math.cos(o) * q, -Math.sin(a) * q, Math.cos(a) * Math.sin(o) * q]; })); const ry = TAU * t, rx = -0.42; const tr: {p: N[][]; z: N; c: string}[] = []; const cr = mulberry32(8); const P = (v: N[]) => p3(v[0], v[1], v[2], ry, rx, cx, cy, 2600); for (let j = 0; j < 5; j++) for (let i = 0; i < 12; i++) { const k = (i + 1) % 12, o = j % 2; const A = V[j][i], B = V[j][k], C = V[j + 1][i], D = V[j + 1][k]; for (const T of o ? [[A, B, D], [A, D, C]] : [[A, B, C], [B, D, C]]) { const q = T.map(P); const m = [0, 1, 2].map((z) => (T[0][z] + T[1][z] + T[2][z]) / 3); const bs = cr(); const ar = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]); const n = P(m), lx = (n[0] - cx) / R, ly = (n[1] - cy) / R, zz = -n[2] / R; const l = cl(0.42 - lx * 0.34 - ly * 0.5 + zz * 0.3); if (n[2] < 40) tr.push({p: q, z: n[2], c: mx('#173a5a', mx(bs > 0.62 ? '#ff8f7a' : bs > 0.25 ? '#3fc0a8' : '#57d0c0', '#ffffff', 0.12), l)}); } } tr.sort((a, b) => b.z - a.z);
  const ob: {z: N; g: React.ReactNode}[] = ra(9, (i) => { const a = i / 9 * TAU, la = [0.15, 0.6, -0.1, 0.4, 0.75, 0.1, 0.5, -0.2, 0.3][i], v = (q: N) => P([Math.cos(la) * Math.cos(a) * q, -Math.sin(la) * q, Math.cos(la) * Math.sin(a) * q]); const b = v(R * 0.98), e = v(R * 1.26), dx = e[0] - b[0], dy = e[1] - b[1], w = 22; const nx = -dy / (Math.hypot(dx, dy) || 1) * w, ny = dx / (Math.hypot(dx, dy) || 1) * w; return {z: b[2], g: <g key={i}><path d={pg([[b[0] - nx * 0.25, b[1] - ny * 0.25], [b[0] + nx * 0.25, b[1] + ny * 0.25], [b[0] + dx * 0.3, b[1] + dy * 0.3]])} fill="#7a4f5a" /><path d={pg([[b[0] + dx * 0.24 - nx, b[1] + dy * 0.24 - ny], [b[0] + dx * 0.24 + nx, b[1] + dy * 0.24 + ny], [e[0], e[1]]])} fill="#2f8f7f" /><path d={pg([[b[0] + dx * 0.24, b[1] + dy * 0.24], [b[0] + dx * 0.24 + nx, b[1] + dy * 0.24 + ny], [e[0], e[1]]])} fill="#1f6a66" /></g>}; });
  const top = P([0, -R, 0]), tip = P([0, -R - 300, 0]); const fl = ra(9, (i) => { const u = i / 8; return [tip[0] + u * 210, tip[1] + 8 + Math.sin(TAU * (t * 4 - u * 0.8)) * 15 * u]; });
  return <><Sv><defs><radialGradient id="b" cx=".6" cy=".55"><stop offset="0" stopColor="#3b2a78" /><stop offset="1" stopColor="#120a30" /></radialGradient><RG id="g" c="#5fd0c8" a={0.45} /></defs><rect width={W} height={H} fill="url(#b)" />{ra(90, (i) => <path key={i} d="M0 -5L1.4 -1.4L5 0L1.4 1.4L0 5L-1.4 1.4L-5 0L-1.4 -1.4Z" fill="#fff" opacity={0.3 + 0.6 * Math.abs(wave(t, 1 + i % 3, i * 0.13))} transform={`translate(${md(i * 0.7548) * 1920} ${md(i * 0.5698) * 1080}) scale(${0.6 + i % 3 * 0.5})`} />)}<circle cx={cx} cy={cy} r={520} fill="url(#g)" />
    {[[300, 260, 60, '#ff8f7a'], [520, 840, 34, '#ffd27a'], [150, 700, 22, '#8f7bff']].map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${(y as N) + wave(t, 1, i * 0.3) * 12}) rotate(${t * 360 * (i % 2 ? 1 : -1)})`}>{ra(7, (k) => <path key={k} d={pg([[0, 0], [Math.cos(k / 7 * TAU) * (r as N), Math.sin(k / 7 * TAU) * (r as N)], [Math.cos((k + 1) / 7 * TAU) * (r as N), Math.sin((k + 1) / 7 * TAU) * (r as N)]])} fill={mx(c as string, k % 2 ? '#ffffff' : '#2b1a5a', 0.1 + (k % 3) * 0.12)} />)}</g>)}
    {ob.filter((q) => q.z > 0).map((q) => q.g)}{tr.map((q, i) => <path key={i} d={pg(q.p)} fill={q.c} stroke={q.c} strokeWidth={1.5} strokeLinejoin="round" />)}
    <path d={`M${top[0]} ${top[1] + 14}L${tip[0]} ${tip[1]}`} stroke="#e9e3ff" strokeWidth={12} strokeLinecap="round" /><circle cx={tip[0]} cy={tip[1] - 6} r={12} fill="#ffd27a" />{ra(8, (i) => <path key={i} d={pg([fl[i], fl[i + 1], [fl[i + 1][0], fl[i + 1][1] + 128], [fl[i][0], fl[i][1] + 128]])} fill={mx('#ff7f6a', i % 2 ? '#ffb39f' : '#d9553f', 0.25 + 0.25 * Math.sin(TAU * (t * 4 - i * 0.12)))} />)}{ob.filter((q) => q.z <= 0).sort((a, b) => b.z - a.z).map((q) => q.g)}
  </Sv><Gr a={0.06} /></>; };
