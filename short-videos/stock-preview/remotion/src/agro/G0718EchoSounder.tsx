import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** UI sonar: lengkung gema bergulir satu kala penuh, dasar laut berwarna, bar amplitud di kanan. */
const r = mulberry32(18), PER = 1500, AR = R(34, () => ({x: r() * PER, y: 330 + r() * 400, w: 34 + r() * 66, h: 20 + r() * 40, i: 0.5 + r() * 0.5})), SCH = R(5, () => ({x: r() * PER, y: 380 + r() * 250, w: 80 + r() * 90, h: 40 + r() * 50, d: R(70, () => [r() * 2 - 1, r() * 2 - 1, r()])})), NZ = R(1300, () => [r() * PER, r(), r()]);
const bot = (x: number) => 860 + 46 * Math.sin((x / PER) * TAU * 2) + 26 * Math.sin((x / PER) * TAU * 5 + 1) + 12 * Math.sin((x / PER) * TAU * 11 + 2);
export const G0718EchoSounder: React.FC = () => {
  const t = useT();
  const pal = (v: number) => v > 0.82 ? '#ffffff' : v > 0.66 ? '#ff3c2f' : v > 0.5 ? '#ff9a1f' : v > 0.36 ? '#ffe83c' : v > 0.2 ? '#3fd06a' : '#1f6fd0';
  return <Cv d={(c) => {
    c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H); const X0 = 130, X1 = X0 + PER, Y0 = 210, Y1 = 1000, sc = fr(t) * PER;
    // bingkai
    c.fillStyle = '#131824'; c.beginPath(); c.roundRect(70, 150, 1780, 900, 46); c.fill(); c.save(); c.beginPath(); c.roundRect(X0, Y0, PER, Y1 - Y0, 20); c.clip(); const g = c.createLinearGradient(0, Y0, 0, Y1); g.addColorStop(0, '#0a1e4a'); g.addColorStop(0.5, '#06122e'); g.addColorStop(1, '#040a1a'); c.fillStyle = g; c.fillRect(X0, Y0, PER, Y1 - Y0);
    const sx = (x: number) => X0 + fr((x - sc) / PER) * PER;
    for (const n of NZ) { const x = sx(n[0]), y = Y0 + 20 + (bot(n[0]) - Y0 - 30) * n[1] ** 1.6; c.fillStyle = n[2] > 0.9 ? '#3fd06a' : '#1f4fa0'; c.globalAlpha = 0.5; c.fillRect(x, y, 5, 4); } c.globalAlpha = 1;
    // permukaan bising + termoklin
    for (let x = 0; x < PER; x += 6) { const wx = x + sc, a = Math.abs(Math.sin(wx * TAU / PER * 37)) * 0.5 + Math.abs(Math.sin(wx * TAU / PER * 61 + 1)) * 0.5; c.fillStyle = '#ff9a1f'; c.fillRect(X0 + x, Y0, 6, 10 + 12 * a); c.fillStyle = '#3fd06a'; c.fillRect(X0 + x, Y0 + 10 + 12 * a, 6, 10 + 10 * a); const ty = 470 + 16 * Math.sin((wx / PER) * TAU * 3) + 7 * Math.sin((wx / PER) * TAU * 13); c.fillStyle = `rgba(60,150,230,${0.24 + 0.2 * a})`; c.fillRect(X0 + x, ty, 6, 9); }
    // dasar
    for (let x = 0; x < PER; x += 4) { const y = bot(x + sc); [['#ffffff', 5], ['#ff3c2f', 20], ['#ff9a1f', 24], ['#ffe83c', 20], ['#3fd06a', 22], ['#1f6fd0', 90]].reduce((yy, [col, h]) => { c.fillStyle = col as string; c.fillRect(X0 + x, yy, 4.5, +h + 1); return yy + +h; }, y); }
    // kumpulan
    for (const s of SCH) for (const d of s.d) { const q = Math.hypot(d[0], d[1]); if (q > 1) continue; const x = sx(s.x + d[0] * s.w + PER), y = s.y + d[1] * s.h; c.fillStyle = pal(0.9 - q * 0.75 + d[2] * 0.12); c.fillRect(x, y, 13, 6); }
    // lengkung gema
    for (const a of AR) { const x = sx(a.x); for (const off of [0, x + a.w > X1 ? -PER : x - a.w < X0 ? PER : 0]) { if (off === 0 && off !== 0) continue; for (const [w, v] of [[17, 0.24], [12, 0.4], [7, 0.6], [3, 0.72 + 0.2 * a.i]]) { c.strokeStyle = pal(v * (0.7 + 0.4 * a.i)); c.lineWidth = w * (0.6 + a.i * 0.5); c.beginPath(); for (let k = -10; k <= 10; k++) { const u = k / 10, X = x + off + u * a.w, Y = Math.min(a.y, bot(a.x) - 90) + u * u * a.h; k === -10 ? c.moveTo(X, Y) : c.lineTo(X, Y); } c.stroke(); } } }
    for (let i = 1; i < 6; i++) { c.strokeStyle = 'rgba(160,200,255,.16)'; c.lineWidth = 2; c.beginPath(); c.moveTo(X0, Y0 + (i * (Y1 - Y0)) / 6); c.lineTo(X1, Y0 + (i * (Y1 - Y0)) / 6); c.stroke(); } const e = c.createLinearGradient(X1 - 130, 0, X1, 0); e.addColorStop(0, 'rgba(255,255,255,0)'); e.addColorStop(1, 'rgba(160,220,255,.22)'); c.fillStyle = e; c.fillRect(X1 - 130, Y0, 130, Y1 - Y0); c.restore();
    // panel kanan: A-scope
    c.fillStyle = '#05070d'; c.beginPath(); c.roundRect(1656, Y0, 90, Y1 - Y0, 16); c.fill(); const wx = (sc + PER - 2) % PER; for (let y = Y0 + 8; y < Y1 - 8; y += 9) { let v = 0.1 + 0.08 * Math.abs(Math.sin(y * 0.9 + TAU * t * 9)); const b = bot(wx); if (y > b) v = Math.max(0.15, 1 - (y - b) / 120); for (const a of AR) { const d = Math.abs(fr((a.x - wx) / PER + 0.5) - 0.5) * PER; if (d < a.w && Math.abs(y - a.y - (d / a.w) ** 2 * a.h) < 12) v = Math.max(v, 0.5 + 0.4 * a.i); } if (y < Y0 + 34) v = 0.7; c.fillStyle = pal(v); c.fillRect(1701 - 38 * v, y, 76 * v, 6); }
    // ikon bar bawah kanan
    for (let i = 0; i < 5; i++) { c.fillStyle = ['#3fd06a', '#ffe83c', '#ff9a1f', '#1f6fd0', '#ff3c2f'][i]; c.globalAlpha = 0.5 + 0.5 * pulse(t * 1, (i + 0.5) / 5, 0.1); c.beginPath(); c.arc(1800, 300 + i * 150, 20, 0, TAU); c.fill(); } c.globalAlpha = 1;
  }} />;
};
