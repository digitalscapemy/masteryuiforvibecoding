import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {cl, Cv, fr, glow, sph} from './N0401Kit';

/** Glob titik: satu pusingan 10 s di bawah garis tengah malam tetap; titik daratan (nois) yang melepasi garis mencetuskan percikan kecil dan kekal menyala keemasan. */
const CT = [[-102, 48, 28, 17], [-85, 62, 32, 11], [-150, 64, 14, 7], [-84, 34, 12, 8], [-100, 22, 9, 9], [-86, 13, 7, 5], [-62, -4, 17, 13], [-56, -16, 15, 13], [-67, -36, 8, 18], [18, 12, 20, 16], [-4, 18, 13, 13], [25, -12, 13, 20], [47, -19, 3, 7], [14, 49, 19, 9], [18, 64, 12, 7], [-4, 54, 4, 5], [-4, 40, 6, 4], [62, 58, 36, 13], [115, 62, 42, 11], [90, 40, 36, 14], [108, 28, 14, 11], [45, 25, 13, 12], [78, 20, 8, 12], [102, 16, 7, 8], [138, 37, 4, 7], [113, 0, 7, 5], [102, 0, 3, 7], [140, -5, 9, 4], [134, -25, 19, 11], [172, -42, 4, 6], [-42, 72, 13, 9]];
const LAND = (() => { const r = mulberry32(2); return sph(8600).map(([x, y, z]) => { const la = (Math.asin(z) * 180) / Math.PI, lo = (Math.atan2(y, x) * 180) / Math.PI, w = 0.12 * Math.sin(lo * 0.5) + 0.12 * Math.cos(la * 0.7 + lo * 0.3); return {x, y: z, z: y, l: la < -74 || CT.some(([a, b, c, d]) => { let u = lo - a; if (u > 180) u -= 360; if (u < -180) u += 360; return (u / c) ** 2 + ((la - b) / d) ** 2 < 1 + w; }), r: r()}; }); })();
const ST = (() => { const r = mulberry32(6); return Array.from({length: 240}, () => [r() * 1920, r() * 1080, r() * 2 + 0.5, r()]); })();
export const N0470MidnightMeridian: React.FC = () => {
  const t = useT(), CX = 1240, CY = 560, R = 420, rot = TAU * t, tl = 0.32;
  return <Cv draw={(c) => {
    const g = c.createRadialGradient(CX, CY, 200, CX, CY, 1300); g.addColorStop(0, '#15265c'); g.addColorStop(0.5, '#0a1233'); g.addColorStop(1, '#04071a'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    for (const [x, y, s, p] of ST) { c.fillStyle = `rgba(220,230,255,${0.45 + 0.4 * Math.sin(TAU * (2 * t + p))})`; c.fillRect(x, y, s, s); }
    c.globalCompositeOperation = 'lighter'; glow(c, CX, CY, 720, '#3a6bff', 0.35); c.globalCompositeOperation = 'source-over';
    const s = c.createRadialGradient(CX - 150, CY - 150, 40, CX, CY, R); s.addColorStop(0, '#1c3a8a'); s.addColorStop(0.7, '#0c1a4a'); s.addColorStop(1, '#060d2b'); c.fillStyle = s; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill(); c.strokeStyle = 'rgba(130,170,255,.55)'; c.lineWidth = 3; c.stroke();
    const sp: [number, number, number, number][] = [];
    for (const p of LAND) { const a = -Math.atan2(p.z, p.x) - rot, q = Math.hypot(p.x, p.z), x = q * Math.cos(a), z = q * Math.sin(a), y = p.y * Math.cos(tl) - z * Math.sin(tl), zz = p.y * Math.sin(tl) + z * Math.cos(tl); if (zz < 0) continue; const sx = CX + R * x, sy = CY - R * y, past = fr((Math.PI / 2 - a) / TAU), e = 0.35 + 0.65 * zz; if (p.l) { const lit = past < 0.5, w = lit ? Math.exp(-past * 6) : 0; c.fillStyle = lit ? `rgba(255,${190 + 50 * w},${90 + 130 * w},${e})` : `rgba(130,170,255,${0.85 * e})`; const k = (lit ? 3.6 + 2.4 * w : 3.2) * (0.6 + 0.4 * zz); c.beginPath(); c.arc(sx, sy, k, 0, TAU); c.fill(); if (p.r > 0.965 && lit && past < 0.13) sp.push([sx, sy, past / 0.13, p.r]); } else if (p.r < 0.35) { c.fillStyle = `rgba(80,110,200,${0.3 * e})`; c.fillRect(sx, sy, 1.8, 1.8); } }
    c.globalCompositeOperation = 'lighter'; c.strokeStyle = '#fff3c4'; for (const [w, o] of [[22, 0.12], [10, 0.3], [4, 1]]) { c.lineWidth = w; c.globalAlpha = o; c.beginPath(); for (let i = 0; i <= 40; i++) { const f = -Math.PI / 2 + (i / 40) * Math.PI, y0 = Math.sin(f), z0 = Math.cos(f), y = y0 * Math.cos(tl) - z0 * Math.sin(tl), z = y0 * Math.sin(tl) + z0 * Math.cos(tl); if (z < 0) continue; c.lineTo(CX, CY - R * y); } c.stroke(); } c.globalAlpha = 1;
    for (const [x, y, u, k] of sp) { const n = 11, rr = 74 * (1 - (1 - u) ** 3), col = ['#ffd76a', '#ff7ab0', '#7ae0ff', '#b8ff9a'][Math.floor(k * 1000) % 4]; glow(c, x, y, 46 * (1 - u) + 8, col, 0.7 * (1 - u)); c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round'; c.globalAlpha = 1 - u; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + k * 50; c.beginPath(); c.moveTo(x + rr * 0.66 * Math.cos(a), y + rr * 0.66 * Math.sin(a) + 10 * u * u); c.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a) + 14 * u * u); c.stroke(); } c.globalAlpha = 1; }
    glow(c, CX, CY - R * Math.cos(tl) * 1.0, 70, '#fff3c4', 0.8);
  }} />;
};
