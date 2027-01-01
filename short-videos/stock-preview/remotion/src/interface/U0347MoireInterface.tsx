import {useLayoutEffect, useRef} from 'react';
import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

const draw = (c: any, t: number) => {
c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = '#0c0c0c'; const sd = (x: number, y: number, X: number, Y: number, w: number, h: number, r: number) => { const dx = Math.abs(x - X) - w / 2 + r, dy = Math.abs(y - Y) - h / 2 + r; return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - r; }, st = (d: number) => 0.5 - 0.5 * Math.tanh(d / 16), CD = [[560, 400, 620, 440, 60, 0], [1340, 330, 560, 300, 60, 0.3], [1340, 740, 560, 380, 60, 0.6], [560, 850, 620, 250, 60, 0.8]];
const hgt = (x: number, y: number) => { let v = 0; CD.forEach(([X, Y, w, h, r, p]) => { v += st(sd(x, y, X, Y, w, h, r)) * (0.8 + 0.3 * wave(t, 1, p)); }); const c1 = st(Math.hypot(x - 560, y - 360) - 90), b1 = st(sd(x, y, 560, 540, 400, 40, 20)), c2 = st(Math.hypot(x - 1180, y - 330) - 64), b2 = st(sd(x, y, 1430, 300, 260, 34, 17)) + st(sd(x, y, 1400, 370, 200, 26, 13)); let b3 = 0; for (let i = 0; i < 5; i++) { const q = 90 + 130 * (0.5 + 0.5 * wave(t, 2, i * 0.19)); b3 += st(sd(x, y, 1140 + i * 100, 880 - q / 2, 54, q, 20)); } const b4 = st(sd(x, y, 560, 850, 380, 80, 40)); return v - 1.1 * (c1 + b1 + c2 + b2 + b3 + b4); };
const gp = 18, N = H / gp + 6; for (let j = -3; j < N; j++) { const T: number[][] = [], B2: number[][] = []; for (let x = -10; x <= W + 10; x += 10) { const y0 = (j + 0.0) * gp + 14 * Math.sin(x / 210 + TAU * t) + 7 * Math.sin(x / 90 - TAU * t * 2 + j * 0.12), v = hgt(x, y0), dv = v - hgt(x, y0 - 14), y = y0 - v * 21, w = cl(gp * (0.27 - dv * 0.3 + v * 0.04), 2, 13); T.push([x, y - w / 2]); B2.push([x, y + w / 2]); } c.beginPath(); T.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); B2.reverse().forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.fill(); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0347MoireInterface = () => { const t = useT(); return <><Canvas t={t} /></>; };
