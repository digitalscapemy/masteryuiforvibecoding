import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, wave} from '../lib';
import {clamp, css, Ctx, Cv, mixc, P2, P3, rgb, rotX, rotZ} from './M201CompassConstruct';

/** 5200 zarah mengalir sepanjang lengkung ros 3D (k = 4), kamera senget. */
const r = mulberry32(61), CX = 1210, CY = 560, A = 520;
const PT = Array.from({length: 5200}, () => { const g = (r() + r() + r() - 1.5) / 1.5; return {u: r(), k: 1, o: g, q: r() * TAU, s: 0.6 + r() ** 3 * 2.6, c: r(), w: (r() + r() - 1) }; });
const C = ['#1b5cff', '#38b6ff', '#d8f6ff', '#ffd9a0'].map(rgb);
const pos = (u: number, p: (typeof PT)[0], t: number): P3 => {
  const th = u * TAU, rad = Math.cos(4 * th), z = 0.3 * Math.cos(8 * th) - 0.05 + 0.05 * p.w, e = p.o * 0.075 * (0.4 + Math.abs(rad)), x = (rad + e) * Math.cos(th) - p.w * 0.07 * Math.sin(th), y = (rad + e) * Math.sin(th) + p.w * 0.07 * Math.cos(th);
  return rotX(rotZ([x, y, z + 0.03 * wave(t, 1, p.q)], 0.3 * wave(t, 1) + 0.2), 0.86 + 0.08 * wave(t, 1, 0.25));
};
const pr = (v: P3): P3 => { const k = 3 / (3 - v[2]); return [CX + v[0] * A * k, CY + v[1] * A * k, k]; };
const draw = (g: Ctx, t: number) => {
  const h = g.createRadialGradient(CX, CY, 0, CX, CY, 760); h.addColorStop(0, 'rgba(70,140,255,0.42)'); h.addColorStop(0.35, 'rgba(30,70,190,0.2)'); h.addColorStop(1, 'rgba(10,20,80,0)'); g.fillStyle = h; g.fillRect(0, 0, 1920, 1080);
  g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  for (const p of PT) {
    const u = p.u + t * p.k, a = pr(pos(u, p, t)), b = pr(pos(u - 0.0045, p, t)), k = a[2], tw = 0.65 + 0.35 * wave(t, 3, p.q), f = clamp((k - 0.76) / 0.55), c = p.c > 0.93 ? C[3] : f < 0.5 ? mixc(C[0], C[1], f * 2) : mixc(C[1], C[2], f * 2 - 1);
    g.strokeStyle = css(c, (0.16 + 0.62 * f) * tw); g.lineWidth = p.s * k * (0.8 + f); g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(a[0], a[1]); g.stroke();
    if (p.s > 2.5) { const R = 9 * k * p.s * tw; g.fillStyle = css(c, 0.07 * f + 0.02); g.beginPath(); g.arc(a[0], a[1], R, 0, TAU); g.fill(); g.fillStyle = css([255, 255, 255], 0.75 * f * tw); g.beginPath(); g.arc(a[0], a[1], p.s * k * 0.8, 0, TAU); g.fill(); }
  }
  // dua belas kepala cahaya terang
  for (let i = 0; i < 8; i++) { const q = {...PT[0], o: 0, w: 0}, a = pr(pos(t + i / 8 + 0.03, q, t)), R = 58 * a[2], l = g.createRadialGradient(a[0], a[1], 0, a[0], a[1], R); l.addColorStop(0, 'rgba(255,255,255,0.95)'); l.addColorStop(0.12, 'rgba(190,232,255,0.55)'); l.addColorStop(1, 'rgba(60,140,255,0)'); g.fillStyle = l; g.fillRect(a[0] - R, a[1] - R, 2 * R, 2 * R); }
  void ([] as P2[]);
};
export const M221ParticleRose: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(140deg, #030716 0%, #071338 55%, #040a22 100%)'}}><Cv draw={draw} /></AbsoluteFill>;
