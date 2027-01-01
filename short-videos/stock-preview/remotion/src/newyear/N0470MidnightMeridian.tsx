import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {cl, Cv, fr, glow, sph} from './N0401Kit';

/** Glob titik: satu pusingan 10 s di bawah garis tengah malam tetap; titik daratan (nois) yang melepasi garis mencetuskan percikan kecil dan kekal menyala keemasan. */
const LAND = (() => { const r = mulberry32(2), c = Array.from({length: 15}, () => { const a = r() * TAU, z = (r() - 0.5) * 1.5, q = Math.sqrt(Math.max(0, 1 - z * z)); return [q * Math.cos(a), z, q * Math.sin(a), 0.2 + r() * 0.34]; }); return sph(5200).map(([x, y, z]) => ({x, y: z, z: y})).map((p) => ({...p, l: c.some((q) => Math.acos(cl(p.x * q[0] + p.y * q[1] + p.z * q[2], -1, 1)) < q[3] * (0.8 + 0.34 * Math.sin(9 * p.x + 5 * p.y) * Math.cos(7 * p.z))), r: r()})); })();
const ST = (() => { const r = mulberry32(6); return Array.from({length: 240}, () => [r() * 1920, r() * 1080, r() * 2 + 0.5, r()]); })();
export const N0470MidnightMeridian: React.FC = () => {
  const t = useT(), CX = 1240, CY = 560, R = 420, rot = TAU * t, tl = 0.32;
  return <Cv draw={(c) => {
    const g = c.createRadialGradient(CX, CY, 200, CX, CY, 1300); g.addColorStop(0, '#15265c'); g.addColorStop(0.5, '#0a1233'); g.addColorStop(1, '#04071a'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    for (const [x, y, s, p] of ST) { c.fillStyle = `rgba(220,230,255,${0.45 + 0.4 * Math.sin(TAU * (2 * t + p))})`; c.fillRect(x, y, s, s); }
    c.globalCompositeOperation = 'lighter'; glow(c, CX, CY, 720, '#3a6bff', 0.35); c.globalCompositeOperation = 'source-over';
    const s = c.createRadialGradient(CX - 150, CY - 150, 40, CX, CY, R); s.addColorStop(0, '#1c3a8a'); s.addColorStop(0.7, '#0c1a4a'); s.addColorStop(1, '#060d2b'); c.fillStyle = s; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill(); c.strokeStyle = 'rgba(130,170,255,.55)'; c.lineWidth = 3; c.stroke();
    const sp: [number, number, number, number][] = [];
    for (const p of LAND) { const a = Math.atan2(p.z, p.x) + rot, q = Math.hypot(p.x, p.z), x = q * Math.cos(a), z = q * Math.sin(a), y = p.y * Math.cos(tl) - z * Math.sin(tl), zz = p.y * Math.sin(tl) + z * Math.cos(tl); if (zz < 0) continue; const sx = CX + R * x, sy = CY - R * y, past = fr((a - Math.PI / 2) / TAU), e = 0.35 + 0.65 * zz; if (p.l) { const lit = past < 0.5, w = lit ? Math.exp(-past * 6) : 0; c.fillStyle = lit ? `rgba(255,${190 + 50 * w},${90 + 130 * w},${e})` : `rgba(110,150,240,${0.75 * e})`; const k = (lit ? 2.7 + 2 * w : 2.3) * (0.6 + 0.4 * zz); c.beginPath(); c.arc(sx, sy, k, 0, TAU); c.fill(); if (p.r > 0.955 && lit && past < 0.13) sp.push([sx, sy, past / 0.13, p.r]); } else if (p.r < 0.35) { c.fillStyle = `rgba(80,110,200,${0.3 * e})`; c.fillRect(sx, sy, 1.8, 1.8); } }
    c.globalCompositeOperation = 'lighter'; c.strokeStyle = '#fff3c4'; for (const [w, o] of [[22, 0.12], [10, 0.3], [4, 1]]) { c.lineWidth = w; c.globalAlpha = o; c.beginPath(); for (let i = 0; i <= 40; i++) { const f = -Math.PI / 2 + (i / 40) * Math.PI, y0 = Math.sin(f), z0 = Math.cos(f), y = y0 * Math.cos(tl) - z0 * Math.sin(tl), z = y0 * Math.sin(tl) + z0 * Math.cos(tl); if (z < 0) continue; c.lineTo(CX, CY - R * y); } c.stroke(); } c.globalAlpha = 1;
    for (const [x, y, u, k] of sp) { const n = 11, rr = 74 * (1 - (1 - u) ** 3), col = ['#ffd76a', '#ff7ab0', '#7ae0ff', '#b8ff9a'][Math.floor(k * 1000) % 4]; glow(c, x, y, 60 * (1 - u) + 8, col, 0.9 * (1 - u)); c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round'; c.globalAlpha = 1 - u; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + k * 50; c.beginPath(); c.moveTo(x + rr * 0.66 * Math.cos(a), y + rr * 0.66 * Math.sin(a) + 10 * u * u); c.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a) + 14 * u * u); c.stroke(); } c.globalAlpha = 1; }
    glow(c, CX, CY - R * Math.cos(tl) * 1.0, 70, '#fff3c4', 0.8);
  }} />;
};
