import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {clamp, css, Ctx, Cv, mixc, P3, poly, Px, rgb, smooth, starPts} from './M201CompassConstruct';

/** Lantai bintang-dan-palang tanpa hujung: kamera meluncur ke ufuk berkabus antara dua baris tiang. */
const HZ = 560, F = 900, CAMH = 1.15, STEP = 4;
const A = rgb('#7c5fb0'), Bc = rgb('#f3b99a'), LN = rgb('#fff1df'), FOG = rgb('#ffdcc4');
const fl = (x: number) => x - Math.floor(x);
const f = (px: number, py: number, t: number, o: Float32Array) => {
  if (py <= HZ + 1) { const k = clamp(py / HZ), g = Math.exp(-(((px - 960) / 620) ** 2 + ((py - HZ) / 260) ** 2)); let c = k < 0.5 ? mixc([122, 104, 186], [196, 158, 208], k * 2) : mixc([196, 158, 208], FOG, k * 2 - 1); c = mixc(c, [255, 244, 222], g * 0.9); o[0] = c[0]; o[1] = c[1]; o[2] = c[2]; return; }
  const z = (CAMH * F) / (py - HZ), x = ((px - 960) * z) / F, fw = (z / F) * (1 + z / CAMH * 0.35), u = fl(x + 0.5) - 0.5, v = fl(z + t * STEP) - 0.5, au = Math.abs(u), av = Math.abs(v);
  const d = Math.min(Math.max(au, av) / 0.3536, (au + av) / 0.5), sd = (d - 1) * 0.3536, aa = Math.max(fw * 0.7, 0.002), star = clamp(0.5 - sd / aa), ln = clamp(0.5 - (Math.abs(sd) - 0.014) / aa), d2 = Math.min(Math.max(au, av) / 0.18, (au + av) / 0.2546), in2 = clamp(0.5 - ((d2 - 1) * 0.18) / aa);
  const cu = fl(x) - 0.5, cv = fl(z + t * STEP + 0.5) - 0.5, rr = Math.hypot(cu, cv), dt = clamp(0.5 - (rr - 0.09) / aa);
  let c: P3 = mixc(Bc, A, star); c = mixc(c, [255, 224, 160], in2 * star); c = mixc(c, [150, 72, 120], dt); c = mixc(c, LN, ln);
  const gl = Math.exp(-(((px - 960) / 300) ** 2)) * clamp((py - HZ) / 60) * Math.exp(-(py - HZ) / 420); c = mixc(c, [255, 246, 226], gl * 0.62); // pantulan ufuk
  c = mixc(c, [70, 40, 110], 0.28 * smooth((py - 760) / 340)); c = mixc(c, FOG, 1 - Math.exp(-((z / 9) ** 1.6))); o[0] = c[0]; o[1] = c[1]; o[2] = c[2];
};
const cols = (g: Ctx, t: number) => {
  const SP = 2; // jarak tiang = 2 petak, 4 petak setiap loop
  for (let i = 15; i >= 0; i--) for (const s of [-1, 1]) {
    const z = i * SP - ((t * STEP) % SP) + 1.35; if (z < 0.9) continue; const k = F / z, x = 960 + s * 2.5 * k, y = HZ + CAMH * k, w = 0.2 * k, top = HZ - 2.3 * k, fg = 1 - Math.exp(-((z / 9) ** 1.6)), sh = (c: string) => css(mixc(rgb(c), FOG, fg));
    g.fillStyle = css(mixc([80, 44, 110], FOG, fg), 0.3 * (1 - fg)); g.beginPath(); g.moveTo(x - w, y); g.lineTo(x + w, y); g.lineTo(x + w + s * 1.5 * k, y + 0.5 * k); g.lineTo(x - w + s * 1.5 * k, y + 0.5 * k); g.fill();
    const l = g.createLinearGradient(x - w, 0, x + w, 0), a = s < 0 ? ['#6a4a94', '#b795cf', '#ffe3cf'] : ['#ffe3cf', '#b795cf', '#6a4a94']; a.forEach((c, q) => l.addColorStop(q / 2, sh(c))); g.fillStyle = l;
    g.fillRect(x - w, top, 2 * w, y - top); g.fillRect(x - w * 1.5, top - 0.12 * k, w * 3, 0.14 * k); g.fillRect(x - w * 1.2, top, w * 2.4, 0.1 * k); g.fillRect(x - w * 1.45, y - 0.2 * k, w * 2.9, 0.2 * k); g.fillRect(x - w * 1.2, y - 0.3 * k, w * 2.4, 0.1 * k);
    poly(g, starPts(8, w * 0.7, w * 0.48, 0, x, y - 0.95 * k), sh('#ffd99a'));
    // gerbang antara tiang hadapan-belakang
  }
};
export const M225EndlessFloor: React.FC = () => (
  <AbsoluteFill><Px f={f} res={1.5} /><Cv draw={cols} /><Cv res={0.5} draw={(g, t) => { for (let i = 0; i < 3; i++) { const y = HZ - 14 + i * 22, x = 960 + 60 * wave(t, 1, i / 3), l = g.createRadialGradient(0, 0, 0, 0, 0, 1); l.addColorStop(0, 'rgba(255,232,212,0.5)'); l.addColorStop(1, 'rgba(255,232,212,0)'); g.save(); g.translate(x, y); g.scale(1100, 50); g.fillStyle = l; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); } void W; void H; }} /></AbsoluteFill>
);
