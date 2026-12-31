import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Merak bersulam benang sutera atas baldu: ekor berkipas perlahan, kilat benang merambat dari badan ke hujung. */
const CX = 960, CY = 800;
export const M335PeacockStitch: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round';
    const bg = c.createRadialGradient(CX, 620, 80, CX, 620, 1200); bg.addColorStop(0, '#6b1236'); bg.addColorStop(0.55, '#430b28'); bg.addColorStop(1, '#1c0514'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const r0 = mulberry32(1); for (let i = 0; i < 5200; i++) { const x = r0() * W, y = r0() * H; c.strokeStyle = r0() > 0.5 ? 'rgba(255,170,200,.055)' : 'rgba(0,0,0,.12)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 3, y + 13); c.stroke(); }
    const col = (a: number[], k: number) => `rgb(${a.map((v) => Math.round(Math.max(0, Math.min(255, k > 0 ? v + (255 - v) * k : v * (1 + k))))).join(',')})`;
    // satin stitch: isi bentuk elips/kelopak dengan jahitan selari, kilat ikut fasa
    const satin = (x: number, y: number, a: number, l: number, w: number, C: number[], sh: number, sl = 0.5, st = 3.4, sd = 1) => { const r = mulberry32(sd), n = Math.max(3, Math.round(l / st)), ca = Math.cos(a), sa = Math.sin(a); for (let i = 0; i <= n; i++) { const u = i / n, q = w * Math.sin(Math.PI * (0.04 + 0.92 * u)) ** 0.72, m = (u - 0.5) * l, d = q * sl; const p = (X: number, Y: number): [number, number] => [x + X * ca - Y * sa, y + X * sa + Y * ca]; const A = p(m - d, -q), B = p(m + d, q); c.lineWidth = st * 1.12; c.strokeStyle = col(C, -0.42); c.beginPath(); c.moveTo(A[0] + 1.6, A[1] + 2.4); c.lineTo(B[0] + 1.6, B[1] + 2.4); c.stroke(); c.lineWidth = st * 0.86; c.strokeStyle = col(C, sh * (0.62 + 0.38 * Math.sin(i * 1.7)) + (r() - 0.5) * 0.16); c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); } };
    const chain = (p: [number, number][], C: number[], w: number, sh = 0) => { c.lineWidth = w + 2.4; c.strokeStyle = 'rgba(15,2,10,.5)'; c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0] + 1.5, q[1] + 2.6) : c.moveTo(q[0] + 1.5, q[1] + 2.6))); c.stroke(); for (let i = 1; i < p.length; i++) { c.lineWidth = w; c.strokeStyle = col(C, (i % 2 ? 0.22 : -0.1) + sh); c.beginPath(); c.moveTo(...p[i - 1]); c.lineTo(...p[i]); c.stroke(); } };
    const GO = [222, 168, 66], TE = [22, 150, 138], EM = [30, 170, 96], BL = [32, 74, 190], NV = [24, 26, 92], CU = [222, 116, 52], CR = [250, 230, 184];
    const open = 1 + 0.05 * wave(t, 1), glow = (R: number, a: number) => 0.62 * Math.max(0, wave(t, 2, -R / 1050 + 0.06 * Math.cos(a * 3))) ** 4 - 0.02;
    // ekor: 4 lapis bulu
    ([[640, 21, 1], [520, 18, 0.9], [400, 15, 0.8], [285, 12, 0.68]] as const).forEach(([R, n, s], L) => {
      for (let i = 0; i < n; i++) {
        const u = n > 1 ? i / (n - 1) : 0.5, a = -Math.PI / 2 + (u - 0.5) * (2.72 - L * 0.12) * open + 0.022 * wave(t, 2, u + L * 0.2), ca = Math.cos(a), sa = Math.sin(a), X = CX + R * ca, Y = CY + R * sa * 0.98, g = glow(R, a);
        const st: [number, number][] = Array.from({length: 16}, (_, k) => { const q = 0.16 + (k / 15) * 0.8; return [CX + R * ca * q, CY + R * sa * 0.98 * q]; }); chain(st, GO, 4.6 * s, g * 0.6);
        for (let k = 3; k < 15; k++) { const q = st[k], l = (30 + k * 2.2) * s, f = glow((R * k) / 15, a); for (const z of [-1, 1]) { const b = a + z * 0.62; c.lineWidth = 4 * s; c.strokeStyle = col(k % 2 ? EM : TE, f - 0.12); c.beginPath(); c.moveTo(q[0], q[1]); c.quadraticCurveTo(q[0] + Math.cos(b) * l * 0.6, q[1] + Math.sin(b) * l * 0.6, q[0] + Math.cos(b - z * 0.24) * l, q[1] + Math.sin(b - z * 0.24) * l); c.stroke(); } }
        satin(X, Y, a, 118 * s, 45 * s, EM, g, 0.35, 3.8, i + L * 40); satin(X + 6 * s * ca, Y + 6 * s * sa, a, 88 * s, 33 * s, GO, g + 0.1, -0.35, 3.6, i + 7); satin(X + 9 * s * ca, Y + 9 * s * sa, a, 64 * s, 24 * s, TE, g + 0.12, 0.4, 3.2, i + 9); satin(X + 12 * s * ca, Y + 12 * s * sa, a, 42 * s, 16 * s, BL, g + 0.16, -0.4, 3, i + 11); satin(X + 14 * s * ca, Y + 14 * s * sa, a, 21 * s, 8.5 * s, NV, g, 0.3, 2.8, i + 13);
      }
    });
    // badan bersulam: baris sisik sepanjang tulang lengkung
    const nod = wave(t, 1, 0.2) * 12, sp = (u: number): [number, number, number] => { const hx = CX + nod * u * u; return [hx + 34 * Math.sin(u * 5.2) * (0.35 + u * 0.4), CY + 118 - u * 470, u < 0.42 ? 96 * Math.sin(Math.PI * (0.2 + u * 0.84)) + 12 : 30 + 58 * (1 - (u - 0.42) / 0.58) ** 1.7]; };
    for (let k = 0; k < 44; k++) { const u = k / 43, [x, y, w] = sp(u), m = Math.max(3, Math.round(w / 9)); for (let j = 0; j <= m; j++) { const v = (j / m - 0.5) * 2, X = x + v * w, Y = y - (1 - v * v) * 7; const f = 0.55 * Math.max(0, wave(t, 2, -u * 0.9 + v * 0.12)) ** 3; satin(X, Y, Math.PI / 2 + v * 0.5, 23, 8, u < 0.34 ? (k % 2 ? TE : BL) : k % 3 ? BL : [36, 110, 214], f - Math.abs(v) * 0.32 + 0.06 - v * 0.08, 0.4, 3.4, k * 20 + j); } }
    // kepala
    const [hx, hy] = sp(1); satin(hx + 6, hy - 14, 0.1, 86, 36, BL, 0.12 + 0.2 * wave(t, 1), 0.4, 3.4, 3); satin(hx + 62, hy - 6, 0.24, 50, 9, GO, 0.1, 0.5, 3, 4); satin(hx + 16, hy - 26, -0.1, 40, 7, CR, 0.2, 0.3, 3, 5); satin(hx + 14, hy - 2, 0.2, 36, 6, CR, 0.2, 0.3, 3, 6); c.fillStyle = '#120616'; c.beginPath(); c.arc(hx + 18, hy - 15, 8.5, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(hx + 15, hy - 18, 3, 0, TAU); c.fill();
    for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.8) * 0.2 + 0.05 * wave(t, 2, i * 0.09), x = hx - 6 + 96 * Math.cos(a), y = hy - 44 + 84 * Math.sin(a); chain([[hx - 6, hy - 44], [(hx - 6 + x) / 2, (hy - 44 + y) / 2], [x, y]], GO, 3.6, 0.1); satin(x, y, a, 26, 9, i % 2 ? TE : CU, 0.3 * Math.max(0, wave(t, 2, i * 0.1)), 0.4, 3, i); }
    // kaki + dahan bunga
    for (const z of [-1, 1]) chain([[CX + z * 34, CY + 106], [CX + z * 38, CY + 150], [CX + z * 34, CY + 182]], GO, 8);
    const br: [number, number][] = Array.from({length: 60}, (_, i) => { const x = 250 + i * 24; return [x, CY + 190 + 14 * Math.sin(i / 7) + 0.00008 * (x - CX) ** 2]; }); chain(br, CU, 12);
    for (let i = 0; i < 17; i++) { const p = br[3 + Math.floor(i * 3.3)], up = i % 2 ? 1 : -1, s = wave(t, 1, i * 0.13) * 0.09; if (Math.abs(p[0] - CX) < 90) continue; satin(p[0] + 20, p[1] + up * 26, up * 0.9 + s, 62, 14, i % 3 ? EM : TE, 0.24 * Math.max(0, wave(t, 2, -i / 17)), 0.5, 3.4, i); if (i % 4 === 0) { for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU + s; satin(p[0] + 20 * Math.cos(a), p[1] - 18 + 20 * Math.sin(a), a, 32, 11, CR, 0.1 + 0.2 * wave(t, 1, k / 6), 0.3, 3, k); } satin(p[0], p[1] - 18, 0, 16, 7, CU, 0.2, 0.3, 3, 2); } }
    // bintang jahit + sabit sudut
    const R2 = mulberry32(77); for (let i = 0; i < 46; i++) { const x = 60 + R2() * 1800, y = 50 + R2() * 900, s = 6 + R2() * 9; if (Math.hypot(x - CX, y - CY) < 760) continue; const q = 0.35 + 0.65 * (0.5 + 0.5 * wave(t, 1 + (i % 3), R2())); c.strokeStyle = col(GO, 0.25); c.globalAlpha = q; c.lineWidth = 3; for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI, z = k % 2 ? 0.6 : 1; c.beginPath(); c.moveTo(x - s * z * Math.cos(a), y - s * z * Math.sin(a)); c.lineTo(x + s * z * Math.cos(a), y + s * z * Math.sin(a)); c.stroke(); } c.globalAlpha = 1; }
    for (let i = 0; i <= 74; i++) { const a = 0.62 + (i / 74) * 4.3, w = 34 * Math.sin((i / 74) * Math.PI) ** 0.8, x = 210, y = 190; const p = (k: number): [number, number] => [x + (112 - k) * Math.cos(a), y + (112 - k) * Math.sin(a)]; c.lineWidth = 5.2; c.strokeStyle = col(GO, 0.1 + 0.5 * Math.max(0, wave(t, 2, -i / 74)) ** 4 + (i % 2) * 0.1); c.beginPath(); c.moveTo(...p(-2)); c.lineTo(...p(w * 1.5)); c.stroke(); }
    const v = c.createRadialGradient(CX, 540, 620, CX, 540, 1180); v.addColorStop(0, 'rgba(10,0,8,0)'); v.addColorStop(1, 'rgba(10,0,8,.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill style={{background: '#430b28'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
