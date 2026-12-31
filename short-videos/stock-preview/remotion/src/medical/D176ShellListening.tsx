import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Cyanotype: cangkerang laut bercorak lingkaran telinga di pantai, garis bunyi ombak mengalir keluar dari bukaannya. */
const R = mulberry32(176);
const GR = Array.from({length: 5200}, () => [R() * W, R() * H, R(), 0.6 + R() * 1.8]), BRS = Array.from({length: 70}, () => [R(), R(), R(), R()]);
export const D176ShellListening: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#eef1ec'; g.fillRect(0, 0, W, H);
    // sapuan emulsi biru dengan tepi berus
    g.fillStyle = '#123f73'; g.beginPath(); g.moveTo(70, 60); for (let i = 0; i <= 40; i++) g.lineTo(70 + (i / 40) * 1780, 46 + BRS[i][0] * 26); for (let i = 0; i <= 26; i++) g.lineTo(1850 - BRS[i][1] * 46, 60 + (i / 26) * 950); for (let i = 40; i >= 0; i--) g.lineTo(70 + (i / 40) * 1780, 1010 + BRS[i][2] * 30); for (let i = 26; i >= 0; i--) g.lineTo(46 + BRS[i][3] * 40, 60 + (i / 26) * 950); g.fill(); g.save(); g.clip();
    let q: CanvasGradient = g.createRadialGradient(1230, 480, 80, 1000, 540, 1100); q.addColorStop(0, '#2a68a6'); q.addColorStop(0.5, '#164a84'); q.addColorStop(1, '#0a2a54'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 44; i++) { const b = BRS[i]; g.strokeStyle = b[2] > 0.5 ? 'rgba(190,220,240,0.05)' : 'rgba(4,20,46,0.09)'; g.lineWidth = 12 + b[3] * 26; g.beginPath(); g.moveTo(0, b[0] * H); g.quadraticCurveTo(900, b[0] * H + 40 * (b[1] - 0.5), W, b[0] * H + 14); g.stroke(); }
    const P = (o: number) => `rgba(228,240,244,${o})`;
    // ombak pantai di bawah: naik turun
    const tide = 0.5 + 0.5 * Math.sin(TAU * t); for (let k = 0; k < 5; k++) { const y = 902 + k * 34 - tide * (34 - k * 5); g.fillStyle = P(0.09 + k * 0.05); g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 16) g.lineTo(x, y + 13 * Math.sin(x / 130 - TAU * t + k * 1.4) + 6 * Math.sin(x / 47 + TAU * 2 * t + k)); g.lineTo(W, H); g.fill(); g.strokeStyle = P(0.55 - k * 0.07); g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= W; x += 16) g.lineTo(x, y + 13 * Math.sin(x / 130 - TAU * t + k * 1.4) + 6 * Math.sin(x / 47 + TAU * 2 * t + k)); g.stroke(); }
    // cangkerang nautilus: spiral logaritma berruang, sedikit bernafas
    const CX = 1260, CY = 500, br = 1 + 0.012 * Math.sin(TAU * 2 * t), b = 0.176, A = 21, TH = TAU * 2.72, rot = 0.42, pt = (th: number, f = 1) => { const r = A * Math.exp(b * th) * f * br, a = th + rot; return [CX - Math.cos(a) * r, CY + Math.sin(a) * r]; };
    g.save(); g.translate(18, 24); g.beginPath(); for (let th = TH - TAU; th <= TH; th += 0.05) g.lineTo(...(pt(th) as [number, number])); g.closePath(); g.fillStyle = 'rgba(4,18,42,0.4)'; g.fill(); g.restore();
    g.beginPath(); for (let th = TH - TAU; th <= TH; th += 0.04) g.lineTo(...(pt(th) as [number, number])); { const [x, y] = pt(TH - TAU); g.quadraticCurveTo(...(pt(TH - 0.1, 0.62) as [number, number]), x, y); } q = g.createRadialGradient(CX - 60, CY - 90, 20, CX, CY, 420); q.addColorStop(0, P(0.98)); q.addColorStop(0.6, P(0.86)); q.addColorStop(1, 'rgba(166,204,224,0.9)'); g.fillStyle = q; g.fill();
    g.fillStyle = 'rgba(12,48,92,0.9)'; { const [x0, y0] = pt(TH), [x1, y1] = pt(TH - TAU); g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(...(pt(TH + 0.12, 0.8) as [number, number]), ...(pt(TH + 0.12, 0.5) as [number, number]), x1, y1); g.bezierCurveTo(...(pt(TH - 0.42, 0.46) as [number, number]), ...(pt(TH - 0.42, 0.82) as [number, number]), x0, y0); g.fill(); }
    g.strokeStyle = 'rgba(16,58,108,0.9)'; g.lineWidth = 6; g.beginPath(); for (let th = 0; th <= TH; th += 0.05) g.lineTo(...(pt(th) as [number, number])); g.stroke();
    // septa dan jalur: cahaya berlari keluar mengikut lingkaran
    for (let th = 1.2; th < TH - 0.5; th += 0.27) { const o = pt(th), i = th > TAU ? pt(th - TAU) : [CX, CY], m = pt(th + 0.2, 0.7), v = ((((th / TH - t * 3) % 1) + 1) % 1) - 0.5, kk = Math.exp(-((v / 0.09) ** 2)); g.strokeStyle = `rgba(16,58,108,${0.34 + 0.6 * kk})`; g.lineWidth = 2.4 + 5 * kk; g.beginPath(); g.moveTo(o[0], o[1]); g.quadraticCurveTo(m[0], m[1], i[0], i[1]); g.stroke(); }
    for (let s = 0; s < 15; s++) { const th = TH - 0.6 - s * 0.21; g.strokeStyle = 'rgba(24,74,128,0.3)'; g.lineWidth = 11; g.beginPath(); g.moveTo(...(pt(th, 0.985) as [number, number])); g.quadraticCurveTo(...(pt(th + 0.07, 0.87) as [number, number]), ...(pt(th - 0.02, 0.74 + (s % 3) * 0.05) as [number, number])); g.stroke(); }
    // garis bunyi mengalir keluar ke kiri dari bukaan
    const [ox, oy] = pt(TH + 0.02, 0.72); for (let k = -6; k <= 6; k++) { g.beginPath(); for (let i = 0; i <= 90; i++) { const u = i / 90, x = ox - u * 1250 + 20, sp = k * (5 + 34 * u ** 0.8), y = oy + sp + (16 + 36 * u) * Math.sin(u * 13 + TAU * 4 * t + k * 0.22) * Math.sin(Math.PI * Math.min(1, u * 1.05)); g.lineTo(x, y); } g.strokeStyle = P(0.62 - Math.abs(k) * 0.075); g.lineWidth = 4.4 - Math.abs(k) * 0.42; g.stroke(); }
    for (let i = 0; i < 16; i++) { const u = (i * 0.618 + t * 2) % 1, x = ox - u * 1200, y = oy + (((i * 7) % 13) - 6) * (6 + 30 * u) - 40 * Math.sin(u * 13 + TAU * 4 * t) * u; g.fillStyle = P(0.95 * Math.sin(Math.PI * u)); g.beginPath(); g.arc(x, y, 5 + (i % 3) * 2, 0, TAU); g.fill(); }
    // rumpai dan bintang laut cetakan bayang
    for (let i = 0; i < 9; i++) { const x = 1610 + i * 24, l = 170 + ((i * 53) % 130), s = 14 * Math.sin(TAU * (t + i * 0.09)); g.strokeStyle = P(0.5 + (i % 3) * 0.16); g.lineWidth = 5; g.beginPath(); g.moveTo(x, 960); g.quadraticCurveTo(x + 18 - s * 0.4, 960 - l * 0.5, x + (i - 4) * 9 + s, 960 - l); g.stroke(); for (let j = 1; j < 7; j++) { const f = j / 7, px = x + (18 - s * 0.4) * 2 * f * (1 - f) + ((i - 4) * 9 + s) * f * f, py = 960 - l * f; g.lineWidth = 3; g.beginPath(); g.moveTo(px, py); g.lineTo(px + (j % 2 ? 16 : -16), py - 13); g.stroke(); } }
    g.save(); g.translate(330, 890); g.rotate(0.3 + 0.05 * Math.sin(TAU * t)); g.fillStyle = P(0.85); g.beginPath(); for (let i = 0; i <= 100; i++) { const a = (i / 100) * TAU, r = 34 + 40 * Math.pow(0.5 + 0.5 * Math.cos(5 * a), 1.6); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); g.fillStyle = 'rgba(20,66,118,0.7)'; for (let i = 0; i < 5; i++) for (let j = 1; j < 6; j++) { const a = (i / 5) * TAU; g.beginPath(); g.arc(Math.cos(a) * j * 11, Math.sin(a) * j * 11, 2.8, 0, TAU); g.fill(); } g.restore(); g.restore();
    for (const p of GR) { g.fillStyle = p[2] > 0.5 ? 'rgba(236,244,244,0.09)' : 'rgba(4,18,42,0.1)'; g.fillRect(p[0], p[1], p[3], p[3]); }
  }, [t]);
  return <AbsoluteFill style={{background: '#eef1ec'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
