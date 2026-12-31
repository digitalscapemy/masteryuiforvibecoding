import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Monitor CRT fosfor hijau: antivirus mengimbas grid fail baris demi baris, sel rosak ditanda lalu dibersihkan. */
const CO = 12, RO = 7, R = mulberry32(255);
const CELL = Array.from({length: CO * RO}, (_, i) => ({c: i % CO, r: Math.floor(i / CO), bad: R() > 0.86, k: Math.floor(R() * 3), p: R()}));
const SX = 400, SY = 190, SW = 800, SHH = 560;

export const Y255CrtScan: React.FC = () => {
  const t = (useT() + 0.45) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const lin = (x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const b = g.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, c]) => b.addColorStop(o, c)); return b; };
    const rad = (x: number, y: number, r: number, s: [number, string][]) => { const b = g.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, c]) => b.addColorStop(o, c)); return b; };
    g.fillStyle = rad(800, 450, 1300, [[0, '#17251f'], [0.5, '#0b1411'], [1, '#040706']]); g.fillRect(0, 0, W, H);
    for (let i = 0; i < 16; i++) { g.fillStyle = 'rgba(120,255,170,0.02)'; g.fillRect(i * 130, 0, 3, 850); }
    g.fillStyle = lin(0, 850, 0, H, [[0, '#2a2018'], [0.08, '#1a140f'], [1, '#060504']]); g.fillRect(0, 850, W, 230); g.fillStyle = 'rgba(140,255,180,0.2)'; g.fillRect(0, 850, W, 3);
    g.save(); g.translate(800, 950); g.scale(1, 0.12); g.fillStyle = rad(0, 0, 640, [[0, 'rgba(90,255,150,0.35)'], [1, 'rgba(90,255,150,0)']]); g.fillRect(-700, -700, 1400, 1400); g.restore();
    // badan monitor
    const rr = (x: number, y: number, w: number, h: number, r: number, f: string | CanvasGradient) => { g.fillStyle = f; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
    g.fillStyle = '#6d6654'; g.beginPath(); g.moveTo(640, 850); g.lineTo(960, 850); g.lineTo(1040, 925); g.lineTo(560, 925); g.fill(); rr(540, 918, 520, 34, 12, lin(0, 918, 0, 952, [[0, '#b9b096'], [1, '#6b6350']]));
    rr(310, 106, 980, 764, 58, lin(310, 106, 1290, 870, [[0, '#e9e1c8'], [0.5, '#bfb598'], [1, '#7c745d']])); rr(322, 116, 956, 740, 50, lin(310, 106, 1290, 870, [[0, '#d9d0b5'], [1, '#a69c80']])); rr(360, 150, 880, 640, 56, lin(0, 150, 0, 790, [[0, '#4a4537'], [1, '#8d8468']]));
    for (let i = 0; i < 9; i++) { g.fillStyle = '#7c745d'; g.fillRect(390 + i * 22, 818, 11, 20); } rr(1120, 812, 66, 30, 8, '#8b8268'); g.fillStyle = '#5dff9a'; g.beginPath(); g.arc(1220, 827, 8, 0, TAU); g.fill();
    for (const x of [1000, 1056]) { g.fillStyle = '#6b6350'; g.beginPath(); g.arc(x, 827, 18, 0, TAU); g.fill(); g.fillStyle = '#d9d0b5'; g.beginPath(); g.arc(x - 1, 825, 14, 0, TAU); g.fill(); g.strokeStyle = '#6b6350'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 825); g.lineTo(x + 9 * Math.cos(x + 1), 825 + 9 * Math.sin(x + 1)); g.stroke(); }
    // skrin melengkung
    const path = () => { g.beginPath(); g.moveTo(SX + 30, SY - 8); g.quadraticCurveTo(SX + SW / 2, SY - 26, SX + SW - 30, SY - 8); g.quadraticCurveTo(SX + SW + 6, SY - 4, SX + SW + 8, SY + 30); g.quadraticCurveTo(SX + SW + 24, SY + SHH / 2, SX + SW + 8, SY + SHH - 30); g.quadraticCurveTo(SX + SW + 6, SY + SHH + 4, SX + SW - 30, SY + SHH + 8); g.quadraticCurveTo(SX + SW / 2, SY + SHH + 26, SX + 30, SY + SHH + 8); g.quadraticCurveTo(SX - 6, SY + SHH + 4, SX - 8, SY + SHH - 30); g.quadraticCurveTo(SX - 24, SY + SHH / 2, SX - 8, SY + 30); g.quadraticCurveTo(SX - 6, SY - 4, SX + 30, SY - 8); };
    g.save(); path(); g.clip(); g.fillStyle = rad(800, 470, 620, [[0, '#0c3a20'], [0.7, '#062212'], [1, '#021008']]); g.fillRect(SX - 40, SY - 40, SW + 80, SHH + 80);
    const warp = (x: number, y: number): [number, number] => { const u = (x - 800) / 420, v = (y - 470) / 300; return [800 + (x - 800) * (1 + 0.028 * v * v) * 0.985, 470 + (y - 470) * (1 + 0.035 * u * u) * 0.98]; };
    // imbasan: 0-.8 sapu 84 sel, .8-1 bersih/tanda siap
    const pos = Math.min(1, t / 0.8) * CO * RO, G = (a: number) => `rgba(130,255,175,${a})`, gx = 450, gy = 258, cw = 58.5, ch = 58;
    // bingkai UI
    g.strokeStyle = G(0.55); g.lineWidth = 3; const box = (x: number, y: number, w: number, h: number) => { g.beginPath(); for (let i = 0; i <= 40; i++) { const s = i / 10, e = Math.floor(Math.min(3.999, s)), f = s - e; const p = [[x + w * f, y], [x + w, y + h * f], [x + w - w * f, y + h], [x, y + h - h * f]][e]; const q = warp(p[0], p[1]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); };
    box(428, 214, 744, 512); box(gx, 678, 700, 26); const pr = pos / (CO * RO); for (let i = 0; i < 40; i++) if (i / 40 < pr) { const q = warp(gx + 6 + i * 17.3, 684); g.fillStyle = G(0.85); g.fillRect(q[0], q[1], 13, 14); }
    for (let i = 0; i < 3; i++) { const q = warp(1130 - i * 26, 230); g.fillStyle = G(0.7); g.fillRect(q[0] - 7, q[1] - 6, 14, 12); } { const q = warp(450, 226); g.fillStyle = G(0.8); g.fillRect(q[0], q[1], 190, 9); }
    CELL.forEach((c, i) => {
      const [x, y] = warp(gx + c.c * cw + cw / 2, gy + c.r * ch + ch / 2), d = pos - i, seen = d > 0, cur = d > 0 && d < 1.2, s = 20; let a = 0.3 + (seen ? 0.3 : 0) + (seen ? 0.65 * Math.exp(-d * 0.22) : 0); const age = d / (CO * RO) * 0.8, clean = c.bad && age > 0.16; if (t > 0.8 && !c.bad) a += 0.4 * Math.exp(-(((t - 0.9 - c.c * 0.003) / 0.035) ** 2)); if (t > 0.94) a = a + (0.3 - a) * ((t - 0.94) / 0.06);
      const jx = c.bad && !clean ? 3 * Math.sin(TAU * (t * 24 + c.p)) : 0; g.lineWidth = 3.2; g.strokeStyle = G(Math.min(1, a)); g.fillStyle = G(Math.min(1, a * 0.34));
      if (c.bad && seen && !clean) { g.fillStyle = 'rgba(255,96,70,0.9)'; g.fillRect(x - s - 2, y - s - 2, s * 2 + 4, s * 2 + 4); g.strokeStyle = '#ffe0d6'; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 9, y - 9); g.lineTo(x + 9, y + 9); g.moveTo(x + 9, y - 9); g.lineTo(x - 9, y + 9); g.stroke(); return; }
      g.beginPath(); if (c.k === 0) { g.moveTo(x - s * 0.7 + jx, y - s); g.lineTo(x + s * 0.3 + jx, y - s); g.lineTo(x + s * 0.7 + jx, y - s * 0.55); g.lineTo(x + s * 0.7 - jx, y + s); g.lineTo(x - s * 0.7 - jx, y + s); g.closePath(); } else if (c.k === 1) { g.moveTo(x - s + jx, y - s * 0.7); g.lineTo(x - s * 0.2 + jx, y - s * 0.7); g.lineTo(x + jx, y - s * 0.4); g.lineTo(x + s, y - s * 0.4); g.lineTo(x + s - jx, y + s * 0.8); g.lineTo(x - s - jx, y + s * 0.8); g.closePath(); } else { g.ellipse(x + jx, y - s * 0.6, s * 0.75, s * 0.3, 0, 0, TAU); g.moveTo(x - s * 0.75, y - s * 0.6); g.lineTo(x - s * 0.75, y + s * 0.7); g.quadraticCurveTo(x, y + s * 1.2, x + s * 0.75, y + s * 0.7); g.lineTo(x + s * 0.75, y - s * 0.6); } g.fill(); g.stroke();
      if (cur && t < 0.8) { g.strokeStyle = '#eafff2'; g.lineWidth = 4; g.strokeRect(x - 26, y - 26, 52, 52); }
    });
    // jalur fosfor + scanline
    const by = SY + ((t * 4) % 1) * (SHH + 160) - 80; g.fillStyle = lin(0, by - 80, 0, by + 10, [[0, 'rgba(150,255,190,0)'], [0.95, 'rgba(150,255,190,0.16)'], [1, 'rgba(150,255,190,0)']]); g.fillRect(SX - 30, by - 80, SW + 60, 90);
    g.fillStyle = 'rgba(0,10,4,0.32)'; for (let y = SY - 30; y < SY + SHH + 30; y += 6) g.fillRect(SX - 30, y, SW + 60, 2.6);
    g.fillStyle = rad(800, 470, 560, [[0.55, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.72)']]); g.fillRect(SX - 40, SY - 40, SW + 80, SHH + 80);
    g.fillStyle = 'rgba(255,255,255,0.055)'; g.beginPath(); g.moveTo(SX, SY - 30); g.lineTo(SX + 420, SY - 30); g.lineTo(SX + 140, SY + SHH + 30); g.lineTo(SX - 30, SY + SHH + 30); g.fill(); g.restore();
    path(); g.lineWidth = 5; g.strokeStyle = 'rgba(20,18,12,0.9)'; g.stroke();
    // papan kekunci tanpa huruf
    g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(430, 1022, 760, 20); g.fillStyle = '#9d9479'; g.beginPath(); g.moveTo(460, 968); g.lineTo(1140, 968); g.lineTo(1190, 1030); g.lineTo(410, 1030); g.fill(); for (let r = 0; r < 3; r++) for (let i = 0; i < 17; i++) { const v = (r + 0.5) / 3.3, l = 460 - 46 * v + 10, w = (680 + 96 * v - 24) / 17; g.fillStyle = (i * 5 + r * 3) % 11 === 0 ? '#77715d' : '#ddd5bb'; g.fillRect(l + i * w, 974 + r * 18, w - 5, 13); }
    const v = g.createRadialGradient(820, 500, 520, 860, 520, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.75)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#040706'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
