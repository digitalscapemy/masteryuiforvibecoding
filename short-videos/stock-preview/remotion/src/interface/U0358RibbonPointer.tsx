import {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));

const draw = (c: any, t: number) => {
const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#eceef4'); c.fillStyle = g; c.fillRect(0, 0, W, H); const P = (u: number) => [1000 + 640 * Math.sin(TAU * u), 540 + 300 * Math.sin(TAU * (2 * u + 0.08)) + 60 * Math.sin(TAU * 3 * u)], HU = ['#ff3b5c', '#ff8a2a', '#ffd02e', '#35c96a', '#2fa8ff', '#6a4bff', '#d63fd6'], N = 340, LN = 0.8, tw = (k: number) => Math.cos(TAU * (k * 1.6 - t * 2)), Q: any[] = [];
for (let i = 0; i <= N; i++) { const k = i / N, u = t - k * LN, p = P(u), n = P(u + 0.002), a = Math.atan2(n[1] - p[1], n[0] - p[0]), w = 78 * (0.4 + 0.6 * Math.abs(tw(k))) * Math.min(1, k * 9 + 0.12) * (1 - Math.max(0, (k - 0.78) / 0.22) ** 2), s = tw(k); Q.push([p[0], p[1], -Math.sin(a) * w, Math.cos(a) * w, k, s]); }
c.fillStyle = 'rgba(60,60,110,.045)'; for (let j = 1; j < 5; j++) for (let i = 0; i < N; i += 2) { const a = Q[i], b = Q[Math.min(N, i + 2)], o = 16 + j * 11; c.beginPath(); c.moveTo(a[0] - a[2] + o * 0.5, a[1] - a[3] + o); c.lineTo(b[0] - b[2] + o * 0.5, b[1] - b[3] + o); c.lineTo(b[0] + b[2] + o * 0.5, b[1] + b[3] + o); c.lineTo(a[0] + a[2] + o * 0.5, a[1] + a[3] + o); c.fill(); }
for (let i = N - 1; i >= 0; i--) { const a = Q[i], b = Q[i + 1]; for (let j = 0; j < 7; j++) { const f = (j / 7) * 2 - 1, h = ((j + 1.04) / 7) * 2 - 1, s = a[5], jj = s > 0 ? j : 6 - j, l = 0.24 * s + 0.1 * Math.sin(TAU * (a[4] * 3.2 - t * 2)); c.fillStyle = sh(HU[jj], cl(l, -0.34, 0.34)); c.beginPath(); c.moveTo(a[0] + a[2] * f, a[1] + a[3] * f); c.lineTo(b[0] + b[2] * f, b[1] + b[3] * f); c.lineTo(b[0] + b[2] * h, b[1] + b[3] * h); c.lineTo(a[0] + a[2] * h, a[1] + a[3] * h); c.closePath(); c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 1; c.stroke(); } }
const h = P(t), n = P(t + 0.004), an = Math.atan2(n[1] - h[1], n[0] - h[0]); const cur = (dx: number, dy: number, f: string, st?: string) => { c.save(); c.translate(h[0] + dx, h[1] + dy); c.rotate(an + 2.18); c.scale(2.3, 2.3); c.translate(-22, -40); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 74); c.lineTo(18, 58); c.lineTo(31, 88); c.lineTo(46, 81); c.lineTo(33, 52); c.lineTo(58, 50); c.closePath(); c.lineJoin = 'round'; c.fillStyle = f; c.fill(); if (st) { c.strokeStyle = st; c.lineWidth = 6; c.stroke(); } c.restore(); }; for (let j = 1; j < 5; j++) cur(6 + j * 4, 12 + j * 8, 'rgba(40,40,90,.08)'); cur(0, 0, '#ffffff', '#17161f');
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0358RibbonPointer = () => { const t = useT(); return <><Canvas t={t} /></>; };
