import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Permukaan daun bawah mikroskop: sel epidermis berliku, stomata membuka dan menutup, gas keluar masuk. */
const CX = 1190, CY = 540, RL = 500;
type C = {x: number; y: number; st: boolean; ph: number; rot: number};
const CELLS: C[] = (() => {
  const r = mulberry32(358), o: C[] = [], st = [[1130, 480, 0.35], [860, 250, 1.2], [1490, 330, 2.1], [1430, 760, 0.2], [930, 800, 2.6], [1200, 120, 1.7], [1210, 1010, 0.9]];
  for (const [x, y, rot] of st) o.push({x, y, st: true, ph: r(), rot});
  let n = 0;
  while (n < 4000 && o.length < 190) { n++; const x = CX - 560 + r() * 1120, y = CY - 560 + r() * 1120; if (o.every((q) => Math.hypot((q.x - x), (q.y - y)) > (q.st ? 122 : 66))) o.push({x, y, st: false, ph: r(), rot: r() * TAU}); }
  return o;
})();
// poligon sempadan sel dikira sekali: cari jarak tengah ke jiran pada setiap arah, kemudian tambah liku
const OUT = CELLS.map((c, i) => {
  if (c.st) return [];
  const pts: [number, number][] = [];
  for (let k = 0; k < 64; k++) {
    const a = (k / 64) * TAU, dx = Math.cos(a), dy = Math.sin(a); let m = 95;
    CELLS.forEach((q, j) => { if (j === i) return; const ex = q.x - c.x, ey = q.y - c.y, d2 = ex * ex + ey * ey, dt = dx * ex + dy * ey; if (dt > 0 && d2 < 48000) { const w = q.st ? 0.38 : 0.5; m = Math.min(m, (d2 * w) / dt); } });
    m -= 3.2; const px = c.x + dx * m, py = c.y + dy * m;
    pts.push([px + Math.sin(py / 9.5) * 6.5, py + Math.sin(px / 9.5) * 6.5]);
  }
  return pts;
});
const CHL = CELLS.map((_, i) => { const r = mulberry32(900 + i); return Array.from({length: 11}, () => ({a: r() * TAU, d: 0.15 + r() * 0.55, r: 3 + r() * 3.4, p: r()})); });

export const F358StomataLens: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0);
    const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#f0f6d8'); bg.addColorStop(1, '#c3da96'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { c.strokeStyle = `rgba(120,160,70,${0.1 - i * 0.008})`; c.lineWidth = 2; c.beginPath(); c.arc(CX, CY, RL + 60 + i * 58, 0, TAU); c.stroke(); }
    const sh = c.createRadialGradient(CX + 14, CY + 26, RL - 10, CX + 14, CY + 26, RL + 90); sh.addColorStop(0, 'rgba(50,80,20,0.55)'); sh.addColorStop(1, 'rgba(50,80,20,0)'); c.fillStyle = sh; c.fillRect(0, 0, W, H);
    c.save(); c.beginPath(); c.arc(CX, CY, RL, 0, TAU); c.clip();
    c.fillStyle = '#e9f7a8'; c.fillRect(CX - RL, CY - RL, RL * 2, RL * 2);
    c.translate(CX, CY); c.scale(1.04, 1.04); c.translate(-CX + wave(t, 1) * 7, -CY + wave(t, 1, 0.25) * 7);
    CELLS.forEach((q, i) => {
      if (q.st) return;
      const g = c.createRadialGradient(q.x - 14, q.y - 16, 4, q.x, q.y, 74), l = 0.9 + 0.1 * wave(t, 1, q.ph); g.addColorStop(0, `rgb(${196 * l},${232 * l},${110 * l})`); g.addColorStop(0.7, `rgb(${134 * l},${196 * l},${70 * l})`); g.addColorStop(1, '#5c9a3c');
      c.fillStyle = g; c.beginPath(); const p = OUT[i]; p.forEach(([x, y], k) => { const n = p[(k + 1) % 64]; const mx = (x + n[0]) / 2, my = (y + n[1]) / 2; k ? c.quadraticCurveTo(x, y, mx, my) : c.moveTo(mx, my); }); c.quadraticCurveTo(p[0][0], p[0][1], (p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2); c.fill();
      c.strokeStyle = 'rgba(246,255,205,0.75)'; c.lineWidth = 2; c.stroke();
      CHL[i].slice(0, 6).forEach((h) => { const a = h.a + wave(t, 1, h.p) * 0.35, d = h.d * 44; c.fillStyle = 'rgba(48,120,46,0.62)'; c.beginPath(); c.arc(q.x + Math.cos(a) * d, q.y + Math.sin(a) * d, h.r, 0, TAU); c.fill(); });
    });
    CELLS.forEach((q, i) => {
      if (!q.st) return;
      const o = 0.5 - 0.5 * Math.cos(TAU * (t + q.ph * 0.35)), big = i === 0 ? 1.32 : 1, w = (5 + o * 25) * big, L = 82 * big, B = (34 + o * 6) * big;
      c.save(); c.translate(q.x, q.y); c.rotate(q.rot);
      const hl = c.createRadialGradient(0, 0, 20, 0, 0, 130 * big); hl.addColorStop(0, 'rgba(230,255,150,0.7)'); hl.addColorStop(1, 'rgba(230,255,150,0)'); c.fillStyle = hl; c.fillRect(-150, -150, 300, 300);
      c.fillStyle = '#12380f'; c.beginPath(); c.ellipse(0, 0, L * 0.72, w, 0, 0, TAU); c.fill();
      const dg = c.createRadialGradient(0, 0, 2, 0, 0, L * 0.6); dg.addColorStop(0, `rgba(210,255,120,${0.2 + 0.4 * o})`); dg.addColorStop(1, 'rgba(20,60,20,0)'); c.fillStyle = dg; c.beginPath(); c.ellipse(0, 0, L * 0.7, w * 0.9, 0, 0, TAU); c.fill();
      for (const d of [-1, 1]) {
        c.beginPath(); c.moveTo(-L, 0); c.bezierCurveTo(-L * 1.02, d * (B + w) * 1.25, L * 1.02, d * (B + w) * 1.25, L, 0); c.bezierCurveTo(L * 0.6, d * w * 1.32, -L * 0.6, d * w * 1.32, -L, 0); c.closePath();
        const g = c.createLinearGradient(0, d * w, 0, d * (w + B)); g.addColorStop(0, '#d8f58a'); g.addColorStop(0.35, '#7cc748'); g.addColorStop(1, '#2f7a34'); c.fillStyle = g; c.fill(); c.strokeStyle = '#f3ffc4'; c.lineWidth = 3.4; c.stroke();
        for (let k = 0; k < 9; k++) { const u = (k - 4) / 5, x = u * L * 0.86 + wave(t, 1, k * 0.13) * 3, y = d * (w * (1 - u * u) + B * 0.46 * (1 - u * u * 0.7)) + ((k * 7) % 5) - 2; const s = c.createRadialGradient(x - 2, y - 3, 1, x, y, 9 * big); s.addColorStop(0, '#a6e86a'); s.addColorStop(1, '#1f6a30'); c.fillStyle = s; c.beginPath(); c.arc(x, y, 8.4 * big, 0, TAU); c.fill(); }
      }
      c.restore();
      // gas: biru masuk, putih keluar
      for (let k = 0; k < 14; k++) { const inn = k % 2 === 0, u = (t * 2 + k / 14 + q.ph) % 1, a = k * 2.4 + q.rot, d = (inn ? 1 - u : u) * 150 * big, op = Math.sin(Math.PI * u) * o; const x = q.x + Math.cos(a + d * 0.004) * d, y = q.y + Math.sin(a + d * 0.004) * d; c.fillStyle = inn ? `rgba(40,130,190,${op})` : `rgba(255,255,255,${op})`; c.beginPath(); c.arc(x, y, inn ? 6.5 : 7.5, 0, TAU); c.fill(); if (inn) { c.beginPath(); c.arc(x + 8, y + 3, 4.6, 0, TAU); c.arc(x - 8, y - 3, 4.6, 0, TAU); c.fill(); } }
    });
    c.restore();
    const v = c.createRadialGradient(CX - 60, CY - 80, RL * 0.55, CX, CY, RL); v.addColorStop(0, 'rgba(20,50,10,0)'); v.addColorStop(0.85, 'rgba(20,50,10,0.18)'); v.addColorStop(1, 'rgba(20,50,10,0.62)'); c.fillStyle = v; c.beginPath(); c.arc(CX, CY, RL, 0, TAU); c.fill();
    c.lineWidth = 26; const rg = c.createLinearGradient(CX - RL, CY - RL, CX + RL, CY + RL); rg.addColorStop(0, '#fdfff4'); rg.addColorStop(0.5, '#9db57a'); rg.addColorStop(1, '#4e6b36'); c.strokeStyle = rg; c.beginPath(); c.arc(CX, CY, RL + 10, 0, TAU); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.arc(CX, CY, RL - 34, 3.5, 4.35); c.stroke(); c.beginPath(); c.arc(CX, CY, RL - 34, 4.45, 4.55); c.stroke();
    for (const a of [0, 1, 2, 3]) { c.save(); c.translate(CX, CY); c.rotate((a * TAU) / 4); c.fillStyle = '#5b7a40'; c.fillRect(RL + 34, -4, 42, 8); c.restore(); }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
