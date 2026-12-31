import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Skrin radar cuaca fosfor: sapuan berputar menyalakan sel hujan di atas sempadan ladang, pudar selepas dilalui. */
const CX = 760, CY = 540, R = 470;
const r0 = mulberry32(390);
const CELL = Array.from({length: 420}, () => { const g = Math.floor(r0() * 4), [gx, gy, sp] = [[210, -190, 120], [-240, -120, 90], [120, 230, 130], [-170, 220, 76]][g], a = r0() * TAU, d = sp * Math.sqrt(-2 * Math.log(1 - r0() * 0.96)) * 0.62, x = gx + Math.cos(a) * d * 1.3 - Math.sin(a) * d * 0.4, y = gy + Math.sin(a) * d * 0.8; return {x, y, s: 6 + r0() * 11, i: Math.max(0, 1 - d / (sp * 1.35)), ang: ((Math.atan2(y, x) / TAU) + 1) % 1}; }).filter((c) => Math.hypot(c.x, c.y) < R - 14);
const FARM = (() => { const o: [number, number][][] = []; for (let j = -5; j < 5; j++) for (let i = -5; i < 5; i++) { if (r0() < 0.34) continue; const x = i * 96 + (j % 2) * 30, y = j * 92, w = 60 + r0() * 34, h = 54 + r0() * 32, k = 12; o.push([[x, y], [x + w, y + k * 0.4], [x + w - k, y + h], [x - k, y + h - k * 0.4]]); } return o.filter((p) => p.every(([a, b]) => Math.hypot(a, b) < R - 10)); })();

export const F390WeatherRadar: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over'; c.lineCap = 'butt'; c.setLineDash([]);
    const bg = c.createRadialGradient(CX, CY, 200, CX, CY, 1300); bg.addColorStop(0, '#10221c'); bg.addColorStop(0.5, '#0a1512'); bg.addColorStop(1, '#030706'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    // panel konsol
    for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(80,150,120,0.05)'; c.fillRect(1330, 120 + i * 176, 520, 2); }
    // bezel
    const rg = c.createLinearGradient(CX - R, CY - R, CX + R, CY + R); rg.addColorStop(0, '#6d8279'); rg.addColorStop(0.4, '#24322d'); rg.addColorStop(1, '#0a100e'); c.fillStyle = rg; c.beginPath(); c.arc(CX, CY, R + 46, 0, TAU); c.fill(); c.fillStyle = '#0b1411'; c.beginPath(); c.arc(CX, CY, R + 12, 0, TAU); c.fill();
    for (let i = 0; i < 72; i++) { const a = (i / 72) * TAU, l = i % 6 ? 8 : 18; c.strokeStyle = i % 6 ? 'rgba(150,230,190,0.5)' : '#b6ffd8'; c.lineWidth = i % 6 ? 2 : 4; c.beginPath(); c.moveTo(CX + Math.cos(a) * (R + 36 - l), CY + Math.sin(a) * (R + 36 - l)); c.lineTo(CX + Math.cos(a) * (R + 36), CY + Math.sin(a) * (R + 36)); c.stroke(); }
    c.save(); c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.clip(); c.translate(CX, CY);
    const sc = c.createRadialGradient(0, 0, 10, 0, 0, R); sc.addColorStop(0, '#0c4030'); sc.addColorStop(0.7, '#06261c'); sc.addColorStop(1, '#021009'); c.fillStyle = sc; c.fillRect(-R, -R, R * 2, R * 2);
    const sweep = (t * 3) % 1; // tiga pusingan
    const after = (ang: number) => ((sweep - ang) % 1 + 1) % 1; // 0 = baru dilalui
    // ladang
    c.lineJoin = 'round'; for (const p of FARM) { const mx = (p[0][0] + p[2][0]) / 2, my = (p[0][1] + p[2][1]) / 2, k = Math.exp(-after(((Math.atan2(my, mx) / TAU) + 1) % 1) * 2.6); c.strokeStyle = `rgba(90,230,150,${0.16 + k * 0.5})`; c.fillStyle = `rgba(60,190,120,${0.04 + k * 0.12})`; c.lineWidth = 2.4; c.beginPath(); p.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.fill(); c.stroke(); c.lineWidth = 1.4; c.beginPath(); for (let q = 1; q < 5; q++) { const u = q / 5; c.moveTo(p[0][0] + (p[3][0] - p[0][0]) * u, p[0][1] + (p[3][1] - p[0][1]) * u); c.lineTo(p[1][0] + (p[2][0] - p[1][0]) * u, p[1][1] + (p[2][1] - p[1][1]) * u); } c.globalAlpha = 0.6; c.stroke(); c.globalAlpha = 1; }
    c.strokeStyle = 'rgba(110,240,170,0.32)'; c.lineWidth = 2.4; for (let i = 1; i < 5; i++) { c.beginPath(); c.arc(0, 0, (R * i) / 4.4, 0, TAU); c.stroke(); } c.beginPath(); for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI; c.moveTo(-Math.cos(a) * R, -Math.sin(a) * R); c.lineTo(Math.cos(a) * R, Math.sin(a) * R); } c.stroke();
    // sel ribut hanyut perlahan
    const dx = 26 * wave(t, 1), dy = 18 * wave(t, 1, 0.25);
    for (const q of CELL) { const a = after(q.ang), k = Math.exp(-a * 1.9), n = q.i, col = n > 0.66 ? [255, 96, 60] : n > 0.4 ? [255, 206, 70] : [110, 255, 150]; const x = q.x + dx, y = q.y + dy, s = q.s * (1 + 0.35 * Math.exp(-a * 14)); c.fillStyle = `rgba(${col},${0.12 + k * 0.72})`; c.beginPath(); c.roundRect(x - s, y - s, s * 2, s * 2, 5); c.fill(); }
    // sapuan dengan ekor
    c.globalCompositeOperation = 'lighter'; const an = sweep * TAU, cg = c.createConicGradient(an - TAU * 0.34, 0, 0); cg.addColorStop(0, 'rgba(70,255,150,0)'); cg.addColorStop(0.338, 'rgba(110,255,170,0.5)'); cg.addColorStop(0.34, 'rgba(110,255,170,0)'); cg.addColorStop(1, 'rgba(70,255,150,0)'); c.fillStyle = cg; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill();
    c.strokeStyle = '#d9ffe6'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * R, Math.sin(an) * R); c.stroke(); c.strokeStyle = 'rgba(120,255,180,0.35)'; c.lineWidth = 18; c.stroke();
    const cc = c.createRadialGradient(0, 0, 0, 0, 0, 46); cc.addColorStop(0, '#f2fff6'); cc.addColorStop(0.25, 'rgba(120,255,180,0.8)'); cc.addColorStop(1, 'rgba(80,255,150,0)'); c.fillStyle = cc; c.fillRect(-46, -46, 92, 92);
    c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(0,10,5,0.2)'; for (let y = -R; y < R; y += 5) c.fillRect(-R, y, R * 2, 1.8);
    const v = c.createRadialGradient(0, 0, R * 0.6, 0, 0, R); v.addColorStop(0, 'rgba(0,8,4,0)'); v.addColorStop(1, 'rgba(0,8,4,0.6)'); c.fillStyle = v; c.fillRect(-R, -R, R * 2, R * 2);
    c.restore();
    const gl = c.createRadialGradient(CX - 190, CY - 270, 10, CX - 190, CY - 270, 300); gl.addColorStop(0, 'rgba(220,255,240,0.13)'); gl.addColorStop(1, 'rgba(220,255,240,0)'); c.fillStyle = gl; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill();
    // lampu konsol + bar isyarat kecil di kanan bawah
    for (let i = 0; i < 16; i++) { const h = 16 + 54 * (0.5 + 0.5 * wave(t, 2 + (i % 3), i * 0.17)); c.fillStyle = i > 11 ? 'rgba(255,206,70,0.8)' : 'rgba(110,255,170,0.65)'; c.beginPath(); c.roundRect(1390 + i * 27, 960 - h, 16, h, 4); c.fill(); }
    for (let i = 0; i < 3; i++) { const on = after(0.1 + i * 0.3) < 0.16; c.fillStyle = on ? '#ffce46' : '#2b3d36'; c.beginPath(); c.arc(1400 + i * 44, 850, 11, 0, TAU); c.fill(); }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
