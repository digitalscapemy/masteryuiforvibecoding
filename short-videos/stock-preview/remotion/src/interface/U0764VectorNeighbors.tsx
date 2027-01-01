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

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** Putar titik 3D (paksi y lalu x) dan unjur: [x, y, kedalaman, skala]. */
const p3 = (x: N, y: N, z: N, ry: N, rx: N, cx: N, cy: N, f = 1400): N[] => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = -x * Math.sin(ry) + z * Math.cos(ry), c = y * Math.cos(rx) - b * Math.sin(rx), d = y * Math.sin(rx) + b * Math.cos(rx), k = f / (f + d); return [cx + a * k, cy + c * k, d, k]; };

/** titik ruang vektor berkelompok dengan garis jiran terdekat. */
const VP = (() => { const r = mulberry32(44), g = () => (r() + r() + r() - 1.5) * 1.15; const CT = [[-300, -110, 60], [220, -180, -160], [330, 120, 190], [-120, 190, -230], [-30, -20, 290], [-360, 170, 200]]; const o: N[][] = []; CT.forEach((c, k) => { for (let i = 0; i < 210; i++) o.push([c[0] + g() * 105, c[1] + g() * 90, c[2] + g() * 105, k, r()]); }); for (let i = 0; i < 420; i++) o.push([(r() - 0.5) * 1100, (r() - 0.5) * 660, (r() - 0.5) * 1100, 6, r()]); return o; })();
const NN = [30, 260, 470, 690, 900, 1100].map((q) => ({q, n: VP.map((p, i) => [Math.hypot(p[0] - VP[q][0], p[1] - VP[q][1], p[2] - VP[q][2]), i]).sort((a, b) => a[0] - b[0]).slice(1, 15).map((z) => z[1])}));
export const U0764VectorNeighbors: React.FC = () => { const t = md(useT() + 0.09); return <><Sv bg="#050609"><defs><RG id="g" c="#2b3a5f" a={0.55} /></defs><circle cx={1120} cy={540} r={860} fill="url(#g)" /></Sv><Cv t={t} d={(c, t) => { const P = (v: N[]) => p3(v[0], v[1], v[2], TAU * t, -0.34, 1120, 540, 1700); const C = ['#ff9a3c', '#4fb0ff', '#5fe08a', '#ff6fa8', '#ffd84a', '#a98bff', '#5f6b80']; c.strokeStyle = '#39455f'; c.lineWidth = 2; const B = 590, Y = 360; for (const y of [Y]) for (let i = 0; i <= 8; i++) { const u = -B + i * B / 4; for (const [a, b] of [[[u, y, -B], [u, y, B]], [[-B, y, u], [B, y, u]]]) { const p = P(a), q = P(b); c.globalAlpha = 0.4; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); } }
      NN.forEach(({q, n}, k) => { const o = hold(md(t * 1 - k / 6), 0, 0.03, 0.14, 0.18); if (o < 0.01) return; const a = P(VP[q]); n.forEach((m, i) => { const b = P(VP[m]), e = cl(o * 1.8 - i * 0.05); c.globalAlpha = o * 0.9; c.strokeStyle = C[k]; c.lineWidth = 3; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(lp(a[0], b[0], e), lp(a[1], b[1], e)); c.stroke(); }); const g = c.createRadialGradient(a[0], a[1], 0, a[0], a[1], 120); g.addColorStop(0, C[k] + 'cc'); g.addColorStop(1, C[k] + '00'); c.globalAlpha = o; c.fillStyle = g; c.fillRect(a[0] - 120, a[1] - 120, 240, 240); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(a[0], a[1], 24 + 8 * wave(t, 8), 0, TAU); c.stroke(); });
      const S = VP.map((v, i) => [...P(v), i]).sort((a, b) => b[2] - a[2]); const hot = new Map<N, N>(); NN.forEach(({q, n}, k) => { const o = hold(md(t - k / 6), 0, 0.03, 0.14, 0.18); if (o > 0) { hot.set(q, o * 1.6); n.forEach((m) => hot.set(m, o)); } }); for (const [x, y, z, k, i] of S) { const v = VP[i], h = hot.get(i) ?? 0, d = cl(0.72 - z / 1500, 0.22, 1), r = (v[3] === 6 ? 2.4 : 3.6 + v[4] * 3) * k * (1 + h * 1.1); c.globalAlpha = v[3] === 6 ? d * 0.6 : Math.min(1, d + h * 0.4); c.fillStyle = h > 0.5 ? '#ffffff' : C[v[3]]; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } }} /></>; };
