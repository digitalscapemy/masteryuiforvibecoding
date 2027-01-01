import {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const rr = (c: any, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const BRS: any[] = []; const r0 = mulberry32(90), fb = (x: number, y: number, a: number, L: number, d: number, s: number) => { const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; BRS.push([x, y, x2, y2, d, s]); if (d < 3) { const n = 5 - d; for (let i = 1; i <= n; i++) { const k = i / (n + 0.6), px = lerp(x, x2, k), py = lerp(y, y2, k); for (const q of [-1, 1]) fb(px, py, a + q * (0.95 + r0() * 0.15), L * 0.42 * (1.15 - k * 0.7), d + 1, s + k * 0.3 + 0.06); } } }; const PX = 900, PY = 200, PW = 800, PH = 600; for (let i = 0; i < 46; i++) { const u = (i + r0() * 0.5) / 46 * 2 * (PW + PH); let x, y, a; if (u < PW) { x = PX + u; y = PY; a = Math.PI / 2; } else if (u < PW + PH) { x = PX + PW; y = PY + u - PW; a = Math.PI; } else if (u < 2 * PW + PH) { x = PX + 2 * PW + PH - u; y = PY + PH; a = -Math.PI / 2; } else { x = PX; y = PY + 2 * (PW + PH) - u; a = 0; } const o = i % 5 === 0 ? Math.PI : 0; fb(x, y, a + o + (r0() - 0.5) * 1.1, 52 + r0() * 66, 0, r0() * 0.34); }
const draw = (c: any, t: number) => {
let g: any = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d3a66'); g.addColorStop(0.55, '#3f8dbd'); g.addColorStop(0.6, '#bfe6f5'); g.addColorStop(1, '#5aa6cc'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#e4f5fc'; c.beginPath(); c.moveTo(0, 640); [[0, 520], [180, 400], [330, 500], [520, 360], [700, 510], [900, 420], [1120, 530], [1400, 380], [1620, 500], [1800, 420], [1920, 500], [1920, 640]].forEach(([x, y]) => c.lineTo(x, y)); c.fill(); c.fillStyle = 'rgba(40,110,160,.35)'; [[520, 360, 700, 510, 560, 640], [180, 400, 330, 500, 240, 640], [1400, 380, 1620, 500, 1440, 640]].forEach((q) => { c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(q[2], q[3]); c.lineTo(q[4], q[5]); c.fill(); });
c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; for (let i = 0; i < 16; i++) { c.beginPath(); let x = mod(i * 0.618) * W, y = 660 + mod(i * 0.37) * 400; c.moveTo(x, y); for (let k = 0; k < 5; k++) { x += 40 + 60 * mod(i * 0.77 + k * 0.31); y += (mod(i * 0.53 + k * 0.71) - 0.5) * 60; c.lineTo(x, y); } c.stroke(); }
for (let i = 10; i > 0; i--) { c.fillStyle = 'rgba(6,36,70,.035)'; rr(c, PX - i * 5, PY - i * 5 + 34, PW + i * 10, PH + i * 10, 40 + i * 5); c.fill(); } g = c.createLinearGradient(PX, PY, PX + PW, PY + PH); g.addColorStop(0, 'rgba(235,250,255,.62)'); g.addColorStop(0.5, 'rgba(190,232,248,.38)'); g.addColorStop(1, 'rgba(225,246,255,.6)'); c.fillStyle = g; rr(c, PX, PY, PW, PH, 40); c.fill(); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 7; c.stroke();
c.fillStyle = '#0d3a66'; rr(c, PX + 130, PY + 120, 240, 28, 14); c.fill(); c.globalAlpha = 0.45; rr(c, PX + 130, PY + 166, 160, 16, 8); c.fill(); c.globalAlpha = 1; for (let i = 0; i < 7; i++) { const h = 70 + 170 * (0.5 + 0.5 * Math.sin(TAU * (t * (1 + i % 2) + i * 0.17))); g = c.createLinearGradient(0, PY + 480 - h, 0, PY + 480); g.addColorStop(0, '#ffffff'); g.addColorStop(0.15, '#7fd0f2'); g.addColorStop(1, '#1f6fae'); c.fillStyle = g; rr(c, PX + 140 + i * 78, PY + 480 - h, 50, h, 12); c.fill(); }
const G = hold(t, 0.02, 0.46, 0.66, 0.96) * 1.3 + 0.16; c.lineCap = 'round'; for (const [x, y, x2, y2, d, s] of BRS) { const k = cl((G - s) / 0.24); if (k <= 0) continue; c.strokeStyle = `rgba(255,255,255,${[0.95, 0.85, 0.7, 0.55][d]})`; c.lineWidth = [6, 3.6, 2.4, 1.6][d]; c.beginPath(); c.moveTo(x, y); c.lineTo(lerp(x, x2, k), lerp(y, y2, k)); c.stroke(); }
for (let i = 0; i < 70; i++) { const p = mod(t * (1 + i % 2) + i * 0.131), x = mod(i * 0.618) * W + 40 * Math.sin(p * 7 + i), y = -20 + p * 1120, r = 2 + (i % 4) * 1.4; c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } for (let i = 0; i < 12; i++) { const s = 26 * Math.max(0, wave(t, 3, i / 12)), x = PX + mod(i * 0.618) * PW, y = PY + (i % 2 ? 20 : PH - 24); c.fillStyle = '#fff'; c.beginPath(); for (let k = 0; k < 8; k++) { const p = pol(x, y, k % 2 ? s * 0.15 : s, k / 8); c.lineTo(p[0], p[1]); } c.fill(); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0331FrostPanelUI = () => { const t = (useT() + 0.55) % 1; return <><Canvas t={t} /></>; };
