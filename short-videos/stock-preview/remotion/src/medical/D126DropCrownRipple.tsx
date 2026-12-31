import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Minimal: setitik darah jatuh ke kolam merah berkilat, riak bulat merebak dalam perspektif rendah, ruang putih. */
const D = 4, CX = 1240, CY = 800, SQ = 0.24; // 4 titisan setiap loop
export const D126DropCrownRipple: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    let q: CanvasGradient = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#ffffff'); q.addColorStop(0.5, '#fbf3f1'); q.addColorStop(0.56, '#f6e6e3'); q.addColorStop(1, '#fdf8f6'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    q = g.createRadialGradient(0, 0, 100, 0, 0, 900); q.addColorStop(0, 'rgba(190,60,70,0.34)'); q.addColorStop(0.75, 'rgba(210,110,110,0.14)'); q.addColorStop(1, 'rgba(210,110,110,0)'); g.save(); g.translate(CX, CY + 40); g.scale(1, 0.27); g.fillStyle = q; g.fillRect(-920, -920, 1840, 1840); g.restore();
    const u = (t * D) % 1, hz = (r: number) => { let h = 0; for (let k = 0; k < 4; k++) { const a = u + k - 0.32; if (a <= 0) continue; const f = a * 330, w = Math.exp(-(((r - f) / 74) ** 2)); h += w * Math.sin((r - f) / 19) * 15 * Math.exp(-a * 0.75) * Math.min(1, a * 6); } return h * Math.min(1, Math.max(0, (640 - r) / 170)); };
    // kolam: gelang sepusat dari luar ke dalam, cahaya ikut cerun riak
    const RM = 660, N = 220;
    const edge = (r: number, dy: number) => { g.beginPath(); for (let i = 0; i <= 90; i++) { const a = (i / 90) * TAU, rr = r * (1 + 0.014 * Math.sin(3 * a + 1) + 0.01 * Math.sin(5 * a)); g.lineTo(CX + Math.cos(a) * rr, CY + Math.sin(a) * rr * SQ + dy); } g.closePath(); };
    edge(RM + 3, 15); g.fillStyle = '#6e0c1e'; g.fill(); edge(RM + 1, 7); g.fillStyle = '#a3172e'; g.fill();
    for (let i = N; i >= 1; i--) {
      const r = (i / N) * RM, h = hz(r), s = hz(r + 4) - hz(r - 4), G = g.createLinearGradient(0, CY - r * SQ, 0, CY + r * SQ), c = (k: number) => { const m = [176, 18, 42].map((v) => Math.round(Math.max(0, Math.min(255, v + k * 20 + (k > 0 ? k * 10 : k * 4))))); return `rgb(${m.join()})`; };
      G.addColorStop(0, c(s * 1.1 + 0.2)); G.addColorStop(0.5, c(0.2 * s)); G.addColorStop(1, c(-s * 1.1 - 0.5)); g.fillStyle = G; edge(r, -h); g.fill();
    }
    // pantulan tingkap lembut
    q = g.createLinearGradient(CX - 470, 0, CX - 130, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.5, 'rgba(255,230,230,0.42)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = CX - 470 + i * 8.5; g.lineTo(x, CY - 78 - hz(Math.hypot(x - CX, 78 / SQ)) * 0.9); } for (let i = 40; i >= 0; i--) { const x = CX - 470 + i * 8.5; g.lineTo(x, CY - 38 - hz(Math.hypot(x - CX, 38 / SQ)) * 0.9); } g.fill();
    // jet Worthington dan titik kedua
    const j = Math.max(0, Math.min(1, (u - 0.44) / 0.34)), jh = j > 0 ? Math.sin(Math.PI * j) * 108 : 0;
    const ball = (x: number, y: number, r: number, st: number) => { q = g.createRadialGradient(x - r * 0.35, y - r * 0.3, r * 0.06, x, y, r * 1.25 * st); q.addColorStop(0, '#ff8d92'); q.addColorStop(0.3, '#d92644'); q.addColorStop(0.75, '#a01230'); q.addColorStop(1, '#6a081f'); g.fillStyle = q; };
    if (jh > 2) { ball(CX, CY - jh * 0.6, 60, 1.2); g.beginPath(); g.moveTo(CX - 74, CY + 3); g.bezierCurveTo(CX - 26, CY - 4, CX - 13, CY - jh * 0.45, CX - 14, CY - jh); g.arc(CX, CY - jh, 14, Math.PI, TAU); g.bezierCurveTo(CX + 13, CY - jh * 0.45, CX + 26, CY - 4, CX + 74, CY + 3); g.fill(); ball(CX, CY - jh * 1.36 - 14, 17, 1); g.beginPath(); g.arc(CX, CY - jh * 1.36 - 14, 16 * Math.min(1, jh / 34), 0, TAU); g.fill(); }
    // mahkota percikan
    const s = (u - 0.32) / 0.2; if (s > 0 && s < 1) { const cr = 46 + s * 78, ch = Math.sin(Math.PI * Math.min(1, s * 1.05)) * 62; for (let i = 0; i < 15; i++) { const a = (i / 15) * TAU, x = CX + Math.cos(a) * cr, y = CY + Math.sin(a) * cr * SQ, x2 = CX + Math.cos(a) * (cr + 26 * s), y2 = CY + Math.sin(a) * (cr + 26 * s) * SQ - ch * (0.8 + 0.3 * Math.sin(i * 2.6)); g.fillStyle = Math.sin(a) > 0 ? '#c01f3c' : '#8c0f2a'; g.beginPath(); g.moveTo(x - 15, y); g.quadraticCurveTo(x, y - ch * 0.3, x2 - 3, y2); g.lineTo(x2 + 3, y2); g.quadraticCurveTo(x, y - ch * 0.3, x + 15, y); g.fill(); ball(x2, y2, 8, 1); g.beginPath(); g.arc(x2, y2, 7 * Math.min(1, ch / 24), 0, TAU); g.fill(); } }
    // titik jatuh: bayang + badan
    const f = ((u - 0.32 + 1) % 1), fall = (f - 0.42) / 0.58; if (fall > 0) {
      const y = -90 + (CY + 50) * fall * fall, st = 1 + 0.22 * fall, r = 43, wob = 1 + 0.05 * Math.sin(fall * 26); if (y < CY + 26) {
        g.save(); if (y > CY - 60) { g.beginPath(); g.rect(0, 0, W, CY + 4); g.clip(); } g.translate(CX, y); g.scale(1 / wob, wob * st); q = g.createRadialGradient(-14, -14, 2, 0, 0, 56); q.addColorStop(0, '#ff7f88'); q.addColorStop(0.35, '#d41f3e'); q.addColorStop(0.8, '#960f2c'); q.addColorStop(1, '#5e061b'); g.fillStyle = q; g.beginPath(); g.moveTo(0, -r * 1.75); g.bezierCurveTo(r * 0.3, -r * 0.95, r, -r * 0.55, r, r * 0.1); g.arc(0, r * 0.1, r, 0, Math.PI); g.bezierCurveTo(-r, -r * 0.55, -r * 0.3, -r * 0.95, 0, -r * 1.75); g.fill(); g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(-15, -8, 6, 13, 0.4, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,170,170,0.5)'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.arc(0, 4, 32, 0.3, 1.5); g.stroke(); g.restore(); }
      const k = fall ** 3; g.fillStyle = `rgba(70,4,20,${0.34 * k})`; g.beginPath(); g.ellipse(CX, CY, 74 - 20 * k, (74 - 20 * k) * SQ, 0, 0, TAU); g.fill();
    }
  }, [t]);
  return <AbsoluteFill style={{background: '#fff'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
