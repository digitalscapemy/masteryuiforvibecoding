import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tepat dari atas: kawanan rover kecil beratur pada lingkaran tertutup di padang pasir; tunas tumbuh di belakang setiap satu. */
type Ring = {n: number; f: (u: number) => [number, number]; dir: number; len: number; adv: number; tab: [number, number][]};
const RINGS: Ring[] = Array.from({length: 6}, (_, k) => {
  const s = 1 - k * 0.148, f0 = (u: number): [number, number] => { const a = u * TAU, c = Math.cos(a), d = Math.sin(a), e = 0.72; const w = 1 + 0.07 * Math.sin(a * 3 + 0.6) + 0.04 * Math.sin(a * 5 + k * 0.1); return [1130 + Math.sign(c) * Math.abs(c) ** e * 690 * s * w, 540 + Math.sign(d) * Math.abs(d) ** e * 455 * s * w]; };
  // parameter panjang lengkok supaya laju sekata
  const M = 1200, P = Array.from({length: M + 1}, (_, i) => f0(i / M)), L = [0]; for (let i = 1; i <= M; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const len = L[M], tab: [number, number][] = []; let j = 1; for (let i = 0; i <= 900; i++) { const q = (i / 900) * len; while (j < M && L[j] < q) j++; const f = (q - L[j - 1]) / (L[j] - L[j - 1] || 1); tab.push([P[j - 1][0] + (P[j][0] - P[j - 1][0]) * f, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * f]); }
  const f = (u: number): [number, number] => { const q = (((u % 1) + 1) % 1) * 900, i = Math.floor(q), g = q - i, a = tab[i], b = tab[Math.min(900, i + 1)]; return [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g]; };
  return {n: Math.max(3, Math.round(len / 300)), f, dir: k % 2 ? -1 : 1, len, adv: 2, tab};
});
const r0 = mulberry32(394), GR = Array.from({length: 2600}, () => [r0() * W, r0() * H, 0.7 + r0() * 1.6, r0()]);

export const F394SwarmRovers: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round';
    const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#fae6bd'); bg.addColorStop(0.5, '#f1d29b'); bg.addColorStop(1, '#dcae70'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    // riak pasir
    for (let j = -4; j < 44; j++) { const y0 = j * 27; for (const [o, col, w] of [[0, 'rgba(190,130,70,0.2)', 5], [-4, 'rgba(255,248,226,0.4)', 3]] as const) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let x = -20; x <= W + 20; x += 20) { const y = y0 + o + x * 0.06 + 15 * Math.sin(x / 170 + j * 0.42) + 7 * Math.sin(x / 71 - j * 0.6); x < 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } }
    for (const [x, y, s, p] of GR) { c.fillStyle = p > 0.5 ? 'rgba(110,66,30,0.35)' : 'rgba(255,244,214,0.5)'; c.fillRect(x, y, s, s); }
    for (const R of RINGS) {
      // alur: dua jejak tayar
      c.strokeStyle = 'rgba(120,72,34,0.32)'; c.lineWidth = 46; c.beginPath(); R.tab.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.stroke(); c.strokeStyle = 'rgba(104,60,28,0.4)'; c.lineWidth = 3; c.stroke();
      const head = (t * R.adv) / R.n; // maju dua jarak rover setiap loop
      const m = Math.round(R.len / 27);
      for (let i = 0; i < m; i++) { const u = i / m, [x, y] = R.f(u); let d = R.dir > 0 ? head - u : u + head; d = (((d * R.n) % 1) + 1) % 1; // 0 = baru dilalui
        const g = Math.min(1, d / 0.3) * Math.min(1, (1 - d) / 0.14); if (g <= 0.02) continue; const s = 13.5 * g * (1 + 0.06 * wave(t, 3, i * 0.13)), a0 = i * 1.3;
        c.fillStyle = 'rgba(80,44,18,0.35)'; c.beginPath(); c.ellipse(x + 5, y + 6, s, s * 0.9, 0, 0, TAU); c.fill();
        for (let k = 0; k < 5; k++) { const a = a0 + (k / 5) * TAU, ex = x + Math.cos(a) * s * 0.62, ey = y + Math.sin(a) * s * 0.62; c.fillStyle = k % 2 ? '#5fae2e' : '#8ed13f'; c.beginPath(); c.ellipse(ex, ey, s * 0.6, s * 0.34, a, 0, TAU); c.fill(); } c.fillStyle = '#e4ff8a'; c.beginPath(); c.arc(x, y, s * 0.2, 0, TAU); c.fill(); }
      for (let k = 0; k < R.n; k++) {
        const u = R.dir * (k / R.n + head), [x, y] = R.f(u), [x2, y2] = R.f(u + R.dir * 0.004), an = Math.atan2(y2 - y, x2 - x);
        c.save(); c.translate(x, y); c.rotate(an); c.fillStyle = 'rgba(70,38,14,0.42)'; c.save(); c.rotate(-an); c.translate(13, 17); c.rotate(an); c.beginPath(); c.roundRect(-42, -31, 84, 62, 14); c.fill(); c.restore();
        // suluh hadapan
        const lg = c.createRadialGradient(40, 0, 4, 60, 0, 90); lg.addColorStop(0, 'rgba(255,255,220,0.6)'); lg.addColorStop(1, 'rgba(255,255,220,0)'); c.fillStyle = lg; c.beginPath(); c.moveTo(36, -14); c.lineTo(150, -52); c.lineTo(150, 52); c.lineTo(36, 14); c.fill();
        for (const wx of [-26, 0, 26]) for (const wy of [-31, 31]) { c.fillStyle = '#15181c'; c.beginPath(); c.roundRect(wx - 11, wy - 7, 22, 14, 4); c.fill(); c.strokeStyle = '#4d565e'; c.lineWidth = 2.4; for (let q = 0; q < 3; q++) { const o = ((q / 3 + t * 40 * 1) % 1) * 20 - 10; c.beginPath(); c.moveTo(wx - o, wy - 6); c.lineTo(wx - o, wy + 6); c.stroke(); } }
        c.fillStyle = '#23282e'; c.beginPath(); c.roundRect(-40, -25, 80, 50, 13); c.fill(); c.fillStyle = '#c9f03c'; c.beginPath(); c.roundRect(-35, -20, 70, 40, 9); c.fill(); c.fillStyle = '#23282e'; c.beginPath(); c.roundRect(-28, -14, 36, 28, 4); c.fill(); c.strokeStyle = '#5fa4d6'; c.lineWidth = 1.6; c.beginPath(); for (const q of [-19, -10, -1]) { c.moveTo(q, -13); c.lineTo(q, 13); } c.moveTo(-27, 0); c.lineTo(7, 0); c.stroke();
        c.fillStyle = '#ffffff'; c.beginPath(); c.arc(22, 0, 8.5, 0, TAU); c.fill(); c.fillStyle = '#ff5a3c'; c.beginPath(); c.arc(22 + Math.cos(t * TAU * 10 + k) * 4, Math.sin(t * TAU * 10 + k) * 4, 3, 0, TAU); c.fill(); c.restore();
      }
    }
    const v = c.createRadialGradient(1130, 540, 500, 1000, 540, 1250); v.addColorStop(0, 'rgba(90,46,14,0)'); v.addColorStop(1, 'rgba(90,46,14,0.42)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
