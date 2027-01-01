import {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const rr = (c: any, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const draw = (c: any, t: number) => {
c.fillStyle = '#b9b4a6'; c.fillRect(0, 0, W, H); const S = 180, ic = [(s: number) => { c.beginPath(); c.moveTo(-s, 0.1 * s); c.lineTo(0, -s); c.lineTo(s, 0.1 * s); c.lineTo(0.7 * s, 0.1 * s); c.lineTo(0.7 * s, 0.9 * s); c.lineTo(-0.7 * s, 0.9 * s); c.lineTo(-0.7 * s, 0.1 * s); c.closePath(); c.fill(); }, (s: number) => { c.beginPath(); c.moveTo(0, 0.9 * s); c.bezierCurveTo(-1.6 * s, -0.1 * s, -s, -1.2 * s, 0, -0.35 * s); c.bezierCurveTo(s, -1.2 * s, 1.6 * s, -0.1 * s, 0, 0.9 * s); c.fill(); }, (s: number) => { c.beginPath(); c.arc(-0.15 * s, -0.15 * s, 0.62 * s, 0, TAU); c.lineWidth = 0.26 * s; c.stroke(); c.beginPath(); c.moveTo(0.32 * s, 0.32 * s); c.lineTo(0.9 * s, 0.9 * s); c.lineWidth = 0.3 * s; c.stroke(); }, (s: number) => { c.beginPath(); for (let i = 0; i < 10; i++) { const p = pol(0, 0, i % 2 ? s * 0.46 : s, -0.25 + i / 10); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.fill(); }, (s: number) => { rr(c, -s, -0.7 * s, 2 * s, 1.4 * s, 0.2 * s); c.lineWidth = 0.2 * s; c.stroke(); c.beginPath(); c.moveTo(-0.9 * s, -0.55 * s); c.lineTo(0, 0.2 * s); c.lineTo(0.9 * s, -0.55 * s); c.stroke(); }, (s: number) => { for (let i = 0; i < 3; i++) { rr(c, -0.9 * s + i * 0.68 * s, 0.8 * s - (0.7 + i * 0.5) * s, 0.44 * s, (0.7 + i * 0.5) * s, 0.1 * s); c.fill(); } }, (s: number) => { c.beginPath(); c.moveTo(-0.6 * s, -0.9 * s); c.lineTo(0.95 * s, 0); c.lineTo(-0.6 * s, 0.9 * s); c.closePath(); c.fill(); }];
for (let y = 0; y < 6; y++) for (let x = 0; x < 11; x++) { const cx = x * S + 60, cy = y * S + 90, m = mod(t * 2 - (x + y) * 0.03 - ((x * 7 + y * 3) % 5) * 0.01), n = (x * 3 + y * 5) % 7, f = m < 0.14 ? es(m / 0.14) : m > 0.5 && m < 0.64 ? 1 + es((m - 0.5) / 0.14) : m < 0.5 ? 1 : 2, an = f * Math.PI, sc = Math.cos(an), bl = ((x + y) % 2 === 0) !== (sc < 0), w = Math.max(0.02, Math.abs(sc)), li = Math.abs(Math.sin(an));
c.save(); c.translate(cx, cy); c.fillStyle = 'rgba(60,50,30,.35)'; rr(c, -84 * w + 4, -84 + 8, 168 * w, 168, 10); c.fill(); c.scale(w, 1); const g = c.createLinearGradient(-84, -84, 84, 84), A = bl ? ['#3f74dd', '#1b46ad', '#12338a'] : ['#ffffff', '#f1efe6', '#d9d5c6']; A.forEach((q, i) => g.addColorStop(i / 2, sh(q, -0.3 * li * (i / 2)))); c.fillStyle = g; rr(c, -84, -84, 168, 168, 12); c.fill(); c.strokeStyle = bl ? 'rgba(255,255,255,.55)' : 'rgba(27,70,173,.75)'; c.lineWidth = 5; rr(c, -70, -70, 140, 140, 8); c.stroke(); c.lineWidth = 3; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.beginPath(); c.arc(a * 70, b * 70, 26, 0, TAU); c.save(); c.clip(); c.restore(); } c.fillStyle = c.strokeStyle = bl ? '#ffffff' : '#1b46ad'; c.lineCap = 'round'; c.lineJoin = 'round'; if (sc < 0) ic[n](34); else { for (let i = 0; i < 8; i++) { const p = pol(0, 0, 26, i / 8); c.beginPath(); c.ellipse(p[0], p[1], 21, 9, TAU * i / 8, 0, TAU); c.fill(); } c.fillStyle = bl ? '#1b46ad' : '#fff'; c.beginPath(); c.arc(0, 0, 11, 0, TAU); c.fill(); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.fillStyle = bl ? '#fff' : '#1b46ad'; c.beginPath(); c.arc(a * 54, b * 54, 8, 0, TAU); c.fill(); } }
c.fillStyle = `rgba(255,255,255,${0.2 + 0.25 * li})`; c.beginPath(); c.moveTo(-78, -78); c.lineTo(20, -78); c.quadraticCurveTo(-40, -30, -78, 30); c.closePath(); c.fill(); c.restore(); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0323GlazedTileUI = () => { const t = (useT() + 0.22) % 1; return <><Canvas t={t} /></>; };
