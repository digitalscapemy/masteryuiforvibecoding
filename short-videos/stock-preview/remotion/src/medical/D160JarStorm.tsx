import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Ribut dalam balang di ambang tingkap senja: awan gelap berpusar, kilat dan hujan terkurung, bilik di luar tenang. */
const R = mulberry32(160), CX = 720, TOP = 330, BOT = 890, HW = 236;
const PUF = Array.from({length: 54}, () => ({a: R() * TAU, r: 40 + R() * 150, y: 400 + R() * 150, s: 46 + R() * 62, k: R() > 0.3 ? 1 : 2, c: R()}));
const RN = Array.from({length: 90}, () => ({x: R() * 2 - 1, o: R(), l: 22 + R() * 34, k: 4 + Math.floor(R() * 3)}));
const BO = [[0.2, 1], [0.235, 1], [0.58, 2], [0.9, 3], [0.925, 3]];
const bolt = (s: number) => { const r = mulberry32(s * 91); let x = -40 + r() * 90, y = 540; const p = [[x, y]], b: number[][][] = []; for (let i = 0; i < 9; i++) { x += (r() - 0.5) * 80; y += 30 + r() * 12; p.push([x, y]); if (i === 3 || i === 5) { const q = [[x, y]]; let a = x, c = y; const d = r() > 0.5 ? 1 : -1; for (let k = 0; k < 4; k++) { a += d * (14 + r() * 22); c += 20 + r() * 14; q.push([a, c]); } b.push(q); } } return [p, ...b]; };
export const D160JarStorm: React.FC = () => {
  const t = (useT() + 0.2) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let fl = 0, bs = 0; for (const [c, s] of BO) { const v = Math.exp(-(((t - c) / 0.009) ** 2)); if (v > 0.02 && v > fl) { fl = v; bs = s; } }
    // tingkap senja
    let q: CanvasGradient = g.createLinearGradient(0, 0, 0, 900); q.addColorStop(0, '#6f86a8'); q.addColorStop(0.45, '#e2a98a'); q.addColorStop(0.75, '#f9cf97'); q.addColorStop(1, '#f3b583'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    q = g.createRadialGradient(1480, 640, 10, 1480, 640, 620); q.addColorStop(0, 'rgba(255,246,214,1)'); q.addColorStop(0.1, 'rgba(255,236,186,0.95)'); q.addColorStop(0.13, 'rgba(255,220,160,0.5)'); q.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = q; g.fillRect(0, 0, W, 900);
    for (const [y, a, l, c] of [[700, 40, 700, '#c99a92'], [762, 34, 520, '#a57d84'], [826, 22, 860, '#7c6275']] as [number, number, number, string][]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, 900); for (let x = 0; x <= W; x += 24) g.lineTo(x, y + a * Math.sin((x / l) * 4 + y)); g.lineTo(W, 900); g.fill(); }
    for (let i = 0; i < 3; i++) { const x = ((i * 700 + t * (W + 500)) % (W + 500)) - 250, y = 150 + i * 90; for (const [a, b, r] of [[0, 0, 60], [60, 12, 46], [-60, 14, 44], [110, 26, 30], [-104, 26, 30]]) { q = g.createRadialGradient(x + a, y + b, 0, x + a, y + b, r * 1.3); q.addColorStop(0, 'rgba(255,238,224,0.6)'); q.addColorStop(1, 'rgba(255,238,224,0)'); g.fillStyle = q; g.fillRect(x + a - r * 1.3, y + b - r * 1.3, r * 2.6, r * 2.6); } }
    // bingkai tingkap dan ambang
    g.fillStyle = '#4b3a3f'; g.fillRect(1010, 0, 40, 890); g.fillRect(0, 0, 70, 890); g.fillRect(W - 70, 0, 70, 890); g.fillRect(0, 0, W, 40); g.fillStyle = 'rgba(255,214,170,0.35)'; g.fillRect(1046, 40, 5, 850); g.fillRect(66, 40, 5, 850);
    q = g.createLinearGradient(0, 880, 0, H); q.addColorStop(0, '#a67a62'); q.addColorStop(0.12, '#8a6150'); q.addColorStop(1, '#49323a'); g.fillStyle = q; g.fillRect(0, 880, W, 200); g.fillStyle = 'rgba(255,220,180,0.6)'; g.fillRect(0, 880, W, 5);
    q = g.createRadialGradient(1480, 890, 10, 1480, 890, 600); q.addColorStop(0, 'rgba(255,224,170,0.55)'); q.addColorStop(1, 'rgba(255,224,170,0)'); g.fillStyle = q; g.fillRect(800, 884, W - 800, 196);
    // bayang balang + cahaya kilat pada ambang
    g.save(); g.translate(CX - 90, 934); g.scale(1, 0.16); q = g.createRadialGradient(0, 0, 30, 0, 0, 420); q.addColorStop(0, 'rgba(30,18,28,0.66)'); q.addColorStop(1, 'rgba(30,18,28,0)'); g.fillStyle = q; g.fillRect(-430, -430, 860, 860); g.restore();
    if (fl > 0.02) { q = g.createRadialGradient(CX, 700, 60, CX, 700, 760); q.addColorStop(0, `rgba(190,214,255,${0.55 * fl})`); q.addColorStop(1, 'rgba(190,214,255,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H); }
    // badan balang
    const jar = (o: number) => { const w = HW - o, b = BOT - o; g.beginPath(); g.moveTo(CX - w * 0.72, TOP - 34); g.bezierCurveTo(CX - w * 0.72, TOP + 6, CX - w, TOP + 10, CX - w, TOP + 90); g.lineTo(CX - w, b - 50); g.quadraticCurveTo(CX - w, b, CX - w + 50, b); g.lineTo(CX + w - 50, b); g.quadraticCurveTo(CX + w, b, CX + w, b - 50); g.lineTo(CX + w, TOP + 90); g.bezierCurveTo(CX + w, TOP + 10, CX + w * 0.72, TOP + 6, CX + w * 0.72, TOP - 34); g.closePath(); };
    jar(0); g.fillStyle = 'rgba(196,214,230,0.42)'; g.fill(); g.save(); jar(13); g.clip();
    q = g.createLinearGradient(0, TOP, 0, BOT); const lit = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * fl * 0.75)).join()})`; q.addColorStop(0, lit([44, 52, 76], [150, 170, 220])); q.addColorStop(0.5, lit([72, 88, 118], [186, 204, 244])); q.addColorStop(1, lit([54, 74, 100], [140, 164, 206])); g.fillStyle = q; g.fillRect(CX - 260, TOP - 60, 520, 640);
    // hujan
    for (const r of RN) { const u = (r.o + t * r.k) % 1, y = 540 + u * 300, x = CX + r.x * (HW - 26) - u * 26; g.strokeStyle = `rgba(206,226,250,${0.5 * Math.min(1, u * 5)})`; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x - r.l * 0.1, y + r.l); g.stroke(); }
    // air di dasar, riak dan percikan
    q = g.createLinearGradient(0, 800, 0, BOT); q.addColorStop(0, lit([98, 134, 168], [214, 230, 255])); q.addColorStop(1, lit([30, 54, 88], [110, 140, 190])); g.fillStyle = q; g.beginPath(); g.moveTo(CX - 260, BOT + 10); for (let x = -260; x <= 260; x += 8) g.lineTo(CX + x, 806 + 9 * Math.sin(x / 40 + TAU * 3 * t) + 5 * Math.sin(x / 19 - TAU * 4 * t)); g.lineTo(CX + 260, BOT + 10); g.fill();
    for (let i = 0; i < 12; i++) { const u = (i * 0.618 + t * 6) % 1, x = CX + Math.sin(i * 3.1) * 190; g.strokeStyle = `rgba(230,242,255,${0.8 * (1 - u)})`; g.lineWidth = 2.4; g.beginPath(); g.ellipse(x, 818 + (i % 3) * 14, 4 + u * 26, 1.5 + u * 6, 0, 0, TAU); g.stroke(); }
    // awan berpusar (urut ikut kedalaman)
    const P = PUF.map((p) => { const a = p.a + TAU * p.k * t; return {p, x: Math.cos(a) * p.r, z: Math.sin(a), y: p.y + Math.sin(a) * 18}; }).sort((a, b) => a.z - b.z);
    for (const {p, x, z, y} of P) { const s = p.s * (1 + 0.14 * z), l = 0.5 + 0.22 * z + 0.3 * p.c, c = [70 + 74 * l, 78 + 78 * l, 104 + 82 * l].map((v) => Math.round(Math.min(255, v + fl * 120))); q = g.createRadialGradient(CX + x - s * 0.2, y - s * 0.35, s * 0.05, CX + x, y, s); q.addColorStop(0, `rgba(${c.map((v) => Math.min(255, v + 34)).join()},0.95)`); q.addColorStop(0.55, `rgba(${c.join()},0.8)`); q.addColorStop(1, `rgba(${c.map((v) => Math.round(v * 0.7)).join()},0)`); g.fillStyle = q; g.beginPath(); g.arc(CX + x, y, s, 0, TAU); g.fill(); }
    if (fl > 0.06) for (const l of bolt(bs)) { for (const [w, o] of [[22, 0.2], [10, 0.4], [4.5, 1]]) { g.strokeStyle = `rgba(${w < 5 ? '255,255,240' : '180,208,255'},${o * Math.min(1, fl * 1.4)})`; g.lineWidth = w; g.beginPath(); l.forEach(([x, y]) => g.lineTo(CX + x, y)); g.stroke(); } }
    g.restore();
    // kaca: tepi, kilau, penutup gabus + tali
    jar(0); g.strokeStyle = 'rgba(236,244,250,0.85)'; g.lineWidth = 5; g.stroke(); jar(13); g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 3; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 17; g.beginPath(); g.moveTo(CX - 198, 440); g.lineTo(CX - 198, 700); g.stroke(); g.lineWidth = 11; g.beginPath(); g.moveTo(CX - 198, 740); g.lineTo(CX - 198, 780); g.stroke(); g.strokeStyle = 'rgba(255,214,160,0.6)'; g.lineWidth = 8; g.beginPath(); g.moveTo(CX + 212, 440); g.lineTo(CX + 212, 820); g.stroke();
    q = g.createLinearGradient(CX - 180, 0, CX + 180, 0); q.addColorStop(0, '#8a603c'); q.addColorStop(0.4, '#c89a68'); q.addColorStop(0.85, '#e8bd86'); q.addColorStop(1, '#9c7048'); g.fillStyle = q; g.beginPath(); g.roundRect(CX - 166, TOP - 128, 332, 98, 18); g.fill(); g.fillStyle = 'rgba(80,48,24,0.35)'; for (let i = 0; i < 34; i++) { g.beginPath(); g.ellipse(CX - 150 + ((i * 97) % 300), TOP - 116 + ((i * 41) % 76), 5, 3, i, 0, TAU); g.fill(); }
    g.strokeStyle = '#d8c39a'; g.lineWidth = 7; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(CX - 174, TOP - 20 + i * 8); g.quadraticCurveTo(CX, TOP - 8 + i * 8, CX + 174, TOP - 20 + i * 8); g.stroke(); }
    // pasu tumbuhan tenang di kanan
    q = g.createLinearGradient(1600, 0, 1760, 0); q.addColorStop(0, '#d98f6a'); q.addColorStop(1, '#a45c48'); g.fillStyle = q; g.beginPath(); g.moveTo(1600, 790); g.lineTo(1764, 790); g.lineTo(1742, 914); g.lineTo(1622, 914); g.fill(); g.fillStyle = '#e6a27c'; g.fillRect(1590, 774, 184, 26); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.3 + 0.03 * Math.sin(TAU * (t + i * 0.13)), l = 150 - Math.abs(i - 3) * 16, x = 1682 + Math.cos(a) * l, y = 776 + Math.sin(a) * l, n = a + Math.PI / 2; g.fillStyle = i % 2 ? '#5b7a5c' : '#7a9a6a'; g.beginPath(); g.moveTo(1682, 778); g.quadraticCurveTo(1682 + Math.cos(a) * l * 0.55 + Math.cos(n) * 24, 776 + Math.sin(a) * l * 0.55 + Math.sin(n) * 24, x, y); g.quadraticCurveTo(1682 + Math.cos(a) * l * 0.55 - Math.cos(n) * 24, 776 + Math.sin(a) * l * 0.55 - Math.sin(n) * 24, 1682, 778); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#e2a98a'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
