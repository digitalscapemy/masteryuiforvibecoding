import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lebuh raya balik kampung: jejak cahaya putih datang dan merah pergi menuju kampung bermasjid di lembah. */
const r = mulberry32(362);
// jalan: s 0 (dekat kamera) .. 1 (ufuk)
const road = (s: number) => { const p = Math.pow(1 - s, 2.6), y = 470 + p * 760, x = 1250 + Math.sin(s * 7.2 + 0.4) * (60 + 520 * Math.pow(1 - s, 1.2)) * (0.35 + 0.65 * s) - 560 * p; return {x, y, w: 5 + 640 * p}; };
const CARS = Array.from({length: 84}, (_, i) => ({red: i % 2 === 0, lane: (i % 3) - 1, o: r(), k: 1 + (i % 3 === 0 ? 1 : 0), len: 0.05 + r() * 0.09, tw: 0.5 + r() * 0.6, hue: r()}));
const PALM = Array.from({length: 150}, () => { const s = Math.pow(r(), 0.75); return {s, side: r() < 0.5 ? -1 : 1, off: 1.15 + r() * (2 + s * 26), h: 0.7 + r() * 0.6, p: r()}; }).sort((a, b) => b.s - a.s);
const STARS = Array.from({length: 190}, () => ({x: r() * W, y: r() * 380, s: 0.6 + r() * 1.7, p: r(), k: 1 + Math.floor(r() * 3)}));
const HOME = Array.from({length: 70}, () => ({x: 1000 + r() * 620, y: 486 + r() * 46, s: 1.6 + r() * 2.4, p: r()}));

export const M362HomewardHighway: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    const lin = (y0: number, y1: number, st: [number, string][]) => { const q = g.createLinearGradient(0, y0, 0, y1); st.forEach(([a, b]) => q.addColorStop(a, b)); return q; };
    g.fillStyle = lin(0, 560, [[0, '#070b22'], [0.5, '#1b2350'], [0.82, '#5a3a68'], [1, '#d9785a']]); g.fillRect(0, 0, W, 600);
    for (const s of STARS) { g.globalAlpha = Math.max(0.05, 0.55 + 0.45 * wave(t, s.k, s.p)); g.fillStyle = '#fff3d6'; g.beginPath(); g.arc(s.x, s.y, s.s, 0, TAU); g.fill(); } g.globalAlpha = 1;
    const mg = g.createRadialGradient(420, 210, 0, 420, 210, 260); mg.addColorStop(0, 'rgba(255,232,180,0.35)'); mg.addColorStop(1, 'rgba(255,232,180,0)'); g.fillStyle = mg; g.fillRect(100, 0, 640, 480);
    g.save(); g.translate(420, 210); g.rotate(-0.45); g.scale(0.72, 0.72); g.fillStyle = '#fff0c9'; g.fill(new Path2D('M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z')); g.restore();
    const hill = (y: number, a: number, f: number, p: number, c: string) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 24) g.lineTo(x, y + Math.sin(x / f + p) * a + Math.sin(x / (f * 0.37) + p * 2) * a * 0.35); g.lineTo(W, H); g.fill(); };
    hill(440, 40, 260, 0.5, '#4a3560'); hill(484, 26, 190, 2, '#2f2a52');
    // kampung berlampu di hujung jalan
    const hg = g.createRadialGradient(1300, 500, 0, 1300, 500, 420); hg.addColorStop(0, `rgba(255,190,110,${0.5 + 0.06 * wave(t, 1)})`); hg.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = hg; g.fillRect(860, 80, 900, 700);
    g.fillStyle = '#1b1838'; g.beginPath(); g.rect(1232, 470, 136, 50); g.fill(); g.beginPath(); g.moveTo(1252, 472); g.bezierCurveTo(1236, 424, 1286, 414, 1300, 382); g.bezierCurveTo(1314, 414, 1364, 424, 1348, 472); g.fill(); for (const x of [1212, 1388]) { g.fillRect(x - 6, 396, 12, 124); g.beginPath(); g.moveTo(x - 9, 398); g.lineTo(x, 362); g.lineTo(x + 9, 398); g.fill(); g.fillRect(x - 10, 420, 20, 5); }
    g.fillStyle = '#ffd27a'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(1250 + i * 20, 494, 5, Math.PI, 0); g.rect(1245 + i * 20, 494, 10, 14); g.fill(); }
    hill(520, 14, 150, 1, '#17203c');
    for (const h of HOME) { g.globalAlpha = 0.6 + 0.4 * wave(t, 2, h.p); g.fillStyle = h.p > 0.7 ? '#fff2cf' : '#ffb860'; g.beginPath(); g.arc(h.x, h.y + 14, h.s, 0, TAU); g.fill(); } g.globalAlpha = 1;
    g.fillStyle = lin(520, H, [[0, '#141d36'], [1, '#05070f']]); g.fillRect(0, 540, W, H);
    // badan jalan
    const strip = (a: number, b: number, c: string | CanvasGradient, s0 = 0, s1 = 1) => { g.fillStyle = c; g.beginPath(); const n = 70; for (let i = 0; i <= n; i++) { const q = road(s0 + ((s1 - s0) * i) / n); g.lineTo(q.x + q.w * a, q.y); } for (let i = n; i >= 0; i--) { const q = road(s0 + ((s1 - s0) * i) / n); g.lineTo(q.x + q.w * b, q.y); } g.fill(); };
    strip(-1.12, 1.12, '#262a45'); strip(-1, 1, lin(480, H, [[0, '#3a3454'], [1, '#141627']])); strip(-0.05, 0.05, '#4d5a4e'); strip(-0.99, -0.965, '#c9b98f'); strip(0.965, 0.99, '#c9b98f');
    for (let i = 0; i < 44; i++) for (const l of [-0.67, -0.37, 0.37, 0.67]) { const s = i / 44; strip(l - 0.008, l + 0.008, 'rgba(255,246,220,0.4)', s, s + 0.010); }
    // jejak cahaya
    g.globalCompositeOperation = 'lighter'; g.lineCap = 'butt';
    for (const c of CARS) {
      const u = (c.o + c.k * t) % 1, head = c.red ? u * 1.12 : 1.12 - u * 1.12, L = c.len * 1.6, base = c.red ? 0.52 : -0.52;
      for (const eye of [-0.055, 0.055]) for (let i = 0; i < 26; i++) {
        const f = i / 26, s0 = head + (c.red ? -1 : 1) * f * L, s1 = head + (c.red ? -1 : 1) * (f + 1 / 26) * L; if (s0 < -0.02 || s1 < -0.02 || s0 > 0.995 || s1 > 0.995) continue;
        const a = road(s0), b = road(s1), lx = base + c.lane * 0.3 + eye, al = (1 - f) ** 1.6 * Math.min(1, (1 - s0) * 7), wd = Math.max(1.1, a.w * 0.016 * c.tw);
        const col = c.red ? (c.hue > 0.8 ? '255,120,40' : '255,46,52') : c.hue > 0.6 ? '255,214,150' : '226,236,255';
        g.strokeStyle = `rgba(${col},${0.16 * al})`; g.lineWidth = wd * 5; g.beginPath(); g.moveTo(a.x + a.w * lx, a.y - a.w * 0.05); g.lineTo(b.x + b.w * lx, b.y - b.w * 0.05); g.stroke();
        g.strokeStyle = `rgba(${col},${0.85 * al})`; g.lineWidth = wd; g.stroke();
      }
    }
    g.globalCompositeOperation = 'source-over';
    // tiang lampu dan sawit tepi jalan
    const lamp = (s: number, sd: number) => { const q = road(s), x = q.x + q.w * 1.08 * sd, h = q.w * 0.62, y = q.y; g.strokeStyle = '#3d3a5c'; g.lineWidth = Math.max(1, q.w * 0.014); g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - h); g.lineTo(x - sd * q.w * 0.16, y - h * 1.06); g.stroke(); const lx = x - sd * q.w * 0.16, ly = y - h * 1.05, R = q.w * 0.24 + 5, gr = g.createRadialGradient(lx, ly, 0, lx, ly, R); gr.addColorStop(0, 'rgba(255,214,140,0.9)'); gr.addColorStop(0.15, 'rgba(255,190,110,0.4)'); gr.addColorStop(1, 'rgba(255,180,90,0)'); g.fillStyle = gr; g.fillRect(lx - R, ly - R, R * 2, R * 2); };
    for (let i = 12; i >= 0; i--) { lamp(0.1 + i * 0.068, 1); lamp(0.1 + i * 0.068, -1); }
    for (const p of PALM) { const q = road(p.s), sz = (10 + q.w * 0.36) * p.h, x = q.x + p.side * q.w * p.off, y = q.y + 4; if (x < -200 || x > W + 200) continue; g.strokeStyle = g.fillStyle = p.s > 0.6 ? '#121a33' : '#0a0f20'; g.lineWidth = sz * 0.09; g.beginPath(); g.moveTo(x, y); g.lineTo(x + sz * 0.05, y - sz); g.stroke(); for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + (i - 5) * 0.5 + wave(t, 2, p.p + i * 0.04) * 0.05, L = sz * 0.62; const ex = x + Math.cos(a) * L, ey = y - sz + Math.sin(a) * L * 0.75 + L * 0.3, mx = x + Math.cos(a) * L * 0.55, my = y - sz + Math.sin(a) * L * 0.75; g.beginPath(); g.moveTo(x, y - sz); g.quadraticCurveTo(mx, my - L * 0.1, ex, ey); g.quadraticCurveTo(mx, my + L * 0.12, x, y - sz + L * 0.1); g.fill(); } }
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
