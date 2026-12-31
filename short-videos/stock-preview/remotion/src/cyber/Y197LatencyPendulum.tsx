import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Gelombang bandul: setiap bola satu laluan rangkaian dengan kelewatan berbeza; corak ombak terbentuk dan kembali sebaris. */
const N = 22, F = 1500;

export const Y197LatencyPendulum: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const b = g.createRadialGradient(1000, 520, 80, 1000, 560, 1300); b.addColorStop(0, '#1d2747'); b.addColorStop(0.5, '#0c1124'); b.addColorStop(1, '#04060e'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const cy = Math.cos(0.68), sy = Math.sin(0.68), cp = Math.cos(0.2), sp = Math.sin(0.2);
    // dunia: x = arah ayunan, y = atas, z = sepanjang barisan
    const P = (x: number, y: number, z: number): [number, number, number] => { const X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y * cp + Z * sp * -1, Z2 = Z * cp + y * sp, k = 0.84 * F / (F + Z2 + 260); return [985 + X * k, 505 - Y * k, k]; };
    const zz = (i: number) => (i - (N - 1) / 2) * 74, TOP = 330, FL = -400;
    // lantai pantulan
    for (let i = -9; i <= 9; i++) { const a = P(-900, FL, i * 110), c = P(900, FL, i * 110), d = P(i * 100, FL, -990), e = P(i * 100, FL, 990); g.strokeStyle = 'rgba(110,140,220,.13)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(c[0], c[1]); g.moveTo(d[0], d[1]); g.lineTo(e[0], e[1]); g.stroke(); }
    const B = Array.from({length: N}, (_, i) => { const k = 6 + i, L = 560 - i * 11, a = 0.46 * Math.cos(TAU * k * t); return {i, z: zz(i), x: Math.sin(a) * L, y: TOP - Math.cos(a) * L, a, v: Math.abs(Math.sin(TAU * k * t))}; });
    const hue = (i: number, al: number) => { const u = i / (N - 1); return `rgba(${Math.round(60 + 195 * u)},${Math.round(150 - 70 * u)},${Math.round(255 - 160 * u)},${al})`; };
    // bayang
    B.slice().reverse().forEach((q) => { const s = P(q.x, FL, q.z), R = 74 * s[2]; const h = g.createRadialGradient(s[0], s[1], 0, s[0], s[1], R); h.addColorStop(0, hue(q.i, 0.42)); h.addColorStop(1, hue(q.i, 0)); g.save(); g.translate(s[0], s[1]); g.scale(1, 0.34); g.translate(-s[0], -s[1]); g.fillStyle = h; g.fillRect(s[0] - R, s[1] - R, R * 2, R * 2); g.restore(); });
    // rangka belakang
    const bar = (a: number[], c: number[], w: number, col: string) => { const p = P(a[0], a[1], a[2]), q = P(c[0], c[1], c[2]); g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = w * (p[2] + q[2]) / 2; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); };
    const Z0 = zz(0) - 60, Z1 = zz(N - 1) + 60; for (const s of [-1, 1]) { bar([s * 210, FL, Z1], [0, TOP + 8, Z1], 17, '#46527c'); bar([s * 210, FL, Z1], [0, TOP + 8, Z1], 5, '#8b9acb'); }
    // jejak lengkung ayunan
    B.slice().reverse().forEach((q) => { g.strokeStyle = hue(q.i, 0.55); g.lineWidth = 2.6; g.beginPath(); const L = 560 - q.i * 11, k = 6 + q.i; for (let j = 0; j <= 12; j++) { const a = 0.46 * Math.cos(TAU * k * (t - j * 0.0016)), p = P(Math.sin(a) * L, TOP - Math.cos(a) * L, q.z); j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); });
    // garis gelombang yang menghubungkan bola
    g.lineWidth = 3; for (let i = N - 2; i >= 0; i--) { const p = P(B[i].x, B[i].y, B[i].z), q = P(B[i + 1].x, B[i + 1].y, B[i + 1].z); g.strokeStyle = hue(i, 0.4); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); }
    B.slice().reverse().forEach((q) => {
      const a = P(-34, TOP, q.z), c = P(34, TOP, q.z), p = P(q.x, q.y, q.z), R = 33 * p[2];
      g.strokeStyle = 'rgba(210,222,255,.55)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(p[0], p[1] - R * 0.8); g.lineTo(c[0], c[1]); g.stroke();
      const h = g.createRadialGradient(p[0], p[1], R * 0.4, p[0], p[1], R * 2.6); h.addColorStop(0, hue(q.i, 0.38)); h.addColorStop(1, hue(q.i, 0)); g.fillStyle = h; g.fillRect(p[0] - R * 2.6, p[1] - R * 2.6, R * 5.2, R * 5.2);
      const s = g.createRadialGradient(p[0] - R * 0.36, p[1] - R * 0.4, R * 0.05, p[0], p[1], R); s.addColorStop(0, '#ffffff'); s.addColorStop(0.25, hue(q.i, 1)); s.addColorStop(1, '#0b0f24'); g.fillStyle = hue(q.i, 1); g.beginPath(); g.arc(p[0], p[1], R, 0, TAU); g.fill(); g.fillStyle = s; g.fill();
    });
    bar([0, TOP + 8, Z0], [0, TOP + 8, Z1], 22, '#46527c'); bar([0, TOP + 15, Z0], [0, TOP + 15, Z1], 6, '#a9b7e6'); for (const s of [-1, 1]) { bar([s * 210, FL, Z0], [0, TOP + 8, Z0], 21, '#56639a'); bar([s * 210, FL, Z0], [0, TOP + 8, Z0], 6, '#a9b7e6'); }
  }, [t]);
  return <AbsoluteFill style={{background: '#04060e'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
