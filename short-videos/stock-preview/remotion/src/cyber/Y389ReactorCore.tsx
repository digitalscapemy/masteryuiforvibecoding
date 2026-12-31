import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kolam teras reaktor dari atas serong: sinaran biru Cherenkov berdenyut, rod kawalan naik turun, gelembung, sebahagian rod merah terangkat sendiri. */
const CX = 1180, CY = 600, SQ = 0.56, S = 62;
const CELLS = (() => { const o: {x: number; y: number; q: number; r: number; d: number; rod: number}[] = []; for (let q = -5; q <= 5; q++) for (let r = -5; r <= 5; r++) { const s = -q - r; if (Math.abs(s) > 5) continue; const x = S * 1.732 * (q + r / 2), y = S * 1.5 * r; o.push({x, y, q, r, d: Math.hypot(x, y), rod: ((q - r) % 3 === 0 ? 1 : 0)}); } return o.sort((a, b) => a.y - b.y); })();
const BUB = (() => { const r = mulberry32(5); return Array.from({length: 150}, () => ({a: r() * TAU, d: Math.sqrt(r()) * 560, p: r(), k: 2 + Math.floor(r() * 4), s: 2 + r() * 7, w: r()})); })();
export const Y389ReactorCore: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    const al = Math.max(0, Math.sin(TAU * (t - 0.2))) ** 0.7, pu = 0.55 + 0.25 * Math.sin(TAU * t * 2) + 0.35 * al;
    c.fillStyle = '#02060f'; c.fillRect(0, 0, W, H);
    // dinding kolam
    const el = (rx: number, y: number) => { c.beginPath(); c.ellipse(CX, y, rx, rx * SQ, 0, 0, TAU); };
    c.fillStyle = '#0c1a2c'; el(930, CY - 40); c.fill(); c.strokeStyle = '#27415f'; c.lineWidth = 10; c.stroke(); c.strokeStyle = '#ffb52e'; c.lineWidth = 7; c.setLineDash([46, 40]); el(895, CY - 38); c.stroke(); c.setLineDash([]);
    const g = c.createRadialGradient(CX, CY, 40, CX, CY, 860); g.addColorStop(0, `rgba(120,225,255,${pu})`); g.addColorStop(0.35, `rgba(20,120,255,${0.9 * pu + 0.1})`); g.addColorStop(0.75, '#062a70'); g.addColorStop(1, '#03112e'); c.fillStyle = '#03112e'; el(860, CY - 10); c.fill(); c.save(); el(860, CY - 10); c.clip(); c.save(); c.translate(0, CY * (1 - SQ)); c.scale(1, SQ); c.fillStyle = g; c.fillRect(CX - 900, CY - 900, 1800, 1800); c.restore();
    // jubin dinding dalam air
    c.strokeStyle = 'rgba(130,200,255,0.13)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; c.beginPath(); c.moveTo(CX + Math.cos(a) * 620, CY + 40 + Math.sin(a) * 620 * SQ); c.lineTo(CX + Math.cos(a) * 860, CY - 10 + Math.sin(a) * 860 * SQ); c.stroke(); } [680, 750, 810].forEach((r, i) => { el(r, CY + 30 - i * 12); c.stroke(); });
    // teras heksagon
    const hex = (x: number, y: number, r: number) => { c.beginPath(); for (let k = 0; k < 6; k++) { const a = (k * 60 - 30) * Math.PI / 180, px = x + r * Math.cos(a), py = y + r * Math.sin(a) * SQ; if (k) c.lineTo(px, py); else c.moveTo(px, py); } c.closePath(); };
    CELLS.forEach((e) => {
      const x = CX + e.x, y = CY + e.y * SQ, w = 0.5 + 0.5 * Math.sin(TAU * (2 * t - e.d / 420)), b = Math.max(0, 1 - e.d / 640);
      c.fillStyle = '#04122b'; hex(x, y + 26, S - 4); c.fill(); c.fillStyle = `rgb(${Math.round(20 + 150 * b * w * pu + 40 * al * b)},${Math.round(80 + 150 * b * (0.4 + 0.6 * w) * pu + 20)},${Math.round(180 + 75 * b)})`; hex(x, y, S - 6); c.fill(); c.strokeStyle = `rgba(190,240,255,${0.35 + 0.5 * w * b})`; c.lineWidth = 3; c.stroke();
      for (let k = 0; k < 7; k++) { const a = k * TAU / 6, rr = k < 6 ? S * 0.52 : 0; c.fillStyle = '#052050'; c.beginPath(); c.ellipse(x + Math.cos(a) * rr, y + Math.sin(a) * rr * SQ, 10, 10 * SQ, 0, 0, TAU); c.fill(); c.fillStyle = `rgba(230,252,255,${0.4 + 0.6 * w * pu})`; c.beginPath(); c.ellipse(x + Math.cos(a) * rr, y + Math.sin(a) * rr * SQ, 5.5, 5.5 * SQ, 0, 0, TAU); c.fill(); }
      if (e.rod) { const bad = e.q > 0 || (e.q === 0 && e.r < 0), h = 70 + 34 * Math.sin(TAU * (t + e.d / 900 + 0.3)) * (bad ? 0 : 1) + (bad ? 130 * al : 0), hot = bad ? al : 0; c.globalCompositeOperation = 'source-over'; const lg = c.createLinearGradient(x - 15, 0, x + 15, 0), m = (a: number, b2: number) => Math.round(a * (1 - hot) + b2 * hot); lg.addColorStop(0, `rgb(${m(24, 110)},${m(48, 10)},${m(86, 20)})`); lg.addColorStop(0.35, `rgb(${m(190, 255)},${m(225, 120)},${m(250, 100)})`); lg.addColorStop(1, `rgb(${m(20, 90)},${m(50, 6)},${m(100, 14)})`); c.fillStyle = lg; c.beginPath(); c.moveTo(x - 15, y - h); c.lineTo(x - 15, y); c.ellipse(x, y, 15, 15 * SQ, 0, Math.PI, 0, true); c.lineTo(x + 15, y - h); c.fill(); c.fillStyle = `rgb(${m(214, 255)},${m(240, 150)},${m(255, 130)})`; c.beginPath(); c.ellipse(x, y - h, 15, 15 * SQ, 0, 0, TAU); c.fill(); c.fillStyle = `rgb(${m(20, 120)},${m(60, 10)},${m(120, 10)})`; c.beginPath(); c.ellipse(x, y - h, 7, 7 * SQ, 0, 0, TAU); c.fill(); for (let j = 1; j < 3; j++) { c.strokeStyle = 'rgba(5,20,50,0.55)'; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y - h + j * 22, 15, 15 * SQ, 0, 0, Math.PI); c.stroke(); } }
    });
    // sinaran + kaustik
    c.globalCompositeOperation = 'lighter'; const gl = c.createRadialGradient(CX, CY, 0, CX, CY, 700); gl.addColorStop(0, `rgba(90,200,255,${0.42 * pu})`); gl.addColorStop(0.5, `rgba(20,110,255,${0.26 * pu})`); gl.addColorStop(1, 'rgba(0,60,255,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(160,225,255,0.17)'; c.lineWidth = 5; for (let i = 0; i < 16; i++) { const y0 = 180 + i * 56; c.beginPath(); for (let x = 260; x <= 1920; x += 26) { const y = y0 + 15 * Math.sin(x * 0.013 + i * 1.7 + TAU * t * 2) + 11 * Math.sin(x * 0.026 - i * 2.3 - TAU * t * 3); if (x === 260) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); }
    BUB.forEach((b) => { const k = (t * b.k + b.p) % 1, x = CX + Math.cos(b.a) * b.d + 13 * Math.sin(TAU * (k * 2 + b.w)), y = CY + Math.sin(b.a) * b.d * SQ - k * 190, o = Math.sin(Math.PI * k); c.strokeStyle = `rgba(210,245,255,${0.8 * o})`; c.lineWidth = 2; c.beginPath(); c.arc(x, y, b.s * (0.5 + k * 0.8), 0, TAU); c.stroke(); c.fillStyle = `rgba(200,240,255,${0.25 * o})`; c.fill(); });
    c.restore(); c.globalCompositeOperation = 'source-over';
    // rel jambatan + lampu amaran
    for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, x = CX + Math.cos(a) * 965, y = CY - 40 + Math.sin(a) * 965 * SQ; c.fillStyle = i % 2 ? '#1a2d45' : (al > 0.15 ? `rgba(255,${Math.round(70 - 30 * al)},50,${0.5 + 0.5 * Math.sin(TAU * (t * 8 - i / 13))})` : '#20405f'); c.beginPath(); c.ellipse(x, y, 13, 9, 0, 0, TAU); c.fill(); }
    const v = c.createLinearGradient(0, 0, 900, 0); v.addColorStop(0, 'rgba(1,4,12,0.95)'); v.addColorStop(0.55, 'rgba(1,4,12,0.45)'); v.addColorStop(1, 'rgba(1,4,12,0)'); c.fillStyle = v; c.fillRect(0, 0, 900, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#02060f'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
