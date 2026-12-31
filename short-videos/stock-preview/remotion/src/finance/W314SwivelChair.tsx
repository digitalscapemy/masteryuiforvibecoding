import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Kerusi eksekutif merah 3D (jejaring sendiri) berputar sekali di bawah lampu sorot pada pentas gelap. */
type V = [number, number, number];
type Part = {p: V[]; q: number[][]; c: V; g: number};
const pw = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e;
const sq = (sz: V, at: V, c: V, g = 20, e = 0.35, bend = 0, rot = 0, tilt = 0, nu = 22, nv = 12): Part => {
  const p: V[] = [], q: number[][] = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i < nu; i++) {
    const v = (j / nv - 0.5) * Math.PI, u = (i / nu) * TAU;
    let x = sz[0] * pw(Math.cos(v), e) * pw(Math.cos(u), e), y = sz[1] * pw(Math.sin(v), e), z = sz[2] * pw(Math.cos(v), e) * pw(Math.sin(u), e);
    z += bend * (x * x) / (sz[0] * sz[0]); [y, z] = [y * Math.cos(tilt) - z * Math.sin(tilt), y * Math.sin(tilt) + z * Math.cos(tilt)]; [x, z] = [x * Math.cos(rot) - z * Math.sin(rot), x * Math.sin(rot) + z * Math.cos(rot)];
    p.push([x + at[0], y + at[1], z + at[2]]);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const k = (i + 1) % nu; q.push([j * nu + i, j * nu + k, (j + 1) * nu + k, (j + 1) * nu + i]); }
  return {p, q, c, g};
};
const RED: V = [176, 26, 38], DK: V = [44, 46, 54], CH: V = [170, 178, 190];
const TOP: Part[] = [
  sq([1.02, 0.17, 0.98], [0, 0, 0.02], RED, 26, 0.42), sq([1.04, 0.07, 1.0], [0, 0.2, 0], DK), ...[-0.52, 0, 0.52].map((y) => sq([0.92, 0.3, 0.17], [0, -0.78 + y, -0.98 - (0.52 - y) * 0.16], RED, 26, 0.5, 0.2, 0, 0.16)), sq([0.62, 0.2, 0.17], [0, -1.68, -1.22], RED, 26, 0.55, 0.14, 0, 0.16), sq([0.98, 0.98, 0.07], [0, -0.8, -1.36], DK, 12, 0.5, 0.2, 0, 0.16),
  ...[-1, 1].flatMap((s) => [sq([0.11, 0.07, 0.56], [s * 1.2, -0.62, -0.05], DK, 30, 0.6), sq([0.05, 0.38, 0.06], [s * 1.18, -0.24, 0.12], CH, 60, 0.6, 0, 0, 0, 12, 8), sq([0.16, 0.05, 0.08], [s * 1.08, 0.12, 0.12], CH, 60, 0.6, 0, 0, 0, 12, 8)]),
  sq([0.13, 0.5, 0.13], [0, 0.72, 0], CH, 60, 0.9, 0, 0, 0, 18, 10), sq([0.2, 0.18, 0.2], [0, 0.42, 0], DK, 40, 0.8, 0, 0, 0, 16, 8),
];
const BASE: Part[] = Array.from({length: 5}, (_, i) => { const a = (i / 5) * TAU + 0.3; return [sq([0.52, 0.06, 0.075], [Math.cos(a) * 0.55, 1.26, Math.sin(a) * 0.55], CH, 60, 0.6, 0, a, 0, 16, 8), sq([0.09, 0.12, 0.07], [Math.cos(a) * 1.06, 1.4, Math.sin(a) * 1.06], DK, 30, 0.9, 0, a + 0.6, 0, 14, 8)]; }).flat();
const L: V = [-0.42, -0.8, 0.44];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const th = TAU * t, S = 232, CX = 1240, CY = 560, el = 0.2, ce = Math.cos(el), se = Math.sin(el), out: {d: number; x: number[]; col: string}[] = [];
  [...TOP.map((o) => [o, th] as const), ...BASE.map((o) => [o, th * 0] as const)].forEach(([o, a]) => {
    const ca = Math.cos(a), sa = Math.sin(a), P = o.p.map(([x, y, z]): V => { const X = x * ca + z * sa, Z = -x * sa + z * ca; return [X, y * ce + Z * se, Z * ce - y * se]; });
    o.q.forEach((f) => {
      const [A, B, C, D] = f.map((i) => P[i]), u = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], w = [D[0] - B[0], D[1] - B[1], D[2] - B[2]];
      let n: V = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const l = Math.hypot(...n); if (l < 1e-6) return; n = n.map((v) => v / l) as V; if (n[2] < 0) n = [-n[0], -n[1], -n[2]] as V; 
      const ctr = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2, (A[2] + C[2]) / 2], df = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]), hx = L[0], hy = L[1], hz = L[2] + 1, hl = Math.hypot(hx, hy, hz), sp = Math.max(0, (n[0] * hx + n[1] * hy + n[2] * hz) / hl) ** o.g, rim = Math.max(0, n[0]) ** 3 * (1 - n[2]) * 0.5, k = 0.13 + 1.05 * df;
      const pz = 1 / (1 - ctr[2] * 0.055), col = o.c.map((v, i) => Math.min(255, v * k + 190 * sp * (o.c === RED ? 0.38 : 0.7) + [90, 110, 190][i] * rim));
      out.push({d: ctr[2], x: [A, B, C, D].flatMap((v) => [CX + v[0] * S * pz, CY + v[1] * S * pz]), col: `rgb(${col.map((v) => v | 0).join(',')})`});
    });
  });
  out.sort((a, b) => a.d - b.d).forEach(({x, col}) => { c.fillStyle = c.strokeStyle = col; c.lineWidth = 0.9; c.beginPath(); c.moveTo(x[0], x[1]); c.lineTo(x[2], x[3]); c.lineTo(x[4], x[5]); c.lineTo(x[6], x[7]); c.closePath(); c.fill(); c.stroke(); });
};
export const W314SwivelChair: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), S = 2;
  useLayoutEffect(() => { const c = ref.current?.getContext('2d', {willReadFrequently: true}); if (c) { c.setTransform(S, 0, 0, S, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); } }, [t]);
  return <AbsoluteFill style={{background: '#08070b'}}>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}><defs><radialGradient id="b314" cx=".645" cy=".5" r=".6"><stop offset="0" stopColor="#3a2a33" /><stop offset=".55" stopColor="#17121a" /><stop offset="1" stopColor="#070609" /></radialGradient><linearGradient id="c314" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffeccc" stopOpacity=".5" /><stop offset="1" stopColor="#ffdcae" stopOpacity=".03" /></linearGradient><radialGradient id="f314"><stop offset="0" stopColor="#ffdcb4" stopOpacity=".62" /><stop offset=".7" stopColor="#c48a6a" stopOpacity=".28" /><stop offset="1" stopColor="#c48a6a" stopOpacity="0" /></radialGradient><radialGradient id="s314"><stop offset="0" stopColor="#000" stopOpacity=".85" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b314)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 0V820`} stroke="#fff" strokeWidth={40} opacity={0.012 + (i % 2) * 0.01} />)}<rect y={820} width={W} height={260} fill="#0c0a0f" opacity={0.7} />
      <path d="M1130 -20H1230L1720 930H760Z" fill="url(#c314)" opacity={0.55} /><ellipse cx={1240} cy={926} rx={560} ry={120} fill="url(#f314)" /><ellipse cx={1260} cy={930} rx={330} ry={62} fill="url(#s314)" />
      {Array.from({length: 46}, (_, i) => { const q = (t + (i * 0.618) % 1) % 1, y = 100 + ((i * 173) % 760) - q * 60, hw = 60 + (y / 930) * 400; return <circle key={i} cx={1200 + (((i * 0.377) % 1) - 0.5) * 2 * hw * 0.8 + 20 * Math.sin(TAU * q + i)} cy={y} r={1.4 + (i % 3)} fill="#ffeccc" opacity={Math.sin(q * Math.PI) * 0.5} />; })}</svg>
    <canvas ref={ref} width={W * S} height={H * S} style={{width: W, height: H, position: 'absolute'}} />
  </AbsoluteFill>;
};
