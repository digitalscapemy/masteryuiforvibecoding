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

/** hablur besar berpecah kepada serpihan tersusun dan bercantum. */
export const U0756ShardedGem: React.FC = () => { const t = md(useT() + 0.4); const k = hold(t, 0.12, 0.34, 0.6, 0.86), cx = 1000, cy = 470, n = 8, R = 230, ry = TAU * t, rx = -0.24; const ring = (y: N, r: N) => ra(n, (i) => [Math.cos(i / n * TAU) * r, y, Math.sin(i / n * TAU) * r]); const T = [0, -330, 0], A = ring(-150, R), B = ring(40, R * 1.08), D = [0, 380, 0]; const tr: {p: N[][]; s: N}[] = []; ra(n, (i) => { const j = (i + 1) % n; tr.push({p: [T, A[i], A[j]], s: i}, {p: [A[i], B[i], A[j]], s: i}, {p: [A[j], B[i], B[j]], s: i}, {p: [B[i], D, B[j]], s: i}, {p: [[0, -150, 0], A[i], [0, 40, 0]].slice(0, 0), s: i}); tr.push({p: [T, A[i], [0, 20, 0]], s: i}, {p: [A[i], B[i], [0, 20, 0]], s: i}, {p: [B[i], D, [0, 20, 0]], s: i}, {p: [T, [0, 20, 0], A[j]], s: i}, {p: [A[j], [0, 20, 0], B[j]], s: i}, {p: [B[j], [0, 20, 0], D], s: i}); }); const C = ['#b46bff', '#ff7ad0', '#8f5bff', '#ff9fe0', '#7a4ff0', '#d98bff', '#ff6fb8', '#a57bff']; const q = tr.filter((z) => z.p.length).map((z, i) => { const a = (z.s + 0.5) / n * TAU, o = k * 250, oy = k * Math.sin(z.s * 2.4) * 110; const p = z.p.map((v) => p3(v[0] + Math.cos(a) * o, v[1] * 0.92 + oy + wave(t, 2, z.s / 8) * 10 * k, v[2] + Math.sin(a) * o, ry, rx, cx, cy, 1900)); const ux = p[1][0] - p[0][0], uy = p[1][1] - p[0][1], vx = p[2][0] - p[0][0], vy = p[2][1] - p[0][1]; const N1 = [0, 1, 2].map((m) => p[m]); const e1 = [N1[1][0] - N1[0][0], N1[1][1] - N1[0][1], N1[1][2] - N1[0][2]], e2 = [N1[2][0] - N1[0][0], N1[2][1] - N1[0][1], N1[2][2] - N1[0][2]]; const nn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]], l = Math.hypot(...nn) || 1, sg = nn[2] > 0 ? -1 : 1; const li = cl(0.42 + sg * (-nn[0] / l * 0.35 - nn[1] / l * 0.5 - nn[2] / l * 0.25)); return {p, z: (p[0][2] + p[1][2] + p[2][2]) / 3, c: mx(mx('#2b0f5a', C[z.s], li * 1.35), '#ffffff', Math.max(0, li - 0.66) * 1.5), i, a: Math.abs(ux * vy - uy * vx)}; }).sort((a, b) => b.z - a.z);
  return <><Sv><defs><radialGradient id="b" cx=".52" cy=".44"><stop offset="0" stopColor="#5a2f9a" /><stop offset=".6" stopColor="#2b1259" /><stop offset="1" stopColor="#14072f" /></radialGradient><RG id="g" c="#ff9fe8" a={0.9} m="#fff" /><RG id="s" c="#0a0320" a={0.8} /></defs><rect width={W} height={H} fill="url(#b)" />{ra(40, (i) => <path key={i} d="M0 -8L5 0L0 8L-5 0Z" fill="#d9b0ff" opacity={0.2 + 0.4 * Math.abs(wave(t, 1 + i % 2, i * 0.2))} transform={`translate(${md(i * 0.7548) * W} ${md(i * 0.5698) * H}) scale(${0.5 + i % 4 * 0.4})`} />)}<ellipse cx={cx} cy={960} rx={lp(330, 620, k)} ry={50} fill="url(#s)" /><circle cx={cx} cy={cy} r={420} fill="url(#g)" opacity={0.25 + k * 0.5} />
    {q.map((z) => <path key={z.i} d={pg(z.p)} fill={z.c} stroke="#f0d9ff" strokeOpacity={0.4} strokeWidth={1.5} strokeLinejoin="round" />)}{k > 0.05 && ra(8, (i) => { const a = (i + 0.5) / 8 * TAU, p = p3(Math.cos(a) * 190 * k, Math.sin(i * 2.4) * 80 * k, Math.sin(a) * 190 * k, ry, rx, cx, cy, 1900); return <path key={i} d={`M${cx} ${cy}L${p[0]} ${p[1]}`} stroke="#fff" strokeWidth={3} strokeDasharray="3 13" strokeLinecap="round" strokeDashoffset={-16 * 10 * t} opacity={k * 0.7} />; })}<circle cx={cx} cy={cy} r={70 * k} fill="url(#g)" opacity={k} />
  </Sv><Gr a={0.05} /></>; };
