import {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const ramp = (c: string[], k: number) => { const u = cl(k) * (c.length - 1), i = Math.min(c.length - 2, Math.floor(u)); return mix(c[i], c[i + 1], u - i); };

const draw = (c: any, t: number) => {
let g: any = c.createRadialGradient(660, 540, 100, 860, 540, 1300); g.addColorStop(0, '#fffdf7'); g.addColorStop(1, '#eadfcb'); c.fillStyle = g; c.fillRect(0, 0, W, H); const m = mod(t), X = 640, Y = 540, R = 440, n = 105, d = 64, r = R * n / 225, hh = r * 0.78, Nn = 15, rev = 7, k = cl((m - 0.03) / 0.74), fo = es((m - 0.85) / 0.12), rt = es((m - 0.85) / 0.13), TH = TAU * rev * k * (1 - 0), P = (th: number, q = 1) => { const o = q * hh, a = (R - r) / r * th; return [X + (R - r) * Math.cos(th) + o * Math.cos(a), Y + (R - r) * Math.sin(th) - o * Math.sin(a)]; }, CO = ['#e0405a', '#f08a2c', '#2fa87a', '#2a7fd0', '#8a4cc8'];
c.fillStyle = 'rgba(90,70,40,.14)'; c.beginPath(); c.arc(X + 10, Y + 18, R + 62, 0, TAU); c.arc(X + 10, Y + 18, R, 0, TAU, true); c.fill(); c.fillStyle = 'rgba(120,190,215,.38)'; c.beginPath(); c.arc(X, Y, R + 58, 0, TAU); for (let i = 720; i >= 0; i--) { const a = i / 720 * TAU, q = R + 5 * Math.sin(a * 225 / 2.5); c.lineTo(X + q * Math.cos(a), Y + q * Math.sin(a)); } c.fill(); c.strokeStyle = 'rgba(50,120,150,.55)'; c.lineWidth = 3; c.beginPath(); c.arc(X, Y, R + 58, 0, TAU); c.stroke(); c.beginPath(); c.arc(X, Y, R, 0, TAU); c.stroke(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; c.fillStyle = 'rgba(50,120,150,.45)'; c.beginPath(); c.arc(X + (R + 30) * Math.cos(a), Y + (R + 30) * Math.sin(a), i % 6 ? 4 : 9, 0, TAU); c.fill(); }
c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1 - fo; const S = 2100; for (const q of [0.52, 1]) { c.lineWidth = q === 1 ? 4.6 : 3; for (let b = 0; b < S * k; b += 30) { c.strokeStyle = ramp(CO, q === 1 ? b / S : 1 - b / S); c.beginPath(); for (let i = b; i <= Math.min(b + 31, S * k); i++) { const p = P(TAU * rev * i / S, q); c.lineTo(p[0], p[1]); } c.stroke(); } } c.globalAlpha = 1;
const th = TH * 1 + TAU * 0 * rt, gx = X + (R - r) * Math.cos(th), gy = Y + (R - r) * Math.sin(th), a = -(R - r) / r * th; c.save(); c.translate(gx, gy); c.fillStyle = 'rgba(90,70,40,.12)'; c.beginPath(); c.arc(8, 14, r, 0, TAU); c.fill(); c.rotate(a); c.fillStyle = 'rgba(255,150,120,.36)'; c.strokeStyle = 'rgba(190,80,60,.75)'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 600; i++) { const b = i / 600 * TAU, q = r - 3 + 5 * Math.sin(b * 42); c.lineTo(q * Math.cos(b), q * Math.sin(b)); } c.fill(); c.stroke(); for (let i = 0; i < 16; i++) { const b = i * 0.72, q = r * (0.16 + 0.05 * i); c.beginPath(); c.arc(q * Math.cos(b), q * Math.sin(b), 8, 0, TAU); c.fillStyle = 'rgba(255,253,247,.8)'; c.fill(); c.stroke(); } c.restore();
const p = P(th), col = mix(ramp(CO, k), CO[0], rt), L = ({}: any) => 0; c.save(); c.translate(p[0], p[1]); c.rotate(0.62 + 0.05 * Math.sin(TAU * t)); c.fillStyle = 'rgba(60,40,20,.18)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(46, -60); c.lineTo(66, -380); c.lineTo(26, -380); c.lineTo(10, -50); c.fill(); c.fillStyle = '#f3e3c4'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-20, -62); c.lineTo(20, -62); c.fill(); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.lineTo(-8, -24); c.lineTo(8, -24); c.fill(); c.fillRect(-20, -360, 40, 300); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-11, -360, 9, 300); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(9, -360, 11, 300); c.fillStyle = '#d9dde2'; c.fillRect(-20, -392, 40, 32); c.fillStyle = '#f08aa0'; c.beginPath(); c.roundRect(-20, -430, 40, 40, [14, 14, 0, 0]); c.fill(); c.restore();
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0395SpiroDesigner = () => { const t = (useT() + 0.78) % 1; return <><Canvas t={t} /></>; };
