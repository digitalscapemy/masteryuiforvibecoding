import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Hati merah menyala di dalam bongkah ais retak; degup hangat menerangi retakan, titisan cair dan kabus rendah. */
const R = mulberry32(132);
const F: number[][][] = [ // muka bongkah: depan, atas, kanan (koordinat 2D)
  [[880, 250], [1390, 230], [1430, 880], [860, 900]], [[880, 250], [1040, 150], [1560, 140], [1390, 230]], [[1390, 230], [1560, 140], [1610, 800], [1430, 880]],
];
const CR = Array.from({length: 15}, (_, i) => { let x = 1140, y = 560, a = (i / 15) * TAU + R() * 0.3; const p = [[x + Math.cos(a) * 150, y + Math.sin(a) * 140]]; for (let k = 0; k < 7; k++) { a += (R() - 0.5) * 0.9; const l = 26 + R() * 34; x = p[p.length - 1][0] + Math.cos(a) * l; y = p[p.length - 1][1] + Math.sin(a) * l; p.push([x, y]); } return p; });
const BUB = Array.from({length: 110}, () => ({x: 890 + R() * 510, y: 260 + R() * 610, r: 1.5 + R() ** 3 * 11, p: R()}));
const FOG = Array.from({length: 17}, (_, i) => ({o: i / 17, y: 850 + R() * 160, r: 190 + R() * 210, a: 0.1 + R() * 0.12}));
const DR = [[905, 893, 0.1], [1010, 890, 0.55], [1200, 886, 0.32], [1330, 882, 0.8], [1500, 850, 0.66]];
export const D132FrozenHeart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    const u = (t * 6) % 1, b = Math.exp(-(((u - 0.3) / 0.12) ** 2)) + 0.55 * Math.exp(-(((u - 0.56) / 0.11) ** 2)), glow = 0.62 + 0.38 * b;
    const rad = (x: number, y: number, r: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, 0, x, y, r); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; }, path = (p: number[][], c = true) => { g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); if (c) g.closePath(); };
    let q: CanvasGradient = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#061423'); q.addColorStop(0.7, '#0f2f48'); q.addColorStop(0.79, '#1a4560'); q.addColorStop(1, '#071826'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    g.fillStyle = rad(1180, 520, 900, [[0, `rgba(90,190,230,0.34)`], [0.5, 'rgba(60,140,190,0.13)'], [1, 'rgba(60,140,190,0)']]); g.fillRect(0, 0, W, H);
    // pantulan lantai merah
    g.save(); g.translate(1160, 940); g.scale(1, 0.16); g.fillStyle = rad(0, 0, 620, [[0, `rgba(255,90,80,${0.5 * glow})`], [0.5, `rgba(160,60,90,${0.2 * glow})`], [1, 'rgba(0,0,0,0)']]); g.fillRect(-640, -640, 1280, 1280); g.restore();
    // muka kanan dan atas
    path(F[2]); q = g.createLinearGradient(1390, 0, 1610, 0); q.addColorStop(0, '#5fa9c9'); q.addColorStop(1, '#1f5f86'); g.fillStyle = q; g.fill(); path(F[1]); q = g.createLinearGradient(900, 250, 1500, 130); q.addColorStop(0, '#d9f6ff'); q.addColorStop(1, '#8fcde3'); g.fillStyle = q; g.fill();
    path(F[0]); q = g.createLinearGradient(870, 240, 1420, 890); q.addColorStop(0, '#a9def0'); q.addColorStop(0.5, '#4d96b8'); q.addColorStop(1, '#1d5679'); g.fillStyle = q; g.fill();
    g.save(); path(F[0]); g.clip(); g.fillStyle = rad(1140, 560, 430, [[0, `rgba(255,120,96,${0.95 * glow})`], [0.42, `rgba(255,84,92,${0.55 * glow})`], [1, 'rgba(255,80,110,0)']]); g.fillRect(800, 200, 700, 720);
    g.save(); g.translate(1140, 572); const s = 12.4 * (1 + 0.035 * b); g.scale(s, s); g.beginPath(); for (let i = 0; i <= 80; i++) { const a = (i / 80) * TAU; g.lineTo(16 * Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))); } g.closePath(); const h = g.createRadialGradient(-5, -6, 1, 0, 1, 19); h.addColorStop(0, '#ffd9c0'); h.addColorStop(0.25, '#ff7c66'); h.addColorStop(0.65, '#e02744'); h.addColorStop(1, '#8c0f35'); g.fillStyle = h; g.fill(); g.strokeStyle = 'rgba(255,220,210,0.55)'; g.lineWidth = 0.35; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(-8, -7.5, 3.4, 1.9, -0.7, 0, TAU); g.fill(); g.restore();
    // retakan bercahaya
    for (const p of CR) { path(p, false); g.strokeStyle = `rgba(255,150,120,${0.22 + 0.42 * b})`; g.lineWidth = 7; g.stroke(); g.strokeStyle = 'rgba(238,252,255,0.85)'; g.lineWidth = 2.2; g.stroke(); g.fillStyle = 'rgba(225,248,255,0.13)'; g.beginPath(); g.moveTo(p[1][0], p[1][1]); g.lineTo(p[4][0] + 26, p[4][1] - 12); g.lineTo(p[4][0], p[4][1]); g.fill(); }
    for (const c of BUB) { g.fillStyle = `rgba(235,250,255,${0.24 + 0.16 * Math.sin(TAU * (t + c.p))})`; g.beginPath(); g.arc(c.x, c.y, c.r, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 1; g.stroke(); }
    // kilau menyapu
    const sx = 700 + 1000 * t; q = g.createLinearGradient(sx - 90, 0, sx + 90, 60); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.5, 'rgba(255,255,255,0.34)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.globalAlpha = Math.sin(Math.PI * t); g.fillRect(800, 200, 700, 720); g.globalAlpha = 1; g.restore();
    g.strokeStyle = 'rgba(240,253,255,0.9)'; g.lineWidth = 5; path([F[0][0], F[0][1], F[1][2]], false); g.stroke(); path([F[0][1], F[0][2]], false); g.stroke(); g.strokeStyle = 'rgba(220,245,255,0.5)'; g.lineWidth = 3; path(F[0]); g.stroke(); path(F[1]); g.stroke(); path(F[2]); g.stroke();
    for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,255,255,${0.12 + (i % 3) * 0.06})`; path([[1410 + i * 18, 250 + i * 50], [1450 + i * 16, 300 + i * 40], [1420 + i * 14, 420 + i * 44]]); g.fill(); }
    // titisan cair meluncur dan jatuh, genangan
    g.save(); g.translate(1200, 912); g.scale(1, 0.1); g.fillStyle = rad(0, 0, 520, [[0, 'rgba(180,230,245,0.55)'], [0.85, 'rgba(120,190,215,0.35)'], [1, 'rgba(120,190,215,0)']]); g.fillRect(-540, -540, 1080, 1080); g.restore();
    for (const [x, y, p] of DR) for (let k = 0; k < 2; k++) { const v = (t * 2 + p + k / 2) % 1, yy = v < 0.8 ? y - 330 * (1 - v / 0.8) : y + 40 * ((v - 0.8) / 0.2) ** 2, r = 8 * Math.min(1, v * 6); g.strokeStyle = 'rgba(230,250,255,0.3)'; g.lineWidth = r; g.globalAlpha = Math.min(1, v * 5, (1 - v) * 12); g.beginPath(); g.moveTo(x, yy - 60 * Math.min(1, v * 2)); g.lineTo(x, yy); if (v < 0.8) g.stroke(); g.fillStyle = '#eafaff'; g.beginPath(); g.ellipse(x, yy, r, r * 1.35, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
    for (const f of FOG) { const v = (f.o + t) % 1, x = -400 + v * 2700; g.save(); g.translate(x, f.y); g.scale(1, 0.32); g.fillStyle = rad(0, 0, f.r * 1.5, [[0, `rgba(205,236,248,${f.a * Math.min(1, v * 6, (1 - v) * 6)})`], [1, 'rgba(205,236,248,0)']]); g.fillRect(-f.r * 1.5, -f.r * 1.5, f.r * 3, f.r * 3); g.restore(); }
    for (let i = 0; i < 46; i++) { const v = (i * 0.618 + t * (1 + (i % 2))) % 1; g.fillStyle = `rgba(230,248,255,${0.7 * Math.sin(Math.PI * v)})`; g.beginPath(); g.arc(((i * 263) % 1920) + 30 * Math.sin(TAU * (t + i * 0.13)), v * 1000, 1.4 + (i % 4) * 0.8, 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#061423'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
