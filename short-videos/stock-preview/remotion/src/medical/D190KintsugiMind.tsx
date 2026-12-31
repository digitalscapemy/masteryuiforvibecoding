import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kintsugi: otak seramik putih berkilat di atas latar hitam, retakan diisi emas dan kilau emas mengalir di sepanjang retak. */
const BR = 'M330 700C250 690 190 640 196 570C130 540 110 450 160 390C140 310 200 230 290 222C330 150 440 120 520 158C590 100 710 104 764 170C850 160 926 220 930 300C1000 346 1014 440 960 500C976 580 920 640 840 640C800 700 720 716 660 690C600 730 520 730 470 700C430 730 370 730 330 700Z';
const CK: number[][][] = [[[186, 330], [262, 352], [318, 318], [402, 372], [474, 352], [540, 412], [628, 396], [700, 452], [802, 436], [880, 488], [966, 470]], [[402, 372], [384, 452], [430, 530], [398, 612], [420, 716]], [[540, 412], [520, 300], [566, 236], [540, 150]], [[700, 452], [676, 548], [722, 618], [700, 704]], [[628, 396], [690, 310], [672, 230], [740, 158]], [[384, 452], [296, 486], [250, 560], [190, 566]], [[690, 310], [790, 292], [850, 226], [900, 214]], [[430, 530], [540, 560], [600, 640], [588, 716]], [[802, 436], [826, 540], [880, 590], [900, 628]]];
const jag = (P: number[][], sd: number) => { const r = mulberry32(sd), O: number[][] = [P[0]]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; for (let k = 1; k <= 5; k++) { const u = k / 5, j = k < 5 ? 1 : 0; O.push([a[0] + (b[0] - a[0]) * u + (r() - 0.5) * 17 * j, a[1] + (b[1] - a[1]) * u + (r() - 0.5) * 17 * j]); } } return O; };
const CJ = CK.map((c, i) => jag(c, 190 + i)), GY = ['M250 400C300 370 330 440 390 420C420 400 380 340 340 330', 'M300 260C360 240 400 290 470 270C500 250 480 210 450 200', 'M590 190C610 250 680 240 710 210', 'M760 220C780 270 850 270 870 330C880 380 840 390 800 370', 'M560 330C600 350 640 330 660 350', 'M460 440C490 480 560 460 600 500C630 540 600 580 560 590', 'M740 500C780 520 830 500 900 540', 'M240 520C280 540 320 520 350 560C370 600 340 640 300 640', 'M480 610C500 660 540 680 560 670', 'M640 590C650 640 690 640 690 590', 'M760 580C780 620 830 620 850 590', 'M720 380C760 400 800 380 830 400'];
export const D190KintsugiMind: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let q: CanvasGradient = g.createRadialGradient(1290, 480, 60, 1200, 540, 1250); q.addColorStop(0, '#3a322b'); q.addColorStop(0.45, '#1b1715'); q.addColorStop(1, '#080706'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    q = g.createLinearGradient(0, 880, 0, H); q.addColorStop(0, '#2b231d'); q.addColorStop(1, '#0d0b0a'); g.fillStyle = q; g.fillRect(0, 886, W, 194); g.fillStyle = 'rgba(230,180,90,0.3)'; g.fillRect(0, 885, W, 2);
    const P = new Path2D(BR), bob = 7 * Math.sin(TAU * t);
    g.save(); g.translate(1275, 905); g.scale(1, 0.1); q = g.createRadialGradient(0, 0, 40, 0, 0, 480); q.addColorStop(0, 'rgba(0,0,0,0.85)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(-500, -500, 1000, 1000); g.restore();
    // tapak kayu dan rod
    q = g.createLinearGradient(1100, 0, 1450, 0); q.addColorStop(0, '#1c1310'); q.addColorStop(0.4, '#6a4a34'); q.addColorStop(1, '#160e0b'); g.fillStyle = q; g.beginPath(); g.roundRect(1110, 862, 330, 42, 12); g.fill(); q = g.createLinearGradient(1264, 0, 1290, 0); q.addColorStop(0, '#6b4a16'); q.addColorStop(0.4, '#ffe39a'); q.addColorStop(1, '#7a5418'); g.fillStyle = q; g.fillRect(1266, 740, 20, 124);
    g.save(); g.translate(700, 78 + bob); g.scale(1.02, 1.02);
    q = g.createRadialGradient(400, 250, 30, 560, 430, 560); q.addColorStop(0, '#ffffff'); q.addColorStop(0.4, '#f3efe8'); q.addColorStop(0.75, '#c9c1b6'); q.addColorStop(1, '#7d756c'); g.fillStyle = q; g.fill(P); g.save(); g.clip(P);
    // girus timbul pada seramik: alur gelap + sorotan
    for (const d of GY) { const p = new Path2D(d); g.strokeStyle = 'rgba(120,108,96,0.35)'; g.lineWidth = 22; g.stroke(p); g.strokeStyle = 'rgba(96,84,74,0.45)'; g.lineWidth = 9; g.stroke(p); g.save(); g.translate(5, 9); g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 6; g.stroke(p); g.restore(); }
    q = g.createLinearGradient(0, 560, 0, 730); q.addColorStop(0, 'rgba(60,46,36,0)'); q.addColorStop(1, 'rgba(60,46,36,0.5)'); g.fillStyle = q; g.fillRect(100, 540, 940, 220);
    // kilau glasier menyapu
    const sx = -300 + t * 1700; q = g.createLinearGradient(sx, 0, sx + 260, 120); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.5, 'rgba(255,255,255,0.42)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(100, 80, 940, 680);
    // retak emas
    const tr = (c: number[][]) => { g.beginPath(); c.forEach((p) => g.lineTo(p[0], p[1])); }; CJ.forEach((c, i) => { const w = i ? 10 : 14; g.save(); g.translate(3, 5); tr(c); g.strokeStyle = 'rgba(70,46,10,0.55)'; g.lineWidth = w + 5; g.stroke(); g.restore(); tr(c); g.strokeStyle = '#a8741a'; g.lineWidth = w + 3; g.stroke(); tr(c); g.strokeStyle = '#e6ae3c'; g.lineWidth = w; g.stroke(); g.save(); g.translate(-1.5, -2.5); tr(c); g.strokeStyle = '#fff0b8'; g.lineWidth = w * 0.3; g.stroke(); g.restore(); const L = c.reduce((s, p, k) => (k ? s + Math.hypot(p[0] - c[k - 1][0], p[1] - c[k - 1][1]) : 0), 0), per = L / Math.max(1, Math.round(L / 420)); for (const [ww, o, d] of [[w + 14, 0.28, 90], [w + 2, 0.6, 60], [w * 0.6, 1, 34]]) { g.setLineDash([d, per - d]); g.lineDashOffset = -(2 * t) * per + d / 2 - i * 60; g.strokeStyle = `rgba(255,246,196,${o})`; g.lineWidth = ww; tr(c); g.stroke(); } g.setLineDash([]); });
    for (const [x, y] of [[402, 372], [540, 412], [700, 452], [628, 396], [384, 452], [690, 310], [430, 530], [802, 436]]) { q = g.createRadialGradient(x - 4, y - 5, 1, x, y, 15); q.addColorStop(0, '#fffbe0'); q.addColorStop(0.5, '#efbb48'); q.addColorStop(1, '#a8741a'); g.fillStyle = q; g.beginPath(); g.arc(x, y, 14, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(330, 250, 66, 17, -0.45, 0, TAU); g.fill(); g.beginPath(); g.ellipse(640, 150, 54, 10, -0.05, 0, TAU); g.fill(); g.restore(); g.strokeStyle = 'rgba(255,240,216,0.55)'; g.lineWidth = 2.5; g.stroke(P); g.restore();
    // debu emas naik
    for (let i = 0; i < 60; i++) { const u = (i * 0.618 + t * (1 + (i % 2))) % 1, x = 760 + ((i * 173) % 1080) + 26 * Math.sin(TAU * (t + i * 0.21)), y = 900 - u * 860, s = Math.max(0, Math.sin(TAU * (3 * t + i * 0.37))); g.fillStyle = `rgba(255,212,110,${Math.sin(Math.PI * u) * (0.3 + 0.7 * s)})`; g.beginPath(); g.arc(x, y, 1.6 + (i % 4) * 1.1, 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#1b1715'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
