import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lopak selepas hujan di jalan batu: masjid dan untaian lampu terbalik dalam air, titisan membuat riak yang membengkokkan pantulan. */
const r = mulberry32(379);
// batu jalan perspektif rendah
const STONES: {x: number; y: number; w: number; h: number; c: number; j: number[]}[] = [];
for (let row = 0, y = 250; y < 1130; row++) { const h = 15 + (y - 250) * 0.15, w = h * 2.3 + 10; for (let q = 0, m = Math.ceil(1000 / w) + 1, x = 960 - (m + (row % 2) * 0.5) * w; q < 2 * m + 2; q++, x += w) STONES.push({x: x + (r() - 0.5) * 5, y, w: w - 7 - h * 0.05, h: h - 5 - h * 0.05, c: r(), j: Array.from({length: 8}, () => (r() - 0.5) * h * 0.16)}); y += h; }
const PUD = 'M170 650C150 590 290 566 420 556C520 548 540 506 660 492C780 478 860 500 980 480C1120 456 1260 440 1420 470C1540 492 1520 540 1640 556C1760 572 1850 620 1800 680C1760 730 1640 716 1580 762C1510 816 1560 850 1420 880C1290 908 1220 868 1090 890C950 914 900 948 740 930C590 914 620 860 500 836C400 816 330 830 260 780C200 736 186 700 170 650Z';
const DROPS = [[620, 640, 0.02], [1240, 600, 0.3], [930, 800, 0.55], [1500, 740, 0.78], [400, 730, 0.66], [1000, 560, 0.9]];
const STAR = Array.from({length: 90}, () => ({x: r() * W, y: r() * 620, s: 0.8 + r() * 2, p: r()}));
const GL = Array.from({length: 260}, () => ({x: r() * W, y: 262 + r() * 818, s: 8 + r() * 44, o: r(), p: r()}));
const BOK = Array.from({length: 26}, (_, i) => ({x: i * 78 + r() * 50, y: 40 + r() * 170, s: 26 + r() * 46, c: ['255,190,96', '255,140,90', '120,200,220', '255,220,160'][i % 4], p: r(), k: 1 + Math.floor(r() * 2)}));

export const M379PuddleReflection: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; const S = 1.5;
    const buf = document.createElement('canvas'); buf.width = W; buf.height = 660; const b = buf.getContext('2d')!;
    // dunia terpantul (dilukis tegak, kemudian dibalikkan)
    const sk = b.createLinearGradient(0, 0, 0, 660); sk.addColorStop(0, '#0c1440'); sk.addColorStop(0.55, '#3b3478'); sk.addColorStop(1, '#c4705e'); b.fillStyle = sk; b.fillRect(0, 0, W, 660);
    for (const s of STAR) { b.globalAlpha = 0.5 + 0.5 * wave(t, 2, s.p); b.fillStyle = '#fff2d0'; b.beginPath(); b.arc(s.x, s.y * 0.7, s.s, 0, TAU); b.fill(); } b.globalAlpha = 1;
    b.save(); b.translate(1330, 130); b.rotate(-0.4); b.scale(0.62, 0.62); b.fillStyle = '#fff0c4'; b.fill(new Path2D('M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z')); b.restore();
    const glow = (x: number, y: number, R: number, c: string, o: number, q = b) => { const a = q.createRadialGradient(x, y, 0, x, y, R); a.addColorStop(0, `rgba(${c},${o})`); a.addColorStop(1, `rgba(${c},0)`); q.fillStyle = a; q.fillRect(x - R, y - R, R * 2, R * 2); };
    glow(880, 520, 520, '255,180,100', 0.55);
    const mos = new Path2D('M560 660V430H640C630 400 650 380 680 366C690 352 696 344 700 334C704 344 710 352 720 366C740 376 752 386 756 396C740 300 830 250 880 170C930 250 1020 300 1004 396C1008 386 1020 376 1040 366C1050 352 1056 344 1060 334C1064 344 1070 352 1080 366C1110 380 1130 400 1120 430H1200V660Z'); const mg = b.createLinearGradient(560, 0, 1200, 0); mg.addColorStop(0, '#f0b878'); mg.addColorStop(0.5, '#c98058'); mg.addColorStop(1, '#6a3f58'); b.fillStyle = mg; b.fill(mos); b.fillStyle = '#ffe3a0'; b.fillRect(877, 140, 6, 34); b.save(); b.translate(880, 124); b.scale(0.17, 0.17); b.fill(new Path2D('M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z')); b.restore();
    for (const x of [500, 1260]) { b.fillStyle = x < 900 ? '#e8ac70' : '#7a4a5e'; b.fillRect(x - 17, 190, 34, 480); b.fillRect(x - 27, 262, 54, 12); b.fillRect(x - 27, 400, 54, 12); b.beginPath(); b.moveTo(x - 21, 192); b.lineTo(x, 96); b.lineTo(x + 21, 192); b.fill(); glow(x, 256, 60, '255,214,130', 0.7); }
    b.fillStyle = '#ffdf90'; for (let i = 0; i < 9; i++) { const x = 604 + i * 69; b.beginPath(); b.moveTo(x - 17, 640); b.lineTo(x - 17, 530); b.quadraticCurveTo(x - 17, 496, x, 480); b.quadraticCurveTo(x + 17, 496, x + 17, 530); b.lineTo(x + 17, 640); b.fill(); } for (let i = 0; i < 9; i++) { b.beginPath(); b.arc(800 + i * 20, 386, 6, 0, TAU); b.fill(); }
    // rumah kiri kanan + untaian lampu
    for (const [x, w, h, c] of [[60, 210, 330, '#5a3a5c'], [250, 180, 260, '#7a4a56'], [1330, 220, 280, '#54355c'], [1540, 200, 360, '#432c56'], [1730, 220, 300, '#5a3a5c']] as const) { b.fillStyle = c; b.fillRect(x, 660 - h, w, h); b.fillStyle = '#ffc468'; for (let i = 0; i < 6; i++) { b.globalAlpha = 0.6 + 0.4 * wave(t, 1, i * 0.3 + x); b.fillRect(x + 26 + (i % 3) * 58, 690 - h + Math.floor(i / 3) * 96, 28, 46); } b.globalAlpha = 1; }
    for (const [x0, y0, x1, y1, sg] of [[60, 330, 500, 270, 90], [1260, 270, 1860, 300, 110], [500, 280, 1260, 280, 190]]) for (let i = 0; i <= 16; i++) { const u = i / 16, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * (sg + 8 * wave(t, 1, u)), o = 0.65 + 0.35 * wave(t, 3, i / 5); glow(x, y, 26, i % 3 ? '255,206,120' : '255,120,90', 0.75 * o); b.fillStyle = i % 3 ? '#fff4cf' : '#ffb49a'; b.beginPath(); b.arc(x, y, 6.5, 0, TAU); b.fill(); }
    // --- kanvas utama
    g.setTransform(S, 0, 0, S, 0, 0); g.fillStyle = '#0b0c1c'; g.fillRect(0, 0, W, H);
    const top = g.createLinearGradient(0, 0, 0, 262); top.addColorStop(0, '#0d0f28'); top.addColorStop(1, '#4a2f4a'); g.fillStyle = top; g.fillRect(0, 0, W, 264);
    for (const k of BOK) { g.fillStyle = `rgba(${k.c},${0.2 + 0.12 * wave(t, k.k, k.p)})`; g.beginPath(); g.arc(k.x, k.y, k.s, 0, TAU); g.fill(); g.strokeStyle = `rgba(${k.c},0.24)`; g.lineWidth = 2; g.stroke(); }
    for (const s of STONES) { const d = Math.hypot((s.x - 960) / 1050, (s.y - 520) / 560), l = Math.max(0, 1 - d), v = 0.55 + s.c * 0.5, R = 20 + (54 + 86 * l) * v, G = 20 + (40 + 52 * l) * v, B = 38 + (52 + 34 * l) * v, j = s.j; g.beginPath(); const c = s.h * 0.2; g.moveTo(s.x + c, s.y + j[0]); g.lineTo(s.x + s.w - c, s.y + j[1]); g.quadraticCurveTo(s.x + s.w, s.y, s.x + s.w + j[2], s.y + c); g.lineTo(s.x + s.w + j[3], s.y + s.h - c); g.quadraticCurveTo(s.x + s.w, s.y + s.h, s.x + s.w - c, s.y + s.h + j[4]); g.lineTo(s.x + c, s.y + s.h + j[5]); g.quadraticCurveTo(s.x, s.y + s.h, s.x + j[6], s.y + s.h - c); g.lineTo(s.x + j[7], s.y + c); g.quadraticCurveTo(s.x, s.y, s.x + c, s.y + j[0]); g.fillStyle = `rgb(${R | 0},${G | 0},${B | 0})`; g.fill(); g.fillStyle = `rgba(255,214,160,${0.05 + 0.24 * l * s.c})`; g.fillRect(s.x + c, s.y + 1, s.w - 2 * c, Math.max(2, s.h * 0.1)); }
    for (const q of GL) { const l = Math.max(0, 1 - Math.hypot((q.x - 960) / 1000, (q.y - 500) / 520)); g.fillStyle = `rgba(255,206,140,${l * 0.36 * q.o * (0.7 + 0.3 * wave(t, 2, q.p))})`; g.fillRect(q.x, q.y, q.s, 2.6); }
    // lopak
    const P = new Path2D(PUD); g.save(); g.lineWidth = 26; g.strokeStyle = 'rgba(10,9,22,0.62)'; g.stroke(P); g.clip(P);
    const y0 = 440, y1 = 962; for (let y = y0; y < y1; y += 2) {
      const u = (y - y0) / (y1 - y0), sy = 652 - u * 640; let dx = wave(t, 2, y / 46) * (1 + u * 3.4) + wave(t, 3, y / 19) * (0.5 + u * 1.6), dy = 0;
      // riak titisan: ganggu baris ikut jarak menegak
      for (const [px, py, ph] of DROPS) { const a = (t * 2 + ph) % 1, rad = a * 270, dd = Math.abs(y - py) * 2.3, e = Math.exp(-(((rad - dd) / 34) ** 2)) * (1 - a) ** 1.2 * Math.min(1, a * 8); dx += Math.sin((dd - rad) / 9) * e * 13 * (px > 960 ? 1 : -1); dy += Math.sin((dd - rad) / 11) * e * 9; }
      g.drawImage(buf, 0, Math.max(0, Math.min(656, sy + dy)), W, 3, dx - 14, y, W + 28, 2.8);
    }
    const sh = g.createLinearGradient(0, y0, 0, y1); sh.addColorStop(0, 'rgba(255,190,130,0.16)'); sh.addColorStop(0.4, 'rgba(20,16,50,0.05)'); sh.addColorStop(1, 'rgba(8,8,30,0.5)'); g.fillStyle = sh; g.fillRect(0, y0, W, y1 - y0);
    for (const [px, py, ph] of DROPS) { const a = (t * 2 + ph) % 1; for (let k = 0; k < 4; k++) { const R = a * 280 - k * 26; if (R < 3) continue; const o = (1 - a) ** 1.3 * (1 - k * 0.2); g.lineWidth = 3.4 * (1 - a) + 1; g.strokeStyle = `rgba(255,236,204,${0.7 * o})`; g.beginPath(); g.ellipse(px, py, R, R * 0.36, 0, Math.PI, TAU); g.stroke(); g.strokeStyle = `rgba(12,12,44,${0.6 * o})`; g.beginPath(); g.ellipse(px, py + 2.5, R, R * 0.36, 0, 0, Math.PI); g.stroke(); } }
    g.restore(); g.lineWidth = 3; g.strokeStyle = 'rgba(255,214,160,0.55)'; g.stroke(P);
    // titisan jatuh + mahkota kecil
    for (const [px, py, ph] of DROPS) { const a = (t * 2 + ph) % 1; if (a > 0.86) { const v = (a - 0.86) / 0.14, y = py - (1 - v) * 640; g.fillStyle = 'rgba(226,240,255,0.85)'; g.beginPath(); g.moveTo(px, y - 34); g.quadraticCurveTo(px + 6, y - 6, px, y); g.quadraticCurveTo(px - 6, y - 6, px, y - 34); g.fill(); } if (a < 0.16) { const v = a / 0.16; for (let i = 0; i < 7; i++) { const an = Math.PI * (1.12 + (i / 6) * 0.76), d = v * 62; g.fillStyle = `rgba(255,240,214,${0.9 * (1 - v)})`; g.beginPath(); g.arc(px + Math.cos(an) * d, py + Math.sin(an) * d * 1.05 + v * v * 46, 4.6 * (1 - v * 0.6), 0, TAU); g.fill(); } } }
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 1.5} height={H * 1.5} style={{width: W, height: H}} /></AbsoluteFill>;
};
