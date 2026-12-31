import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Sfera dihiris: jalur imbasan bergeser semasa letusan glitch, tiga saluran warna terpisah (campuran tambahan). */
const CX = 740, CY = 540, R = 370, RH = 9, NR = Math.floor((2 * R) / RH), r0 = mulberry32(44);
const BURST = Array.from({length: 7}, (_, i) => ({c: (i + 0.4 + r0() * 0.3) / 7, s: Array.from({length: 7}, () => ({y: Math.floor(r0() * NR), h: 3 + Math.floor(r0() * 11), d: (r0() - 0.5) * 340}))}));
const BLK = Array.from({length: 46}, () => ({x: r0() * W, y: Math.floor(r0() * 60) * 18, w: 20 + r0() * 180, h: 4 + Math.floor(r0() * 3) * 6, b: Math.floor(r0() * 7), c: Math.floor(r0() * 3)}));
export const Y453GlitchSphere: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over';
    const g = c.createRadialGradient(CX, CY, 60, CX, CY, 1300); g.addColorStop(0, '#241a3c'); g.addColorStop(0.5, '#120d22'); g.addColorStop(1, '#07050f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 6) { c.fillStyle = 'rgba(255,255,255,.018)'; c.fillRect(0, y, W, 2); }
    const amt = BURST.map((b) => pulse(t, b.c, 0.022)), tot = Math.min(1, amt.reduce((a, b) => a + b, 0)), off = new Array(NR).fill(0);
    BURST.forEach((b, i) => b.s.forEach((s) => { for (let k = s.y; k < Math.min(NR, s.y + s.h); k++) off[k] += s.d * amt[i]; }));
    c.globalCompositeOperation = 'lighter';
    const sp = 5 + 26 * tot;
    [['255,32,120', -1], ['30,255,230', 1], ['120,110,255', 0]].forEach(([col, s]) => {
      for (let j = 0; j < NR; j++) {
        const y = -R + (j + 0.5) * RH, w = Math.sqrt(Math.max(0, R * R - y * y)), la = Math.asin(y / R), o = off[j] * (1 + 0.35 * (s as number)) + (s as number) * sp + 5 * wave(t, 6, j * 0.05) * tot;
        const n = Math.max(4, Math.round(w / 9)); let run = -1, last = -1;
        for (let i = 0; i <= n; i++) { const x = -w + (2 * w * (i + 0.5)) / n, z = Math.sqrt(Math.max(0, R * R - x * x - y * y)), lo = Math.atan2(x, z) / TAU + t, chk = (Math.floor(lo * 16) + Math.floor((la / Math.PI) * 9 + 20)) & 1, li = Math.max(0.05, (z * 0.62 - x * 0.45 - y * 0.6) / R), v = i === n ? -2 : Math.round((chk ? 1 : 0.22) * li * 12); if (v !== last) { if (run >= 0) { c.fillStyle = `rgba(${col},${Math.min(1, (last / 12) * 0.95 + 0.04)})`; c.fillRect(CX + o - w + (2 * w * run) / n, CY + y - RH / 2, (2 * w * (i - run)) / n + 0.6, RH - 1.4); } run = i; last = v; } }
      }
    });
    // kilau tepi
    c.strokeStyle = 'rgba(200,180,255,.3)'; c.lineWidth = 3; c.beginPath(); c.arc(CX, CY, R + 16, 0, TAU); c.stroke(); for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU + TAU * t * 0.25 * 0, q = i % 5 ? 12 : 26; c.beginPath(); c.moveTo(CX + Math.cos(a) * (R + 30), CY + Math.sin(a) * (R + 30)); c.lineTo(CX + Math.cos(a) * (R + 30 + q), CY + Math.sin(a) * (R + 30 + q)); c.stroke(); }
    BLK.forEach((b) => { const a = amt[b.b]; if (a > 0.08) { c.fillStyle = ['rgba(255,32,120,', 'rgba(30,255,230,', 'rgba(230,230,255,'][b.c] + `${0.75 * a})`; c.fillRect(b.x + 30 * a, b.y, b.w * a, b.h); } });
    if (tot > 0.05) { const y = ((t * 7) % 1) * H; c.fillStyle = `rgba(160,150,255,${0.12 * tot})`; c.fillRect(0, y, W, 90); }
    c.globalCompositeOperation = 'source-over';
    // bayang pantulan bawah
    for (let j = 0; j < 14; j++) { c.fillStyle = `rgba(150,110,255,${0.13 * (1 - j / 14)})`; const w = 250 - j * 9 + 14 * wave(t, 2, j * 0.1); c.fillRect(CX - w + off[NR - 1 - j * 2] * 0.5, 966 + j * 7, 2 * w, 3); }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
