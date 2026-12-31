import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ultrabunyi (canvas): kipas speckle; ginjal berdenyut + aliran Doppler; garis sapu bergerak ulang-alik. */
const r = mulberry32(355), AX = 1130, AY = 40, R0 = 150, R1 = 960, A0 = 0.68;
const PT = Array.from({length: 15000}, () => { const d = Math.sqrt(R0 * R0 + r() * (R1 * R1 - R0 * R0)), a = (r() - 0.5) * 2 * A0; return {d, a, p: r(), q: r(), k: 1 + Math.floor(r() * 3)}; });
const DOP = Array.from({length: 150}, () => ({p: r(), o: (r() - 0.5) * 2, k: 2 + Math.floor(r() * 2), v: r() < 0.5}));

export const D355SonarFan: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1;
    const b = g.createRadialGradient(AX, 560, 50, AX, 560, 1300); b.addColorStop(0, '#12181d'); b.addColorStop(1, '#040608'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    g.save(); g.beginPath(); g.arc(AX, AY, R1, Math.PI / 2 - A0, Math.PI / 2 + A0); g.arc(AX, AY, R0, Math.PI / 2 + A0, Math.PI / 2 - A0, true); g.closePath(); g.fillStyle = '#0a0e11'; g.fill(); g.clip();
    const br = 1 + 0.035 * Math.sin(TAU * t * 2), KX = AX - 20, KY = 560, sw = A0 * Math.sin(TAU * t);
    for (const p of PT) {
      const a = p.a + 0.004 * Math.sin(TAU * (t * p.k + p.p)), d = p.d + 3 * Math.sin(TAU * (t * p.k + p.q)), x = AX + Math.sin(a) * d, y = AY + Math.cos(a) * d;
      // ginjal: elips condong dengan lekuk
      const ux = (x - KX) / br, uy = (y - KY) / br, X = ux * 0.94 + uy * 0.34, Y = -ux * 0.34 + uy * 0.94, e = (X / 285) ** 2 + ((Y + 24 * Math.exp(-((X / 120) ** 2)) * -1.4) / 145) ** 2, c = (X / 170) ** 2 + ((Y - 20) / 62) ** 2;
      let l = 0.34 + 0.12 * Math.sin(d / 34 + 2 * Math.sin(a * 6)) + 0.1 * Math.sin(a * 24 + d / 90);
      if (d < 260) l += 0.35 * Math.abs(Math.sin(d / 15)) * (1 - (d - R0) / 130);
      if (e < 1) { l = 0.16; if (c < 1) l = 0.62 + 0.2 * Math.sin(X / 13) * Math.sin(Y / 11); const m = Math.abs(((Math.atan2(Y, X * 0.55) / TAU) * 14 + 14) % 1 - 0.5); if (c > 1.25 && e < 0.72 && m < 0.2) l = 0.05; } else if (e < 1.12) l = 0.95; else if (e < 1.3) l = 0.5;
      if (y > KY + 250 && Math.abs(ux + uy * 0.1) < 200) l *= 0.55;
      const near = Math.exp(-(((p.a - sw) / 0.09) ** 2)); l *= (0.55 + 0.9 * p.p) * (1 - d / 2400) + near * 0.6;
      const v = Math.max(0, Math.min(1, l)), h = 2 + 5.4 * (d / R1); g.fillStyle = `rgb(${Math.round(18 + 226 * v)},${Math.round(20 + 210 * v)},${Math.round(22 + 180 * v)})`; g.globalAlpha = 0.85; g.save(); g.translate(x, y); g.rotate(-a); g.fillRect(-h, -1.7, h * 2, 3.4); g.restore();
    }
    // Doppler: salur masuk hilum
    g.globalAlpha = 1; for (const q of DOP) { const u = (t * q.k + q.p) % 1, f = q.v ? u : 1 - u, x = KX + 30 - 330 * (1 - f) * -1 * 0.98 + (f - 1) * 0, y = KY + 40 + 150 * (1 - f) ** 1.4 + q.o * (9 + 13 * (1 - f)) + (q.v ? -13 : 15), pu = 0.7 + 0.3 * Math.sin(TAU * (t * 8 - f)); g.fillStyle = q.v ? `rgba(255,${120 + 80 * pu},40,${Math.sin(Math.PI * u) * 0.9})` : `rgba(60,${150 + 60 * pu},255,${Math.sin(Math.PI * u) * 0.9})`; g.beginPath(); g.arc(x, y, 6 + 3 * pu, 0, TAU); g.fill(); }
    const G = g.createLinearGradient(AX, AY, AX + Math.sin(sw) * R1, AY + Math.cos(sw) * R1); G.addColorStop(0, 'rgba(255,196,100,.0)'); G.addColorStop(1, 'rgba(255,196,100,.75)'); g.strokeStyle = G; g.lineWidth = 5; g.beginPath(); g.moveTo(AX, AY); g.lineTo(AX + Math.sin(sw) * R1, AY + Math.cos(sw) * R1); g.stroke(); g.restore();
    // bingkai UI amber
    g.strokeStyle = '#ffb547'; g.lineWidth = 3; g.globalAlpha = 0.75; g.beginPath(); g.arc(AX, AY, R1 + 10, Math.PI / 2 - A0, Math.PI / 2 + A0); g.stroke();
    for (let i = 0; i <= 16; i++) { const a = -A0 + (i / 16) * 2 * A0, l = i % 4 ? 12 : 26; g.beginPath(); g.moveTo(AX + Math.sin(a) * (R1 + 14), AY + Math.cos(a) * (R1 + 14)); g.lineTo(AX + Math.sin(a) * (R1 + 14 + l), AY + Math.cos(a) * (R1 + 14 + l)); g.stroke(); }
    g.globalAlpha = 1; for (let i = 0; i < 26; i++) { g.fillStyle = `rgb(${10 + i * 9},${10 + i * 8.6},${12 + i * 7.6})`; g.fillRect(1836, 760 - i * 20, 26, 18); }
    // kaliper bertitik
    const k1 = [KX - 262 * br, KY - 96 * br], k2 = [KX + 262 * br, KY + 96 * br]; g.strokeStyle = '#ffd98a'; g.lineWidth = 3; g.setLineDash([4, 13]); g.lineDashOffset = -t * 17 * 6; g.beginPath(); g.moveTo(k1[0], k1[1]); g.lineTo(k2[0], k2[1]); g.stroke(); g.setLineDash([]); g.lineWidth = 5; for (const [x, y] of [k1, k2]) { g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x + 14, y); g.moveTo(x, y - 14); g.lineTo(x, y + 14); g.stroke(); }
    // jejak denyut kecil di kiri bawah
    g.strokeStyle = '#ffb547'; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); for (let x = 0; x <= 380; x += 4) { const u = (((x / 95 - t * 4) % 1) + 1) % 1, y = u < 0.32 ? Math.sin((u / 0.32) * Math.PI) * 60 : 12 * Math.exp(-(u - 0.32) * 5) + 3; g.lineTo(90 + x, 960 - y); } g.stroke(); g.globalAlpha = 0.5; g.beginPath(); g.moveTo(90, 975); g.lineTo(470, 975); g.stroke(); g.globalAlpha = 1;
  });
  void wave;
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
