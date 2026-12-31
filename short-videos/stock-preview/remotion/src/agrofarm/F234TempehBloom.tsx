import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Makro dari atas: soya di atas daun pisang; hifa putih merebak dari celah biji lalu surut (gelombang tumbuh). */
const X0 = 760, Y0 = 170, BW = 980, BH = 740;
const BEANS = (() => { const r = mulberry32(17), o: {x: number; y: number; a: number; s: number; c: number; z: number}[] = []; for (let j = 0; j < 13; j++) for (let i = 0; i < 15; i++) o.push({x: X0 + 40 + (i + (j % 2) * 0.5 + (r() - 0.5) * 0.4) * 62, y: Y0 + 34 + (j + (r() - 0.5) * 0.4) * 56, a: r() * TAU, s: 0.88 + r() * 0.24, c: r(), z: r()}); return o.sort((a, b) => a.z - b.z); })();
const HY = (() => { const r = mulberry32(29); return Array.from({length: 4300}, () => { const x = X0 + r() * BW, y = Y0 + r() * BH, a = r() * TAU, d = Math.hypot((x - X0 - BW * 0.5) / (BW * 0.5), (y - Y0 - BH * 0.5) / (BH * 0.5)); return {x, y, a, l: 26 + r() * 54, b: (r() - 0.5) * 1.8, d, w: 0.8 + r() * 1.7, o: 0.35 + r() * 0.6, p: r()}; }); })();
const edge = (() => { const r = mulberry32(3); return Array.from({length: 220}, (_, i) => { const u = i / 220 * 4, s = Math.floor(u), f = u - s; return [s === 0 ? X0 + f * BW : s === 1 ? X0 + BW : s === 2 ? X0 + BW - f * BW : X0, s === 0 ? Y0 : s === 1 ? Y0 + f * BH : s === 2 ? Y0 + BH : Y0 + BH - f * BH, (r() - 0.5) * 16]; }); })();

export const F234TempehBloom: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    // daun pisang
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#6fa844'); bg.addColorStop(0.45, '#3f7f35'); bg.addColorStop(1, '#1d4a26'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.save(); g.translate(330, 0); g.rotate(0.1);
    for (let i = -60; i < 130; i++) { const y = i * 15, r = mulberry32(i + 500), c = Math.sin(i * 0.5) * 0.5 + r() * 0.5; for (const d of [-1, 1]) { g.strokeStyle = c > 0.4 ? 'rgba(196,232,120,0.28)' : 'rgba(10,46,20,0.3)'; g.lineWidth = 2 + r() * 4; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(d * 700, y - 90, d * 1900, y - 330); g.stroke(); } }
    const rib = g.createLinearGradient(-26, 0, 26, 0); rib.addColorStop(0, '#2f6a2c'); rib.addColorStop(0.3, '#cfe58a'); rib.addColorStop(0.6, '#93c058'); rib.addColorStop(1, '#23552a'); g.fillStyle = rib; g.fillRect(-24, -200, 48, 1700); g.restore();
    // embun di daun
    for (let i = 0; i < 40; i++) { const r = mulberry32(i + 70), x = r() * 720, y = r() * H, s = (4 + r() * 13) * (0.92 + 0.08 * Math.sin(TAU * (t + r()))); g.fillStyle = 'rgba(8,40,18,0.35)'; g.beginPath(); g.ellipse(x + 2, y + s * 0.4, s, s * 0.9, 0, 0, TAU); g.fill(); const f = g.createRadialGradient(x - s * 0.2, y + s * 0.3, 0, x, y, s); f.addColorStop(0, 'rgba(220,250,170,0.85)'); f.addColorStop(1, 'rgba(120,180,80,0.5)'); g.fillStyle = f; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.95)'; g.beginPath(); g.ellipse(x - s * 0.35, y - s * 0.4, s * 0.26, s * 0.17, -0.6, 0, TAU); g.fill(); }
    // bayang + kepingan
    for (let i = 5; i > 0; i--) { g.fillStyle = 'rgba(6,24,10,0.11)'; g.beginPath(); g.roundRect(X0 - 4 + i * 5, Y0 + i * 8, BW + 14, BH + 14, 44); g.fill(); }
    g.save(); g.beginPath(); edge.forEach((e, i) => { const x = e[0] + e[2] * 0.5, y = e[1] + e[2] * 0.5; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fillStyle = '#6b4a24'; g.fill(); g.clip();
    // gelombang tumbuh: dari tengah ke tepi dan kembali
    const gr = (d: number, p: number) => { const v = 0.56 - 0.56 * Math.cos(TAU * (t + 0.18)) * 1.0; return Math.max(0, Math.min(1, (v * 1.55 - d * 0.62 - p * 0.24 + 0.12) * 1.7)); };
    for (const b of BEANS) {
      g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.scale(b.s, b.s);
      g.fillStyle = 'rgba(40,20,4,0.5)'; g.beginPath(); g.ellipse(4, 7, 39, 31, 0, 0, TAU); g.fill();
      const c = b.c, f = g.createRadialGradient(-10, -10, 3, 0, 0, 40); f.addColorStop(0, '#fff2c8'); f.addColorStop(0.5, c > 0.5 ? '#eccb86' : '#e2bb70'); f.addColorStop(1, c > 0.5 ? '#b5893f' : '#9c7030'); g.fillStyle = f; g.beginPath(); g.ellipse(0, 0, 38, 30, 0, 0, TAU); g.fill();
      if (c > 0.35) { g.strokeStyle = 'rgba(120,76,24,0.7)'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-36, 0); g.quadraticCurveTo(0, 5, 36, 0); g.stroke(); g.strokeStyle = 'rgba(255,248,220,0.6)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-34, 3); g.quadraticCurveTo(0, 8, 34, 3); g.stroke(); }
      g.restore();
      const q = gr(Math.hypot((b.x - X0 - BW / 2) / (BW / 2), (b.y - Y0 - BH / 2) / (BH / 2)), b.z); g.fillStyle = `rgba(255,253,244,${q * 0.66})`; g.beginPath(); g.ellipse(b.x, b.y, 44, 38, b.a, 0, TAU); g.fill();
    }
    for (const h of HY) {
      const k = gr(h.d, h.p); if (k <= 0.01) continue; const l = h.l * k, a = h.a + Math.sin(TAU * (t * 2 + h.p)) * 0.05, mx = h.x + Math.cos(a) * l * 0.5, my = h.y + Math.sin(a) * l * 0.5, ex = h.x + Math.cos(a + h.b * k) * l, ey = h.y + Math.sin(a + h.b * k) * l;
      g.strokeStyle = 'rgba(110,80,40,0.16)'; g.lineWidth = h.w * 1.5; g.beginPath(); g.moveTo(h.x + 1.5, h.y + 3); g.quadraticCurveTo(mx + 1.5, my + 3, ex + 1.5, ey + 3); g.stroke();
      g.strokeStyle = `rgba(255,254,248,${h.o * Math.min(1, k * 2.4)})`; g.lineWidth = h.w; g.beginPath(); g.moveTo(h.x, h.y); g.quadraticCurveTo(mx, my, ex, ey); g.stroke();
      if (h.p > 0.45) { const a2 = a + (h.p > 0.72 ? 0.8 : -0.8); g.lineWidth = h.w * 0.7; g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + Math.cos(a2) * l * 0.42, my + Math.sin(a2) * l * 0.42); g.stroke(); }
    }
    g.restore();
    const v = g.createRadialGradient(1150, 420, 300, 1000, 540, 1250); v.addColorStop(0, 'rgba(255,250,220,0.12)'); v.addColorStop(0.5, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(4,20,8,0.5)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#3f7f35'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
