import {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';
const mod = (a: number, n = 1) => ((a % n) + n) % n;

const r0 = mulberry32(88), N = 1100, BP = Array.from({length: N}, () => [r0() * TAU, Math.acos(2 * r0() - 1), Math.cbrt(r0()), r0()]);
const draw = (c: any, t: number) => {
let g: any = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#41295a'); g.addColorStop(0.4, '#b8485f'); g.addColorStop(0.72, '#f58b4a'); g.addColorStop(1, '#ffd89a'); c.fillStyle = g; c.fillRect(0, 0, W, H); g = c.createRadialGradient(1380, 800, 30, 1380, 800, 520); g.addColorStop(0, 'rgba(255,246,210,.95)'); g.addColorStop(0.18, 'rgba(255,232,170,.6)'); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(700, 200, 1220, 880);
for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(90,40,80,${0.12 + 0.03 * i})`; c.beginPath(); const x = mod(i * 0.37 + t) * 2600 - 340, y = 420 + i * 70; c.ellipse(x, y, 330 - i * 18, 15, 0, 0, TAU); c.fill(); }
const ce = (u: number) => [960 + 430 * Math.sin(TAU * u), 430 + 150 * Math.sin(TAU * 2 * u + 0.6)], ps = (q: number[], u: number) => { const [th, ph, r, h] = q, C = ce(u - 0.02 * h), a = th + TAU * u * 2 + 1.3 * Math.sin(TAU * (u + r)), X = r * Math.sin(ph) * Math.cos(a), Y = r * Math.cos(ph), Z = r * Math.sin(ph) * Math.sin(a), sx = 480 + 190 * Math.sin(TAU * (u * 2 + 0.1)), sy = 210 + 90 * Math.sin(TAU * (u * 3 + 0.4)), tw = 0.9 * Math.sin(TAU * u) + X * 1.2; return [C[0] + X * sx + 90 * Math.sin(TAU * (u * 2 + Y * 0.4)), C[1] + (Y * Math.cos(tw) - Z * Math.sin(tw)) * sy + X * 130 * Math.sin(TAU * (u + 0.2)), Z]; };
for (const q of BP) { const p = ps(q, t), n = ps(q, t + 0.004), a = Math.atan2(n[1] - p[1], n[0] - p[0]), s = (0.17 + 0.08 * p[2]) * 1.25; c.save(); c.translate(p[0], p[1]); c.rotate(a + 2.18); c.scale(s, s); c.fillStyle = p[2] > 0.1 ? '#1f0f24' : '#4a1f3a'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 74); c.lineTo(18, 58); c.lineTo(31, 88); c.lineTo(46, 81); c.lineTo(33, 52); c.lineTo(58, 50); c.closePath(); c.fill(); c.restore(); }
c.fillStyle = '#2a1228'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, 1000 + 20 * Math.sin(x / 210) + 12 * Math.sin(x / 83)); c.lineTo(W, H); c.fill(); for (let i = 0; i < 60; i++) { const x = i * 33, h = 24 + (i * 37) % 46, y = 1004 + 20 * Math.sin(x / 210) + 12 * Math.sin(x / 83); c.beginPath(); c.moveTo(x - 9, y + 8); c.lineTo(x, y - h); c.lineTo(x + 9, y + 8); c.fill(); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0357CursorMurmuration = () => { const t = useT(); return <><Canvas t={t} /></>; };
