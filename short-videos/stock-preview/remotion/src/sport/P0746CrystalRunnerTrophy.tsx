import React from 'react';
import {TAU, useT} from '../lib';
import {Cv, fr, lerp, seq} from './P0601StartCorral';

// bentuk kristal: tapak kasut/jejak lari, digambar sebagai poligon bersegi
const SOLE = [[-40, 250], [24, 256], [66, 214], [74, 140], [56, 66], [66, -20], [104, -110], [112, -200], [82, -276], [16, -310], [-56, -296], [-104, -234], [-112, -140], [-88, -46], [-72, 40], [-84, 130], [-78, 206]];
const hsl = (h: number, s: number, l: number, a = 1) => `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a})`;
/** Trofi kristal bentuk jejak lari berputar di pentas hitam; biasan pelangi. */
export const P0746CrystalRunnerTrophy: React.FC = () => <Cv draw={(c, t) => {
  const CX = 660, CY = 450, bg = c.createRadialGradient(CX, 480, 40, CX, 520, 1250); bg.addColorStop(0, '#1d2138'); bg.addColorStop(0.45, '#0b0d18'); bg.addColorStop(1, '#030409'); c.fillStyle = bg; c.fillRect(0, 0, 1920, 1080);
  // jalur spektrum keluar dari kristal
  c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const u = i / 25, sw = 0.11 * Math.sin(TAU * t), a = -0.16 + u * 0.44 + sw, g = c.createLinearGradient(CX, CY, CX + 1300, CY + Math.sin(a) * 1300); g.addColorStop(0, hsl(u * 290, 95, 60, 0)); g.addColorStop(0.18, hsl(u * 290, 95, 60, 0.55)); g.addColorStop(1, hsl(u * 290, 95, 60, 0)); c.fillStyle = g; c.beginPath(); c.moveTo(CX + 60, CY + (u - 0.5) * 120); c.lineTo(CX + 1500, CY + Math.tan(a) * 1440); c.lineTo(CX + 1500, CY + Math.tan(a + 0.026) * 1440); c.fill(); }
  const wb = c.createLinearGradient(0, 100, CX, CY); wb.addColorStop(0, 'rgba(255,255,255,0)'); wb.addColorStop(1, 'rgba(230,240,255,.42)'); c.fillStyle = wb; c.beginPath(); c.moveTo(-20, 110); c.lineTo(-20, 170); c.lineTo(CX, CY + 40); c.lineTo(CX, CY - 40); c.fill(); c.restore();
  // lantai pantulan
  const fl = c.createLinearGradient(0, 860, 0, 1080); fl.addColorStop(0, '#181c30'); fl.addColorStop(1, '#05060c'); c.fillStyle = fl; c.fillRect(0, 860, 1920, 220); const fg = c.createRadialGradient(CX, 900, 10, CX, 900, 620); fg.addColorStop(0, 'rgba(150,170,255,.42)'); fg.addColorStop(1, 'rgba(150,170,255,0)'); c.save(); c.translate(0, 900); c.scale(1, 0.22); c.translate(0, -900); c.fillStyle = fg; c.fillRect(0, 200, 1400, 1400); c.restore();
  const obj = (A: number) => {
    // putaran: dua muka (depan, belakang) berjarak d pada paksi y; simetri separuh pusingan
    const a = TAU * t / 2 * 2, ca = Math.cos(a), sa = Math.sin(a), D = 46, pr = (x: number, y: number, z: number) => [CX + x * ca + z * sa, CY + y + (x * -sa + z * ca) * 0.05], F = SOLE.map(([x, y]) => pr(x, y, D)), B = SOLE.map(([x, y]) => pr(x, y, -D)), IF = SOLE.map(([x, y]) => pr(x * 0.74, y * 0.86, D + 26)), IB = SOLE.map(([x, y]) => pr(x * 0.74, y * 0.86, -D - 26)), n = SOLE.length, front = ca >= 0;
    const fac = (p: number[][], h: number, l: number, al: number) => { const g = c.createLinearGradient(p[0][0], p[0][1], p[2][0] + 0.1, p[2][1] + 0.1); g.addColorStop(0, hsl(h, 90, l, al * A)); g.addColorStop(1, hsl(h + 60, 90, l * 0.55, al * 0.7 * A)); c.fillStyle = g; c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fill(); c.strokeStyle = `rgba(235,244,255,${0.42 * A})`; c.lineWidth = 1.8; c.stroke(); };
    const face = (O: number[][], I2: number[][], s: number, al: number) => { SOLE.forEach((_, i) => { const j = (i + 1) % n, sh = 0.5 + 0.5 * Math.sin(a * 2 * s + i * 1.7); fac([O[i], O[j], I2[j], I2[i]], i * 23 + 360 * t * 2 + (s > 0 ? 0 : 140), 28 + 52 * sh, al * (0.4 + 0.5 * sh)); }); c.beginPath(); I2.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); const g = c.createLinearGradient(CX - 130, CY - 310, CX + 130, CY + 260), m = fr(t * 2); g.addColorStop(0, `rgba(190,215,255,${0.24 * al * A})`); g.addColorStop(Math.max(0, m - 0.12), `rgba(190,215,255,${0.14 * al * A})`); g.addColorStop(m, `rgba(255,255,255,${(0.14 + 0.5 * Math.sin(Math.PI * m)) * al * A})`); g.addColorStop(Math.min(1, m + 0.12), `rgba(190,215,255,${0.14 * al * A})`); g.addColorStop(1, `rgba(140,160,240,${0.2 * al * A})`); c.fillStyle = g; c.fill(); c.strokeStyle = `rgba(245,250,255,${0.7 * al * A})`; c.lineWidth = 2.4; c.stroke(); };
    const back = front ? [B, IB, -1] : [F, IF, 1], fr1 = front ? [F, IF, 1] : [B, IB, -1]; face(back[0] as number[][], back[1] as number[][], back[2] as number, 0.55);
    SOLE.forEach((_, i) => { const j = (i + 1) % n, sh = 0.5 + 0.5 * Math.sin(a * 2 + i * 2.1); fac([F[i], F[j], B[j], B[i]], i * 31 + 180 + 360 * t, 32 + 46 * sh, 0.42); });
    // alur tapak (zigzag) pada muka
    const gz = (z: number, al: number) => { c.strokeStyle = `rgba(255,255,255,${al * A})`; c.lineWidth = 5; c.lineJoin = 'round'; [-230, -180, -130, -80, 100, 150, 200].forEach((y, i) => { const w = y < 0 ? 66 - Math.abs(y + 170) * 0.14 : 42; c.beginPath(); seq(5, (k) => { const q = pr(-w + (k / 4) * w * 2 - (y > 0 ? 4 : 0), y + (k % 2 ? -13 : 13), z); if (k) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); return 0; }); c.stroke(); void i; }); }; gz(front ? -D - 26 : D + 26, 0.14);
    face(fr1[0] as number[][], fr1[1] as number[][], fr1[2] as number, 0.95); gz(front ? D + 26 : -D - 26, 0.72);
  };
  // pantulan
  c.save(); c.translate(0, 1752); c.scale(1, -1); obj(0.16); c.restore(); const rf = c.createLinearGradient(0, 960, 0, 1080); rf.addColorStop(0, 'rgba(4,5,10,0)'); rf.addColorStop(1, 'rgba(4,5,10,.75)'); c.fillStyle = rf; c.fillRect(0, 960, 1920, 120);
  // tapak trofi
  const el = (y: number, w: number, h: number, a: string, b: string, e = 0.17) => { const g = c.createLinearGradient(CX - w, 0, CX + w, 0); g.addColorStop(0, '#05060c'); g.addColorStop(0.25, a); g.addColorStop(0.5, b); g.addColorStop(0.75, a); g.addColorStop(1, '#05060c'); c.fillStyle = g; c.beginPath(); c.ellipse(CX, y + h, w, w * e, 0, 0, Math.PI); c.lineTo(CX - w, y); c.ellipse(CX, y, w, w * e, 0, Math.PI, 0, true); c.fill(); c.fillStyle = b; c.globalAlpha = 0.75; c.beginPath(); c.ellipse(CX, y, w, w * e, 0, 0, TAU); c.fill(); c.globalAlpha = 1; c.strokeStyle = 'rgba(230,240,255,.5)'; c.lineWidth = 2; c.stroke(); };
  el(840, 250, 46, '#2a2f4a', '#3d4468'); el(790, 190, 40, '#20243a', '#343a5c'); el(752, 122, 28, '#8a93bf', '#c5cdf0');
  const gb = c.createRadialGradient(CX, 752, 0, CX, 752, 150); gb.addColorStop(0, hsl(360 * t * 2 + 200, 90, 75, 0.7)); gb.addColorStop(1, hsl(200, 90, 70, 0)); c.save(); c.translate(0, 752); c.scale(1, 0.3); c.translate(0, -752); c.fillStyle = gb; c.fillRect(CX - 160, 590, 320, 320); c.restore();
  c.save(); c.translate(0, 46); obj(1); c.restore();
  // kilau
  seq(16, (i) => { const u = fr(t * 2 + i * 0.618), a = i * 2.4, x = CX + Math.cos(a) * (70 + (i * 37) % 130), y = CY + 40 + Math.sin(a) * 270, s = 30 * Math.sin(Math.PI * u) ** 3; c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); for (let k = 0; k < 8; k++) { const q = (k / 8) * TAU, d = k % 2 ? s * 0.12 : s; c.lineTo(x + Math.cos(q) * d, y + Math.sin(q) * d); } c.fill(); return 0; });
  seq(60, (i) => { const u = fr(t + i * 0.618), x = fr(i * 0.377) * 1920, y = lerp(1060, 40, u); c.fillStyle = hsl(x / 5, 80, 78, 0.5 * Math.sin(Math.PI * u)); c.beginPath(); c.arc(x + 30 * Math.sin(TAU * (u + i * 0.1)), y, 1.5 + (i % 3), 0, TAU); c.fill(); return 0; });
}} />;
