import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Makro: softgel minyak ikan emas lutsinar bergolek ulang-alik atas permukaan putih, kaustik cahaya mengikut. */
const r = mulberry32(285);
const G = [[1330, 640, 1.55, 0.3], [1000, 860, 1.12, -0.5], [1640, 880, 1.2, 0.9], [760, 640, 0.86, 0.1], [1560, 380, 0.9, -0.3], [1090, 420, 0.8, 0.8], [500, 890, 0.92, -0.9], [1840, 580, 0.78, 0.4]].map(([x, y, s, a], i) => ({x, y, s, a, p: i * 0.137, d: i % 2 ? 1 : -1, amp: 26 + r() * 30})).sort((a, b) => a.y - b.y);
export const D285SoftgelGold: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1;
    const bg = g.createLinearGradient(0, 0, W * 0.6, H); bg.addColorStop(0, '#fffdf8'); bg.addColorStop(0.6, '#fdf3dd'); bg.addColorStop(1, '#f3dcae'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // bokeh emas belakang
    const q = mulberry32(9); for (let i = 0; i < 16; i++) {const x = 700 + q() * 1200, y = q() * 240, R = 40 + q() * 80, m = g.createRadialGradient(x, y, 0, x, y, R); m.addColorStop(0, 'rgba(255,205,110,0.4)'); m.addColorStop(0.85, 'rgba(255,205,110,0.26)'); m.addColorStop(1, 'rgba(255,205,110,0)'); g.fillStyle = m; g.beginPath(); g.arc(x + Math.sin(TAU * (t + i * 0.13)) * 14, y, R, 0, TAU); g.fill();}
    const pose = G.map((o) => {const w = Math.sin(TAU * (t + o.p)) * o.amp; return {...o, px: o.x - Math.sin(o.a) * w * o.d, py: o.y + Math.cos(o.a) * w * o.d * 0.5, roll: (w / (74 * o.s)) * o.d};});
    const cap = (L: number, R: number, k = 1) => {g.beginPath(); g.moveTo(-L, -R * k); g.bezierCurveTo(-L * 0.4, -R * 1.06 * k, L * 0.4, -R * 1.06 * k, L, -R * k); g.bezierCurveTo(L + R * 1.2, -R * 0.9 * k, L + R * 1.2, R * 0.9 * k, L, R * k); g.bezierCurveTo(L * 0.4, R * 1.06 * k, -L * 0.4, R * 1.06 * k, -L, R * k); g.bezierCurveTo(-L - R * 1.2, R * 0.9 * k, -L - R * 1.2, -R * 0.9 * k, -L, -R * k); g.closePath();};
    // bayang + kaustik
    for (const o of pose) {
      const L = 84 * o.s, R = 74 * o.s;
      g.save(); g.translate(o.px + 40 * o.s, o.py + 62 * o.s); g.rotate(o.a); g.scale(1, 0.62); const s = g.createRadialGradient(0, 0, R * 0.4, 0, 0, L + R * 1.4); s.addColorStop(0, 'rgba(150,84,6,0.6)'); s.addColorStop(0.55, 'rgba(190,120,20,0.32)'); s.addColorStop(1, 'rgba(200,140,40,0)'); g.fillStyle = s; g.beginPath(); g.arc(0, 0, L + R * 1.4, 0, TAU); g.fill(); g.restore();
      g.save(); g.translate(o.px + 128 * o.s, o.py + 104 * o.s); g.rotate(o.a + 0.1); const c = g.createRadialGradient(-10, 0, 0, 0, 0, L * 1.25); c.addColorStop(0, 'rgba(255,250,205,0.98)'); c.addColorStop(0.3, 'rgba(255,212,90,0.75)'); c.addColorStop(1, 'rgba(255,190,50,0)'); g.scale(1, 0.4 + 0.07 * Math.sin(TAU * (2 * t + o.p))); g.fillStyle = c; g.beginPath(); g.arc(0, 0, L * 1.25, 0, TAU); g.fill(); g.restore();
      g.save(); g.translate(o.px + 120 * o.s, o.py + 100 * o.s); g.rotate(o.a); g.strokeStyle = 'rgba(255,246,190,0.75)'; g.lineWidth = 3.5 * o.s; for (let k = 0; k < 3; k++) {g.beginPath(); g.ellipse(-14 + k * 14, k * 4, L * (0.95 - k * 0.2), R * (0.34 - k * 0.07) * (1 + 0.14 * Math.sin(TAU * (2 * t + o.p + k * 0.2))), 0, 0.2, 2.8); g.stroke();} g.restore();
    }
    for (const o of pose) {
      const L = 84 * o.s, R = 74 * o.s; g.save(); g.translate(o.px, o.py); g.rotate(o.a);
      const ly = -Math.cos(o.a), lx = -Math.sin(o.a), b = g.createLinearGradient(0, -R, 0, R); b.addColorStop(0, '#c9780c'); b.addColorStop(0.16, '#f0a51e'); b.addColorStop(0.48, '#ffc53a'); b.addColorStop(0.78, '#ffe48a'); b.addColorStop(0.93, '#ffcf50'); b.addColorStop(1, '#b86c0a'); g.fillStyle = b; cap(L, R); g.fill();
      g.save(); cap(L, R); g.clip();
      // cahaya dalaman
      const inn = g.createRadialGradient(L * 0.35, R * 0.5, 0, L * 0.35, R * 0.5, L * 1.3); inn.addColorStop(0, 'rgba(255,250,200,0.95)'); inn.addColorStop(0.5, 'rgba(255,220,110,0.4)'); inn.addColorStop(1, 'rgba(255,200,60,0)'); g.fillStyle = inn; g.fillRect(-L * 2.2, -R, L * 4.4, R * 2);
      const e1 = g.createRadialGradient(-L * 1.0, 0, R * 0.3, -L * 0.7, 0, R * 1.5); e1.addColorStop(0, 'rgba(180,96,4,0)'); e1.addColorStop(0.75, 'rgba(180,96,4,0)'); e1.addColorStop(1, 'rgba(180,96,4,0.0)'); g.fillStyle = e1; g.fillRect(-L * 2.2, -R, L * 4.4, R * 2);
      // jahitan softgel: garis lengkung bergerak bila berguling
      const sy = Math.sin(o.roll * 1.2 + o.p * 6) * R * 0.92, sz = Math.cos(o.roll * 1.2 + o.p * 6); g.strokeStyle = `rgba(150,78,0,${sz > 0 ? 0.55 : 0.2})`; g.lineWidth = 4 * o.s; g.beginPath(); g.moveTo(-L - R, 0); g.bezierCurveTo(-L * 0.7, sy * 1.2, L * 0.7, sy * 1.2, L + R, 0); g.stroke(); g.strokeStyle = `rgba(255,248,205,${sz > 0 ? 0.7 : 0.2})`; g.lineWidth = 2.4 * o.s; g.beginPath(); g.moveTo(-L - R, 4); g.bezierCurveTo(-L * 0.7, sy * 1.2 + 5 * o.s, L * 0.7, sy * 1.2 + 5 * o.s, L + R, 4); g.stroke();
      // gelembung udara
      const bx = Math.sin(TAU * (t + o.p)) * L * 0.5, by = -R * 0.42; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 2.4 * o.s; g.fillStyle = 'rgba(255,246,200,0.35)'; g.beginPath(); g.ellipse(bx, by, 15 * o.s, 11 * o.s, 0, 0, TAU); g.fill(); g.stroke();
      g.restore();
      g.strokeStyle = 'rgba(150,82,4,0.5)'; g.lineWidth = 2.5; cap(L, R); g.stroke();
      // kilauan
      const hy = ly * R * 0.62, hx = lx * R * 0.2; const h = g.createLinearGradient(0, hy - 14 * o.s, 0, hy + 16 * o.s); h.addColorStop(0, 'rgba(255,255,255,0.98)'); h.addColorStop(1, 'rgba(255,255,255,0.25)'); g.fillStyle = h; g.beginPath(); g.ellipse(hx - L * 0.12, hy, L * 0.86, 11 * o.s, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(hx + L * 1.12, hy * 0.86, 13 * o.s, 7 * o.s, 0.5, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(255,255,235,0.65)'; g.lineWidth = 5 * o.s; g.lineCap = 'round'; g.beginPath(); g.moveTo(-L * 0.9, -hy * 1.32); g.quadraticCurveTo(0, -hy * 1.44, L * 0.9, -hy * 1.32); g.stroke();
      g.restore();
    }
    const f = g.createLinearGradient(0, H - 220, 0, H); f.addColorStop(0, 'rgba(255,246,226,0)'); f.addColorStop(1, 'rgba(255,240,208,0.55)'); g.fillStyle = f; g.fillRect(0, H - 220, W, 220);
  });
  return <AbsoluteFill style={{background: '#fdf3dd'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
