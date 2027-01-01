import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas: kaustik jaring cahaya (jumlah gelombang) atas pasir; tiga perahu cadik dan bayangnya terapung. */
const r = mulberry32(20), GX = 240, GY = 135, S = W / GX, K = R(7, (i) => { const a = (i / 7) * TAU + r() * 0.5, f = 0.026 + r() * 0.01; return [Math.cos(a) * f, Math.sin(a) * f, r() * TAU, i % 2 ? 2 : -2]; }), CRL = R(26, () => [r() * W, r() * H, 24 + r() * 60, r()]).filter((p) => p[0] < 300 || p[1] > 820 || p[1] < 160);
export const G0720OutriggerShadows: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2fb8c4'); g.addColorStop(0.45, '#7fe6dc'); g.addColorStop(1, '#c9f7e6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (const p of CRL) { const q = c.createRadialGradient(p[0], p[1], 4, p[0], p[1], p[2] * 1.5); q.addColorStop(0, p[3] > 0.5 ? 'rgba(24,104,110,.6)' : 'rgba(120,100,70,.5)'); q.addColorStop(0.6, p[3] > 0.5 ? 'rgba(24,104,110,.34)' : 'rgba(120,100,70,.25)'); q.addColorStop(1, 'rgba(24,104,110,0)'); c.fillStyle = q; c.beginPath(); c.arc(p[0], p[1], p[2] * 1.5, 0, TAU); c.fill(); }
    const BT = [[560, 360, -0.5, 1, '#e8442f', '#ffd23c'], [1010, 700, -0.34, 1.16, '#2f6fd0', '#ffffff'], [330, 800, -0.62, 0.86, '#ffb52e', '#2f9f6b']] as [number, number, number, number, string, string][];
    const pos = (b: typeof BT[0], i: number) => [b[0] + 16 * wave(t, 1, i * 0.3), b[1] + 10 * wave(t, 1, i * 0.3 + 0.25), b[2] + 0.035 * wave(t, 1, i * 0.4)];
    const hull = (L: number, w: number) => { c.beginPath(); c.moveTo(L, 0); c.quadraticCurveTo(L * 0.5, -w, 0, -w); c.quadraticCurveTo(-L * 0.6, -w, -L, 0); c.quadraticCurveTo(-L * 0.6, w, 0, w); c.quadraticCurveTo(L * 0.5, w, L, 0); c.closePath(); };
    const rig = (f: () => void) => { for (const x of [-120, -10, 110]) { c.beginPath(); c.moveTo(x, -150); c.quadraticCurveTo(x + 8, -60, x, 0); c.quadraticCurveTo(x + 8, 60, x, 150); f(); } for (const s of [-1, 1]) { c.beginPath(); c.moveTo(-190, s * 146); c.quadraticCurveTo(0, s * 160, 200, s * 140); f(); } };
    // bayang di dasar
    BT.forEach((b, i) => { const [x, y, a] = pos(b, i); c.save(); c.translate(x + 74, y + 92); c.rotate(a); c.scale(b[3] * 1.03, b[3] * 1.03); c.fillStyle = 'rgba(8,76,90,.34)'; c.strokeStyle = 'rgba(8,76,90,.3)'; c.lineCap = 'round'; c.lineWidth = 15; rig(() => c.stroke()); hull(262, 46); c.fill(); c.restore(); });
    // kaustik
    const F: number[][] = []; for (let j = 0; j <= GY; j++) { F.push([]); for (let i = 0; i <= GX; i++) { const x = i * S + 26 * Math.sin(j / 15 + TAU * t), y = j * S + 26 * Math.sin(i / 17 - TAU * t); let s = 0; for (const k of K) s += Math.sin(k[0] * x + k[1] * y + k[2] + (k[3] * TAU * t) / 2 * 1); F[j].push(Math.abs(s)); } }
    for (const [lv, al] of [[0.62, 0.16], [0.36, 0.26], [0.16, 0.5]]) { c.fillStyle = `rgba(255,255,255,${al})`; c.beginPath(); for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const A = [F[j][i], F[j][i + 1], F[j + 1][i + 1], F[j + 1][i]].map((v) => lv - v); if (A.every((v) => v < 0)) continue; if (A.every((v) => v >= 0)) { c.rect(i * S, j * S, S, S); continue; } const V = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]; let m = true; for (let k = 0; k < 4; k++) { const a = A[k], b = A[(k + 1) % 4], p = V[k], q = V[(k + 1) % 4]; if (a >= 0) { m ? c.moveTo(p[0] * S, p[1] * S) : c.lineTo(p[0] * S, p[1] * S); m = false; } if (a * b < 0) { const u = a / (a - b), X = (p[0] + (q[0] - p[0]) * u) * S, Y = (p[1] + (q[1] - p[1]) * u) * S; m ? c.moveTo(X, Y) : c.lineTo(X, Y); m = false; } } c.closePath(); } c.fill(); }
    // perahu
    BT.forEach((b, i) => { const [x, y, a] = pos(b, i); c.save(); c.translate(x, y); c.rotate(a); c.scale(b[3], b[3]); c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 10 + 4 * wave(t, 3, i * 0.3); hull(268, 50); c.stroke(); c.strokeStyle = '#8a5f34'; c.lineWidth = 15; rig(() => c.stroke()); c.strokeStyle = '#f2d9a0'; c.lineWidth = 8; rig(() => c.stroke()); hull(260, 44); c.fillStyle = b[4]; c.fill(); hull(238, 33); c.fillStyle = b[5]; c.fill(); hull(214, 24); c.fillStyle = '#9a6a3c'; c.fill(); c.fillStyle = '#c9985c'; for (const s of [-140, -80, -20, 40, 100]) c.fillRect(s, -23, 17, 46); c.fillStyle = b[5]; c.beginPath(); c.roundRect(-70, -36, 104, 72, 12); c.fill(); c.strokeStyle = b[4]; c.lineWidth = 8; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-58 + k * 27, -36); c.lineTo(-58 + k * 27, 36); c.stroke(); } c.fillStyle = '#f2663c'; c.beginPath(); c.arc(132, 0, 12, 0, TAU); c.fill(); c.fillStyle = '#eafaf4'; c.beginPath(); c.arc(-150, 0, 14, 0, TAU); c.fill(); c.restore(); });
    for (let i = 0; i < 24; i++) { const u = fr(t * 2 + i / 24), x = 120 + 900 * u + 60 * Math.sin(i * 2.1), y = 560 + 50 * Math.sin(i * 1.7) + 30 * Math.sin(u * 7); c.fillStyle = `rgba(14,70,90,${0.5 * hp(u)})`; c.beginPath(); c.ellipse(x, y, 13, 4, 0.1 * Math.sin(u * 40 + i), 0, TAU); c.fill(); }
  }} />;
};
