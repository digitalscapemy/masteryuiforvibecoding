import {useLayoutEffect, useRef} from 'react';
import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const rr = (c: any, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const draw = (c: any, t: number) => {
const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#dff3ff'); g.addColorStop(0.5, '#a9cdf7'); g.addColorStop(1, '#c9b8f5'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2.5; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(620, 540, 90 + i * 74, 40 + i * 40, 0.4 + 0.1 * wave(t, 1), 0, TAU); c.stroke(); }
const ST = [[0, '#f8fbff'], [0.16, '#c3cfe2'], [0.3, '#55657f'], [0.4, '#1d2740'], [0.47, '#e9f3ff'], [0.58, '#9fb4d4'], [0.72, '#3c4a68'], [0.84, '#b9c8e6'], [1, '#ffffff']] as any[];
const blob = (cx: number, cy: number, R: number, p: number, n: number) => { const P = (k: number) => Array.from({length: 120}, (_, i) => { const a = i / 120, r = R * k * (1 + 0.15 * Math.sin(TAU * (a * n + t + p)) + 0.1 * Math.sin(TAU * (a * (n + 1) - t * 2 + p * 2))); return pol(cx, cy, r, a); }); const dr = (k: number, ox = 0, oy = 0) => { c.beginPath(); P(k).forEach((q, i) => i ? c.lineTo(q[0] + ox, q[1] + oy) : c.moveTo(q[0] + ox, q[1] + oy)); c.closePath(); }; for (let i = 8; i > 0; i--) { c.fillStyle = 'rgba(40,50,110,.035)'; dr(1 + i * 0.012, 14, 26); c.fill(); } for (let i = 0; i < 26; i++) { const k = 1 - i / 26, lg = c.createLinearGradient(cx - R * 0.3, cy - R, cx + R * 0.3, cy + R); const s = 0.1 * Math.sin(TAU * (t + p + k * 0.7)) + (1 - k) * 0.16; ST.forEach(([o, q]) => lg.addColorStop(cl(o + (o > 0 && o < 1 ? s : 0), 0, 1), q)); c.fillStyle = lg; c.globalAlpha = i ? 0.34 : 1; dr(k); c.fill(); } c.globalAlpha = 1; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 4; dr(0.985); c.stroke(); };
blob(560, 470, 250, 0, 3); blob(980, 760, 140, 0.35, 2); blob(260, 830, 105, 0.7, 3);
const bub = (x: number, y: number, w: number, h: number, A: string[], i: number) => { y += 12 * wave(t, 1, i / 4); c.fillStyle = 'rgba(40,50,110,.18)'; rr(c, x + 6, y + 18, w, h, h / 2); c.fill(); let q = c.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, A[0]); q.addColorStop(0.5, A[1]); q.addColorStop(1, A[2]); c.fillStyle = q; rr(c, x, y, w, h, h / 2); c.fill(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 4; c.stroke(); q = c.createLinearGradient(0, y, 0, y + h * 0.5); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(1, 'rgba(255,255,255,.12)'); c.fillStyle = q; rr(c, x + h * 0.14, y + h * 0.07, w - h * 0.28, h * 0.42, h * 0.21); c.fill(); };
bub(720, 190, 330, 118, ['#8fd0ff', '#2f86ff', '#7fe3ff'], 0); bub(820, 420, 118, 118, ['#ffc9f0', '#ff5fc4', '#ffb0ea'], 1); bub(180, 170, 200, 90, ['#d9c9ff', '#8a63f0', '#cdb6ff'], 2); bub(560, 880, 260, 96, ['#c9fff0', '#22c9a8', '#a9ffe6'], 3);
c.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { const x = [420, 1130, 880, 210, 700, 1090, 380, 1240, 90][i], y = [150, 330, 610, 480, 760, 960, 690, 560, 330][i], s = (30 + (i * 17) % 34) * Math.max(0, wave(t, 3, i / 9)); c.beginPath(); for (let k = 0; k < 8; k++) { const p = pol(x, y, k % 2 ? s * 0.14 : s, k / 8); k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.fill(); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0307ChromeBubbleUI = () => { const t = useT(); return <><Canvas t={t} /></>; };
