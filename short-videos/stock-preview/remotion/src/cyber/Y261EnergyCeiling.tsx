import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lapisan tenaga mendatar menahan hujan merah; setiap hentaman menghasilkan percikan dan riak elips di atas ladang pelayan. */
const R = mulberry32(261), CY = 520;
const DR = Array.from({length: 92}, () => { const z = R(); return {x: R() * 2 - 1, z, p: R(), k: 2 + Math.floor(R() * 2), l: 60 + R() * 110}; }).sort((a, b) => b.z - a.z);
const SV = Array.from({length: 5}, (_, r) => Array.from({length: 15}, (_, i) => ({x: (i - 7) * 1.0 + (r % 2) * 0.5, z: r, h: 0.55 + R() * 0.75, p: R()}))).flat().sort((a, b) => b.z - a.z);
const at = (x: number, z: number) => { const s = 1 / (1 + z * 1.9); return [W / 2 + x * 1350 * s, CY - 44 + 190 * (s - 0.345) / 0.655 * 0.62, s]; };

export const Y261EnergyCeiling: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    let b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#1b0722'); b.addColorStop(0.44, '#2a0f45'); b.addColorStop(0.5, '#122356'); b.addColorStop(1, '#050a20'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    b = g.createRadialGradient(W / 2, -80, 0, W / 2, -80, 900); b.addColorStop(0, 'rgba(255,50,70,0.5)'); b.addColorStop(1, 'rgba(255,50,70,0)'); g.fillStyle = b; g.fillRect(0, 0, W, 700);
    // awan ribut
    for (let i = 0; i < 16; i++) { const x = (i * 137) % 2000 - 40 + 40 * Math.sin(TAU * (t + i * 0.13)), y = 20 + (i % 4) * 26, r = 130 + (i % 5) * 30; b = g.createRadialGradient(x, y, 0, x, y, r); b.addColorStop(0, i % 3 ? 'rgba(70,14,54,0.75)' : 'rgba(150,26,56,0.55)'); b.addColorStop(1, 'rgba(40,8,40,0)'); g.fillStyle = b; g.fillRect(x - r, y - r, r * 2, r * 2); }
    // lantai pelayan
    g.strokeStyle = 'rgba(80,170,255,0.2)'; g.lineWidth = 2; for (let i = -14; i <= 14; i++) { g.beginPath(); g.moveTo(W / 2 + i * 60, 690); g.lineTo(W / 2 + i * 210, H); g.stroke(); } for (let i = 0; i < 9; i++) { const y = 690 + 390 * (i / 8) ** 1.7; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    for (const s of SV) {
      const k = 1 / (1 + s.z * 0.34), x = W / 2 + s.x * 176 * k, y0 = 700 + 330 * ((k - 0.42) / 0.58), w = 92 * k, h = 200 * s.h * k, a = 0.35 + 0.65 * k; b = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); b.addColorStop(0, `rgba(48,84,170,${a})`); b.addColorStop(0.3, `rgba(74,124,220,${a})`); b.addColorStop(1, `rgba(20,38,96,${a})`); g.fillStyle = '#0a1536'; g.fillRect(x - w / 2, y0 - h, w, h); g.fillStyle = b; g.fillRect(x - w / 2, y0 - h, w, h); g.fillStyle = `rgba(150,215,255,${0.75 * a})`; g.fillRect(x - w / 2, y0 - h, w, 5 * k); const n = Math.floor(h / (20 * k)); for (let j = 1; j < n; j++) { g.fillStyle = 'rgba(8,16,44,0.75)'; g.fillRect(x - w * 0.38, y0 - h + j * 20 * k, w * 0.76, 9 * k); const on = Math.sin(TAU * (t * (2 + (j % 3)) + s.p + j * 0.27)) > -0.2; g.fillStyle = on ? '#7dffd9' : '#1f5c70'; g.fillRect(x + w * 0.2, y0 - h + j * 20 * k + 2 * k, 9 * k, 5 * k); }
    }
    b = g.createLinearGradient(0, CY + 60, 0, CY + 420); b.addColorStop(0, 'rgba(70,220,255,0.3)'); b.addColorStop(1, 'rgba(70,220,255,0)'); g.fillStyle = b; g.fillRect(0, CY + 60, W, 420);
    // satah tenaga (perspektif): tepi jauh dan dekat
    const far = at(0, 1)[1], near = at(0, 0)[1]; b = g.createLinearGradient(0, far, 0, near); b.addColorStop(0, 'rgba(120,240,255,0.55)'); b.addColorStop(0.5, 'rgba(50,170,255,0.24)'); b.addColorStop(1, 'rgba(110,240,255,0.5)'); g.fillStyle = b; g.fillRect(0, far, W, near - far);
    // heks pada satah
    g.lineWidth = 1.6; for (let j = 0; j < 9; j++) for (let i = -15; i < 16; i++) { const hx = (i + (j % 2) * 0.5) * 0.17, hz = j / 8.5, pl = Math.max(0, Math.sin(TAU * (2 * t - Math.hypot(hx, hz - 0.5) * 0.9))); g.strokeStyle = `rgba(190,250,255,${0.16 + 0.42 * pl * pl})`; g.beginPath(); for (let k = 0; k <= 6; k++) { const a = (k / 6) * TAU + TAU / 12, p = at(hx + Math.cos(a) * 0.092, Math.max(0, Math.min(1, hz + Math.sin(a) * 0.066))); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); }
    for (const [y, lw] of [[far, 3], [near, 6]]) { g.fillStyle = 'rgba(90,230,255,0.22)'; g.fillRect(0, y - lw * 3, W, lw * 6); g.fillStyle = '#dcfbff'; g.fillRect(0, y - lw / 2, W, lw); }
    // hujan merah
    for (const d of DR) {
      const [x, y, s] = at(d.x * (1 + d.z * 0.5), d.z), u = (d.p + t * d.k) % 1, hit = 0.5;
      if (u < hit) { const q = u / hit, yy = -160 + (y + 160) * q, l = d.l * s * 1.5; const gr = g.createLinearGradient(x, yy - l, x, yy); gr.addColorStop(0, 'rgba(255,60,70,0)'); gr.addColorStop(1, '#ff6a62'); g.strokeStyle = gr; g.lineWidth = 7 * s + 1; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 14 * s, yy - l); g.lineTo(x, yy); g.stroke(); g.fillStyle = '#ffe3dc'; g.beginPath(); g.arc(x, yy, 4.4 * s + 1, 0, TAU); g.fill(); }
      else { const q = (u - hit) / (1 - hit), e = 1 - (1 - q) ** 2; g.strokeStyle = `rgba(200,250,255,${(1 - q) * 0.95})`; g.lineWidth = (7 * (1 - q) + 0.6) * s; for (const m of [1, 0.6]) { g.beginPath(); g.ellipse(x, y, 135 * e * s * m, 26 * e * s * m, 0, 0, TAU); g.stroke(); } if (q < 0.5) { const f = g.createRadialGradient(x, y, 0, x, y, 80 * s); f.addColorStop(0, `rgba(255,220,190,${0.9 * (1 - q * 2)})`); f.addColorStop(1, 'rgba(255,90,80,0)'); g.fillStyle = f; g.fillRect(x - 80 * s, y - 80 * s, 160 * s, 160 * s); for (let k = 0; k < 7; k++) { const a = -Math.PI * (0.12 + 0.76 * ((k + 0.5) / 7)), v = (90 + (k * 37) % 60) * s * q * 2; g.fillStyle = k % 2 ? '#ffb08a' : '#ff5a58'; const z = 7 * s * (1 - q * 2); g.fillRect(x + Math.cos(a) * v - z / 2, y + Math.sin(a) * v + 190 * q * q * s - z / 2, z, z); } } }
    }
    b = g.createRadialGradient(W / 2, 560, 560, W / 2, 560, 1200); b.addColorStop(0, 'rgba(4,5,18,0)'); b.addColorStop(1, 'rgba(4,5,18,0.75)'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#0a0a24'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
