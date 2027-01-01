import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas: permukaan laut mesh beralun (gelombang Gerstner ringkas), pelantar heksagon bercahaya terangguk, sorot lampu. */
const GX = 62, GY = 46, r = mulberry32(30), SP = R(90, () => [r(), r(), r(), 2 + Math.floor(r() * 2)]), SR2 = R(110, () => [r() * W, r() * 420, r(), 1 + r() * 2.2]);
export const G0730OffshorePlatform: React.FC = () => {
  const t = useT();
  const P = (x: number, y: number, z: number) => [960 + (x - y) * 0.87, 300 + (x + y) * 0.42 - z];
  const hz = (x: number, y: number) => 30 * Math.sin(TAU * (x / 900 + y / 1500 - 2 * t)) + 20 * Math.sin(TAU * (x / 520 - y / 700 + 2 * t) + 1) + 12 * Math.sin(TAU * (x / 260 + y / 330 - 3 * t) + 2);
  return <Cv d={(c) => {
    const g = c.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, '#0a0f2c'); g.addColorStop(0.6, '#1b2a5c'); g.addColorStop(1, '#3a4a86'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (const s of SR2) { c.globalAlpha = 0.4 + 0.4 * wave(t, 2, s[2]); c.fillStyle = '#dfe9ff'; c.beginPath(); c.arc(s[0], s[1], s[3], 0, TAU); c.fill(); } c.globalAlpha = 1; c.fillStyle = '#f4f1dc'; c.beginPath(); c.arc(370, 190, 62, 0, TAU); c.fill(); c.fillStyle = 'rgba(244,241,220,.1)'; c.beginPath(); c.arc(370, 190, 130, 0, TAU); c.fill();
    for (let i = 0; i < 16; i++) { const x = fr(i / 16 + t) * 2600 - 340, y = 330 + 50 * Math.sin(i * 2.1), q = c.createRadialGradient(0, 0, 10, 0, 0, 260); q.addColorStop(0, 'rgba(70,86,140,.5)'); q.addColorStop(1, 'rgba(70,86,140,0)'); c.save(); c.translate(x, y); c.scale(1, 0.42); c.fillStyle = q; c.fillRect(-260, -260, 520, 520); c.restore(); }
    const S = 46, X0 = -420, Y0 = -420, CXx = 620, CYy = 620, lim = (i: number, j: number) => [X0 + i * S, Y0 + j * S];
    const quad = (from: number, to: number) => { for (let s = from; s < to; s++) for (let i = Math.max(0, s - GY + 1); i <= Math.min(s, GX - 1); i++) { const j = s - i, [x, y] = lim(i, j), a = hz(x, y), b = hz(x + S, y), d = hz(x, y + S), e = hz(x + S, y + S), p = [P(x, y, a), P(x + S, y, b), P(x + S, y + S, e), P(x, y + S, d)]; if (p[1][0] < -60 || p[3][0] > W + 60 && p[0][0] > W + 60 || p[2][1] < 380 || p[0][1] > H + 60) continue; const sl = (a + d - b - e) * 0.5, sm = (a + b - d - e) * 0.5, dd = Math.hypot(x - CXx, y - CYy), wm = Math.exp(-((dd / 430) ** 2)), l = 15 + sl * 0.5 + sm * 0.24 + (a + e) * 0.09; c.fillStyle = `rgb(${Math.round(Math.max(6, l * 1.1 + wm * 92))},${Math.round(Math.max(18, l * 2.5 + 16 + wm * 62))},${Math.round(Math.max(44, l * 4 + 42 + wm * 10))})`; c.beginPath(); p.forEach((v, k) => k ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.closePath(); c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 1; c.stroke(); if (a > 44) { c.fillStyle = `rgba(226,240,255,${Math.min(0.75, (a - 44) / 26)})`; c.beginPath(); c.ellipse(p[0][0], p[0][1], 21, 6, -0.3, 0, TAU); c.fill(); } } };
    const mid = Math.round((CXx - X0 + CYy - Y0) / S); quad(0, mid + 10);
    // pelantar
    const bz = 12 * wave(t, 2, 0.1), tl = 0.016 * wave(t, 2), HX = (k: number, q: number, z: number) => { const a = (k / 6) * TAU + 0.26, x = Math.cos(a) * q, y = Math.sin(a) * q; return P(CXx + x, CYy + y, z + bz + (x - y) * tl * 1.6); };
    const ln = (a: number[], b: number[], w: number, col: string) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
    const ord = R(6, (k) => k).sort((a, b) => HX(a, 300, 0)[1] - HX(b, 300, 0)[1]);
    // cahaya bawah air
    const u0 = P(CXx, CYy, 0), gw = c.createRadialGradient(u0[0], u0[1], 10, u0[0], u0[1], 330); gw.addColorStop(0, 'rgba(255,206,110,.5)'); gw.addColorStop(1, 'rgba(255,206,110,0)'); c.fillStyle = gw; c.beginPath(); c.ellipse(u0[0], u0[1], 330, 170, 0, 0, TAU); c.fill();
    for (const k of ord) { const a = HX(k, 300, -50), b = HX(k, 300, 130), b2 = HX(k + 1, 300, 130), a2 = HX(k + 1, 300, 30), q = HX(k, 300, 30); ln(q, b2, 6, '#c9882c'); ln(b, a2, 6, '#c9882c'); ln(a, b, 34, '#8f2a1c'); ln(a, b, 25, '#f2762c'); ln([a[0] - 6, a[1]], [b[0] - 6, b[1]], 7, '#ffc07a'); ln(q, a2, 13, '#e0a03c'); }
    for (const k of ord) { ln(HX(k, 300, 132), HX(k + 1, 300, 132), 26, '#2c3654'); ln(HX(k, 300, 139), HX(k + 1, 300, 139), 11, '#8fa2cc'); ln(HX(k, 300, 132), HX(0, 0, 150), 9, '#5f6f9c'); for (let m = 0; m < 5; m++) { const u = m / 5, p = HX(k, 300, 178), q = HX(k + 1, 300, 178); ln([mix(p[0], q[0], u), mix(p[1], q[1], u)], [mix(p[0], q[0], u), mix(p[1], q[1], u) + 36], 3, '#8fa2cc'); } ln(HX(k, 300, 178), HX(k + 1, 300, 178), 3, '#c9d4ee'); }
    // menara tengah
    const o = HX(0, 0, 150); c.fillStyle = '#25304e'; c.fillRect(o[0] - 62, o[1] - 92, 124, 96); c.fillStyle = '#3d4b74'; c.fillRect(o[0] - 62, o[1] - 92, 46, 96); c.fillStyle = '#ffd27a'; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { c.globalAlpha = (i + j) % 3 ? 1 : 0.75 + 0.25 * wave(t, 3, i * 0.2); c.fillRect(o[0] - 50 + i * 27, o[1] - 78 + j * 36, 17, 19); } c.globalAlpha = 1; c.fillStyle = '#f2762c'; c.fillRect(o[0] - 72, o[1] - 104, 144, 15); ln([o[0], o[1] - 104], [o[0], o[1] - 244], 9, '#c9d4ee'); ln([o[0] - 24, o[1] - 104], [o[0], o[1] - 200], 4, '#c9d4ee'); ln([o[0] + 24, o[1] - 104], [o[0], o[1] - 200], 4, '#c9d4ee'); const bk = Math.max(0, wave(t, 4)) ** 2; c.fillStyle = `rgba(255,70,60,${0.25 * bk})`; c.beginPath(); c.arc(o[0], o[1] - 248, 46, 0, TAU); c.fill(); c.fillStyle = '#ff5a4a'; c.beginPath(); c.arc(o[0], o[1] - 248, 9, 0, TAU); c.fill();
    for (let k = 0; k < 6; k++) { const p = HX(k, 300, 196), q = c.createRadialGradient(p[0], p[1], 2, p[0], p[1], 120); q.addColorStop(0, 'rgba(255,226,150,.9)'); q.addColorStop(0.2, 'rgba(255,206,110,.35)'); q.addColorStop(1, 'rgba(255,206,110,0)'); c.fillStyle = q; c.beginPath(); c.arc(p[0], p[1], 120, 0, TAU); c.fill(); c.fillStyle = '#fff6dc'; c.beginPath(); c.arc(p[0], p[1], 8, 0, TAU); c.fill(); }
    quad(mid + 10, GX + GY - 1);
    for (const s of SP) { const u = fr(t * s[3] + s[2]), a = s[0] * TAU, q = 300 + 30 * s[1], p = P(CXx + Math.cos(a) * q, CYy + Math.sin(a) * q, 10 + 150 * 4 * u * (1 - u) * (0.3 + 0.5 * s[1])); c.globalAlpha = 0.7 * hp(u); c.fillStyle = '#dff0ff'; c.beginPath(); c.arc(p[0], p[1], 3 + 4 * s[1], 0, TAU); c.fill(); } c.globalAlpha = 1;
  }} />;
};
