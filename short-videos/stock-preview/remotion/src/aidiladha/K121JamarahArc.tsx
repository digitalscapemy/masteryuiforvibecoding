import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Bauhaus: batu bulat melantun pada dinding lengkung mengikut irama, bentuk geometri berpusing. */
const K = 7, WX = 1420, RED = '#d1452f', INK = '#1d1b22', YEL = '#eeb13b', BLU = '#2b5f8c', CR = '#f3e8d2';
const GR = (() => { const r = mulberry32(6); return Array.from({length: 2200}, () => [r() * W, r() * H, 0.8 + r() * 2.2, r()]); })();
const HIT = Array.from({length: K}, (_, i) => 250 + ((i * 3) % K) * 74);

export const K121JamarahArc: React.FC = () => {
  const t = useT(), wx = (y: number) => WX - 96 + 0.00034 * (y - 520) ** 2;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = CR; c.fillRect(0, 0, W, H);
    // latar bentuk besar
    c.fillStyle = YEL; c.beginPath(); c.arc(1010, 420, 330 + 6 * wave(t, 1), 0, TAU); c.fill(); c.fillStyle = CR; c.beginPath(); c.arc(1010, 420, 236, 0, TAU); c.fill(); c.fillStyle = '#ecd9b4'; c.beginPath(); c.arc(1010, 420, 236, TAU * t, TAU * t + Math.PI); c.fill();
    c.fillStyle = BLU; c.fillRect(0, 0, 210, 210); c.save(); c.translate(105, 105); c.rotate(TAU * t / 4); c.fillStyle = CR; c.fillRect(-52, -52, 104, 104); c.fillStyle = RED; c.beginPath(); c.arc(0, 0, 40, 0, TAU); c.fill(); c.restore();
    for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? INK : RED; c.beginPath(); c.arc(300 + i * 76, 74, 24, TAU * t + i * 0.5, TAU * t + i * 0.5 + Math.PI); c.fill(); }
    // jalur lantai
    c.fillStyle = INK; c.fillRect(0, 960, W, 120); c.fillStyle = RED; c.fillRect(0, 944, W, 16); for (let i = -1; i < 18; i++) poly(c, i % 2 ? CR : YEL, [i * 120 + t * 240, 1010], [i * 120 + 60 + t * 240, 984], [i * 120 + 120 + t * 240, 1010], [i * 120 + 60 + t * 240, 1036]);
    // tiang dinding elips jamrah
    const wall = (o: number, f: string | CanvasGradient, w: number) => { c.fillStyle = f; c.beginPath(); for (let y = 90; y <= 946; y += 12) { const x = wx(y) + o; y === 90 ? c.moveTo(x, y) : c.lineTo(x, y); } c.lineTo(WX + w + o, 946); c.lineTo(WX + w + o, 90); c.fill(); };
    wall(26, 'rgba(29,27,34,0.16)', 300); wall(0, lin(c, WX - 100, 0, WX + 270, 0, [0, '#8f8a86'], [0.18, '#d8d0c3'], [0.55, '#b3aba0'], [1, '#6d6a6c']), 270);
    for (let j = 0; j < 11; j++) { const y = 90 + j * 78; c.strokeStyle = 'rgba(29,27,34,0.32)'; c.lineWidth = 3; c.beginPath(); c.moveTo(wx(y), y); c.quadraticCurveTo(WX + 90, y + 18, WX + 270, y); c.stroke(); for (let i = 0; i < 4; i++) { const x = WX - 20 + i * 86 + (j % 2) * 43; if (x < WX + 260) { c.beginPath(); c.moveTo(x, y + 14); c.lineTo(x, y + 84); c.stroke(); } } }
    c.fillStyle = INK; c.beginPath(); c.moveTo(wx(90) - 10, 100); c.quadraticCurveTo(WX + 90, 52, WX + 284, 100); c.lineTo(WX + 284, 74); c.quadraticCurveTo(WX + 90, 24, wx(90) - 10, 74); c.fill();
    c.fillStyle = RED; c.fillRect(WX + 270, 0, 28, 946); c.fillStyle = BLU; c.fillRect(WX + 298, 0, W, 946); for (let i = 0; i < 9; i++) { c.fillStyle = i % 3 === 1 ? YEL : '#3c76a6'; c.beginPath(); c.moveTo(WX + 298, i * 106); c.arc(WX + 298, i * 106, 100, 0, Math.PI / 2); c.fill(); }
    // kolam bulat menampung batu
    c.fillStyle = INK; c.beginPath(); c.moveTo(1010, 872); c.lineTo(1430, 872); c.quadraticCurveTo(1400, 962, 1220, 962); c.quadraticCurveTo(1040, 962, 1010, 872); c.fill(); c.fillStyle = YEL; c.fillRect(1000, 860, 440, 14);
    // tujuh trajektori
    for (let i = 0; i < K; i++) {
      const u = fr(t * 2 + i / K), y1 = HIT[i], x1 = wx(y1) - 24, x0 = 120, y0 = 900, a = u / 0.52, b = (u - 0.52) / 0.36, R = 22;
      const pos = (q: number) => { const h = 380 + (i % 3) * 60; return [x0 + (x1 - x0) * q, y0 + (y1 - y0) * q - h * 4 * q * (1 - q) * 0.72]; };
      const drop = (q: number) => { const xe = 1120 + (i % 4) * 56; return [x1 + (xe - x1) * q, y1 + (846 - y1) * q * q - 50 * 4 * q * (1 - q)]; };
      c.lineCap = 'round'; c.setLineDash([3, 15]); c.lineWidth = 5; c.strokeStyle = [RED, BLU, INK][i % 3]; const tail = Math.min(1, Math.max(0, a)); if (a < 1.4) { c.globalAlpha = a > 1 ? Math.max(0, 1 - (a - 1) * 2.5) : 0.75; c.beginPath(); for (let q = 0; q <= tail + 1e-6; q += 0.02) { const [x, y] = pos(q); q ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.globalAlpha = 1; } c.setLineDash([]);
      if (a >= 1) { const w = Math.min(1, b * 1.3); for (let k = 0; k < 3; k++) { c.strokeStyle = `rgba(209,69,47,${Math.max(0, 1 - w) * (1 - k * 0.25)})`; c.lineWidth = 7 * (1 - w) + 1; c.beginPath(); c.arc(x1 + 24, y1, 20 + w * (70 + k * 44), Math.PI * 0.6, Math.PI * 1.4); c.stroke(); } }
      const p = a < 1 ? pos(a) : b < 1 ? drop(b) : null, gr = a < 0.06 ? a / 0.06 : b > 0.93 ? Math.max(0, (1 - b) / 0.07) : 1; if (p) { const sq = a > 0.96 && a < 1 ? 0.75 : 1; c.fillStyle = 'rgba(29,27,34,0.18)'; c.beginPath(); c.arc(p[0] + 9, p[1] + 11, R * gr, 0, TAU); c.fill(); c.save(); c.translate(p[0], p[1]); c.scale(sq * gr, gr / sq); c.rotate(u * 9); c.fillStyle = INK; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); c.fillStyle = [YEL, RED, CR][i % 3]; c.beginPath(); c.arc(0, 0, R, -0.6, 1.6); c.fill(); c.restore(); }
    }
    // pelancar: suku bulatan merah
    c.fillStyle = RED; c.beginPath(); c.moveTo(0, 944); c.arc(0, 944, 150, -Math.PI / 2, 0); c.fill(); c.fillStyle = INK; c.beginPath(); c.moveTo(0, 944); c.arc(0, 944, 84 + 5 * wave(t, 14), -Math.PI / 2, 0); c.fill();
    for (const [x, y, s, o] of GR) { c.fillStyle = o > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(40,30,20,0.10)'; c.fillRect(x, y, s, s); }
  }} /></AbsoluteFill>;
};
