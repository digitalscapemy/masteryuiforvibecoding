import {useLayoutEffect, useRef} from 'react';
import {H, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const rr = (c: any, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const draw = (c: any, t: number) => {
c.fillStyle = '#f6f2e8'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(160,145,110,.13)'; c.lineWidth = 2; for (let i = 0; i < W; i += 9) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); } for (let i = 0; i < H; i += 9) { c.beginPath(); c.moveTo(0, i); c.lineTo(W, i); c.stroke(); }
const C = ['#e0322c', '#f5b71f', '#1f5fd0', '#25a06a', '#e85f9a'], X0 = 120; C.forEach((col, i) => { const d = i * 0.055, k = hold(t, 0.03 + d, 0.5 + d, 2, 3), fo = es((mod(t) - 0.86) / 0.11), y = 150 + i * 190, xe = lerp(X0 + 20, 1010, es((mod(t) - 0.03 - d) / 0.5)), q = es((mod(t) - 0.03 - d) / 0.5), wb = (x: number) => 5 * Math.sin(x / 47 + i * 2) + 3 * Math.sin(x / 19 + i), R = (x: number) => 30 + 4 * Math.sin(x / 31 + i * 3) + 3 * Math.sin(x / 13), A = mod(t) > 0.03 + d ? 1 - fo : 0; if (A > 0 && xe > X0 + 2) { c.globalAlpha = A; const dr = (s: number, dy: number, f: string, e = 0) => { c.fillStyle = f; c.beginPath(); for (let x = X0; x <= xe; x += 6) c.lineTo(x, y + wb(x) + dy - R(x) * s); for (let x = xe; x >= X0; x -= 6) c.lineTo(x, y + wb(x) + dy + R(x) * s - e); c.arc(X0, y + wb(X0) + dy, R(X0) * s, Math.PI / 2, Math.PI * 1.5); c.closePath(); c.fill(); }; for (let j = 4; j > 0; j--) dr(1 + j * 0.06, 10, 'rgba(60,40,20,.06)'); dr(1.05, 4, sh(col, -0.3)); dr(1, 0, col); dr(0.62, -6, sh(col, 0.13)); c.lineCap = 'round'; for (const [o, w, a] of [[-15, 5, 0.75], [-4, 3, 0.35], [9, 4, 0.2]]) { c.strokeStyle = o < 0 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; c.lineWidth = w; c.beginPath(); for (let x = X0; x <= xe - 8; x += 8) { const Y = y + wb(x) + o + 2 * Math.sin(x / 23 + i); (Math.sin(x / 61 + i * 1.7) > -0.5) ? c.lineTo(x, Y) : c.moveTo(x, Y); } c.stroke(); } c.globalAlpha = 1; }
const tx = lerp(xe, X0 + 20, fo), ty = y + wb(tx), bo = 1 - 0.3 * q * (1 - fo); c.save(); c.translate(tx, ty - 6 - 40 * Math.sin(Math.PI * fo)); c.rotate(-0.1 + 0.03 * wave(t, 6, i / 5) * (q > 0 && q < 1 ? 1 : 0)); const tube = (dx: number, dy: number, sdw: boolean) => { c.save(); c.translate(dx, dy); const L = 400, h = 62, g = c.createLinearGradient(0, -h, 0, h); ['#ffffff', '#c9ced6', '#8f97a3', '#dfe3e9'].forEach((v, j) => g.addColorStop(j / 3, v)); c.fillStyle = sdw ? 'rgba(50,35,20,.2)' : g; c.beginPath(); c.moveTo(56, -40); c.bezierCurveTo(90, -h, 130, -h, 170, -h * bo); c.lineTo(L, -h * (0.95 - 0.35 * q * (1 - fo))); c.lineTo(L + 26, -66); c.lineTo(L + 26, 66); c.lineTo(L, h * (0.95 - 0.35 * q * (1 - fo))); c.lineTo(170, h * bo); c.bezierCurveTo(130, h, 90, h, 56, 40); c.closePath(); c.fill(); if (!sdw) { c.fillStyle = col; c.beginPath(); c.moveTo(150, -h * (0.5 + 0.5 * bo)); c.lineTo(330, -h * (bo * 0.98)); c.lineTo(330, h * (bo * 0.98)); c.lineTo(150, h * (0.5 + 0.5 * bo)); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; rr(c, 180, -10, 110, 20, 10); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(150, -h * bo + 9, 180, 12); c.fillStyle = '#9aa2ae'; c.fillRect(L + 4, -64, 8, 128); c.fillStyle = '#7d8591'; c.fillRect(20, -25, 40, 50); c.fillStyle = '#b9c0ca'; c.fillRect(20, -25, 40, 14); c.fillStyle = sh(col, -0.15); c.fillRect(6, -19, 18, 38); } c.restore(); }; tube(12, 24, true); tube(0, 0, false); c.restore(); });
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0369PaintTubeSqueeze = () => { const t = (useT() + 0.68) % 1; return <><Canvas t={t} /></>; };
