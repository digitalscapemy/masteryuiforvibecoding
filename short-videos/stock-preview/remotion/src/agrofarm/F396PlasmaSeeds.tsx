import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rawatan plasma sejuk: arka elektrik ungu menari antara elektrod atas dan benih yang bergerak di atas pinggan seramik. */
const r0 = mulberry32(396);
const N = 9, GAP = 230, YS = 742; // benih, jarak
const NOI = Array.from({length: 60}, () => ({k: 5 + Math.floor(r0() * 22), p: r0(), q: r0()}));
const n1 = (t: number, i: number, u: number) => { let v = 0; for (let j = 0; j < 4; j++) { const o = NOI[(i * 7 + j * 11) % 60]; v += Math.sin(TAU * (o.k * t + o.p + u * (0.9 + j * 1.5 + o.q))) / (1 + j * 0.8); } return v; };

export const F396PlasmaSeeds: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over'; c.lineCap = 'round'; c.lineJoin = 'round';
    const bg = c.createRadialGradient(960, 620, 80, 960, 600, 1200); bg.addColorStop(0, '#3a1a78'); bg.addColorStop(0.4, '#190b40'); bg.addColorStop(1, '#05030f'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    // elektrod atas: palang logam dengan jarum
    const metal = (y0: number, y1: number) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#2a2545'); g.addColorStop(0.35, '#a7a2cc'); g.addColorStop(0.55, '#57507e'); g.addColorStop(1, '#1a1530'); return g; };
    c.fillStyle = metal(250, 330); c.fillRect(0, 250, W, 80); c.fillStyle = 'rgba(210,190,255,0.7)'; c.fillRect(0, 327, W, 3);
    for (let i = 0; i < 11; i++) { const x = 60 + i * 180; c.fillStyle = '#15112a'; c.beginPath(); c.arc(x + 90, 290, 12, 0, TAU); c.fill(); c.strokeStyle = '#8d86b8'; c.lineWidth = 3; c.stroke(); const g = c.createLinearGradient(x - 16, 0, x + 16, 0); g.addColorStop(0, '#5a5384'); g.addColorStop(0.4, '#efeaff'); g.addColorStop(1, '#322b55'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 17, 330); c.lineTo(x - 13, 376); c.lineTo(x, 428); c.lineTo(x + 13, 376); c.lineTo(x + 17, 330); c.fill(); }
    // pinggan bawah
    const pl = c.createLinearGradient(0, 800, 0, H); pl.addColorStop(0, '#7a6bb8'); pl.addColorStop(0.08, '#3a2f6b'); pl.addColorStop(1, '#0c081f'); c.fillStyle = pl; c.fillRect(0, 806, W, H - 806); c.fillStyle = 'rgba(214,190,255,0.8)'; c.fillRect(0, 804, W, 4);
    const adv = t * GAP * 2, seeds = Array.from({length: N + 3}, (_, i) => ({i, x: (i - 1) * GAP + (adv % GAP) - 40, id: i - Math.floor(adv / GAP)}));
    for (let i = 0; i < 34; i++) { const x = ((i * 60 + adv) % (W + 120)) - 60; c.fillStyle = 'rgba(180,160,240,0.18)'; c.fillRect(x, 826, 26, 7); }
    // benih
    const E = seeds.map((s) => { const e = Array.from({length: 11}, (_, k) => 60 + k * 180).map((nx) => Math.max(0, 1 - Math.abs(nx - s.x) / 130)).reduce((a, b) => Math.max(a, b), 0); return {...s, e}; });
    for (const s of E) {
      const jy = Math.sin(TAU * t * 30 + s.i) * 2.2 * s.e, R = 84, ry = 60, tilt = 0; c.save(); c.translate(s.x, YS + jy); c.rotate(tilt);
      const sh = c.createRadialGradient(0, 62, 4, 0, 62, 110); sh.addColorStop(0, 'rgba(4,2,14,0.8)'); sh.addColorStop(1, 'rgba(4,2,14,0)'); c.save(); c.scale(1, 0.24); c.translate(0, 206); c.fillStyle = sh; c.fillRect(-120, -60, 240, 240); c.restore();
      const g = c.createRadialGradient(-22, -30, 6, 0, 0, 98); g.addColorStop(0, `rgb(${255},${214 + s.e * 30},${150 + s.e * 90})`); g.addColorStop(0.45, '#e0b060'); g.addColorStop(1, '#6b3a34'); c.fillStyle = g; c.beginPath(); c.moveTo(-R, 6); c.bezierCurveTo(-R, -ry * 1.1, -10, -ry * 1.28, R * 0.62, -ry * 0.72); c.bezierCurveTo(R * 1.16, -ry * 0.3, R * 1.12, ry * 0.7, R * 0.5, ry * 0.92); c.bezierCurveTo(-10, ry * 1.16, -R, ry * 0.95, -R, 6); c.fill();
      c.save(); c.clip(); c.fillStyle = 'rgba(66,28,34,0.75)'; c.beginPath(); c.ellipse(-46, 14, 8, 17, 0.35, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,236,206,0.55)'; c.beginPath(); c.ellipse(-46, 14, 2.6, 10, 0.35, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,0.28)'; c.beginPath(); c.ellipse(-6, -34, 44, 12, -0.1, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,226,180,0.16)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-R, 6); c.bezierCurveTo(-30, -14, 30, -16, R, 2); c.stroke();
      const rim = c.createLinearGradient(0, -72, 0, 0); rim.addColorStop(0, `rgba(196,140,255,${0.35 + s.e * 0.65})`); rim.addColorStop(1, 'rgba(160,90,255,0)'); c.fillStyle = rim; c.fillRect(-100, -80, 200, 90); c.restore();
      // akar kecil muncul pada benih yang dah melalui banyak jarum (kanan)
      const m = Math.max(0, Math.min(1, (s.x - 700) / 1000)); if (m > 0.02) { c.strokeStyle = '#e9ffd6'; c.lineWidth = 11 * Math.min(1, m * 3); c.beginPath(); c.moveTo(R * 0.86, 12); c.bezierCurveTo(R * 0.9 + 34 * m, 10, R * 0.94 + 46 * m, 30, R * 0.94 + 40 * m, 24 + 38 * m); c.stroke(); }
      c.restore();
    }
    c.globalCompositeOperation = 'lighter';
    const bolt = (x0: number, y0: number, x1: number, y1: number, id: number, amp: number, o: number) => {
      const P: [number, number][] = []; for (let k = 0; k <= 34; k++) { const u = k / 34, e = Math.sin(Math.PI * u) ** 0.7; P.push([x0 + (x1 - x0) * u + n1(t, id, u) * amp * e, y0 + (y1 - y0) * u + n1(t, id + 3, u + 0.4) * amp * 0.32 * e]); }
      for (const [w, col] of [[26, `rgba(120,50,255,${0.1 * o})`], [11, `rgba(160,90,255,${0.3 * o})`], [4.5, `rgba(214,170,255,${0.85 * o})`], [2, `rgba(255,250,255,${o})`]] as const) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); P.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); }
      return P;
    };
    for (let j = 0; j < 11; j++) {
      const nx = 60 + j * 180; let best = E[0], bd = 1e9; for (const s of E) { const d = Math.abs(s.x - nx); if (d < bd) { bd = d; best = s; } } const near = Math.max(0, 1 - bd / 112), fl = 0.62 + 0.38 * Math.sin(TAU * (t * 23 + j * 0.37)) * Math.sin(TAU * (t * 31 + j * 0.11));
      const g = c.createRadialGradient(nx, 430, 0, nx, 430, 90); g.addColorStop(0, `rgba(230,200,255,${0.5 + 0.4 * near})`); g.addColorStop(1, 'rgba(140,70,255,0)'); c.fillStyle = g; c.fillRect(nx - 90, 340, 180, 180);
      if (near > 0.02) for (let k = 0; k < 3; k++) { const tx = best.x + (k - 1) * 44, P = bolt(nx, 428, tx, YS - 66 + Math.abs(k - 1) * 12, j * 5 + k * 9, 26 + k * 7, near ** 0.5 * fl * (k === 1 ? 1 : 0.62)); const q = P[14 + k * 3]; bolt(q[0], q[1], q[0] + (k - 1.2) * 74, q[1] + 96, j * 3 + k + 20, 12, near * fl * 0.42); const h = c.createRadialGradient(tx, YS - 64, 0, tx, YS - 64, 74); h.addColorStop(0, `rgba(240,215,255,${0.6 * near * fl})`); h.addColorStop(1, 'rgba(140,60,255,0)'); c.fillStyle = h; c.fillRect(tx - 74, YS - 138, 148, 148); }
    }
    // kabus plasma
    const mist = c.createLinearGradient(0, 440, 0, 810); mist.addColorStop(0, 'rgba(120,60,255,0)'); mist.addColorStop(0.7, `rgba(140,80,255,${0.17 + 0.04 * wave(t, 4)})`); mist.addColorStop(1, 'rgba(120,60,255,0.05)'); c.fillStyle = mist; c.fillRect(0, 440, W, 370);
    for (let i = 0; i < 60; i++) { const u = (t * (2 + (i % 3)) + i * 0.137) % 1, x = (i * 311) % W, y = 790 - u * 420; c.fillStyle = `rgba(226,196,255,${Math.sin(Math.PI * u) * 0.8})`; c.beginPath(); c.arc(x + 16 * wave(t, 3, i * 0.13), y, 1.6 + (i % 4), 0, TAU); c.fill(); }
    c.globalCompositeOperation = 'source-over';
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
