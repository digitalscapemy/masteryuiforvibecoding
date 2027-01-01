import React, {useRef, useLayoutEffect} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
/** Kanvas 4K deterministik; dilukis semula setiap frame, koordinat 1920x1080. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; style?: React.CSSProperties}> = ({draw, style}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; draw(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />; };

/** ribuan lilin kecil menuju gereja | aliran titik cahaya mendaki bukit | bukit malam | jauh | canvas partikel | hitam, amber | atas */
export const X0364CandleRiverPath: React.FC = () => {
  const t = useT();
  const px = (k: number) => 960 + (1 - k) ** 1.35 * 640 * Math.sin(k * 8.4 - 0.5) + 290 * k, py = (k: number) => 1130 - 600 * (1 - (1 - k) ** 1.9), draw = (c: CanvasRenderingContext2D) => { let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05060f'); g.addColorStop(0.5, '#141a33'); g.addColorStop(0.62, '#2a2a44'); g.addColorStop(1, '#05060f'); c.fillStyle = g; c.fillRect(0, 0, W, H); rnd(4, 150, 4).forEach((q) => { c.globalAlpha = 0.3 + 0.35 * (1 + wave(t, 1 + Math.floor(q[3] * 3), q[2])); c.fillStyle = '#dfe6ff'; c.beginPath(); c.arc(q[0] * W, q[1] * 520, 0.8 + q[2] * 1.6, 0, TAU); c.fill(); }); c.globalAlpha = 1;
    c.fillStyle = '#10142a'; c.beginPath(); c.moveTo(0, 700); c.quadraticCurveTo(300, 560, 640, 650); c.quadraticCurveTo(1000, 720, 1920, 560); c.lineTo(W, H); c.lineTo(0, H); c.fill(); g = c.createLinearGradient(0, 500, 0, H); g.addColorStop(0, '#1f1a22'); g.addColorStop(1, '#070710'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 940); c.bezierCurveTo(500, 840, 800, 530, 1250, 522); c.bezierCurveTo(1560, 526, 1700, 700, 1920, 760); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    g = c.createRadialGradient(1250, 470, 10, 1250, 470, 330); g.addColorStop(0, 'rgba(255,206,120,.55)'); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(900, 120, 700, 700); c.fillStyle = '#0b0a12'; c.beginPath(); c.moveTo(1196, 532); c.lineTo(1196, 420); c.lineTo(1222, 326); c.lineTo(1248, 420); c.lineTo(1248, 452); c.lineTo(1290, 416); c.lineTo(1340, 458); c.lineTo(1340, 536); c.fill(); c.fillRect(1220, 296, 4, 36); c.fillRect(1211, 306, 22, 4); const w = 0.8 + 0.2 * wave(t, 2); c.fillStyle = `rgba(255,206,110,${w})`; for (const x of [1266, 1290, 1314]) { c.beginPath(); c.moveTo(x - 6, 510); c.lineTo(x - 6, 480); c.lineTo(x, 470); c.lineTo(x + 6, 480); c.lineTo(x + 6, 510); c.fill(); } c.beginPath(); c.moveTo(1211, 532); c.lineTo(1211, 496); c.lineTo(1222, 482); c.lineTo(1233, 496); c.lineTo(1233, 532); c.fill(); c.beginPath(); c.arc(1222, 446, 6, 0, TAU); c.fill();
    for (let i = 0; i < 60; i++) { const k = i / 60, r = lp(190, 16, k ** 0.8); g = c.createRadialGradient(px(k), py(k), 0, px(k), py(k), r); g.addColorStop(0, 'rgba(255,150,50,.16)'); g.addColorStop(1, 'rgba(255,130,40,0)'); c.fillStyle = g; c.fillRect(px(k) - r, py(k) - r, r * 2, r * 2); }
    rnd(21, 1500, 5).forEach((q) => { const k0 = fr(q[0] + t * 0.1 * 0 + 0), nL = 6, k = (Math.floor(q[0] * nL * 9) / (nL * 9) + 0) * 0 + fr(q[0] + t), kk = k ** 0.72, s = lp(5.4, 0.9, kk ** 0.7), wd = lp(150, 9, kk ** 0.75), o = (q[1] + q[2] - 1) * wd, x = px(kk) + o, y = py(kk) + (q[3] - 0.5) * wd * 0.34, f = 0.75 + 0.25 * Math.sin(TAU * (t * (5 + Math.floor(q[4] * 6)) + q[2])), e = Math.min(1, k * 14, (1 - k) * 22); void k0; c.globalAlpha = 0.22 * e * f; c.fillStyle = '#ff9a3a'; c.beginPath(); c.arc(x, y, s * 3.2, 0, TAU); c.fill(); c.globalAlpha = e * f; c.fillStyle = q[4] > 0.5 ? '#ffe7a8' : '#ffc860'; c.beginPath(); c.ellipse(x, y, s * 0.75, s * 1.25, 0, 0, TAU); c.fill(); }); c.globalAlpha = 1; };
  return <AbsoluteFill style={{background: '#05060f'}}><Cv draw={draw} /></AbsoluteFill>;
};
