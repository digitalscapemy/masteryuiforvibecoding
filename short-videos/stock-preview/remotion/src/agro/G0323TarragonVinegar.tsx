import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
/** Kira gambar piksel demi piksel pada resolusi kecil, kemudian besarkan licin. */
const px = (g: CanvasRenderingContext2D, w: number, h: number, f: (x: number, y: number) => number[], X = 0, Y = 0, WW = W, HH = H) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d', {willReadFrequently: true})!, m = k.createImageData(w, h);
  for (let j = 0, i = 0; j < h; j++) for (let u = 0; u < w; u++, i += 4) { const v = f((u + 0.5) / w, (j + 0.5) / h); m.data[i] = v[0]; m.data[i + 1] = v[1]; m.data[i + 2] = v[2]; m.data[i + 3] = v.length > 3 ? v[3] : 255; }
  k.putImageData(m, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(c, X, Y, WW, HH);
};

export const G0323TarragonVinegar: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const c = Math.cos(TAU * t), s = Math.sin(TAU * t);
    px(g, 480, 270, (u, v) => { const fl = v > 0.83, b = fl ? [226, 214, 196] : [246, 242, 234], k = fl ? 1 : 1 - v * 0.08; const wx = Math.abs(((u * 4.2 + v * 0.9 + 0.2) % 1.4) - 0.7), sun = ss(0.06, 0.12, wx) * ss(0.02, 0.05, Math.abs(((v * 2.4 - u * 0.5 + 3) % 1) - 0.5)) * 0.1; const X = (u - 0.56) * 7, Y = (v - 0.5) * 5, w1 = Math.sin(X * 3 + Math.sin(Y * 2.4 + TAU * t) * 1.5 + c), w2 = Math.sin(Y * 3.4 + Math.sin(X * 2.1 - TAU * t) * 1.6 + s), ca = Math.pow(1 - Math.abs(w1 * 0.5 + w2 * 0.5), 9) * Math.exp(-(((u - 0.56) / 0.17) ** 2 + ((v - 0.56 - (u - 0.5) * 0.5) / 0.3) ** 2)), gz = Math.exp(-(((u - 0.55) / 0.13) ** 2 + ((v - 0.6 - (u - 0.5) * 0.5) / 0.27) ** 2)) * 0.34; return [b[0] * (k + sun) - gz * 76 + ca * 90, b[1] * (k + sun) - gz * 20 + ca * 120, b[2] * (k + sun) - gz * 116 + ca * 30]; });
    g.fillStyle = 'rgba(110,96,70,.25)'; g.beginPath(); g.ellipse(700, 966, 330, 22, 0.02, 0, TAU); g.fill();
    const B = () => { g.beginPath(); g.moveTo(545, 120); g.lineTo(545, 290); g.bezierCurveTo(545, 370, 420, 380, 420, 500); g.lineTo(420, 910); g.quadraticCurveTo(420, 960, 470, 960); g.lineTo(770, 960); g.quadraticCurveTo(820, 960, 820, 910); g.lineTo(820, 500); g.bezierCurveTo(820, 380, 695, 370, 695, 290); g.lineTo(695, 120); g.closePath(); };
    g.save(); B(); g.clip(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(400, 100, 440, 880); const q = g.createLinearGradient(420, 0, 820, 0); q.addColorStop(0, '#b7b04a'); q.addColorStop(0.18, '#eee79a'); q.addColorStop(0.55, '#f6f1b8'); q.addColorStop(0.85, '#d3cb68'); q.addColorStop(1, '#9a9436'); g.globalAlpha = 0.84; g.fillStyle = q; g.beginPath(); g.moveTo(400, 980); g.lineTo(400, 306); for (let x = 400; x <= 840; x += 20) g.lineTo(x, 306 + Math.sin(TAU * (x / 110 + t * 3)) * 3); g.lineTo(840, 980); g.fill(); g.globalAlpha = 1;
    const spr = (x: number, y: number, L: number, a: number, ph: number, n: number, dk: number) => { const P: number[][] = []; let X = x, Y = y, A = a; for (let i = 0; i <= n; i++) { P.push([X, Y, A]); A += wave(t, 1, ph - i * 0.03) * 0.03 + Math.sin(i * 0.7 + ph * 9) * 0.03; X += Math.cos(A) * L / n; Y += Math.sin(A) * L / n; } g.strokeStyle = dk ? '#3f5f2a' : '#5f8a3a'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); P.forEach((p, i) => { if (i < 2) return; for (const m of i === n ? [-1, 0, 1] : [i % 2 ? 1 : -1, i % 2 ? -0.7 : 0.7]) { const l = (128 - i * 3.2) * (dk ? 0.9 : 1); g.save(); g.translate(p[0], p[1]); g.rotate(p[2] + m * (0.62 + 0.1 * wave(t, 1, ph + i * 0.07))); const h = g.createLinearGradient(0, -9, 0, 9); h.addColorStop(0, dk ? '#56803a' : '#9ccb5c'); h.addColorStop(1, dk ? '#2f5224' : '#4c8a34'); g.fillStyle = h; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.45, -13, l, 0); g.quadraticCurveTo(l * 0.45, 13, 0, 0); g.fill(); g.strokeStyle = 'rgba(226,246,170,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(4, 0); g.lineTo(l * 0.9, 0); g.stroke(); g.restore(); } }); };
    spr(720, 940, 560, -1.72, 0.3, 15, 1); spr(560, 946, 640, -1.42, 0, 17, 0); spr(670, 950, 420, -1.5, 0.6, 12, 0);
    for (let i = 0; i < 16; i++) { const u = fr(t * 2 + i / 16), x = 450 + (i * 89) % 340 + Math.sin(u * 8 + i) * 9; g.globalAlpha = Math.sin(u * Math.PI); g.strokeStyle = '#fffbd8'; g.lineWidth = 2.4; g.beginPath(); g.arc(x, 940 - u * 620, 4 + (i % 4) * 2.4, 0, TAU); g.stroke(); } g.globalAlpha = 1; for (const [x, w, a] of [[444, 20, 0.75], [478, 7, 0.45], [780, 12, 0.4]]) { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.roundRect(x, 500, w, 390, w / 2); g.fill(); } g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(560, 130, 11, 150); g.fillStyle = 'rgba(120,110,30,.25)'; g.fillRect(400, 930, 440, 40); g.restore();
    B(); g.strokeStyle = 'rgba(140,150,110,.9)'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#e9efe0'; g.beginPath(); g.roundRect(530, 108, 180, 34, 14); g.fill(); g.stroke(); const k = g.createLinearGradient(556, 0, 684, 0); k.addColorStop(0, '#a8753f'); k.addColorStop(0.4, '#e3b57c'); k.addColorStop(1, '#8f5f30'); g.fillStyle = k; g.beginPath(); g.roundRect(558, 30, 124, 92, 12); g.fill(); g.fillStyle = 'rgba(90,52,20,.4)'; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(570 + (i * 37) % 100, 42 + (i * 23) % 70, 5, 3, i, 0, TAU); g.fill(); } g.strokeStyle = '#c9a56a'; g.lineWidth = 7; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(544, 196 + i * 8); g.quadraticCurveTo(620, 210 + i * 8, 696, 196 + i * 8); g.stroke(); } g.lineWidth = 5; g.beginPath(); g.moveTo(690, 210); g.bezierCurveTo(760, 190, 770, 250, 700, 226); g.bezierCurveTo(740, 280, 744, 310, 734 + wave(t, 1) * 6, 340); g.stroke();
  };
  return <Cv draw={draw} />;
};
