import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Studio hijau: helaian wang kertas kosong tersusun jadi sfera berputar, terbuka jadi awan, kemudian padat semula. */
const K = 2, N = 230, CX = 1250, CY = 530, S = 300;
const P = (() => { const r = mulberry32(31); return Array.from({length: N}, (_, i) => { const y = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y * y), a = i * 2.399963; return {n: [Math.cos(a) * q, y, Math.sin(a) * q], a: r(), b: r(), c: r(), d: r()}; }); })();
type V = number[]; const cr = (a: V, b: V) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nz = (a: V) => { const l = Math.hypot(...a) || 1; return a.map((q) => q / l); };
export const W500NoteSphere: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(K, 0, 0, K, 0, 0); g.globalAlpha = 1;
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#d5e2cf'); bg.addColorStop(0.6, '#b4caae'); bg.addColorStop(1, '#8dab88'); g.fillStyle = bg; g.fillRect(0, 0, W, H); const gl = g.createRadialGradient(CX, CY - 60, 40, CX, CY, 760); gl.addColorStop(0, 'rgba(255,253,238,.75)'); gl.addColorStop(1, 'rgba(255,253,238,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
    const op = (0.5 - 0.5 * Math.cos(TAU * t)) ** 1.5; g.save(); g.translate(CX, 985); g.scale(440 + 160 * op, 54); const sh = g.createRadialGradient(0, 0, 0, 0, 0, 1); sh.addColorStop(0, `rgba(36,66,40,${0.5 - 0.2 * op})`); sh.addColorStop(1, 'rgba(36,66,40,0)'); g.fillStyle = sh; g.fillRect(-1, -1, 2, 2); g.restore();
    const A = TAU * t, ca = Math.cos(A), sa = Math.sin(A), tl = 0.38, ct = Math.cos(tl), st = Math.sin(tl), rot = (v: V) => { const x = v[0] * ca + v[2] * sa, z = -v[0] * sa + v[2] * ca; return [x, v[1] * ct - z * st, v[1] * st + z * ct]; };
    const it = P.map((p) => { const loc = Math.min(1, Math.max(0, op * 1.25 - p.d * 0.25)), R = 1 + loc * (0.12 + 0.95 * p.a), n0 = rot(p.n), c = [n0[0] * R * (1 + 0.15 * loc), n0[1] * R * (1 - 0.12 * loc), n0[2] * R], up = rot([0, 1, 0]); let u = nz(cr(up, n0)), v = cr(n0, u); const w = loc * 2.6 * (p.b - 0.5) * 2, k = loc * 2.2 * (p.c - 0.5) * 2; const rt = (a: V, b: V, q: number) => [a.map((e, i) => e * Math.cos(q) + b[i] * Math.sin(q)), a.map((e, i) => -e * Math.sin(q) + b[i] * Math.cos(q))]; let n = n0; [u, n] = rt(u, n, w); [v, n] = rt(v, n, k); return {c, u, v, n: nz(n), p, l: loc}; }).sort((a, b) => a.c[2] - b.c[2]);
    const pj = (q: V) => { const k = 4.2 / (4.2 - q[2]); return [CX + q[0] * S * k, CY - q[1] * S * k]; };
    for (const e of it) { const a = 0.235, b = 0.115, bend = 0.05 * (1 + e.l), pt = (x: number, y: number) => pj([0, 1, 2].map((i) => e.c[i] + e.u[i] * x * a + e.v[i] * y * b - e.n[i] * bend * x * x)); const n = e.n[2] < 0 ? e.n.map((q) => -q) : e.n, bk = e.n[2] < 0, li = 0.6 + 0.48 * Math.max(0, n[0] * -0.45 + n[1] * 0.6 + n[2] * 0.62), fg = Math.min(1, Math.max(0, (e.c[2] + 1.3) / 2)), mx = (c: V) => `rgb(${c.map((q, i) => Math.round(Math.min(255, (q * li) * (0.5 + 0.5 * fg) + [150, 178, 146][i] * 0.5 * (1 - fg)))).join(',')})`;
      const strip = (x0: number, x1: number, y0: number, y1: number) => { const Q = 8; g.beginPath(); for (let i = 0; i <= Q; i++) { const q = pt(x0 + ((x1 - x0) * i) / Q, y0); if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } for (let i = Q; i >= 0; i--) { const q = pt(x0 + ((x1 - x0) * i) / Q, y1); g.lineTo(q[0], q[1]); } g.closePath(); };
      g.fillStyle = mx(bk ? [214, 224, 196] : [250, 245, 224]); strip(-1, 1, -1, 1); g.fill(); g.strokeStyle = mx([120, 150, 112]); g.lineWidth = 1.2; g.stroke(); g.fillStyle = mx(bk ? [150, 182, 142] : [128, 168, 122]); strip(-0.88, 0.88, -0.76, 0.76); g.fill(); g.fillStyle = mx(bk ? [196, 212, 180] : [226, 232, 204]); strip(-0.78, 0.78, -0.58, 0.58); g.fill(); g.fillStyle = mx([112, 154, 108]); g.beginPath(); for (let i = 0; i < 18; i++) { const q = pt(0.2 * Math.cos((i / 18) * TAU), 0.42 * Math.sin((i / 18) * TAU)); if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } g.closePath(); g.fill(); [-0.52, 0.52].forEach((x) => { strip(x - 0.09, x + 0.09, -0.3, 0.3); g.fill(); }); }
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * K} height={H * K} style={{width: W, height: H}} /></AbsoluteFill>;
};
