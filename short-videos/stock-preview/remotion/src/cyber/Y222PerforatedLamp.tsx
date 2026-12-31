import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lampu bertudung berlubang membocorkan cahaya data: bintik petak bergerak di dinding semasa tudung berputar. */
const R = mulberry32(222);
const LX = 560, LY = 470;
const ROWS = [[-0.62, 15], [-0.4, 18], [-0.2, 20], [0, 20], [0.2, 20], [0.4, 18]].map(([e, n], r) => Array.from({length: n}, (_, i) => ({e, a: (i / n + (r % 2) * 0.5 / n) * TAU, big: R() > 0.72 ? 1.7 : 1, on: R() > 0.16}))).flat().filter((q) => q.on);
const DUST = Array.from({length: 90}, () => ({x: 60 + R() * 1400, y: 60 + R() * 760, r: 1 + R() * 2.4, p: R(), k: 1 + Math.floor(R() * 2)}));

export const Y222PerforatedLamp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    const rad = (x: number, y: number, r: number, st: [number, string][]) => { const b = g.createRadialGradient(x, y, 0, x, y, r); st.forEach(([o, c]) => b.addColorStop(o, c)); return b; };
    g.fillStyle = rad(LX, LY, 1500, [[0, '#2f5a44'], [0.3, '#1d4034'], [0.65, '#0f2621'], [1, '#07130f']]); g.fillRect(0, 0, W, H);
    // jalur kertas dinding
    for (let i = 0; i < 24; i++) { g.fillStyle = i % 2 ? 'rgba(255,240,190,0.014)' : 'rgba(0,0,0,0.05)'; g.fillRect(i * 80, 0, 80, 850); }
    const rot = (TAU / 1) * t, fl = 1 + 0.03 * Math.sin(TAU * 7 * t);
    // bintik cahaya: unjuran lubang ke dinding belakang
    for (const h of ROWS) {
      const a = h.a + rot, s = Math.sin(a), c = Math.cos(a); // c>0 = menghala dinding
      if (c < 0.1) continue;
      const k = 300 / c, x = LX + s * k, y = LY + (h.e * 0.95 * 300) / c;
      if (x < -160 || x > W + 160 || y < -160 || y > 850) continue;
      const w = (17 * h.big) / c, wh = 17 * h.big / Math.sqrt(c), o = Math.min(1, (c - 0.1) * 3.2) * (0.35 + 0.65 * c) * fl;
      const m = g.createRadialGradient(x, y, 0, x, y, w * 2.6); m.addColorStop(0, `rgba(255,214,110,${0.34 * o})`); m.addColorStop(1, 'rgba(255,190,80,0)'); g.fillStyle = m; g.fillRect(x - w * 2.6, y - w * 2.6, w * 5.2, w * 5.2);
      g.save(); g.translate(x, y); g.transform(1, (h.e * s) * 0.5, 0, 1, 0, 0); g.fillStyle = `rgba(255,226,140,${0.62 * o})`; g.beginPath(); g.roundRect(-w, -wh, w * 2, wh * 2, 5); g.fill(); g.fillStyle = `rgba(255,248,215,${0.6 * o})`; g.beginPath(); g.roundRect(-w * 0.72, -wh * 0.72, w * 1.44, wh * 1.44, 4); g.fill(); g.restore();
    }
    // meja
    const tb = g.createLinearGradient(0, 850, 0, H); tb.addColorStop(0, '#6b4426'); tb.addColorStop(0.12, '#3e2616'); tb.addColorStop(1, '#130b07'); g.fillStyle = tb; g.fillRect(0, 850, W, 230);
    g.fillStyle = 'rgba(255,205,120,0.35)'; g.fillRect(0, 850, W, 4);
    g.save(); g.translate(LX, 935); g.scale(1, 0.13); g.fillStyle = rad(0, 0, 760, [[0, 'rgba(255,200,100,0.6)'], [1, 'rgba(255,200,100,0)']]); g.fillRect(-800, -800, 1600, 1600); g.fillStyle = rad(0, 0, 200, [[0, 'rgba(0,0,0,0.85)'], [0.7, 'rgba(0,0,0,0.6)'], [1, 'rgba(0,0,0,0)']]); g.fillRect(-220, -220, 440, 440); g.restore();
    // tapak + tiang lampu
    const br = g.createLinearGradient(LX - 130, 0, LX + 130, 0); br.addColorStop(0, '#3a2208'); br.addColorStop(0.32, '#d99a3a'); br.addColorStop(0.45, '#ffe6a4'); br.addColorStop(0.7, '#8a5517'); br.addColorStop(1, '#2a1705');
    g.fillStyle = br; g.beginPath(); g.ellipse(LX, 926, 132, 22, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(LX - 128, 922); g.bezierCurveTo(LX - 90, 880, LX - 26, 890, LX - 19, 830); g.lineTo(LX - 15, 650); g.lineTo(LX + 15, 650); g.lineTo(LX + 19, 830); g.bezierCurveTo(LX + 26, 890, LX + 90, 880, LX + 128, 922); g.fill();
    for (const y of [700, 806]) { g.beginPath(); g.ellipse(LX, y, 27, 13, 0, 0, TAU); g.fill(); }
    // tudung: silinder mengecil, lubang di dinding hadapan bercahaya
    const hw = (e: number) => 215 + 62 * (e + 0.62) / 1.1, yy = (e: number) => LY + e * 270;
    g.fillStyle = '#ffedb0'; g.beginPath(); g.ellipse(LX, yy(-0.8), hw(-0.8), 26, 0, 0, TAU); g.fill();
    const sh = g.createLinearGradient(LX - 270, 0, LX + 270, 0); sh.addColorStop(0, '#0d2a22'); sh.addColorStop(0.3, '#2f7a5c'); sh.addColorStop(0.5, '#4a9c74'); sh.addColorStop(0.75, '#22604a'); sh.addColorStop(1, '#0a211b');
    g.fillStyle = sh; g.beginPath(); g.moveTo(LX - hw(-0.8), yy(-0.8)); g.lineTo(LX - hw(0.62), yy(0.62)); g.quadraticCurveTo(LX, yy(0.62) + 58, LX + hw(0.62), yy(0.62)); g.lineTo(LX + hw(-0.8), yy(-0.8)); g.quadraticCurveTo(LX, yy(-0.8) + 50, LX - hw(-0.8), yy(-0.8)); g.fill();
    for (const h of ROWS) {
      const a = h.a + rot, s = Math.sin(a), c = -Math.cos(a); if (c < 0.05) continue;
      const x = LX + s * hw(h.e), y = yy(h.e) + 26 * c, w = 12 * h.big * c, q = 12 * h.big;
      const m = g.createRadialGradient(x, y, 0, x, y, q * 3.2); m.addColorStop(0, `rgba(255,220,120,${0.55 * c * fl})`); m.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = m; g.fillRect(x - q * 3.2, y - q * 3.2, q * 6.4, q * 6.4);
      g.fillStyle = '#fff7d2'; g.beginPath(); g.roundRect(x - w, y - q, w * 2, q * 2, Math.min(4, w)); g.fill();
    }
    g.lineWidth = 9; g.strokeStyle = br; g.beginPath(); g.moveTo(LX - hw(0.62), yy(0.62)); g.quadraticCurveTo(LX, yy(0.62) + 58, LX + hw(0.62), yy(0.62)); g.stroke(); g.beginPath(); g.moveTo(LX - hw(-0.8), yy(-0.8)); g.quadraticCurveTo(LX, yy(-0.8) + 50, LX + hw(-0.8), yy(-0.8)); g.stroke();
    // halo atas dan bawah
    g.fillStyle = rad(LX, yy(-0.8), 330, [[0, `rgba(255,220,130,${0.42 * fl})`], [1, 'rgba(255,220,130,0)']]); g.fillRect(LX - 340, 0, 680, yy(-0.8) + 10);
    // folder kosong di meja
    g.save(); g.translate(980, 905); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(-110, 34, 330, 14); for (let i = 0; i < 4; i++) { g.fillStyle = ['#8a5a2a', '#c98d42', '#e9b864', '#b0713a'][i]; g.beginPath(); g.moveTo(-100 + i * 6, 36 - i * 14); g.lineTo(200 - i * 5, 36 - i * 14); g.lineTo(180 - i * 5, 22 - i * 14); g.lineTo(-84 + i * 6, 22 - i * 14); g.fill(); g.fillStyle = '#fff1cd'; g.fillRect(-82 + i * 6, 34 - i * 14, 270 - i * 11, 2.4); } g.restore();
    for (const d of DUST) { const o = 0.25 + 0.25 * Math.sin(TAU * (2 * t + d.p)); g.fillStyle = `rgba(255,232,170,${Math.max(0, o)})`; g.beginPath(); g.arc(d.x + 30 * Math.sin(TAU * (d.k * t + d.p)), d.y + 24 * Math.cos(TAU * (t + d.p * 2)), d.r, 0, TAU); g.fill(); }
    const v = g.createRadialGradient(LX + 160, 500, 500, LX + 260, 500, 1500); v.addColorStop(0, 'rgba(4,10,8,0)'); v.addColorStop(1, 'rgba(4,10,8,0.8)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#07130f'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
