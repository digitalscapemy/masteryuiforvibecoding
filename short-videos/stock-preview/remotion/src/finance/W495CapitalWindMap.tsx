import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Peta angin modal: ribuan garis arus bercahaya bergerak lari dari satu pusat merah. */
const K = 2, SX = 640, SY = 560;
const vec = (x: number, y: number) => { const dx = x - SX, dy = y - SY, d = Math.hypot(dx, dy) + 1, o = 1.1 * Math.exp(-d / 900) + 0.35, sw = 0.95 * Math.exp(-d / 420); let u = (dx / d) * o - (dy / d) * sw, v = (dy / d) * o + (dx / d) * sw; u += 0.55 * Math.sin(y * 0.0062 + 1.3) * Math.cos(x * 0.0021) + 0.24 * Math.sin(y * 0.013 + x * 0.004); v += 0.5 * Math.sin(x * 0.0055 + 0.4) * Math.cos(y * 0.003) + 0.2 * Math.cos(x * 0.012 - y * 0.005); return [u, v]; };
const LN = (() => { const r = mulberry32(77), o: {p: Float32Array; n: number; ph: number; k: number; w: number}[] = []; for (let i = 0; i < 2300; i++) { let x: number, y: number; if (i % 3) { x = r() * W; y = r() * H; } else { const a = r() * TAU, d = 30 + r() ** 1.5 * 420; x = SX + Math.cos(a) * d; y = SY + Math.sin(a) * d; } const n = 70, p = new Float32Array(n * 2); for (let j = 0; j < n; j++) { p[j * 2] = x; p[j * 2 + 1] = y; const [u, v] = vec(x, y), m = 4.6; x += u * m; y += v * m; } o.push({p, n, ph: r(), k: 2 + Math.floor(r() * 3), w: 0.9 + r() * 1.5}); } return o; })();
const DOT = (() => { const o: number[][] = [], bl = [[330, 300, 230, 150], [440, 760, 120, 200], [900, 300, 150, 110], [930, 640, 170, 230], [1330, 330, 330, 180], [1600, 780, 150, 90], [1250, 560, 90, 110]]; for (let y = 60; y < H - 40; y += 21) for (let x = 40; x < W; x += 21) { const q = Math.min(...bl.map(([a, b, c, d]) => ((x - a) / c) ** 2 + ((y - b) / d) ** 2)) + 0.24 * Math.sin(x * 0.031 + y * 0.017) + 0.2 * Math.sin(y * 0.047 - x * 0.02); if (q < 0.9) o.push([x + (y % 42 ? 10 : 0), y]); } return o; })();
const PAL = Array.from({length: 40}, (_, i) => { const u = i / 39; return u < 0.35 ? `rgb(255,${Math.round(60 + 90 * (u / 0.35))},${Math.round(50 - 10 * u)})` : `rgb(${Math.round(255 - 95 * (u - 0.35))},${Math.round(150 + 40 * (u - 0.35))},${Math.round(46 + 70 * (u - 0.35))})`; });
export const W495CapitalWindMap: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(K, 0, 0, K, 0, 0); g.globalAlpha = 1; g.fillStyle = '#070508'; g.fillRect(0, 0, W, H);
    const c = g.createRadialGradient(SX, SY, 0, SX, SY, 760); c.addColorStop(0, 'rgba(190,24,20,.62)'); c.addColorStop(0.35, 'rgba(96,16,20,.4)'); c.addColorStop(1, 'rgba(20,6,12,0)'); g.fillStyle = c; g.fillRect(0, 0, W, H);
    g.fillStyle = '#6b3a36'; DOT.forEach(([x, y]) => { const d = Math.hypot(x - SX, y - SY), q = Math.max(0, Math.sin(TAU * (d / 460 - 2 * t))) ** 6; g.globalAlpha = (0.4 + 0.5 * q) * (x > 1350 ? 0.75 : 1); g.beginPath(); g.arc(x, y, 3.4 + 1.6 * q, 0, TAU); g.fill(); });
    g.lineCap = 'round'; const L = 20;
    for (const l of LN) { const h = ((t * l.k + l.ph) % 1) * (l.n + L) - L; for (let s = 0; s < 4; s++) { const a = Math.max(0, Math.min(l.n - 1, h + (s * L) / 4)), b = Math.max(0, Math.min(l.n - 1, h + ((s + 1) * L) / 4)); if (b - a < 0.05) continue; const ia = Math.floor(a), ib = Math.min(l.n - 1, Math.ceil(b)), X = l.p[ia * 2], Y = l.p[ia * 2 + 1], d = Math.hypot(X - SX, Y - SY); g.strokeStyle = PAL[Math.min(39, Math.floor(d / 30))]; g.globalAlpha = ((s + 1) / 4) ** 1.5 * (0.92 - 0.55 * Math.min(1, d / 1300)); g.lineWidth = l.w * (0.6 + s * 0.2); const at = (q: number) => { const i = Math.min(l.n - 2, Math.floor(q)), f = q - i; return [l.p[i * 2] + (l.p[i * 2 + 2] - l.p[i * 2]) * f, l.p[i * 2 + 1] + (l.p[i * 2 + 3] - l.p[i * 2 + 1]) * f]; }; const pa = at(a), pb = at(b); g.beginPath(); g.moveTo(pa[0], pa[1]); for (let j = ia + 1; j < ib; j++) g.lineTo(l.p[j * 2], l.p[j * 2 + 1]); g.lineTo(pb[0], pb[1]); g.stroke(); } }
    g.globalAlpha = 1; for (let i = 0; i < 3; i++) { const u = (t * 2 + i / 3) % 1; g.strokeStyle = `rgba(255,110,80,${0.8 * (1 - u)})`; g.lineWidth = 4 * (1 - u) + 1; g.beginPath(); g.arc(SX, SY, 24 + u * 190, 0, TAU); g.stroke(); }
    const q = g.createRadialGradient(SX, SY, 0, SX, SY, 74); q.addColorStop(0, '#fff3e6'); q.addColorStop(0.25, '#ff5a3c'); q.addColorStop(1, 'rgba(255,40,30,0)'); g.fillStyle = q; g.beginPath(); g.arc(SX, SY, 74, 0, TAU); g.fill();
    const f = g.createLinearGradient(1180, 0, W, 0); f.addColorStop(0, 'rgba(7,5,8,0)'); f.addColorStop(1, 'rgba(7,5,8,.8)'); g.fillStyle = f; g.fillRect(1180, 0, 740, H);
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * K} height={H * K} style={{width: W, height: H}} /></AbsoluteFill>;
};
