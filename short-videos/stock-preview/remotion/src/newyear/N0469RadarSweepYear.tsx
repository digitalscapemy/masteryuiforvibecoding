import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {Cv, fillPts, fr, glow, row} from './N0401Kit';

/** Skrin fosfor bulat: sapuan 2 pusingan/10 s; titik 2028 menyala bila disapu lalu pudar perlahan; bintik rawak dan grid. */
const CX = 860, CY = 540, R = 480;
const DT = row('O', '2028', CX, 420, 140, 240, 54).flatMap((g, i) => fillPts(g.d, 90, 13, i + 3)).map(([x, y]) => ({x, y, a: fr(Math.atan2(y - CY, x - CX) / TAU)}));
const NS = (() => { const r = mulberry32(8); return Array.from({length: 26}, () => { const a = r(), q = 60 + Math.sqrt(r()) * 400; return {x: CX + q * Math.cos(a * TAU), y: CY + q * Math.sin(a * TAU), a, s: 3 + r() * 6}; }).filter((p) => Math.abs(p.y - CY) > 170); })();
export const N0469RadarSweepYear: React.FC = () => {
  const t = useT(), sw = fr(t * 2 + 0.2);
  return <Cv draw={(c) => {
    const g0 = c.createLinearGradient(0, 0, 1920, 1080); g0.addColorStop(0, '#2b3436'); g0.addColorStop(0.5, '#171d1f'); g0.addColorStop(1, '#0c1011'); c.fillStyle = g0; c.fillRect(0, 0, 1920, 1080);
    c.fillStyle = '#0a0e0f'; for (const [x, y] of [[60, 60], [1860, 60], [60, 1020], [1860, 1020]]) { c.beginPath(); c.arc(x, y, 20, 0, TAU); c.fill(); c.strokeStyle = '#5d6b6e'; c.lineWidth = 4; c.stroke(); c.beginPath(); c.moveTo(x - 12, y - 8); c.lineTo(x + 12, y + 8); c.stroke(); }
    const rg = c.createLinearGradient(CX - 520, 0, CX + 520, 1080); rg.addColorStop(0, '#6b7a7d'); rg.addColorStop(0.5, '#232b2d'); rg.addColorStop(1, '#4a5759'); c.fillStyle = rg; c.beginPath(); c.arc(CX, CY, R + 46, 0, TAU); c.fill(); c.fillStyle = '#04140c'; c.beginPath(); c.arc(CX, CY, R + 12, 0, TAU); c.fill();
    const ps = c.createRadialGradient(CX, CY, 30, CX, CY, R); ps.addColorStop(0, '#0c3a22'); ps.addColorStop(1, '#03130a'); c.fillStyle = ps; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill();
    c.save(); c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.clip(); c.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 90; k++) { const a = (sw - k / 300) * TAU; c.fillStyle = `rgba(60,255,140,${0.34 * (1 - k / 90) ** 2})`; c.beginPath(); c.moveTo(CX, CY); c.arc(CX, CY, R, a - TAU / 290, a + 0.001); c.fill(); }
    c.strokeStyle = 'rgba(80,255,150,.28)'; c.lineWidth = 2; for (const q of [120, 240, 360, 470]) { c.beginPath(); c.arc(CX, CY, q, 0, TAU); c.stroke(); } for (let k = 0; k < 12; k++) { const a = (k * TAU) / 12; c.beginPath(); c.moveTo(CX + 30 * Math.cos(a), CY + 30 * Math.sin(a)); c.lineTo(CX + R * Math.cos(a), CY + R * Math.sin(a)); c.stroke(); } for (let k = 0; k < 120; k++) { const a = (k * TAU) / 120; c.beginPath(); c.moveTo(CX + (k % 10 ? 462 : 446) * Math.cos(a), CY + (k % 10 ? 462 : 446) * Math.sin(a)); c.lineTo(CX + R * Math.cos(a), CY + R * Math.sin(a)); c.stroke(); }
    for (const p of DT) { const d = fr(sw - p.a), b = Math.max(0.3, Math.exp(-d * 2.2)); c.fillStyle = `rgba(70,255,150,${0.16 * b})`; c.beginPath(); c.arc(p.x, p.y, 17, 0, TAU); c.fill(); c.fillStyle = `rgba(${150 + 105 * b},255,${190 + 50 * b},${0.25 + 0.75 * b})`; c.beginPath(); c.arc(p.x, p.y, 4.6, 0, TAU); c.fill(); }
    for (const p of NS) { const b = Math.exp(-fr(sw - p.a) * 5); glow(c, p.x, p.y, p.s * 6, '#4dff96', 0.8 * b); }
    const a = sw * TAU; c.strokeStyle = '#c9ffe0'; c.lineWidth = 5; c.beginPath(); c.moveTo(CX, CY); c.lineTo(CX + R * Math.cos(a), CY + R * Math.sin(a)); c.stroke(); glow(c, CX, CY, 90, '#4dff96', 0.8); c.restore();
    c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(255,255,255,.06)'; c.beginPath(); c.ellipse(CX - 130, CY - 250, 300, 150, -0.5, 0, TAU); c.fill();
    for (let i = 0; i < 3; i++) { const y = 260 + i * 200, x = 1620; c.fillStyle = '#0a0e0f'; c.beginPath(); c.arc(x + 6, y + 9, 74, 0, TAU); c.fill(); const kg = c.createLinearGradient(x - 70, y - 70, x + 70, y + 70); kg.addColorStop(0, '#8a999c'); kg.addColorStop(1, '#2b3436'); c.fillStyle = kg; c.beginPath(); c.arc(x, y, 68, 0, TAU); c.fill(); c.strokeStyle = '#12181a'; c.lineWidth = 3; for (let k = 0; k < 28; k++) { const q = (k * TAU) / 28; c.beginPath(); c.moveTo(x + 58 * Math.cos(q), y + 58 * Math.sin(q)); c.lineTo(x + 68 * Math.cos(q), y + 68 * Math.sin(q)); c.stroke(); } const ka = -2 + i * 0.9 + 0.5 * Math.sin(TAU * (t + i / 3)); c.strokeStyle = '#4dff96'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 22 * Math.cos(ka), y + 22 * Math.sin(ka)); c.lineTo(x + 48 * Math.cos(ka), y + 48 * Math.sin(ka)); c.stroke(); }
    for (let i = 0; i < 5; i++) { const on = fr(t * 5 + i * 0.37) < 0.5; c.fillStyle = on ? '#4dff96' : '#133a26'; c.beginPath(); c.arc(1480 + i * 70, 840, 15, 0, TAU); c.fill(); if (on) { c.globalCompositeOperation = 'lighter'; glow(c, 1480 + i * 70, 840, 60, '#4dff96', 0.6); c.globalCompositeOperation = 'source-over'; } }
  }} />;
};
