import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Grid ruang wireframe melendut di bawah sfera berat; tiga jisim kecil mengorbit telaga graviti. */
const K = 2, ST = (() => { const r = mulberry32(8); return Array.from({length: 260}, () => [r() * W, r() * H * 0.72, r(), r()]); })();
export const W493GravityGrid: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(K, 0, 0, K, 0, 0); g.globalAlpha = 1;
    const bg = g.createRadialGradient(960, 760, 60, 960, 700, 1300); bg.addColorStop(0, '#07251f'); bg.addColorStop(0.5, '#04110f'); bg.addColorStop(1, '#010403'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    ST.forEach(([x, y, a, b]) => { g.globalAlpha = 0.25 + 0.5 * a * (0.6 + 0.4 * Math.sin(TAU * (t * 2 + b))); g.fillStyle = b > 0.8 ? '#9dffdc' : '#fff'; g.beginPath(); g.arc(x, y, 0.8 + a * 1.5, 0, TAU); g.fill(); }); g.globalAlpha = 1;
    const m = 0.62 + 0.38 * Math.sin(TAU * t - 1.2), D = 1.5 * m, yaw = 0.35 + 0.16 * Math.sin(TAU * t), cy = Math.cos(yaw), sy = Math.sin(yaw), pit = 0.5, cp = Math.cos(pit), sp = Math.sin(pit);
    const OB = [{r: 1.45, w: 2, p: 0, s: 17}, {r: 2.15, w: 1, p: 2.2, s: 23}, {r: 2.95, w: -1, p: 4, s: 14}].map((o) => { const a = TAU * o.w * t + o.p; return {...o, x: Math.cos(a) * o.r, z: Math.sin(a) * o.r}; });
    const dep = (x: number, z: number) => { const q = x * x + z * z; let d = D / Math.sqrt(1 + q * 1.7) * 1.05; for (const o of OB) d += 0.12 / (1 + ((x - o.x) ** 2 + (z - o.z) ** 2) * 14); return d; };
    const pj = (x: number, y: number, z: number) => { const X = x * cy - z * sy, Z = x * sy + z * cy, Y = y * cp + Z * sp, Q = Z * cp - y * sp, k = 7.4 / (7.4 - Q); return [960 + X * 205 * k, 600 + Y * 205 * k, k]; };
    const R = 5.2, n = 40, s = 100;
    for (let ax = 0; ax < 2; ax++) for (let i = 0; i <= n; i++) { const c = -R + (2 * R * i) / n; let p: number[] | null = null; for (let j = 0; j <= s; j++) { const v = -R + (2 * R * j) / s, x = ax ? c : v, z = ax ? v : c, d = dep(x, z), q = pj(x, d, z); if (p) { const e = Math.max(0, 1 - Math.hypot(x, z) / (R * 1.12)), h = Math.min(1, d / 1.25); g.strokeStyle = `rgba(${Math.round(60 + 175 * h * h)},${Math.round(225 + 30 * h)},${Math.round(175 + 60 * h)},${(0.1 + 0.85 * Math.min(1, e * 1.3)) * (0.42 + 0.58 * h)})`; g.lineWidth = (1 + 1.5 * h) * q[2]; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); } p = q; } }
    OB.forEach((o) => { g.lineWidth = 2; for (let k = 0; k < 40; k++) { const a = Math.atan2(o.z, o.x) - Math.sign(o.w) * k * 0.028, x = Math.cos(a) * o.r, z = Math.sin(a) * o.r, q = pj(x, dep(x, z) - 0.13, z), b = a - Math.sign(o.w) * 0.03, q2 = pj(Math.cos(b) * o.r, dep(Math.cos(b) * o.r, Math.sin(b) * o.r) - 0.13, Math.sin(b) * o.r); g.strokeStyle = `rgba(180,255,230,${0.8 * (1 - k / 40)})`; g.lineWidth = 5 * (1 - k / 40) + 0.5; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q2[0], q2[1]); g.stroke(); } });
    const ball = (x: number, y: number, z: number, r: number, big: boolean) => { const q = pj(x, y, z), rr = r * q[2]; const gl = g.createRadialGradient(q[0], q[1], rr * 0.7, q[0], q[1], rr * 2.6); gl.addColorStop(0, big ? 'rgba(90,255,200,.4)' : 'rgba(170,255,230,.35)'); gl.addColorStop(1, 'rgba(90,255,200,0)'); g.fillStyle = gl; g.beginPath(); g.arc(q[0], q[1], rr * 2.6, 0, TAU); g.fill(); const b = g.createRadialGradient(q[0] - rr * 0.35, q[1] - rr * 0.42, rr * 0.05, q[0], q[1], rr); b.addColorStop(0, '#f2fffb'); b.addColorStop(0.3, big ? '#5fe8bd' : '#b9fbe5'); b.addColorStop(0.75, big ? '#0f6f58' : '#3aa98a'); b.addColorStop(1, big ? '#032a22' : '#0c4a3b'); g.fillStyle = b; g.beginPath(); g.arc(q[0], q[1], rr, 0, TAU); g.fill(); g.strokeStyle = 'rgba(200,255,238,.6)'; g.lineWidth = 2; g.beginPath(); g.arc(q[0], q[1], rr - 1, 0.3, 1.9); g.stroke(); };
    const L: [number, () => void][] = OB.map((o) => [o.x * sy + o.z * cy, () => ball(o.x, dep(o.x, o.z) - 0.13, o.z, o.s, false)]); L.push([0, () => ball(0, D * 1.05 - 0.42, 0, 92, true)]); L.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]());
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * K} height={H * K} style={{width: W, height: H}} /></AbsoluteFill>;
};
