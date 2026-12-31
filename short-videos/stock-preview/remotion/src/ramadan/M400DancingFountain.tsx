import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Air pancut menari di dataran kota moden: jet air melengkung ikut koreografi, butiran bercahaya emas dan firus, pantulan di kolam. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(4001);
const RND = N(4096, () => r()), PY = 830;
const TWR = N(30, (i) => ({x: i * 68 - 20 + r() * 24, w: 44 + r() * 40, h: 120 + r() * 230, k: Math.floor(r() * 4), p: r()})), STAR = N(150, () => ({x: r() * W, y: r() * 560, s: 0.7 + r() * 1.7, p: r(), k: 1 + Math.floor(r() * 3)}));
const JETS = N(33, (i) => { const u = (i - 16) / 16; return {x: 960 + u * 800, u}; });
/** tinggi dan condong jet ikut masa (semua berkala integer) */
const jet = (u: number, t: number) => { const a = Math.abs(u); const h = 210 + 130 * wave(t, 2, -a * 0.9) + 90 * wave(t, 1, u * 0.5) + 230 * Math.max(0, wave(t, 1, 0.3)) * Math.exp(-((u / 0.3) ** 2)); return {h: Math.max(50, h), lean: 90 * wave(t, 1, 0.1) * u + 70 * wave(t, 2, u * 0.8)}; };
export const M400DancingFountain: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(1.5, 0, 0, 1.5, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    const sk = g.createLinearGradient(0, 0, 0, PY); sk.addColorStop(0, '#070a26'); sk.addColorStop(0.6, '#1f2a66'); sk.addColorStop(1, '#6d4a86'); g.fillStyle = sk; g.fillRect(0, 0, W, H);
    for (const s of STAR) { g.globalAlpha = Math.max(0.05, 0.5 + 0.45 * wave(t, s.k, s.p)); g.fillStyle = '#eef0ff'; g.fillRect(s.x, s.y, s.s, s.s); } g.globalAlpha = 1;
    g.save(); g.translate(290, 200); g.rotate(-0.42); g.scale(0.82, 0.82); g.fillStyle = '#ffeec0'; g.fill(new Path2D('M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z')); g.restore();
    // kota
    for (const b of TWR) { const y = PY - b.h; g.fillStyle = '#141a48'; g.beginPath(); if (b.k === 0) { g.moveTo(b.x, PY); g.lineTo(b.x, y + 40); g.lineTo(b.x + b.w, y); g.lineTo(b.x + b.w, PY); } else if (b.k === 1) { g.moveTo(b.x, PY); g.quadraticCurveTo(b.x + b.w * 0.1, y + 60, b.x + b.w / 2, y - 40); g.quadraticCurveTo(b.x + b.w * 0.9, y + 60, b.x + b.w, PY); } else g.rect(b.x, y, b.w, b.h); g.fill(); for (let q = 0; q < Math.floor(b.h / 17); q++) for (let c = 0; c < 3; c++) { if (RND[(q * 7 + c * 31 + Math.floor(b.x) * 3 + 4096) % 4096] < 0.45) continue; const wx = b.x + 9 + c * (b.w - 18) / 2.6; if (b.k === 1 && (q < 5)) continue; g.fillStyle = `rgba(255,214,140,${0.3 + 0.25 * wave(t, 1, b.p + q * 0.21 + c * 0.3)})`; g.fillRect(wx, y + 46 + q * 16, 5, 8); } }
    // menara utama lampu berlari
    const tx = 1500; g.fillStyle = '#1a2258'; g.beginPath(); g.moveTo(tx - 74, PY); g.lineTo(tx - 52, 480); g.lineTo(tx - 30, 330); g.lineTo(tx - 12, 200); g.lineTo(tx, 66); g.lineTo(tx + 12, 200); g.lineTo(tx + 30, 330); g.lineTo(tx + 52, 480); g.lineTo(tx + 74, PY); g.fill(); for (let y = 200; y < PY; y += 13) { const w = y < 330 ? 12 + (y - 200) * 0.138 : y < 480 ? 30 + (y - 330) * 0.147 : 52 + (y - 480) * 0.063, o = 0.24 + 0.76 * Math.max(0, Math.sin(TAU * (t * 3 + y / 330))) ** 3; g.fillStyle = `rgba(255,${190 + 40 * o | 0},120,${o * 0.85})`; g.fillRect(tx - w + 3, y, w * 2 - 6, 4); } g.fillStyle = '#fff3c8'; g.fillRect(tx - 1.6, 66, 3.2, 134);
    // masjid tengah siluet
    g.fillStyle = '#0f1440'; g.fill(new Path2D(`M800 ${PY}V760H830C820 690 920 676 960 610C1000 676 1100 690 1090 760H1120V${PY}ZM760 ${PY}V640H753V628H762L770 560L778 628H787V640H780V${PY}ZM1140 ${PY}V640H1133V628H1142L1150 560L1158 628H1167V640H1160V${PY}Z`)); g.fillStyle = 'rgba(255,206,120,0.9)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(832 + i * 32, 792, 6.5, Math.PI, TAU); g.rect(825.5 + i * 32, 792, 13, 22); g.fill(); }
    // kolam
    const pl = g.createLinearGradient(0, PY, 0, H); pl.addColorStop(0, '#3a4a90'); pl.addColorStop(0.35, '#1a2560'); pl.addColorStop(1, '#070a26'); g.fillStyle = pl; g.fillRect(0, PY, W, H - PY); g.fillStyle = '#c9b48a'; g.fillRect(0, PY - 6, W, 8);
    g.globalCompositeOperation = 'lighter';
    const col = (u: number) => { const q = 0.5 + 0.5 * wave(t, 1, u * 0.6), a = [255, 196, 96], b = [84, 214, 230]; return a.map((v, i) => (v + (b[i] - v) * q) | 0).join(','); };
    const drops = 64;
    for (let j = 0; j < JETS.length; j++) {
      const {x, u} = JETS[j], c = col(u), now = jet(u, t);
      const gl = g.createRadialGradient(x, PY - 10, 0, x, PY - 10, now.h * 0.9); gl.addColorStop(0, `rgba(${c},0.34)`); gl.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gl; g.fillRect(x - now.h * 0.35, PY - now.h, now.h * 0.7, now.h); 
      // zarah balistik: umur a, dilancar pada masa t - a*T; fasa laju dari jet ketika itu
      const T = 0.13; for (let i = 0; i < drops * 3; i++) { const p = (j * 193 + i * 17) % 4096, k = 12, a = ((t * k + RND[p]) % 1), q = jet(u, t - a * T), h = q.h * (0.88 + RND[(p + 7) % 4096] * 0.18), y = PY - 8 - h * 4 * a * (1 - a), sp = (RND[(p + 13) % 4096] - 0.5) * (8 + 46 * a), X = x + q.lean * a * 1.6 + sp, sz = 1.4 + RND[(p + 29) % 4096] * 2.6, vy = 4 * h * (1 - 2 * a) * 0.05; const o = (0.4 + 0.6 * Math.max(0, 1 - a)) * 0.75; g.strokeStyle = i % 4 ? `rgba(${c},${o})` : `rgba(255,255,255,${o})`; g.lineWidth = sz; g.beginPath(); g.moveTo(X, y); g.lineTo(X + q.lean * 0.03, y - vy * 0.7 - 1.5); g.stroke(); if (i % 3 === 0) { const ry = PY + 4 + (PY - y) * 0.36; if (ry < H) { g.fillStyle = `rgba(${c},${o * 0.24})`; g.fillRect(X - 7 + wave(t, 3, ry / 40 + j * 0.1) * 5, ry, 14, 2); } } }
      // teras jet terang
      g.lineCap = 'round'; for (let s = 0; s < 16; s++) { const a0 = s / 32, a1 = (s + 1) / 32, q0 = jet(u, t - a0 * T), q1 = jet(u, t - a1 * T); g.strokeStyle = `rgba(255,255,255,${0.42 * (1 - s / 17)})`; g.lineWidth = 6.5 - s * 0.32; g.beginPath(); g.moveTo(x + q0.lean * a0 * 1.6, PY - 8 - q0.h * 4 * a0 * (1 - a0)); g.lineTo(x + q1.lean * a1 * 1.6, PY - 8 - q1.h * 4 * a1 * (1 - a1)); g.stroke(); }
    }
    // gelang hadapan: jet silang rendah
    for (let j = 0; j < 26; j++) { const x = 60 + j * 72, d = j % 2 ? 1 : -1, c = col((j - 13) / 13 + 0.6), amp = 70 + 40 * wave(t, 2, j / 13); for (let i = 0; i < 34; i++) { const a = ((t * 10 + RND[(j * 71 + i * 5) % 4096]) % 1), X = x + d * a * 150, y = 940 - amp * 4 * a * (1 - a) + (RND[(j * 31 + i) % 4096] - 0.5) * 7; g.fillStyle = `rgba(${c},${0.62 * (1 - a * 0.5)})`; g.beginPath(); g.arc(X, y, 1.4 + RND[(i * 3 + j) % 4096] * 2.4, 0, TAU); g.fill(); } }
    for (let i = 0; i < 150; i++) { const y = PY + 14 + RND[i] ** 1.4 * 236, x = RND[i + 300] * W, l = 20 + RND[i + 600] * 80; g.fillStyle = `rgba(190,210,255,${0.06 + 0.1 * Math.max(0, wave(t, 2, RND[i + 900]))})`; g.fillRect(x + wave(t, 1, RND[i + 200]) * 20, y, l, 1.6 + (y - PY) / 110); }
    g.globalCompositeOperation = 'source-over';
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 1.5} height={H * 1.5} style={{width: W, height: H}} /></AbsoluteFill>;
};
