import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Seni tali matematik: 180 paku dalam bulatan, tali i ke 2i membentuk kardioid; anak jejak cahaya berlari dan bulatan berputar. */
const N = 180, R = mulberry32(138), GR = Array.from({length: 46}, () => [R(), R(), R()]);
const C0 = [242, 86, 92], C1 = [255, 190, 98];
export const D138StringCardioid: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    let q: CanvasGradient = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, '#22365c'); q.addColorStop(0.5, '#172848'); q.addColorStop(1, '#0c1730'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    GR.forEach((r, i) => { g.strokeStyle = i % 2 ? 'rgba(120,150,200,0.09)' : 'rgba(4,8,20,0.22)'; g.lineWidth = 1.5 + r[2] * 3; g.beginPath(); g.moveTo(0, r[0] * H); g.bezierCurveTo(600, r[0] * H + 30 * (r[1] - 0.5), 1300, r[0] * H - 40 * (r[1] - 0.5), W, r[0] * H + 10); g.stroke(); });
    for (let i = 1; i < 5; i++) { g.fillStyle = 'rgba(3,7,18,0.6)'; g.fillRect(0, i * 216, W, 4); g.fillStyle = 'rgba(150,180,230,0.12)'; g.fillRect(0, i * 216 + 4, W, 2); }
    const CX = 960, CY = 540, RD = 452, br = 0.5 + 0.5 * Math.sin(TAU * 5 * t);
    q = g.createRadialGradient(CX, CY + 60, 20, CX, CY, 620); q.addColorStop(0, `rgba(255,120,110,${0.24 + 0.1 * br})`); q.addColorStop(1, 'rgba(255,120,110,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    // kaskad lekuk menghala ke atas supaya kardioid nampak seperti hati
    const P = (i: number) => { const a = (i / N) * TAU + Math.PI / 2; return [CX + Math.cos(a) * RD, CY + Math.sin(a) * RD]; };
    const line = (i: number, dx: number, dy: number) => { const a = P(i), b = P(2 * i), mx = (a[0] + b[0]) / 2 - CX, my = (a[1] + b[1]) / 2 - CY, vib = 1.4 * Math.sin(TAU * (12 * t + i * 0.17)); g.beginPath(); g.moveTo(a[0] + dx, a[1] + dy); g.quadraticCurveTo(CX + mx + dx + vib, CY + my + dy, b[0] + dx, b[1] + dy); };
    g.strokeStyle = 'rgba(2,5,14,0.3)'; g.lineWidth = 2.4; for (let i = 1; i < N; i++) { line(i, 7, 11); g.stroke(); }
    for (let i = 1; i < N; i++) {
      const u = i / N, d = (((u - t * 3) % 1) + 1) % 1, hot = Math.exp(-((Math.min(d, 1 - d) / 0.075) ** 2)), k = 0.5 + 0.5 * Math.cos(TAU * u), c = C0.map((v, j) => v + (C1[j] - v) * k);
      g.strokeStyle = `rgba(${c.map((v) => Math.round(v + (255 - v) * hot * 0.7)).join()},${0.62 + 0.38 * hot})`; g.lineWidth = 1.8 + 1.8 * hot; line(i, 0, 0); g.stroke();
      if (hot > 0.5) { g.strokeStyle = `rgba(255,150,120,${0.14 * hot})`; g.lineWidth = 10; g.stroke(); }
    }
    // paku loyang
    for (let i = 0; i < N; i++) { const [x, y] = P(i); g.fillStyle = 'rgba(2,5,14,0.5)'; g.beginPath(); g.ellipse(x + 5, y + 8, 7, 6, 0, 0, TAU); g.fill(); q = g.createRadialGradient(x - 2, y - 2.5, 0.5, x, y, 6.6); q.addColorStop(0, '#fff6d8'); q.addColorStop(0.5, '#d9a94c'); q.addColorStop(1, '#6e4d16'); g.fillStyle = q; g.beginPath(); g.arc(x, y, 6.4, 0, TAU); g.fill(); }
    // gelung tali di sudut
    for (const [x, y, c, s] of [[196, 880, '#f2565c', 1], [1730, 190, '#ffbe62', 0.86]] as [number, number, string, number][]) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(0.3); g.fillStyle = 'rgba(2,5,14,0.45)'; g.beginPath(); g.ellipse(14, 20, 98, 92, 0, 0, TAU); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(0, 0, 90, 0, TAU); g.fill(); for (let i = 0; i < 26; i++) { g.strokeStyle = i % 2 ? 'rgba(255,255,255,0.32)' : 'rgba(60,10,20,0.32)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 88, 12 + (i % 13) * 6.4, i < 13 ? 0.7 : -0.75, 0, TAU); g.stroke(); } g.restore(); }
    g.strokeStyle = '#f2565c'; g.lineWidth = 4; g.beginPath(); g.moveTo(272, 836); g.bezierCurveTo(360, 760 + 8 * Math.sin(TAU * t), 380, 960, P(18)[0], P(18)[1]); g.stroke();
    q = g.createRadialGradient(CX, CY, 520, CX, CY, 1150); q.addColorStop(0, 'rgba(4,8,20,0)'); q.addColorStop(1, 'rgba(4,8,20,0.6)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#172848'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
