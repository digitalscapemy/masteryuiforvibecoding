import React from 'react';
import {TAU, useT} from '../lib';
import {Cv, fr, mix, seq} from './P0601StartCorral';
import {mulberry32} from '../lib';

const r = mulberry32(1021), FB = seq(1500, () => [r() * 1920, r() * 1080, r() * TAU, 4 + r() * 12, r()]), GL = seq(60, () => [r(), r(), r()]);
// motif emboss sebagai Path2D
const leaf = (x: number, y: number, a: number, l: number) => { const p = new Path2D(), c = Math.cos(a), s = Math.sin(a), P = (u: number, v: number): [number, number] => [x + u * c - v * s, y + u * s + v * c]; p.moveTo(...P(0, 0)); p.quadraticCurveTo(...P(l * 0.45, -l * 0.3), ...P(l, 0)); p.quadraticCurveTo(...P(l * 0.45, l * 0.3), ...P(0, 0)); return p; };
const ART = (() => { const P: Path2D[] = []; const corner = (fx: number, fy: number) => { const X = (x: number) => (fx > 0 ? x : 1920 - x), Y = (y: number) => (fy > 0 ? y : 1080 - y); for (let k = 0; k < 2; k++) { const R = 250 - k * 70; seq(9 - k * 2, (i) => { const a = (i / (8 - k * 2)) * (Math.PI / 2), x = X(100 + Math.cos(a) * R), y = Y(100 + Math.sin(a) * R), A = Math.atan2(fy * Math.cos(a) , -fx * Math.sin(a)); P.push(leaf(x, y, A + 0.55, 48 - k * 7), leaf(x, y, A - 0.55, 48 - k * 7)); return 0; }); }
    // pingat
    const m = new Path2D(), mx = X(150), my = Y(166); m.arc(mx, my, 54, 0, TAU); m.moveTo(mx + 42, my); m.arc(mx, my, 42, 0, TAU, true); P.push(m); const st = new Path2D(); seq(10, (i) => { const a = -TAU / 4 + (i / 10) * TAU, d = i % 2 ? 13 : 31; if (i) st.lineTo(mx + Math.cos(a) * d, my + Math.sin(a) * d); else st.moveTo(mx + Math.cos(a) * d, my + Math.sin(a) * d); return 0; }); st.closePath(); P.push(st); const rb = new Path2D(); const s = fy > 0 ? -1 : 1; rb.moveTo(mx - 13, my + s * 52); rb.lineTo(mx - 40, my + s * 120); rb.lineTo(mx - 12, my + s * 120); rb.lineTo(mx, my + s * 84); rb.lineTo(mx + 12, my + s * 120); rb.lineTo(mx + 40, my + s * 120); rb.lineTo(mx + 13, my + s * 52); rb.closePath(); P.push(rb); };
  corner(1, 1); corner(-1, 1); corner(1, -1); corner(-1, -1);
  const bar = (x: number, y: number, w: number, h: number) => { const p = new Path2D(); p.rect(x, y, w, h); P.push(p); }; bar(420, 78, 1080, 7); bar(470, 100, 980, 3.5); bar(420, 995, 1080, 7); bar(470, 977, 980, 3.5); bar(78, 420, 7, 240); bar(1835, 420, 7, 240);
  for (let i = 0; i < 15; i++) for (const y of [140, 940]) { const x = 960 + (i - 7) * 62, p = new Path2D(); p.moveTo(x - 17, y - 13); p.lineTo(x, y - 13); p.lineTo(x + 15, y); p.lineTo(x, y + 13); p.lineTo(x - 17, y + 13); p.lineTo(x - 2, y); p.closePath(); P.push(p); } return P; })();
/** Kertas hijau tua dengan kerajang emas timbul motif pingat; kilau menyapu. */
export const P0764FinisherFoil: React.FC = () => <Cv draw={(c, t) => {
  const g = c.createRadialGradient(820, 420, 60, 960, 560, 1250); g.addColorStop(0, '#1d5a44'); g.addColorStop(0.6, '#123f30'); g.addColorStop(1, '#0a2920'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  FB.forEach(([x, y, a, l, k]) => { c.strokeStyle = k > 0.5 ? 'rgba(160,210,180,.07)' : 'rgba(0,15,10,.16)'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); });
  c.fillStyle = 'rgba(0,12,8,.5)'; c.save(); c.translate(4, 6); ART.forEach((p) => c.fill(p)); c.restore(); c.fillStyle = 'rgba(190,240,210,.28)'; c.save(); c.translate(-2, -2.5); ART.forEach((p) => c.fill(p)); c.restore();
  // emas: gradien jalur bergerak sepanjang pepenjuru (berkala)
  const f = c.createLinearGradient(-300, 0, 2220, 900), N = 48; for (let i = 0; i <= N; i++) { const u = i / N, v = 0.5 + 0.5 * Math.sin(TAU * (u * 3 - 2 * t)), w = Math.pow(0.5 + 0.5 * Math.sin(TAU * (u * 2 - 1 * t + 0.2)), 8); f.addColorStop(u, mix(mix('#8a5f1c', '#e3b452', v), '#fffbe0', w)); } c.fillStyle = f; ART.forEach((p) => c.fill(p));
  c.strokeStyle = 'rgba(255,246,200,.55)'; c.lineWidth = 1.4; c.save(); c.translate(-0.8, -0.8); ART.forEach((p) => c.stroke(p)); c.restore();
  // panel tengah timbul halus
  c.strokeStyle = 'rgba(0,12,8,.55)'; c.lineWidth = 3; c.strokeRect(422, 232, 1080, 620); c.strokeStyle = 'rgba(170,225,195,.28)'; c.strokeRect(419, 229, 1080, 620); c.save(); c.beginPath(); c.rect(421, 231, 1078, 618); c.clip(); const s = fr(t) * 3600 - 900, b = c.createLinearGradient(s - 330, 0, s + 330, 260); b.addColorStop(0, 'rgba(200,255,225,0)'); b.addColorStop(0.5, 'rgba(200,255,225,.13)'); b.addColorStop(1, 'rgba(200,255,225,0)'); c.fillStyle = b; c.fillRect(420, 230, 1080, 620); c.restore();
  GL.forEach(([a, b2, p]) => { const u = fr(t * 2 + p), e = Math.sin(Math.PI * u) ** 4, side = a < 0.5, x = side ? 90 + a * 560 : 1830 - (a - 0.5) * 560, y = b2 < 0.5 ? 90 + b2 * 560 : 990 - (b2 - 0.5) * 560, q = 13 * e; c.fillStyle = `rgba(255,252,225,${e})`; c.beginPath(); for (let k = 0; k < 8; k++) { const A = (k / 8) * TAU, d = k % 2 ? q * 0.16 : q; c.lineTo(x + Math.cos(A) * d, y + Math.sin(A) * d); } c.fill(); });
}} />;
