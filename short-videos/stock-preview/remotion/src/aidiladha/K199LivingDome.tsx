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

/** Ilustrasi botani: pokok menjalar tumbuh menutupi kubah hijau dan berbunga, kemudian luruh. */
type P2 = [number, number];
const RN = (() => { const r = mulberry32(118); return Array.from({length: 6000}, () => [r(), r(), r(), r()]); })();
const OX = 1300, OY = 860, RW = 400, RH0 = 610;
/** Titik pada permukaan kubah: a -1..1 (longitud), v 0..1 (tinggi). */
const dp = (a: number, v: number): P2 => { const w = RW * Math.pow(Math.cos((v * Math.PI) / 2), 0.86) * (1 + 0.13 * Math.sin(Math.PI * Math.pow(v, 0.8))); return [OX + Math.sin((a * Math.PI) / 2) * w, OY - RH0 * (0.86 * v + 0.14 * Math.pow(v, 5)) + 26 * Math.cos((a * Math.PI) / 2) * (1 - v)]; };
/** Sulur: 15 batang naik berliku dengan daun dan bunga. */
const VN = Array.from({length: 17}, (_, k) => { const a0 = -0.95 + (k / 16) * 1.9, top = 0.62 + RN[k][0] * 0.34, pts: P2[] = [], amp = 0.055 + RN[k][1] * 0.05; for (let i = 0; i <= 60; i++) { const v = (i / 60) * top; pts.push(dp(Math.max(-0.99, Math.min(0.99, a0 + amp * Math.sin(v * 11 + k * 1.7) + (RN[k][2] - 0.5) * 0.24 * v)), v)); } return {pts, d: RN[k][3] * 0.14}; });
const ez = (x: number) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };
const LINE = '#2f4a38';

export const K199LivingDome: React.FC = () => {
  const t = useT(); const h = fr(t + 0.36);
  // tumbuh 0..0.5, mekar hingga 0.72, daun & bunga mengecil 0.8..1
  const fall = ez((h - 0.8) / 0.18);
  const leafP = (c: C, L: number, w: number, k: string, k2: string) => { c.fillStyle = k; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(L * 0.2, -w, L * 0.7, -w * 0.9, L, 0); c.bezierCurveTo(L * 0.7, w * 0.9, L * 0.2, w, 0, 0); c.fill(); c.fillStyle = k2; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(L * 0.2, w, L * 0.7, w * 0.9, L, 0); c.closePath(); c.fill(); c.strokeStyle = LINE; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 0); c.lineTo(L, 0); for (let i = 1; i < 4; i++) { c.moveTo(L * i * 0.22, 0); c.lineTo(L * (i * 0.22 + 0.13), -w * 0.5); c.moveTo(L * i * 0.22, 0); c.lineTo(L * (i * 0.22 + 0.13), w * 0.5); } c.stroke(); };
  const flower = (c: C, r: number, k: number) => { const P = [['#8f6fd0', '#c3aef0'], ['#ffffff', '#e3dcf4'], ['#b98be0', '#e3cdf7']][k]; for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); c.fillStyle = P[0]; c.strokeStyle = '#4a3a6e'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-r * 0.75, -r * 0.4, -r * 0.5, -r * 1.15, 0, -r); c.bezierCurveTo(r * 0.5, -r * 1.15, r * 0.75, -r * 0.4, 0, 0); c.fill(); c.stroke(); c.fillStyle = P[1]; c.beginPath(); c.ellipse(0, -r * 0.5, r * 0.15, r * 0.34, 0, 0, TAU); c.fill(); } c.fillStyle = '#f4c542'; c.beginPath(); c.arc(0, 0, r * 0.2, 0, TAU); c.fill(); };
  return <AbsoluteFill><Cv draw={(c) => {
    // kertas ilustrasi botani
    c.fillStyle = '#f7f3e6'; c.fillRect(0, 0, W, H); c.fillStyle = rad(c, 1250, 480, 1200, [0, '#fffdf4'], [0.6, 'rgba(247,243,230,0.4)'], [1, 'rgba(214,204,172,0.55)']); c.fillRect(0, 0, W, H); for (let i = 0; i < 1500; i++) { const q = RN[i]; c.fillStyle = `rgba(140,120,80,${0.05 + q[2] * 0.09})`; c.fillRect(q[0] * W, q[1] * H, 1.6 + q[3] * 2, 1.6); } c.strokeStyle = 'rgba(47,74,56,0.5)'; c.lineWidth = 3; c.strokeRect(40, 40, W - 80, H - 80); c.lineWidth = 1.4; c.strokeRect(52, 52, W - 104, H - 104);
    // cincin geometri nipis berputar di belakang
    c.save(); c.translate(OX, 520); c.rotate((t * TAU) / 12); c.strokeStyle = 'rgba(120,150,110,0.35)'; c.lineWidth = 1.8; for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); c.beginPath(); c.arc(190, 0, 250, 0, TAU); c.stroke(); } c.restore();
    // kubah batu putih dengan arsiran lukisan pena
    const D = () => { c.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = dp(-1, i / 40); c.lineTo(x, y); } for (let i = 40; i >= 0; i--) { const [x, y] = dp(1, i / 40); c.lineTo(x, y); } for (let i = 1; i < 20; i++) { const [x, y] = dp(1 - i / 10, 0); c.lineTo(x, y); } c.closePath(); }; D(); c.fillStyle = lin(c, OX - RW, 0, OX + RW, 0, [0, '#ffffff'], [0.5, '#f1efe2'], [1, '#c9d2c2']); c.fill(); c.save(); D(); c.clip(); c.strokeStyle = 'rgba(47,74,56,0.32)'; c.lineWidth = 1.6; for (let i = 0; i < 80; i++) { c.beginPath(); const x = OX + 60 + i * 5; c.moveTo(x + 70, 180); c.quadraticCurveTo(x + 50, 520, x - 40, 880); if (i % 2 || i > 30) c.stroke(); } c.strokeStyle = 'rgba(47,74,56,0.5)'; c.lineWidth = 2.4; for (let k = -4; k < 5; k++) { c.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = dp(k / 4.6, i / 40); c.lineTo(x, y); } c.stroke(); } for (const v of [0.12, 0.3, 0.5, 0.7]) { c.beginPath(); for (let i = 0; i <= 30; i++) { const [x, y] = dp(-1 + i / 15, v); c.lineTo(x, y); } c.stroke(); } c.restore(); D(); c.strokeStyle = LINE; c.lineWidth = 4; c.stroke();
    // puncak emas
    c.strokeStyle = LINE; c.fillStyle = '#e3b23c'; c.lineWidth = 2.6; for (const [y, r] of [[246, 13], [220, 9]]) { c.beginPath(); c.arc(OX, y, r, 0, TAU); c.fill(); c.stroke(); } c.fillRect(OX - 3, 176, 6, 38); c.beginPath(); c.arc(OX, 150, 27, -Math.PI / 2 + 0.5, Math.PI * 1.5 - 0.5); c.arc(OX, 142, 20, Math.PI * 1.5 - 0.6, -Math.PI / 2 + 0.6, true); c.closePath(); c.fill(); c.stroke();
    // gendang kubah dengan tingkap gerbang
    c.fillStyle = '#f4f1e4'; c.strokeStyle = LINE; c.lineWidth = 4; c.beginPath(); c.rect(OX - 424, 872, 848, 170); c.fill(); c.stroke(); c.fillStyle = '#dfe5d6'; c.fillRect(OX + 180, 874, 242, 166); for (let i = 0; i < 9; i++) { const x = OX - 368 + i * 92; c.fillStyle = '#5a7a68'; c.beginPath(); c.moveTo(x - 25, 1040); c.lineTo(x - 25, 958); c.quadraticCurveTo(x - 23, 924, x, 906); c.quadraticCurveTo(x + 23, 924, x + 25, 958); c.lineTo(x + 25, 1040); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = 'rgba(244,241,228,0.6)'; c.lineWidth = 1.8; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(x - 24, 950 + k * 20); c.lineTo(x + 24, 930 + k * 20 + 20); c.moveTo(x + 24, 950 + k * 20); c.lineTo(x - 24, 930 + k * 20 + 20); c.stroke(); } c.strokeStyle = LINE; c.lineWidth = 4; } c.fillStyle = '#e8e4d2'; c.beginPath(); c.roundRect(OX - 440, 856, 880, 26, 6); c.fill(); c.stroke();
    // sulur tumbuh
    VN.forEach(({pts, d}, k) => { const g = ez((h - d) / 0.46), e = g * 60, gone = fall; if (e < 0.5) return; const vis = 1 - gone; c.strokeStyle = '#4f7a4a'; c.lineCap = 'round'; c.lineJoin = 'round'; const e0 = gone * 60; for (const [w, s] of [[8, '#3c5f3c'], [4.4, '#7fa860']] as [number, string][]) { c.lineWidth = w; c.strokeStyle = s; c.beginPath(); let st = false; for (let i = Math.ceil(e0); i <= Math.floor(e); i++) { st ? c.lineTo(pts[i][0], pts[i][1]) : c.moveTo(pts[i][0], pts[i][1]); st = true; } const ie = Math.floor(e); if (st && ie < 60) { const f = e - ie; c.lineTo(pts[ie][0] + (pts[ie + 1][0] - pts[ie][0]) * f, pts[ie][1] + (pts[ie + 1][1] - pts[ie][1]) * f); } c.stroke(); } void vis; for (let i = 2; i < 59; i += 2) { const s = ez((e - i) / 7) * (1 - ez((gone * 62 - i + 4) / 7)); if (s < 0.02) continue; const q = RN[k * 60 + i + 1600], [x, y] = pts[i], sd = (i / 2) % 2 ? 1 : -1, an = -Math.PI / 2 + sd * (0.75 + q[0] * 0.6) + 0.09 * wave(t, 2, q[1]); c.save(); c.translate(x, y); c.rotate(an); c.scale(s, s); leafP(c, 36 + q[2] * 20, 11 + q[3] * 5, ['#7fb069', '#5f9a5c', '#9cc47a'][i % 3], ['#5c8f50', '#437a4c', '#79a85e'][i % 3]); c.restore(); } });
    VN.forEach(({pts, d}, k) => { for (let j = 0; j < 4; j++) { const i = 12 + j * 14 + (k % 3) * 2, q = RN[k * 4 + j + 3000]; if (i > 58) continue; const s = ez((h - d - 0.2 - (i / 60) * 0.26 - q[0] * 0.05) / 0.11) * (1 - ez((fall * 66 - i + 6) / 9)); if (s < 0.02) continue; c.save(); c.translate(pts[i][0] + (q[1] - 0.5) * 26, pts[i][1] + (q[2] - 0.5) * 20); c.rotate(q[3] * 6 + 0.1 * wave(t, 2, q[0]) + (1 - s) * 1.4); c.scale(s, s); flower(c, 21 + q[1] * 10, (k + j) % 3); c.restore(); } });
    // kelopak gugur sentiasa
    for (let i = 0; i < 18; i++) { const q = RN[i + 4000], u = fr(q[0] + t * (1 + (i % 2))), k = Math.min(1, u * 6, (1 - u) * 6), x = 780 + q[1] * 980 - 120 * u + 34 * Math.sin(u * TAU * 2 + q[2] * 6), y = 300 + u * 730; c.save(); c.translate(x, y); c.rotate(u * TAU * 1.5 + q[3] * 6); c.scale(k, k * (0.4 + 0.6 * Math.abs(Math.cos(u * TAU * 2 + q[2] * 5)))); c.fillStyle = ['#b9a2ea', '#ffffff', '#a8c68a'][i % 3]; c.strokeStyle = '#4a3a6e'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 13); c.bezierCurveTo(-14, 2, -9, -14, 0, -13); c.bezierCurveTo(9, -14, 14, 2, 0, 13); c.fill(); c.stroke(); c.restore(); }
    // spesimen botani kiri bawah: dahan kecil bergoyang
    c.save(); c.translate(150, 1010); c.rotate(0.03 * wave(t, 1)); c.strokeStyle = '#4f7a4a'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 20); c.bezierCurveTo(70, -60, 150, -120, 330, -150); c.stroke(); for (let i = 0; i < 9; i++) { const u = (i + 1) / 10, x = 330 * u * (0.6 + 0.4 * u), y = 20 - 170 * Math.sin((u * Math.PI) / 2); for (const d of [-1, 1]) { c.save(); c.translate(x, y); c.rotate(-0.6 + d * 0.95 + 0.06 * wave(t, 2, i * 0.1)); leafP(c, 66 - i * 3, 17, '#8fbf74', '#639a58'); c.restore(); } } c.save(); c.translate(334, -152); c.rotate(0.06 * wave(t, 1, 0.2)); flower(c, 42, 0); c.restore(); c.restore();
  }} /></AbsoluteFill>;
};
