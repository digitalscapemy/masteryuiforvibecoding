import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Daun keladi makro: manik air raksa bergolek mengelilingi lekuk tengah, memantul langit. */
const CX = 1180, CY = 470, SQ = 0.82;
const edge = (a: number) => { const n = Math.pow(Math.abs(Math.cos((a - 1.75) / 2)), 0.62), notch = Math.exp(-(((((a + 1.39 + Math.PI * 3) % TAU) - Math.PI) / 0.16) ** 2)); return 1010 * (0.62 + 0.4 * n) * (1 - 0.72 * notch) * (1 + 0.018 * Math.sin(a * 9)); };
const VEIN = [1.75, 1.05, 2.45, 0.42, 3.08, -0.25, 3.75, -0.95, 4.45];
const beads = (() => { const r = mulberry32(6); return [[210, 62, 1, 0], [330, 44, 1, 0.34], [330, 30, 1, 0.8], [455, 52, 1, 0.1], [455, 34, 1, 0.56], [580, 40, 1, 0.86], [580, 24, 1, 0.36], [700, 30, 1, 0.2], [700, 46, 1, 0.68]].map(([R, s, k, p]) => ({R, s, k, p, w: r()})); })();
const still = (() => { const r = mulberry32(61), o: {x: number; y: number; s: number; p: number}[] = []; while (o.length < 130) { const a = r() * TAU, d = 130 + r() * 780; if (d > edge(a) * 0.93) continue; o.push({x: CX + Math.cos(a) * d, y: CY + Math.sin(a) * d * SQ, s: 2 + r() ** 3 * 13, p: r()}); } return o; })();

export const F187TaroDrops: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    const bg = g.createRadialGradient(300, 200, 40, 700, 540, 1400); bg.addColorStop(0, '#2f6b4a'); bg.addColorStop(0.45, '#123a2b'); bg.addColorStop(1, '#04140f'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const [x, y, r, c] of [[120, 160, 130, '150,220,140'], [360, 80, 80, '190,240,160'], [70, 700, 170, '70,150,100'], [420, 960, 120, '120,200,130'], [250, 420, 60, '220,255,190']] as const) { const b = g.createRadialGradient(x, y + wave(t, 1, x / 500) * 10, r * 0.7, x, y + wave(t, 1, x / 500) * 10, r); b.addColorStop(0, `rgba(${c},.16)`); b.addColorStop(0.85, `rgba(${c},.2)`); b.addColorStop(1, `rgba(${c},0)`); g.fillStyle = b; g.fillRect(x - r, y - r - 12, r * 2, r * 2 + 24); }
    const tilt = wave(t, 1) * 0.012; g.save(); g.translate(CX, CY); g.rotate(tilt); g.scale(1, SQ);
    const out = (k: number, dx = 0, dy = 0) => { g.beginPath(); for (let i = 0; i <= 200; i++) { const a = (i / 200) * TAU, r = edge(a) * k; i ? g.lineTo(Math.cos(a) * r + dx, Math.sin(a) * r + dy) : g.moveTo(Math.cos(a) * r + dx, Math.sin(a) * r + dy); } g.closePath(); };
    for (let i = 0; i < 7; i++) { out(1 + i * 0.012, 16, 30); g.fillStyle = 'rgba(0,10,6,.13)'; g.fill(); }
    out(1); const lf = g.createRadialGradient(-160, -240, 30, 0, 0, 1080); lf.addColorStop(0, '#8fd37c'); lf.addColorStop(0.28, '#4fa75c'); lf.addColorStop(0.65, '#23723f'); lf.addColorStop(1, '#0f4a2c'); g.fillStyle = lf; g.fill(); g.save(); g.clip();
    // lembah antara urat: bayang + kilau
    const V = [...VEIN].sort((a, b) => a - b); V.forEach((a, i) => { const b = V[(i + 1) % V.length] + (i === V.length - 1 ? TAU : 0), m = (a + b) / 2; g.fillStyle = 'rgba(4,46,26,.2)'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(Math.cos(a) * 520, Math.sin(a) * 520, Math.cos(a) * 1100, Math.sin(a) * 1100); g.lineTo(Math.cos(m) * 1150, Math.sin(m) * 1150); g.quadraticCurveTo(Math.cos(m + 0.05) * 520, Math.sin(m + 0.05) * 520, 0, 0); g.fill(); const s = g.createRadialGradient(Math.cos(m + 0.12) * 430, Math.sin(m + 0.12) * 430, 5, Math.cos(m + 0.12) * 430, Math.sin(m + 0.12) * 430, 230); s.addColorStop(0, `rgba(214,255,190,${0.14 + 0.07 * wave(t, 1, i * 0.13)})`); s.addColorStop(1, 'rgba(214,255,190,0)'); g.fillStyle = s; g.fillRect(-1100, -1100, 2200, 2200); });
    for (const a of VEIN) { const L = edge(a) * 0.97; for (const [w, c] of [[17, 'rgba(6,58,32,.5)'], [10, '#a9dd8a'], [3.4, '#e9ffc9']] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(0, w > 12 ? 6 : 0); g.quadraticCurveTo(Math.cos(a) * L * 0.5 + 12, Math.sin(a) * L * 0.5 + (w > 12 ? 6 : 0), Math.cos(a) * L, Math.sin(a) * L); g.stroke(); }
      for (let k = 1; k < 8; k++) for (const d of [-1, 1]) { const r = L * (0.1 + k * 0.11), A = a + d * 0.34, q = L * 0.2 + k * 16; g.strokeStyle = 'rgba(178,226,144,.6)'; g.lineWidth = 3.6 - k * 0.3; g.beginPath(); g.moveTo(Math.cos(a) * r, Math.sin(a) * r); g.quadraticCurveTo(Math.cos(a + d * 0.12) * (r + q * 0.5), Math.sin(a + d * 0.12) * (r + q * 0.5), Math.cos(A) * (r + q), Math.sin(A) * (r + q)); g.stroke(); } }
    const pit = g.createRadialGradient(0, 0, 0, 0, 0, 190); pit.addColorStop(0, 'rgba(5,48,28,.6)'); pit.addColorStop(1, 'rgba(5,48,28,0)'); g.fillStyle = pit; g.fillRect(-200, -200, 400, 400); g.restore();
    out(0.995); g.strokeStyle = 'rgba(214,250,170,.75)'; g.lineWidth = 5; g.stroke(); g.restore();
    const bead = (x: number, y: number, s: number, sq = 0, dir = 0) => {
      g.save(); g.translate(x, y); g.rotate(dir); g.scale(1 + sq, 1 - sq); g.rotate(-dir);
      const sh = g.createRadialGradient(s * 0.28, s * 0.62, s * 0.2, s * 0.28, s * 0.62, s * 1.25); sh.addColorStop(0, 'rgba(1,26,14,.75)'); sh.addColorStop(1, 'rgba(1,26,14,0)'); g.fillStyle = sh; g.beginPath(); g.arc(s * 0.28, s * 0.62, s * 1.25, 0, TAU); g.fill();
      const b = g.createRadialGradient(-s * 0.25, -s * 0.35, s * 0.05, 0, 0, s); b.addColorStop(0, '#f4fffb'); b.addColorStop(0.24, '#b9e6d4'); b.addColorStop(0.55, '#4f9e78'); b.addColorStop(0.82, '#14523a'); b.addColorStop(1, '#0a3324'); g.fillStyle = b; g.beginPath(); g.arc(0, 0, s, 0, TAU); g.fill();
      const c = g.createRadialGradient(s * 0.26, s * 0.46, s * 0.04, s * 0.26, s * 0.42, s * 0.62); c.addColorStop(0, 'rgba(236,255,190,.95)'); c.addColorStop(1, 'rgba(200,255,170,0)'); g.fillStyle = c; g.beginPath(); g.arc(0, 0, s * 0.96, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(0.8, s * 0.045); g.beginPath(); g.arc(0, 0, s * 0.94, 3.4, 5.2); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(-s * 0.36, -s * 0.44, s * 0.24, s * 0.14, -0.7, 0, TAU); g.fill(); g.beginPath(); g.arc(-s * 0.08, -s * 0.66, s * 0.06, 0, TAU); g.fill(); g.restore();
    };
    for (const d of still) bead(d.x + tilt * (d.y - CY) * -1, d.y + tilt * (d.x - CX), d.s * (1 + 0.05 * wave(t, 2, d.p)));
    for (const b of beads) { const a = TAU * (b.p + t * b.k) + 0.1 * wave(t, 2, b.p), R = b.R * (1 + 0.05 * wave(t, 2, b.w)), X = CX + Math.cos(a) * R, Y = CY + Math.sin(a) * R * SQ * 0.92 + 10; bead(X, Y, b.s * (1 + 0.03 * wave(t, 5, b.p)), 0.07 + 0.03 * wave(t, 5, b.p), a + Math.PI / 2); }
    bead(CX + wave(t, 1) * 20, CY + 14 + wave(t, 2, 0.2) * 9, 104, 0.035 * wave(t, 4), 0);
    const v = g.createLinearGradient(0, 0, W, 0); v.addColorStop(0, 'rgba(2,16,11,.7)'); v.addColorStop(0.38, 'rgba(2,16,11,0)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
