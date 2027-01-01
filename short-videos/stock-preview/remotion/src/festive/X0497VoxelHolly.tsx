import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];

const VX: number[][] = (() => { const o: number[][] = [], add = (x: number, y: number, z: number, c: number) => { if (!o.some((q) => q[0] === x && q[1] === y && q[2] === z)) o.push([x, y, z, c]); }; [0, 2.15, 4.2].forEach((a, n) => { for (let u = 1; u <= 11; u++) { const w = [1, 2, 3, 2, 3, 4, 3, 3, 2, 1, 0][u - 1]; for (let v = -w; v <= w; v++) { const X = Math.round(Math.cos(a) * (u + 1) - Math.sin(a) * v), Z = Math.round(Math.sin(a) * (u + 1) + Math.cos(a) * v), Y = Math.round(Math.sin((u / 11) * 2.6) * 2.2 - Math.abs(v) * 0.34); add(X, Y, Z, v === 0 ? 3 : (u + v) % 3 === 0 ? 1 : 0 + (n === 1 ? 4 : 0)); } } }); [[0, 4, 0], [3, 4, 2], [-2, 4, 3]].forEach(([a, b, d]) => { for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) for (let z = -2; z <= 2; z++) { const q = x * x + y * y + z * z; if (q <= 5.2 && q > 1.5) add(a + x, b + y, d + z, x < 0 && y > 0 && z < 1 && q > 4 ? 6 : 2); } }); return o.sort((p, q) => p[1] - q[1] || Math.hypot(p[0], p[2]) - Math.hypot(q[0], q[2])); })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rad(c, 1230, 480, 1500, [[0, '#ffe6ea'], [0.45, '#ffc2cc'], [1, '#e8829a']]); c.fillRect(0, 0, W, H); rng(4, 34, (r, i) => { const x = r() * W, y = mod(r() + t * (1 + (i % 2))) * (H + 80) - 40, s = 9 + r() * 15, k = iso(s, 0), m = iso(0, s); c.save(); c.translate(x, y); [['#ffffff', [[0, -s], k, [0, k[1] + m[1]], m].map((q: any, n: number) => n === 0 ? [0, 0] : q)]].forEach(([f, p]: any) => { c.fillStyle = f; c.beginPath(); p.forEach((q: number[], n: number) => n ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.fill(); }); c.fillStyle = '#f2d3da'; c.beginPath(); c.moveTo(m[0], m[1]); c.lineTo(0, k[1] + m[1]); c.lineTo(0, k[1] + m[1] + s); c.lineTo(m[0], m[1] + s); c.fill(); c.fillStyle = '#e0aeb9'; c.beginPath(); c.moveTo(k[0], k[1]); c.lineTo(0, k[1] + m[1]); c.lineTo(0, k[1] + m[1] + s); c.lineTo(k[0], k[1] + s); c.fill(); c.restore(); });
  const X = 1230, Y = 590, S = 33, ay = t * TAU, ax = 0.62, ca = Math.cos(ax), sa = Math.sin(ax), k = clamp(1.5 * (0.5 - 0.5 * Math.cos(TAU * t)) + 0.0) * 1.12, n = VX.length, COL = ['#2f9a5f', '#3fb574', '#e2303f', '#8fe0a0', '#258552', '#3fb574', '#ff9a9a'];
  c.save(); c.translate(X, Y + 130); c.scale(1, sa); dot(c, 0, 0, 480, rad(c, 0, 0, 480, [[0, 'rgba(140,40,70,0.42)'], [0.6, 'rgba(140,40,70,0.2)'], [1, 'rgba(140,40,70,0)']])); c.restore();
  const Cq = Math.cos(ay), Sq = Math.sin(ay), pr = (x: number, y: number, z: number) => { const a = x * Cq + z * Sq, b = -x * Sq + z * Cq; return [X + a * S, Y - y * S * ca + b * S * sa, b * ca + y * sa]; }, L = VX.map((v, i) => { const u = clamp(k * (n + 40) / 40 - i / 40), e = u * u * (3 - 2 * u), y = v[1] + (1 - e) * 14; return {v, u: e, y, d: pr(v[0], y, v[2])[2]}; }).filter((q) => q.u > 0.01).sort((a, b) => a.d - b.d);
  const FC = [[[0, 1, 0], [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]]], [[1, 0, 0], [[1, 1, -1], [1, 1, 1], [1, -1, 1], [1, -1, -1]]], [[-1, 0, 0], [[-1, 1, 1], [-1, 1, -1], [-1, -1, -1], [-1, -1, 1]]], [[0, 0, 1], [[1, 1, 1], [-1, 1, 1], [-1, -1, 1], [1, -1, 1]]], [[0, 0, -1], [[-1, 1, -1], [1, 1, -1], [1, -1, -1], [-1, -1, -1]]]] as [number[], number[][]][];
  L.forEach(({v, u, y}) => { const h = 0.5 * u * 0.985; FC.forEach(([N, Q], fi) => { const nx = N[0] * Cq + N[2] * Sq, nz = -N[0] * Sq + N[2] * Cq; if (fi && nz <= 0.02) return; const li = fi ? 0.42 + 0.4 * nz - nx * 0.28 : 1; c.fillStyle = c.strokeStyle = mix(mix(COL[v[3]], '#1a0620', 0.62), mix(COL[v[3]], '#ffffff', 0.16), clamp(li)); c.lineWidth = 1; c.beginPath(); Q.forEach((q, i) => { const p = pr(v[0] + q[0] * h, y + q[1] * h, v[2] + q[2] * h); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.fill(); c.stroke(); }); });
};
export const X0497VoxelHolly: React.FC = () => <Cv d={draw} />;
