import React, {useRef, useLayoutEffect} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
/** Kanvas 4K deterministik; dilukis semula setiap frame, koordinat 1920x1080. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; style?: React.CSSProperties}> = ({draw, style}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; draw(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />; };

/** kawanan merpati membentuk bintang | berpusar dari bulatan ke bintang | langit | jauh | canvas kawanan | biru, putih | tepi */
export const X0398DovesFormStar: React.FC = () => {
  const t = useT();
  const draw = (c: CanvasRenderingContext2D) => { let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2f78c0'); g.addColorStop(0.6, '#6fb0e2'); g.addColorStop(1, '#b9dcf3'); c.fillStyle = g; c.fillRect(0, 0, W, H); g = c.createRadialGradient(960, 520, 0, 960, 520, 620); g.addColorStop(0, 'rgba(255,240,190,.4)'); g.addColorStop(1, 'rgba(255,250,224,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    rnd(3, 26, 5).forEach((q) => { const k = fr(q[0] + t), x = -400 + k * 2720, y = 80 + q[1] * 980, r = 90 + q[2] * 140; const e = Math.sin(k * Math.PI); for (let j = 0; j < 4; j++) { const gx = x + (j - 1.5) * r * 0.7, gy = y + Math.sin(j * 2 + q[3] * 6) * 24, gg = c.createRadialGradient(gx, gy, 0, gx, gy, r); gg.addColorStop(0, `rgba(255,255,255,${0.26 * e})`); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(gx - r, gy - r, r * 2, r * 2); } });
    const SP = star(0, 0, 400, 170, 5), m = win(t, 0.12, 0.42, 0.66, 0.96), n = 104, pos = (i: number, tt: number, mm: number) => { const r = rn[i], ring = 210 + 150 * r[0], a0 = (i / n) * TAU + TAU * tt * 1 + 0.15 * Math.sin(TAU * (tt * 2 + r[1])), cxx = ring * Math.cos(a0) * 1.25, cyy = ring * Math.sin(a0) * 0.86, u = fr(i / n + tt * 1) * 10, k = Math.floor(u), f = u - k, A = SP[k], B = SP[(k + 1) % 10], lane = i % 3 === 0 ? 0.52 : 1, sx = lp(A[0], B[0], f) * lane, sy = lp(A[1], B[1], f) * lane, j = 9 * Math.sin(TAU * (tt * 3 + r[2])); return [960 + lp(cxx, sx, mm) + j, 540 + lp(cyy, sy, mm) + j * 0.6]; }, rn = rnd(17, n, 4);
    for (let i = 0; i < n; i++) { const dt = 0.002, mm = m, [x, y] = pos(i, t, mm), [x2, y2] = pos(i, t + dt, mm), a = Math.atan2(y2 - y, x2 - x), s = (0.95 + 0.4 * rn[i][3]) * lp(1.15, 0.95, m), f = Math.sin(TAU * (t * (20 + (i % 5)) + rn[i][1])); c.save(); c.translate(x, y); const fl = Math.cos(a) < 0; c.rotate(fl ? a + Math.PI : a); c.scale(fl ? -s : s, s); c.fillStyle = '#c3d9ec'; c.beginPath(); c.moveTo(6, -2); c.quadraticCurveTo(-4, -22 * f - 6, -26, -40 * f - 4); c.quadraticCurveTo(-22, -12 * f, -12, 2); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(30, -2); c.quadraticCurveTo(24, -11, 12, -7); c.quadraticCurveTo(-8, -9, -22, -2); c.lineTo(-42, -7); c.lineTo(-40, 6); c.lineTo(-20, 5); c.quadraticCurveTo(4, 11, 20, 3); c.closePath(); c.fill(); c.beginPath(); c.moveTo(10, -4); c.quadraticCurveTo(6, -26 * f - 2, -14, -48 * f); c.quadraticCurveTo(-18, -16 * f, -10, 3); c.closePath(); c.fill(); c.strokeStyle = 'rgba(110,160,200,.5)'; c.lineWidth = 1.5; c.stroke(); c.fillStyle = '#e9a06a'; c.beginPath(); c.moveTo(29, -4); c.lineTo(37, -1); c.lineTo(29, 0); c.fill(); c.restore(); } };
  return <AbsoluteFill style={{background: '#a9d4f0'}}><Cv draw={draw} /></AbsoluteFill>;
};
