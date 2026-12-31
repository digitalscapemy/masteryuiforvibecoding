import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Op art aura migrain: lengkung zigzag hitam putih berkelip lembut mengembang dari pusat, jalur warna pelangi di tepinya. */
const N = 13, HU = ['#ff5a6a', '#ffb13d', '#ffe95a', '#54d98a', '#4aa8ff', '#9a6bff'];
export const D180MigraineAura: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineJoin = 'miter'; g.miterLimit = 6;
    g.fillStyle = '#e9e6e0'; g.fillRect(0, 0, W, H);
    const CX = 960, CY = 560;
    // latar op art: garis sepusat halus yang beralun
    for (let i = 0; i < 40; i++) { const r = ((i + (t * 4) % 1) / 40) * 1250; g.beginPath(); for (let k = 0; k <= 120; k++) { const a = (k / 120) * TAU, rr = r * (1 + 0.03 * Math.sin(6 * a + TAU * t + r / 160)); g.lineTo(CX + Math.cos(a) * rr * 1.08, CY + Math.sin(a) * rr); } g.strokeStyle = `rgba(30,26,36,${0.05 + 0.13 * (r / 1250)})`; g.lineWidth = 2 + 9 * (r / 1250); g.stroke(); }
    // zigzag: jejari luar/dalam berselang; lengkung C terbuka di kanan bawah
    const zig = (r: number, w: number, n: number, sp: number, of: number, amp: number) => { const o: number[][] = [], i: number[][] = []; for (let k = 0; k <= n; k++) { const f = k / n, a = -2.5 + of + f * sp, ta = Math.sin(Math.PI * f) ** 0.4, z = (k % 2 ? 1 : -1) * amp * ta; o.push([CX + Math.cos(a) * (r + w * ta + z) * 1.08, CY + Math.sin(a) * (r + w * ta + z)]); i.push([CX + Math.cos(a) * (r - w * ta + z) * 1.08, CY + Math.sin(a) * (r - w * ta + z)]); } return [o, i.reverse()]; };
    const fillB = (o: number[][], i: number[][], c: string, a: number) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); [...o, ...i].forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill(); g.globalAlpha = 1; };
    for (let i = 0; i < N; i++) {
      const u = (i / N + t * (3 / N)) % 1, r = 90 + 830 * u ** 1.25, w = 5 + 19 * u, sp = 4.5 + 0.7 * Math.sin(TAU * u), n = 30, am = 8 + 25 * u, al = Math.min(1, u * 7, (1 - u) * 5), wb = 0.06 * Math.sin(TAU * (t + u));
      const [a, b] = zig(r, w, n, sp, wb, am); fillB(a, b, '#17141c', al);
      const [c, d] = zig(r, w * 0.34, n, sp, wb, am); fillB(c, d, '#ffffff', al);
      // segmen warna berlari di tepi luar
      const [ea] = zig(r + w * 1.45, 0.1, n, sp, wb, am); for (let k = 0; k < n; k++) { const v = ((k / n - t * 4 + u * 2) % 1 + 2) % 1; g.strokeStyle = HU[k % 6]; g.globalAlpha = al * (0.3 + 0.7 * Math.exp(-(((v - 0.5) / 0.2) ** 2))); g.lineWidth = 3 + 9 * u; g.beginPath(); g.moveTo(ea[k][0], ea[k][1]); g.lineTo(ea[k + 1][0], ea[k + 1][1]); g.stroke(); } g.globalAlpha = 1;
    }
    // titik buta lembut di pusat
    const p = 1 + 0.05 * Math.sin(TAU * 2 * t), q = g.createRadialGradient(CX, CY, 0, CX, CY, 175 * p); q.addColorStop(0, 'rgba(248,246,240,1)'); q.addColorStop(0.62, 'rgba(248,246,240,0.96)'); q.addColorStop(1, 'rgba(248,246,240,0)'); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, 175 * p, 0, TAU); g.fill();
    const v = g.createRadialGradient(CX, CY, 520, CX, CY, 1180); v.addColorStop(0, 'rgba(24,18,34,0)'); v.addColorStop(1, 'rgba(24,18,34,0.42)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#e9e6e0'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
