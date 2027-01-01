import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas wireframe: gelung tirus + kon dalam, diputar satu pusingan; ikan titik bergerak masuk ke hujung. */
const r = mulberry32(16), HP = R(8, (i) => ({x: -520 + i * 150, q: 250 * (1 - i / 8.6) ** 0.72 + 26})), FS = R(26, () => ({p: r(), a: r() * TAU, q: 0.15 + r() * 0.5, s: 0.7 + r() * 0.5})), rad = (x: number) => { if (x < HP[0].x) return mix(HP[0].q, 420, (HP[0].x - x) / 260); for (let i = 0; i < 7; i++) if (x <= HP[i + 1].x) return mix(HP[i].q, HP[i + 1].q, (x - HP[i].x) / 150); return HP[7].q * Math.max(0, 1 - (x - HP[7].x) / 120); };
export const G0716FykeNetWire: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createRadialGradient(960, 540, 40, 960, 540, 1100); g.addColorStop(0, '#0d2230'); g.addColorStop(1, '#030709'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const A = TAU * t, ca = Math.cos(A), sa = Math.sin(A), tl = 0.34, ct = Math.cos(tl), st = Math.sin(tl), P = (x: number, y: number, z: number) => { const X = (x + 20) * ca - z * sa, Z = (x + 20) * sa + z * ca, Y = y * ct - Z * st, Z2 = y * st + Z * ct, f = 1500 / (1500 + Z2); return [960 + X * f, 560 + Y * f, Z2, f]; };
    // grid lantai
    c.lineWidth = 1.6; for (let i = -7; i <= 7; i++) { for (const [a, b] of [[[i * 110, -770], [i * 110, 770]], [[-770, i * 110], [770, i * 110]]]) { const p = P(a[0], 300, a[1]), q = P(b[0], 300, b[1]); c.strokeStyle = `rgba(70,190,210,${0.2 * (1 - Math.abs(i) / 9)})`; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); } }
    const line = (p: number[], q: number[], w: number, col: string) => { const d = Math.min(1, Math.max(0.12, 0.62 - (p[2] + q[2]) / 2 / 900)); c.globalAlpha = d; c.strokeStyle = col; c.lineWidth = w * (p[3] + q[3]) / 2; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); };
    c.lineCap = 'round'; const NA = 28, xs = R(37, (i) => -780 + i * 39);
    // jaring luar: benang berlian
    for (let i = 0; i < xs.length - 1; i++) for (let k = 0; k < NA; k++) { const q0 = rad(xs[i]), q1 = rad(xs[i + 1]), a0 = ((k + (i % 2) * 0.5) / NA) * TAU, a1 = ((k + 0.5 + (i % 2) * 0.5) / NA) * TAU, a2 = ((k - 0.5 + (i % 2) * 0.5) / NA) * TAU, yy = (a: number, q: number) => Math.min(290, Math.sin(a) * q); const p = P(xs[i], yy(a0, q0), Math.cos(a0) * q0); if (xs[i] < HP[0].x && Math.sin(a0) < -0.2) continue; line(p, P(xs[i + 1], yy(a1, q1), Math.cos(a1) * q1), 1.5, '#4fd6e6'); line(p, P(xs[i + 1], yy(a2, q1), Math.cos(a2) * q1), 1.5, '#4fd6e6'); }
    // gelung
    for (const h of HP) for (let k = 0; k < 40; k++) { const a = (k / 40) * TAU, b = ((k + 1) / 40) * TAU; line(P(h.x, Math.sin(a) * h.q, Math.cos(a) * h.q), P(h.x, Math.sin(b) * h.q, Math.cos(b) * h.q), 6, '#d6fbff'); }
    // kon dalam jingga
    for (const i of [1, 4]) { const h = HP[i]; for (let k = 0; k < 20; k++) { const a = (k / 20) * TAU, b = ((k + 1) / 20) * TAU; for (let m = 0; m < 4; m++) { const u = m / 4, v = (m + 1) / 4, q = mix(h.q, 34, u), q2 = mix(h.q, 34, v); line(P(h.x + 190 * u, Math.sin(a) * q, Math.cos(a) * q), P(h.x + 190 * v, Math.sin(a) * q2, Math.cos(a) * q2), 1.8, '#ff9a3c'); line(P(h.x + 190 * v, Math.sin(a) * q2, Math.cos(a) * q2), P(h.x + 190 * v, Math.sin(b) * q2, Math.cos(b) * q2), 1.8, '#ff9a3c'); } } }
    // ikan
    for (const f of FS) { const u = fr(t + f.p), x = -860 + 1400 * u, q = Math.min(rad(x) * f.q, i2(x)), a = f.a + u * 3, y = Math.sin(a) * q, z = Math.cos(a) * q, w = 10 * Math.sin(TAU * (t * 14 + f.p)), s = f.s, o = Math.min(1, hp(u) * 5); const S = [[30, 0], [8, -12], [-22, 0], [-40, -11 + w * 0.4], [-36, 0], [-40, 11 + w * 0.4], [-22, 0], [8, 12]].map(([m, n]) => P(x + m * s, y + n * s, z + w * (m < 0 ? 0.6 : 0))); c.globalAlpha = o * 0.95; c.fillStyle = '#9fffe0'; c.beginPath(); S.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); c.globalAlpha = o * 0.14; c.beginPath(); const e = P(x, y, z); c.arc(e[0], e[1], 44 * s * e[3], 0, TAU); c.fill(); }
    c.globalAlpha = 1; function i2(x: number) { for (const i of [1, 4]) { const u = (x - HP[i].x) / 190; if (u > 0 && u < 1.15) return mix(HP[i].q * 0.8, 20, Math.min(1, u)); } return 999; }
  }} />;
};
