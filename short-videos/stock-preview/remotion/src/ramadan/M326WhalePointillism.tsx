import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Paus bongkok daripada ribuan titik cahaya, berenang dalam laut bintang. Badan beralun dari kepala ke ekor. */
type D = {x: number; y: number; r: number; c: string; p: number; k: number};
let pts: {body: D[]; fin: D[]; fluke: D[]; bg: D[]} | null = null;
const inside = (c: CanvasRenderingContext2D, d: string, box: number[], n: number, r: () => number, col: (x: number, y: number) => [string, number]) => {
  const p = new Path2D(d), o: D[] = []; let g = 0;
  while (o.length < n && g++ < n * 30) { const x = box[0] + r() * (box[2] - box[0]), y = box[1] + r() * (box[3] - box[1]); if (!c.isPointInPath(p, x, y)) continue; const [cc, s] = col(x, y); o.push({x, y, r: s * (0.7 + r() * 0.7), c: cc, p: r(), k: 1 + Math.floor(r() * 3)}); }
  return o;
};
// kepala di kiri (x -520), pangkal ekor di kanan (x 430)
const BODY = 'M-520 -10C-500 -70 -420 -112 -300 -122C-160 -134 0 -120 120 -96C140 -120 170 -124 186 -112C182 -100 184 -90 190 -84C290 -60 380 -26 450 0C440 12 430 18 410 22C300 40 180 90 20 130C-140 164 -320 150 -420 100C-490 66 -530 40 -520 -10Z';
const FIN = 'M-190 90C-150 80 -120 90 -100 110C-60 190 -10 260 60 320C0 310 -90 260 -140 200C-170 160 -190 120 -190 90Z';
const FLUKE = 'M430 4C480 -20 520 -70 590 -110C600 -60 580 -20 530 8C580 24 610 60 610 110C550 90 490 50 430 14Z';
export const M326WhalePointillism: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(1, 0, 0, 1, 0, 0);
    if (!pts) {
      const r = mulberry32(26);
      const bc = (x: number, y: number): [string, number] => { const belly = y > 22 + (x + 520) * 0.02 && x < 180; const top = (y + 130) / 260; const groove = belly && Math.floor((y + x * 0.06) / 13) % 2 === 0; if (belly) return groove ? ['#e9e4ff', 3.6] : ['#8f93e6', 2.6]; return [['#2f6fd6', '#4a8df0', '#6a5be0', '#8a6cf0', '#3fb7e0', '#a9c8ff'][Math.floor(r() * 5 + (top < 0.16 ? 1 : 0))], 3.2]; };
      const bg = Array.from({length: 5200}, () => { const x = r() * W, y = r() * H, b = Math.sin(y / 74 + 1.6 * Math.sin(x / 330) + 0.8 * Math.sin(x / 140 + y / 210)); return {x, y, r: 1.2 + r() * 2.4 + (b > 0.6 ? 1.2 : 0), c: b > 0.55 ? ['#5a63d8', '#7d6be6', '#4fb0e0'][Math.floor(r() * 3)] : b > -0.1 ? ['#2f3a9c', '#3a349a'][Math.floor(r() * 2)] : '#1c2470', p: r(), k: 1 + Math.floor(r() * 2)}; });
      pts = {bg, body: inside(c, BODY, [-530, -140, 460, 170], 6400, r, bc), fin: inside(c, FIN, [-200, 70, 70, 330], 900, r, (x, y) => [y - x * 0.9 > 220 ? '#e9e4ff' : ['#4a8df0', '#6a5be0', '#a9c8ff'][Math.floor(r() * 3)], 3.2]), fluke: inside(c, FLUKE, [420, -120, 620, 120], 1100, r, () => [['#4a8df0', '#6a5be0', '#a9c8ff', '#8a6cf0'][Math.floor(r() * 4)], 3.2])};
    }
    c.setTransform(2, 0, 0, 2, 0, 0); const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#1a1c66'); sky.addColorStop(0.5, '#10124a'); sky.addColorStop(1, '#080a2c'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
    const dot = (x: number, y: number, r: number) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
    // arus bintang: titik mengalir dalam gelung kecil mengikut jalur
    for (const d of pts.bg) { const a = 26 + d.r * 5, dx = wave(t, 1, d.p) * a, dy = wave(t, 1, d.p + 0.25) * 7 + wave(t, 1, -d.x / 1500) * 12; c.globalAlpha = 0.55 + 0.4 * wave(t, d.k, d.p * 3); c.fillStyle = d.c; dot(d.x + dx, d.y + dy, d.r); }
    // sabit titik + halo
    const r2 = mulberry32(5); for (let i = 0; i < 900; i++) { const a = r2() * TAU, R = 118 * Math.sqrt(r2()), x = R * Math.cos(a), y = R * Math.sin(a), m = Math.hypot(x - 44, y + 30) > 94, q = r2(); if (m) { c.globalAlpha = 0.95; c.fillStyle = q > 0.5 ? '#fff0c0' : '#ffd98a'; dot(1560 + x, 220 + y, 2 + q * 2.6); } else i -= 0.2; }
    for (let i = 0; i < 420; i++) { const a = r2() * TAU, k = Math.floor(r2() * 5), R = 150 + k * 27 + wave(t, 2, -k / 5) * 7; c.globalAlpha = 0.5 - k * 0.08; c.fillStyle = '#ffe3a4'; dot(1560 + R * Math.cos(a + (TAU * t) / 1 * (k % 2 ? 1 : -1) * 0), 220 + R * Math.sin(a), 1.8); }
    // deformasi renang
    const cx = 900 + wave(t, 1, 0.1) * 46, cy = 560 + wave(t, 1) * 34, S = 1.22, tl = -0.1 + 0.05 * wave(t, 1, 0.2);
    const map = (x: number, y: number): [number, number] => { const u = (x + 520) / 1100, A = 10 + 96 * u * u, h = A * wave(t, 2, -u * 0.55), sl = (A * TAU * 0.55 * Math.cos(TAU * (2 * t - u * 0.55)) * -1) / 1100; const X = x - y * sl, Y = y + h, q = X * S, w = Y * S; return [cx + q * Math.cos(tl) - w * Math.sin(tl), cy + q * Math.sin(tl) + w * Math.cos(tl)]; };
    // siluet lembut supaya bentuk padat
    c.globalAlpha = 0.9; c.fillStyle = '#1b1f72'; c.beginPath(); const out = [[-520, -10], [-460, -88], [-300, -122], [-100, -128], [110, -96], [170, -116], [190, -84], [320, -44], [440, -4], [590, -106], [530, 8], [606, 106], [430, 18], [300, 42], [160, 90], [20, 130], [-140, 152], [-320, 144], [-420, 100], [-500, 56]]; out.forEach(([x, y], i) => { const p = map(x, y), n = out[(i + 1) % out.length], m = map((x + n[0]) / 2, (y + n[1]) / 2); if (!i) c.moveTo(...map((out[19][0] + x) / 2, (out[19][1] + y) / 2)); c.quadraticCurveTo(p[0], p[1], m[0], m[1]); }); c.fill();
    const tw = (d: D) => { c.globalAlpha = 0.78 + 0.22 * wave(t, d.k, d.p); c.fillStyle = d.c; };
    for (const d of [...pts.body, ...pts.fluke]) { tw(d); const p = map(d.x, d.y); dot(p[0], p[1], d.r * 1.18); }
    const fa = 0.34 * wave(t, 2, 0.1) + 0.12, fx = -150, fy = 96; for (const d of pts.fin) { tw(d); const X = d.x - fx, Y = d.y - fy, p = map(fx + X * Math.cos(fa) - Y * Math.sin(fa), fy + X * Math.sin(fa) + Y * Math.cos(fa)); dot(p[0], p[1], d.r * 1.18); }
    // garis mulut + mata
    c.globalAlpha = 1; c.fillStyle = '#0a0c34'; for (let i = 0; i < 40; i++) { const u = i / 39, p = map(-516 + u * 210, 6 + 34 * Math.sin(u * 2.2)); dot(p[0], p[1], 3.4); } { const p = map(-292, 26); c.fillStyle = '#0a0c34'; dot(p[0], p[1], 13); c.fillStyle = '#fff'; dot(p[0] - 4, p[1] - 4, 4.4); }
    // kilau sepanjang badan
    for (let i = 0; i < 60; i++) { const u = ((i / 60) + t) % 1, p = map(-470 + u * 880, -96 + u * u * 84 - 6 * Math.sin(i)); c.globalAlpha = 0.9 * Math.sin(u * Math.PI); c.fillStyle = '#ffffff'; dot(p[0], p[1], 2.6 + (i % 3)); }
    // buih
    for (let i = 0; i < 70; i++) { const u = (i * 0.618 + t * (1 + (i % 2))) % 1, x = cx - 660 + (i % 9) * 15 + wave(u, 2, i * 0.3) * 18, y = cy + 40 - u * 520; c.globalAlpha = 0.8 * Math.sin(u * Math.PI); c.fillStyle = '#cfe6ff'; dot(x, y, 2 + (i % 5) * 1.3); }
    c.globalAlpha = 1;
  });
  return <AbsoluteFill style={{background: '#10124a'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
