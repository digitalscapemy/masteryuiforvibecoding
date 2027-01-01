import React from 'react';
import {TAU, useT} from '../lib';
import {clamp, Cv, lerp} from './P0601StartCorral';

const ST = 17;
// bentuk kasut pada koordinat tempatan; kembalikan keamatan 0..1 (1 = gelap) atau -1 luar
const UP = new Path2D('M300 690C292 600 296 520 316 440C330 388 384 372 430 396C470 418 486 470 540 480C600 490 640 452 690 410C730 378 790 372 826 408C900 484 1010 560 1150 590C1290 620 1400 640 1420 720L1416 748H306Z'), SO = new Path2D('M286 740H1432C1450 790 1420 838 1370 840H350C300 838 276 800 286 740Z'), TO = new Path2D('M690 410C640 360 560 340 520 380C490 410 500 450 540 480C600 490 640 452 690 410Z'), TG = new Path2D('M752 384L868 300L912 348L836 418Z');
/** Kasut lari daripada titik halftone, gelombang saiz bergerak; pop art. */
export const P0753HalftoneShoe: React.FC = () => <Cv draw={(c, t) => {
  c.fillStyle = '#ff4f9a'; c.fillRect(0, 0, 1920, 1080);
  const ca = Math.cos(0.42), sa = Math.sin(0.42), ox = 130, oy = 10 + 14 * Math.sin(TAU * t);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const hit = (x: number, y: number) => { const X = x - ox, Y = y - oy; if (c.isPointInPath(TG, X, Y)) return 0.35; if (c.isPointInPath(SO, X, Y)) return Y > 806 ? 0.95 : 0.16 + 0.1 * Math.sin(X / 40); if (c.isPointInPath(UP, X, Y)) { let v = lerp(0.34, 0.8, clamp((Y - 400) / 340)) - 0.22 * clamp((X - 900) / 500); const s = (X - 700) * 0.55 + Y * 0.9; if (X > 600 && X < 1010 && Y > 560 && Y < 720 && (Math.floor((X - 600) / 82) % 2 === 0) !== (Math.floor((Y - 560) / 82) % 2 === 0)) v = 0.06; if (X < 400 && Y > 560) v = 0.98; if (X > 1230) v = 0.95 - 0.3 * clamp((X - 1230) / 200); for (let k = 0; k < 4; k++) { const lx = 800 + k * 76, ly = 470 + k * 36; if (Math.abs((X - lx) * 0.5 + (Y - ly) * 0.9) < 13 && Math.abs(X - lx) < 82) v = 0.04; } void s; return v; } if (c.isPointInPath(TO, X, Y)) return 0.9; return -1; };
  const pts: [number, number, number][] = []; const M = Math.ceil(1400 / ST); for (let i = -M; i < M; i++) for (let j = -M; j < M; j++) { const x = 960 + (i * ca - j * sa) * ST, y = 540 + (i * sa + j * ca) * ST; if (x < -20 || x > 1940 || y < -20 || y > 1100) continue; pts.push([x, y, hit(x, y)]); } c.restore();
  const wv = (x: number, y: number) => 0.5 + 0.5 * Math.sin(TAU * ((x + y * 0.5) / 620 - 2 * t));
  // latar: gelombang titik pink muda + lantai
  c.fillStyle = '#ff8fc0'; c.beginPath(); pts.forEach(([x, y, v]) => { if (v >= 0) return; const d = Math.hypot(x - 980, (y - 560) * 1.2), r = ST * 0.56 * clamp(0.1 + 0.9 * (0.5 + 0.5 * Math.sin(TAU * (d / 420 - 2 * t))) * clamp(1.25 - d / 1100)); if (r > 1) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } }); c.fill();
  // alas putih kasut supaya jelas
  c.save(); c.translate(ox, oy); c.fillStyle = '#16121c'; c.save(); c.translate(-26, 26); c.fill(UP); c.fill(SO); c.fill(TO); c.fill(TG); c.restore(); c.fillStyle = '#fff4f8'; c.strokeStyle = '#fff4f8'; c.lineWidth = 12; [UP, SO, TO, TG].forEach((p) => { c.fill(p); c.stroke(p); }); c.restore();
  c.fillStyle = '#16121c'; c.beginPath(); pts.forEach(([x, y, v]) => { if (v < 0) return; const r = ST * 0.74 * Math.sqrt(clamp(v * (0.72 + 0.5 * wv(x, y)))); if (r > 0.8) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } }); c.fill();
  // tali
  c.strokeStyle = '#ff4f9a'; c.lineWidth = 15; c.lineCap = 'round'; for (let k = 0; k < 4; k++) { const x = ox + 800 + k * 76, y = oy + 470 + k * 36; c.beginPath(); c.moveTo(x - 62, y + 36); c.lineTo(x + 54, y - 30); c.stroke(); }
  // garis laju
  c.fillStyle = '#16121c'; for (let i = 0; i < 6; i++) { const u = (t * 3 + i * 0.37) % 1, l = 170 + (i % 3) * 90; c.globalAlpha = Math.sin(Math.PI * u); c.fillRect(330 - u * 420, 520 + i * 52, l, 13); } c.globalAlpha = 1;
}} />;
