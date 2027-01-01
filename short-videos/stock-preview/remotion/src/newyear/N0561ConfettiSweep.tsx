import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {along, cl, Cv, ez, fr, lerp, row} from './N0401Kit';

/** Lantai dewan hitam dari atas: ribuan konfeti menutup lantai; penyapu lebar melintas dua laluan menolak konfeti; 2028 tercat pada lantai terdedah; konfeti baru gugur menutup semula. */
const R = mulberry32(99), C = ['#ff4f8a', '#ffd23a', '#35d0ff', '#8aff8a', '#ffffff', '#b07aff', '#ff8a3a'], G = row('R', '2028', 960, 320, 250, 440, 120), PP = G.flatMap((g) => along(g.d, 70));
const near = (x: number, y: number) => { let b = 1e9; for (const p of PP) { const d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < b) b = d; } return Math.sqrt(b); };
const P = Array.from({length: 3000}, () => { const x = R() * 1960 - 20, y = R() * 1100 - 10; return {x, y, a: R() * TAU, c: C[Math.floor(R() * 7)], s: 9 + R() * 9, q: R(), e: R(), k: R() < 0.3, n: near(x, y)}; });
export const N0561ConfettiSweep: React.FC = () => {
  const t = fr(useT() + 0.56), BW = 340;
  // laluan: 1) y=300 kiri->kanan 0.06..0.24, 2) y=770 kanan->kiri 0.28..0.46
  const b1 = lerp(-260, 2260, ez(t, 0.06, 0.25) * 0.5 + cl((t - 0.06) / 0.19) * 0.5), b2 = lerp(2260, -260, ez(t, 0.28, 0.47) * 0.5 + cl((t - 0.28) / 0.19) * 0.5);
  return <Cv draw={(c) => {
    c.fillStyle = '#16151d'; c.fillRect(0, 0, 1920, 1080); for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { c.fillStyle = (i + j) % 2 ? '#1b1a24' : '#131219'; c.fillRect(i * 216, j * 216, 214, 214); } const lx = 960 + 560 * Math.sin(TAU * t), g = c.createRadialGradient(lx, 420, 20, lx, 420, 900); g.addColorStop(0, 'rgba(150,130,255,.26)'); g.addColorStop(1, 'rgba(150,130,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    c.lineCap = 'round'; c.lineJoin = 'round'; for (const q of G) { const p = new Path2D(q.d); c.strokeStyle = '#0c0b10'; c.lineWidth = 104; c.stroke(p); c.strokeStyle = '#ffd23a'; c.lineWidth = 92; c.stroke(p); c.strokeStyle = '#fff3b8'; c.lineWidth = 9; c.save(); c.translate(-26, -27); c.stroke(p); c.restore(); }
    const conf = (x: number, y: number, a: number, s: number, col: string, k: boolean, al: number, z: number) => { c.save(); c.globalAlpha = al; c.translate(x, y); if (z > 0) { c.fillStyle = `rgba(0,0,0,${0.34 * (1 - z)})`; c.fillRect(8 + 50 * z, 10 + 70 * z, s, s * 0.6); } c.rotate(a); c.fillStyle = 'rgba(0,0,0,.4)'; if (k) { if (!z) { c.beginPath(); c.arc(2, 3, s * 0.52, 0, TAU); c.fill(); } c.fillStyle = col; c.beginPath(); c.arc(0, 0, s * 0.52, 0, TAU); c.fill(); } else { if (!z) c.fillRect(-s * 0.7 + 2, -s * 0.35 + 3, s * 1.4, s * 0.72); c.fillStyle = col; c.fillRect(-s * 0.7, -s * 0.35, s * 1.4, s * 0.72 * (z ? Math.abs(Math.cos(z * 20 + a)) * 0.9 + 0.1 : 1)); } c.restore(); };
    for (const p of P) {
      const up = p.y < 535, yb = up ? 290 : 790, bx = up ? b1 : b2, dir = up ? 1 : -1, hit = up ? p.x < bx + 60 : p.x > bx - 60, ld = 0.76 + 0.2 * p.q;
      if (t >= ld) { if (t < 0.999) { /* mendarat semula */ } conf(p.x, p.y, p.a, p.s, p.c, p.k, 1, 0); continue; }
      if (t > ld - 0.17) { const v = (t - ld + 0.17) / 0.17, z = 1 - v; conf(p.x + 30 * Math.sin(v * 9 + p.a) * z, p.y - 420 * z * z - 40 * z, p.a + 9 * z, p.s * (1 + z), p.c, p.k, cl(v * 6), Math.max(0.02, z)); if (hit) continue; }
      if (!hit) { conf(p.x, p.y, p.a, p.s, p.c, p.k, 1, 0); continue; }
      const stay = p.e > 0.955 && p.n > 70; if (stay) { conf(p.x + dir * 30, p.y, p.a + 1, p.s, p.c, p.k, 1, 0); continue; } const dx = bx + dir * (62 + 120 * p.q * cl(Math.abs(bx - p.x) / 900 + 0.2)), al = (up ? dx < 2100 : dx > -180) ? 1 : 0; if (al) conf(dx + 6 * Math.sin(TAU * (30 * t + p.q)), yb + (p.y - yb) * 0.97, p.a + bx * 0.012 * (p.e + 0.2), p.s, p.c, p.k, 1, 0);
    }
    for (const [bx, yb, dir, on] of [[b1, 290, 1, t > 0.055 && t < 0.255], [b2, 790, -1, t > 0.275 && t < 0.475]] as [number, number, number, boolean][]) { if (!on) continue; c.save(); c.translate(bx, yb + 5 * Math.sin(TAU * 16 * t)); c.scale(dir, 1); c.rotate(0.025 * Math.sin(TAU * 8 * t)); c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(-40, -BW * 0.72 + 16, 110, BW * 1.44); for (let i = 0; i < 74; i++) { const y = -BW * 0.72 + (i / 73) * BW * 1.44; c.strokeStyle = i % 2 ? '#d9b36a' : '#b98d44'; c.lineWidth = 6; c.beginPath(); c.moveTo(10, y); c.lineTo(58 + 9 * Math.sin(i * 1.7), y + 4 * Math.sin(i + TAU * 8 * t)); c.stroke(); } c.fillStyle = '#c8322f'; c.beginPath(); c.roundRect(-36, -BW * 0.74, 56, BW * 1.48, 14); c.fill(); c.fillStyle = '#ff7a6a'; c.fillRect(-28, -BW * 0.72, 9, BW * 1.44); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 30; c.beginPath(); c.moveTo(-20, 20); c.lineTo(-1100, 180); c.stroke(); c.strokeStyle = '#d9a35c'; c.lineWidth = 26; c.beginPath(); c.moveTo(-20, 0); c.lineTo(-1100, 140); c.stroke(); c.strokeStyle = '#f6d09a'; c.lineWidth = 6; c.beginPath(); c.moveTo(-20, -6); c.lineTo(-1100, 134); c.stroke(); c.fillStyle = '#8a1f1d'; c.fillRect(-58, -20, 34, 40); c.restore(); }
  }} />;
};
