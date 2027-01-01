import React from 'react';
import {TAU, useT} from '../lib';
import {Cv, fr, mix, seq} from './P0601StartCorral';

// susunan gulungan dalam bentuk kasut (pek bulatan rakus, sekali sahaja)
const BODY = 'M330 700C312 600 318 520 340 436C352 386 404 372 446 398C486 424 500 470 556 478C620 486 656 450 704 410C744 380 800 376 834 412C906 486 1014 562 1152 592C1290 622 1396 644 1416 722L1412 742H334Z';
const CO = ['#ff5f6d', '#ff914d', '#ffc93c', '#7ccf5f', '#2fb5a8', '#3f8fe0', '#7a6ff0', '#e06fc0'];
type D = [number, number, number];
/** Kasut larian daripada gulungan kertas quilling; setiap gulungan berputar. */
export const P0769QuilledRunnerShoe: React.FC = () => {
  const pk = React.useMemo(() => { const c = document.createElement('canvas').getContext('2d')!, p = new Path2D(BODY), o: D[] = []; let s = 12345; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647); const inn = (x: number, y: number, r: number) => seq(12, (i) => c.isPointInPath(p, x + Math.cos((i / 12) * TAU) * r, y + Math.sin((i / 12) * TAU) * r)).every(Boolean); for (const R of [62, 48, 36, 26, 18, 12]) for (let k = 0; k < 2600; k++) { const x = 310 + rnd() * 1120, y = 370 + rnd() * 380; if (inn(x, y, R) && o.every(([a, b, q]) => Math.hypot(a - x, b - y) > q + R + 1)) o.push([x, y, R]); } return o; }, []);
  return <Cv draw={(c, t) => {
    const g = c.createLinearGradient(0, 0, 1920, 1080); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e9edf3'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); const ox = 90, oy = 40 + 7 * Math.sin(TAU * t);
    // gulungan: lingkaran Archimedes dengan bayang
    const coil = (x: number, y: number, R: number, a: number, col: string, tear = false) => { c.save(); c.translate(x, y); c.fillStyle = mix(col, '#ffffff', 0.72); c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); c.rotate(a); const n = Math.max(2, R / 7.5); const path = (dx: number, dy: number) => { c.beginPath(); for (let i = 0; i <= n * 20; i++) { const u = i / (n * 20), q = u * n * TAU, d = R * (0.1 + 0.9 * u); const X = Math.cos(q) * d + dx, Y = Math.sin(q) * d + dy; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); } }; const sa = Math.sin(-a), ca = Math.cos(-a), sx = 2.6 * ca - 3.6 * sa, sy = 2.6 * sa + 3.6 * ca; c.lineWidth = 4; c.strokeStyle = 'rgba(40,40,70,.25)'; path(sx, sy); c.stroke(); c.strokeStyle = mix(col, '#1a1a3a', 0.18); c.lineWidth = 4.4; path(0, 0); c.stroke(); c.strokeStyle = mix(col, '#ffffff', 0.25); c.lineWidth = 2.2; path(-sx * 0.25, -sy * 0.25); c.stroke(); void tear; c.restore(); c.strokeStyle = mix(col, '#1a1a3a', 0.1); c.lineWidth = 4.5; c.beginPath(); c.arc(x, y, R, 0, TAU); c.stroke(); };
    // bayang lantai
    const sh = c.createRadialGradient(960, 950, 20, 960, 950, 640); sh.addColorStop(0, 'rgba(60,70,110,.35)'); sh.addColorStop(1, 'rgba(60,70,110,0)'); c.save(); c.translate(0, 950); c.scale(1, 0.1); c.translate(0, -950); c.fillStyle = sh; c.fillRect(200, 300, 1500, 1300); c.restore();
    c.save(); c.translate(ox, oy); const P = new Path2D(BODY); c.save(); c.translate(12, 18); c.fillStyle = 'rgba(60,70,110,.2)'; c.fill(P); c.restore(); c.fillStyle = '#fffdf8'; c.fill(P);
    pk.forEach(([x, y, R], i) => coil(x, y, R, (i % 2 ? 1 : -1) * TAU * t * (R > 30 ? 1 : 2) + i, CO[Math.floor(((x - 310) / 1120) * 7.99 + (i % 3) * 0.6) % 8]));
    // jalur kertas di tepi: garis luar berlapis
    [['#3f4f8f', 13], ['#ffffff', 6]].forEach(([q, w]) => { c.strokeStyle = q as string; c.lineWidth = w as number; c.lineJoin = 'round'; c.stroke(P); });
    // tapak: barisan gulungan + jalur
    c.fillStyle = 'rgba(60,70,110,.2)'; c.beginPath(); c.roundRect(308, 768, 1140, 100, 48); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(298, 752, 1140, 100, 48); c.fill(); seq(13, (i) => { coil(350 + i * 86, 802, 38, -TAU * t * 2 + i, CO[(i * 3) % 8]); return 0; }); c.strokeStyle = '#3f4f8f'; c.lineWidth = 11; c.beginPath(); c.roundRect(298, 752, 1140, 100, 48); c.stroke(); c.strokeStyle = '#8fa5e0'; c.lineWidth = 4; c.stroke();
    // tali kertas: gelung
    seq(5, (i) => { const x = 812 + i * 74, y = 436 + i * 42; c.strokeStyle = 'rgba(40,40,70,.3)'; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 62 + 3, y + 52 + 6); c.quadraticCurveTo(x - 10, y - 26, x + 52 + 3, y - 30 + 6); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 15; c.beginPath(); c.moveTo(x - 62, y + 52); c.quadraticCurveTo(x - 10, y - 32, x + 52, y - 30); c.stroke(); c.strokeStyle = CO[i]; c.lineWidth = 7; c.stroke(); return 0; }); c.restore();
    // gulungan terapung & jalur laju di belakang
    seq(7, (i) => { const u = fr(t + i / 7), x = 380 - u * 420, y = 500 + i * 48 + 24 * Math.sin(TAU * (u + i * 0.2)), R = 14 + (i % 3) * 7; c.globalAlpha = Math.min(1, u * 5, (1 - u) * 4); coil(x, y, R * 1.15, -TAU * u * 3, CO[i]); c.globalAlpha = 1; return 0; });
  }} />;
};
