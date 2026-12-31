import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Makro daun: urat bercabang seperti salur darah, denyut merah mengalir dari tangkai ke hujung urat di latar gelap. */
const R = mulberry32(136);
type Seg = {p: number[][]; w: number; d: number; len: number};
const SEG: Seg[] = [];
const LEN = 1500, half = (u: number) => 430 * Math.sin(Math.PI * Math.min(1, u) ** 0.78) ** 0.86; // separuh lebar daun
const mid = (u: number) => [60 + u * LEN, 70 * Math.sin(u * 2.6) - 40];
{ const m: number[][] = []; for (let i = 0; i <= 60; i++) m.push(mid(i / 60)); SEG.push({p: m, w: 20, d: 0, len: LEN}); }
for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, u = 0.05 + (i / 26) * 0.88, [x, y] = mid(u), p = [[x, y]], hw = half(u + 0.1) * 0.94, n = 22; for (let k = 1; k <= n; k++) { const f = k / n; p.push([x + hw * (0.62 * f + 0.28 * f * f), y + s * hw * (f - 0.16 * f * f) * 1.06]); } SEG.push({p, w: 9.5 * (1 - 0.35 * u), d: u * LEN, len: hw * 1.35});
  for (let k = 3; k < n - 1; k += 2) for (const q of [-1, 1]) { const b = p[k], a = p[k - 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]) + q * (0.75 + R() * 0.45), l = (22 + R() * 46) * (hw / 380), pp = [[b[0], b[1]]]; let x2 = b[0], y2 = b[1], aa = an; for (let z = 0; z < 5; z++) { aa += (R() - 0.5) * 0.5; x2 += (Math.cos(aa) * l) / 5; y2 += (Math.sin(aa) * l) / 5; pp.push([x2, y2]); } SEG.push({p: pp, w: 3.2, d: u * LEN + (k / n) * hw * 1.35, len: l}); } }
const CELL = Array.from({length: 1500}, () => { const u = R(), s = R() * 2 - 1; const [x, y] = mid(u); return {x, y: y + s * half(u) * 0.97, r: 9 + R() * 15, n: R()}; });
export const D136VeinLeaf: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let q: CanvasGradient = g.createRadialGradient(700, 420, 60, 900, 540, 1250); q.addColorStop(0, '#123327'); q.addColorStop(0.5, '#081c17'); q.addColorStop(1, '#030a09'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 16; i++) { const x = (i * 311) % W, y = (i * 197) % H + 20 * Math.sin(TAU * (t + i * 0.13)), r = 50 + (i % 5) * 34; q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(70,150,100,0.12)'); q.addColorStop(0.85, 'rgba(70,150,100,0.07)'); q.addColorStop(1, 'rgba(70,150,100,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    g.save(); g.translate(-80, 760); g.rotate(-0.36 + 0.012 * Math.sin(TAU * t)); g.scale(0.98, 0.98 * (1 + 0.02 * Math.sin(TAU * t)));
    const outline = () => { g.beginPath(); for (let i = 0; i <= 120; i++) { const u = i / 120, [x, y] = mid(u), j = i % 5 === 0 ? 7 : 0; g.lineTo(x, y - half(u) - j); } for (let i = 120; i >= 0; i--) { const u = i / 120, [x, y] = mid(u), j = i % 5 === 0 ? 7 : 0; g.lineTo(x, y + half(u) + j); } g.closePath(); };
    g.save(); g.translate(20, 40); outline(); g.fillStyle = 'rgba(0,0,0,0.45)'; g.fill(); g.restore();
    outline(); q = g.createLinearGradient(0, -430, 0, 400); q.addColorStop(0, '#5f9c4c'); q.addColorStop(0.45, '#2f6f3d'); q.addColorStop(0.5, '#235a34'); q.addColorStop(1, '#123a27'); g.fillStyle = q; g.fill();
    g.save(); outline(); g.clip();
    for (const c of CELL) { g.fillStyle = c.n > 0.5 ? `rgba(150,205,110,${0.05 + 0.09 * c.n})` : `rgba(8,40,26,${0.12 + 0.16 * c.n})`; g.beginPath(); g.ellipse(c.x, c.y, c.r, c.r * 0.8, c.n * 6, 0, TAU); g.fill(); }
    const P = 520, wave = (d: number) => { const u = (((d / P - t * 5) % 1) + 1) % 1; return Math.exp(-(((u - 0.5) / 0.17) ** 2)); };
    for (const s of SEG) { g.strokeStyle = 'rgba(6,30,20,0.5)'; g.lineWidth = s.w + 6; g.beginPath(); s.p.forEach(([x, y]) => g.lineTo(x + 1, y + 4)); g.stroke(); }
    for (const s of SEG) { const n = s.p.length - 1; if (s.w > 4) for (let i = 0; i < n; i++) { const f = i / n, k = wave(s.d + f * s.len), w = s.w * (1 - 0.62 * f) * (1 + 0.32 * k); g.beginPath(); g.moveTo(s.p[i][0], s.p[i][1]); g.lineTo(s.p[i + 1][0], s.p[i + 1][1]); g.strokeStyle = `rgba(255,60,66,${0.3 * k})`; g.lineWidth = w * 2.9; g.stroke(); g.strokeStyle = `rgb(${[150 + 105 * k, 30 + 62 * k, 44 + 40 * k].map(Math.round).join()})`; g.lineWidth = w; g.stroke(); g.strokeStyle = `rgba(255,205,180,${0.25 + 0.7 * k})`; g.lineWidth = w * 0.26; g.stroke(); } else { const k = wave(s.d); g.beginPath(); s.p.forEach(([x, y]) => g.lineTo(x, y)); g.strokeStyle = `rgb(${[126 + 120 * k, 40 + 40 * k, 46 + 30 * k].map(Math.round).join()})`; g.lineWidth = s.w * (1 + 0.4 * k); g.stroke(); } }
    q = g.createLinearGradient(0, -420, 260, 60); q.addColorStop(0, 'rgba(235,255,200,0.3)'); q.addColorStop(1, 'rgba(235,255,200,0)'); g.fillStyle = q; g.fillRect(0, -520, LEN + 100, 560); g.restore();
    outline(); g.strokeStyle = 'rgba(170,215,120,0.6)'; g.lineWidth = 3.4; g.stroke();
    // tangkai
    g.strokeStyle = '#2c5a30'; g.lineWidth = 34; g.beginPath(); g.moveTo(-260, 30); g.quadraticCurveTo(-60, -10, 70, -38); g.stroke(); g.strokeStyle = `rgb(${190 + 60 * wave(-60)},52,60)`; g.lineWidth = 17; g.stroke();
    // embun
    for (const [x, y, r] of [[560, -300, 34], [980, 230, 44], [1180, -190, 26], [380, 220, 22], [820, -150, 18]]) { q = g.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r); q.addColorStop(0, 'rgba(255,255,255,0.75)'); q.addColorStop(0.3, 'rgba(190,240,200,0.24)'); q.addColorStop(0.85, 'rgba(20,60,40,0.4)'); q.addColorStop(1, 'rgba(225,255,225,0.7)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.95)'; g.beginPath(); g.ellipse(x - r * 0.35, y - r * 0.42, r * 0.17, r * 0.1, -0.6, 0, TAU); g.fill(); }
    g.restore();
    q = g.createLinearGradient(1250, 0, W, 0); q.addColorStop(0, 'rgba(3,10,9,0)'); q.addColorStop(1, 'rgba(3,10,9,0.7)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#030a09'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
