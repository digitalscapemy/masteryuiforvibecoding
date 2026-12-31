import React from 'react';
import {Cv, H, mix, mod, mulberry32, TAU, useT, W, wave} from './K401CounterchangeCamels';

/** Pondok tanah liat tinggi bentuk peluru dengan ukiran timbul V; permukaan putaran diteduh per petak, bayang bergerak ikut matahari senja. */
type S = [number, number, number];
const prof = (u: number) => Math.pow(Math.max(0, 1 - Math.pow(u, 2.3)), 0.62) * (1 + 0.05 * (1 - u));
const rgb = (h: string): S => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as S;
export const K499MusgumHuts: React.FC = () => {
  const t = useT();
  return <Cv draw={(g) => {
    const q = mulberry32(8), sk = g.createLinearGradient(0, 0, 0, 800); sk.addColorStop(0, '#2c1f57'); sk.addColorStop(0.4, '#7a3f7e'); sk.addColorStop(0.72, '#d9705f'); sk.addColorStop(1, '#ffc074'); g.fillStyle = sk; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,240,225,${0.25 + 0.35 * q() + 0.25 * wave(t, 1 + (i % 3), q())})`; g.beginPath(); g.arc(q() * W, q() * 380, 1 + q() * 2, 0, TAU); g.fill(); }
    const la = 0.95 * Math.sin(TAU * t), sx = 1250 + 340 * Math.sin(TAU * t), sg = g.createRadialGradient(sx, 700, 0, sx, 700, 620); sg.addColorStop(0, 'rgba(255,236,180,.95)'); sg.addColorStop(0.12, 'rgba(255,214,140,.7)'); sg.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = sg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) { const x = mod(q() + t) * 2600 - 340, y = 330 + i * 52; g.fillStyle = `rgba(255,170,140,${0.14 + 0.04 * i})`; g.beginPath(); g.ellipse(x, y, 260 + 80 * q(), 9 + 6 * q(), 0, 0, TAU); g.fill(); }
    g.fillStyle = '#7a3f4f'; g.beginPath(); g.moveTo(0, 800); for (let x = 0; x <= W; x += 16) g.lineTo(x, 716 - 26 * Math.sin(x / 230) - 14 * Math.sin(x / 83 + 1)); g.lineTo(W, 820); g.lineTo(0, 820); g.fill();
    // akasia jauh
    for (const [x, s] of [[980, 0.8], [1500, 1.05], [1810, 0.7]]) { g.strokeStyle = '#4a2438'; g.lineWidth = 11 * s; g.beginPath(); g.moveTo(x, 750); g.quadraticCurveTo(x + 6 * s, 690, x - 12 * s, 600 - 40 * s); g.moveTo(x, 690); g.lineTo(x + 46 * s, 606 - 40 * s); g.stroke(); g.fillStyle = '#4a2438'; for (let k = 0; k < 7; k++) { g.beginPath(); g.ellipse(x + (k - 3) * 34 * s + 3 * wave(t, 2, k * 0.1), 602 - 40 * s - 9 * (3 - Math.abs(k - 3)) * s, 46 * s, 17 * s, 0, 0, TAU); g.fill(); } }
    const gd = g.createLinearGradient(0, 750, 0, H); gd.addColorStop(0, '#b8603f'); gd.addColorStop(1, '#5f2a30'); g.fillStyle = gd; g.fillRect(0, 750, W, 400);
    for (let i = 0; i < 420; i++) { const v = q() ** 1.5, y = 756 + v * 330; g.fillStyle = q() > 0.5 ? 'rgba(255,190,130,.22)' : 'rgba(60,20,30,.25)'; g.beginPath(); g.ellipse(q() * W, y, 4 + 14 * v, 1.5 + 4 * v, 0, 0, TAU); g.fill(); }
    const lx = Math.sin(la), lz = Math.cos(la) * 0.62, ly = 0.34, ln = Math.hypot(lx, ly, lz);
    const dk = rgb('#3f1a30'), md = rgb('#b8553a'), hi = rgb('#ffb878');
    const hut = (cx: number, by: number, R: number, hh: number, sd: number) => {
      // bayang tanah
      g.save(); g.translate(cx, by); g.transform(1, 0, -lx * 1.6, 1, 0, 0); g.fillStyle = 'rgba(48,14,28,.42)'; g.beginPath(); g.ellipse(-lx * 6, 10, R * 1.02, R * 0.2, 0, 0, TAU); g.fill(); g.beginPath(); for (let k = 0; k <= 20; k++) { const u = k / 20; g.lineTo(-R * prof(u), 14 + u * R * 0.62); } for (let k = 20; k >= 0; k--) { const u = k / 20; g.lineTo(R * prof(u), 14 + u * R * 0.62); } g.fill(); g.restore();
      const rel = (a: number, u: number) => { // timbul: jalur V bertingkat
        const n = 9, row = u * 9, fr = row - Math.floor(row), ax = mod((a / TAU) * n * 2 + (Math.floor(row) % 2) * 0.5) - 0.5, d = Math.abs(fr - 0.2 - 1.2 * Math.abs(ax)); return u > 0.93 ? 0 : Math.max(0, 1 - d / 0.2); };
      // teduh per piksel (1x) kemudian dibesarkan licin
      const cw = Math.ceil(R * 2.2), ch = Math.ceil(hh + R * 0.2), of = document.createElement('canvas'); of.width = cw; of.height = ch; const oc = of.getContext('2d', {willReadFrequently: true})!, im = oc.createImageData(cw, ch), D = im.data;
      for (let py = 0; py < ch; py++) for (let px = 0; px < cw; px++) {
        const X = px - cw / 2; let u = (hh - py) / hh; if (u > 1) continue; let r0 = R * prof(Math.max(0, u)); if (Math.abs(X) > r0 + 1) continue;
        const cz = Math.sqrt(Math.max(0, 1 - (X / r0) ** 2)); u += (r0 * 0.13 * cz) / hh; if (u < 0 || u > 1) continue; r0 = R * prof(u); if (Math.abs(X) > r0 + 0.8) continue; const sn = Math.max(-1, Math.min(1, X / r0)), a = Math.asin(sn), ca = Math.sqrt(1 - sn * sn), e = 0.012;
        const sl = (R * (prof(Math.max(0, u - 0.01)) - prof(Math.min(1, u + 0.01)))) / (hh * 0.02), ga = (rel(a + e * 1.4, u) - rel(a - e * 1.4, u)) * 0.5, gu = (rel(a, u + e * 0.6) - rel(a, u - e * 0.6)) * 0.42;
        let nx = sn - ga * ca, nz = ca + ga * sn, ny = Math.min(3, sl) - gu; const m = Math.hypot(nx, ny, nz); nx /= m; ny /= m; nz /= m;
        const L = Math.max(0, (nx * lx + ny * ly + nz * lz) / ln), b = 0.1 + 0.95 * L + 0.05 * rel(a, u) - 0.1 * (1 - u) * (1 - u) + 0.05 * Math.sin(X * 0.9 + py * 2.1) * Math.sin(py * 0.37 + X * 0.21), lo = b < 0.55, c0 = lo ? dk : md, c1 = lo ? md : hi, w = lo ? Math.max(0, b) / 0.55 : Math.min(1, (b - 0.55) / 0.5), o = (py * cw + px) * 4;
        for (let k = 0; k < 3; k++) D[o + k] = c0[k] + (c1[k] - c0[k]) * w; D[o + 3] = 255 * Math.min(1, Math.max(0, r0 + 0.8 - Math.abs(X))); }
      oc.putImageData(im, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(of, cx - cw / 2, by - hh);
      // pintu lubang kunci berbingkai
      const dx = cx + (sd ? -0.12 : 0.1) * R, dw = R * 0.2, dh = R * 0.86, y0 = by + R * 0.128; const door = (k: number, c: string) => { g.fillStyle = c; g.beginPath(); g.moveTo(dx - dw * (0.72 + k), y0 + k * 4); g.lineTo(dx - dw * (0.6 + k), y0 - dh * 0.5); g.arc(dx, y0 - dh * 0.72, dw * (1.08 + k), Math.PI * 0.82, Math.PI * 2.18); g.lineTo(dx + dw * (0.72 + k), y0 + k * 4); g.closePath(); g.fill(); };
      door(0.34, mix('#d98454', '#8a3f34', 0.5 - 0.5 * lx)); door(0.16, '#7a3630'); door(0, '#2a0f1e'); const fl = 0.7 + 0.2 * wave(t, 5, sd * 0.3) + 0.1 * wave(t, 13, 0.2), G = g.createRadialGradient(dx, y0 - 14, 0, dx, y0 - 14, dw * 3); G.addColorStop(0, `rgba(255,170,70,${0.75 * fl})`); G.addColorStop(1, 'rgba(255,150,60,0)'); g.save(); door(0, 'rgba(0,0,0,0)'); g.clip(); g.fillStyle = G; g.fillRect(dx - 200, y0 - 300, 400, 320); g.restore();
    };
    hut(1240, 812, 100, 300, 1); hut(860, 850, 128, 390, 0); hut(420, 912, 214, 640, 1);
    // periuk tanah + kayu api
    for (const [x, y, s] of [[690, 960, 1], [762, 984, 0.72], [150, 1000, 1.1]]) { g.fillStyle = 'rgba(48,14,28,.4)'; g.beginPath(); g.ellipse(x - lx * 40 * s, y + 4, 62 * s, 13 * s, 0, 0, TAU); g.fill(); const G = g.createLinearGradient(x - 46 * s, 0, x + 46 * s, 0), w = 0.5 + 0.5 * lx; G.addColorStop(0, mix('#f0a068', '#4a2030', w)); G.addColorStop(0.5, '#a84a36'); G.addColorStop(1, mix('#4a2030', '#f0a068', w)); g.fillStyle = G; g.beginPath(); g.moveTo(x - 20 * s, y - 78 * s); g.bezierCurveTo(x - 66 * s, y - 60 * s, x - 56 * s, y, x, y); g.bezierCurveTo(x + 56 * s, y, x + 66 * s, y - 60 * s, x + 20 * s, y - 78 * s); g.closePath(); g.fill(); g.fillStyle = '#c46a48'; g.beginPath(); g.ellipse(x, y - 80 * s, 27 * s, 8 * s, 0, 0, TAU); g.fill(); g.fillStyle = '#2a0f1e'; g.beginPath(); g.ellipse(x, y - 80 * s, 19 * s, 5 * s, 0, 0, TAU); g.fill(); g.strokeStyle = '#f2c08a'; g.lineWidth = 3 * s; g.beginPath(); for (let k = 0; k <= 12; k++) g.lineTo(x + (-46 + k * 7.6) * s, y - (44 + (k % 2) * 9) * s); g.stroke(); }
    // rumput depan + kelip-kelip
    for (let i = 0; i < 90; i++) { const x = q() * W, y = 1040 + q() * 60, h = 50 + 80 * q(), s = 12 * wave(t, 2, -x / 1300); g.strokeStyle = q() > 0.5 ? '#3a1626' : '#7a3a3a'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + s + (q() - 0.5) * 30, y - h); g.stroke(); }
    for (let i = 0; i < 26; i++) { const x = q() * W + 40 * wave(t, 1, q()), y = 700 + q() * 330 + 26 * wave(t, 2, q()), a = Math.max(0, wave(t, 2, q())), G = g.createRadialGradient(x, y, 0, x, y, 16); G.addColorStop(0, `rgba(255,230,140,${a})`); G.addColorStop(0.25, `rgba(255,200,90,${a * 0.6})`); G.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = G; g.fillRect(x - 16, y - 16, 32, 32); }
    const vg = g.createRadialGradient(W * 0.5, H * 0.5, 520, W * 0.5, H * 0.5, 1230); vg.addColorStop(0, 'rgba(30,8,30,0)'); vg.addColorStop(1, 'rgba(30,8,30,.5)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  }} />;
};
