import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Papan neon berbentuk mata pada dinding bata lorong malam: kelopak berkelip, iris berputar, pantulan di jalan basah dan hujan halus. */
const R = mulberry32(194), BK: number[][] = [], DR = Array.from({length: 130}, () => [R() * (W + 200), R(), 1 + Math.floor(R() * 2), R()]);
for (let y = 0; y < 21; y++) for (let x = 0; x < 19; x++) BK.push([x * 112 - (y % 2 ? 56 : 0) - 20, y * 37, R(), R()]);
const GY = 745, CX = 960, CY = 360;
export const D194NeonEye: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    const bl = (c: number) => Math.exp(-(((((t - c + 1.5) % 1) - 0.5) / 0.022) ** 2)), op = 1 - 0.94 * Math.min(1, bl(0.3) + bl(0.38) * 0.9 + bl(0.8)), fk = 0.93 + 0.07 * Math.sin(TAU * 21 * t) * Math.sin(TAU * 4 * t);
    g.fillStyle = '#0b0a1c'; g.fillRect(0, 0, W, H);
    for (const b of BK) { const dx = b[0] + 54 - CX, dy = b[1] + 17 - CY, d = Math.hypot(dx * 0.75, dy), l = Math.exp(-((d / 420) ** 2)) * fk, m = Math.max(0, Math.min(1, 0.5 + dx / 900)); g.fillStyle = `rgb(${Math.round(26 + 14 * b[2] + l * (40 + 150 * m))},${Math.round(22 + 9 * b[2] + l * (96 - 62 * m))},${Math.round(46 + 14 * b[2] + l * 128)})`; g.fillRect(b[0], b[1], 107, 32); g.fillStyle = `rgba(255,255,255,${0.03 + 0.08 * l})`; g.fillRect(b[0], b[1], 107, 3); if (b[3] > 0.86) { g.fillStyle = 'rgba(4,3,14,0.35)'; g.fillRect(b[0], b[1], 107, 32); } }
    // paip dan kotak elektrik
    for (const [x, w] of [[150, 26], [1752, 34]]) { const q = g.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, '#120f26'); q.addColorStop(0.4, x < 900 ? '#3f6a8a' : '#8a3a78'); q.addColorStop(1, '#0c0a1a'); g.fillStyle = q; g.fillRect(x, 0, w, GY); for (const y of [130, 420, 640]) { g.fillStyle = '#1b1734'; g.fillRect(x - 7, y, w + 14, 18); } }
    // jalan basah
    let q: CanvasGradient = g.createLinearGradient(0, GY, 0, H); q.addColorStop(0, '#0a0918'); q.addColorStop(1, '#131130'); g.fillStyle = q; g.fillRect(0, GY, W, H - GY); g.fillStyle = '#1d1a38'; g.fillRect(0, GY - 14, W, 22);
    const lid = (o: number, s: number) => { g.beginPath(); g.moveTo(-430, 0); g.bezierCurveTo(-210, s * 330 * o, 210, s * 330 * o, 430, 0); };
    const neon = (c: string, hot: string, w: number, a: number, f: () => void) => { for (const [k, o] of [[7, 0.07], [4, 0.13], [2.3, 0.3]]) { g.globalAlpha = o * a; g.strokeStyle = c; g.lineWidth = w * k; f(); g.stroke(); } g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w * 1.25; f(); g.stroke(); g.strokeStyle = hot; g.lineWidth = w * 0.5; f(); g.stroke(); g.globalAlpha = 1; };
    const eye = (a: number, full: boolean) => { const o = op; if (full) { g.save(); g.translate(14, 20); g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 16; lid(1, -1); g.stroke(); lid(1, 1); g.stroke(); g.restore(); }
      // tiub padam (bekas kaca) supaya bentuk masih kelihatan ketika berkelip
      g.strokeStyle = 'rgba(190,190,230,0.16)'; g.lineWidth = 10; lid(1, -1); g.stroke();
      neon('#22e0ff', '#e6fdff', 12, a * fk, () => lid(o, -1)); neon('#22e0ff', '#e6fdff', 12, a * fk, () => lid(1, 1));
      g.save(); g.beginPath(); g.moveTo(-430, 0); g.bezierCurveTo(-210, -330 * o, 210, -330 * o, 430, 0); g.bezierCurveTo(210, 330, -210, 330, -430, 0); g.clip(); const lx = 46 * Math.sin(TAU * t); g.translate(lx, 6);
      neon('#ff2fb3', '#ffe2f6', 11, a * fk, () => { g.beginPath(); g.arc(0, 0, 168, 0, TAU); }); for (let i = 0; i < 24; i++) { const b = (i / 24) * TAU + (TAU / 24) * 4 * t, on = 0.45 + 0.55 * Math.sin(TAU * (3 * t - i / 8)) ** 2; g.globalAlpha = a * on; g.strokeStyle = i % 2 ? '#ff5fc6' : '#b45bff'; g.lineWidth = 7; g.beginPath(); g.moveTo(Math.cos(b) * 90, Math.sin(b) * 90); g.lineTo(Math.cos(b) * (i % 2 ? 144 : 128), Math.sin(b) * (i % 2 ? 144 : 128)); g.stroke(); g.globalAlpha = 1; }
      neon('#8c5bff', '#efe6ff', 9, a, () => { g.beginPath(); g.arc(0, 0, 66 + 7 * Math.sin(TAU * 2 * t), 0, TAU); }); g.fillStyle = `rgba(230,253,255,${a})`; g.beginPath(); g.arc(-22, -24, 14, 0, TAU); g.fill(); g.restore();
      for (let i = 0; i < 7; i++) { const u = -0.78 + (i / 6) * 1.56, x = u * 330, y = -248 * o * (1 - u * u * 0.6) - 26 * o; neon('#ff2fb3', '#ffe2f6', 9, a * fk * (0.55 + 0.45 * o), () => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + u * 74, y - 74 * (0.35 + 0.65 * o)); }); } };
    q = g.createRadialGradient(CX, CY, 40, CX, CY, 700); q.addColorStop(0, `rgba(120,60,220,${0.24 * fk})`); q.addColorStop(1, 'rgba(120,60,220,0)'); g.fillStyle = q; g.fillRect(0, 0, W, GY);
    g.strokeStyle = '#0a0818'; g.lineWidth = 6; for (const x of [-300, 300]) { g.beginPath(); g.moveTo(CX + x, 0); g.quadraticCurveTo(CX + x * 0.98, 120, CX + x * 0.86, CY - 110); g.stroke(); }
    g.save(); g.translate(CX, CY + 24); eye(1, true); g.restore();
    // pantulan: cermin dimampatkan dan dihiris mengikut riak
    for (let i = 0; i < 28; i++) { const y0 = GY + 8 + i * 12, dx = (3 + i * 0.75) * Math.sin(i * 1.3 + TAU * 2 * t); g.save(); g.beginPath(); g.rect(0, y0, W, 12.4); g.clip(); g.translate(CX + dx, GY + 208); g.scale(1 + i * 0.004, -0.62); eye(0.72 * (1 - i / 36), false); g.restore(); }
    for (let i = 0; i < 13; i++) { const x = (i * 311) % W, y = GY + 60 + ((i * 73) % 250), k = (t * 2 + i * 0.23) % 1; g.strokeStyle = `rgba(${i % 2 ? '120,230,255' : '255,130,210'},${0.5 * (1 - k)})`; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, 8 + 54 * k, (8 + 54 * k) * 0.26, 0, 0, TAU); g.stroke(); }
    for (const d of DR) { const u = (d[1] + t * (3 + d[2])) % 1, y = -60 + u * (H + 90), x = d[0] - u * 90; g.strokeStyle = `rgba(170,200,255,${0.12 + 0.2 * d[3]})`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 40); g.stroke(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#0b0a1c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
