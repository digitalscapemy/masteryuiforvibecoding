import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas pastel: tirai hujan beralun dari dasar awan, memudar sebelum tanah. */
const r = mulberry32(47), ST = R(620, () => ({x: r(), g: Math.floor(r() * 5), p: r(), l: 0.1 + r() * 0.2, w: 1.5 + r() * 5, o: r()})), SH = [[330, 210, 1], [720, 260, 0.8], [1120, 190, 1.05], [1480, 250, 0.9], [1790, 150, 0.7]];
const PF = R(210, () => { const x = r() * 2200 - 140; return {x, y: 190 + 60 * Math.sin(x / 240) - r() * 190, s: 50 + r() * 100, p: r(), l: r()}; }).sort((a, b) => a.y - b.y);
export const G0646VirgaShafts: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createLinearGradient(0, 0, 0, 840); g.addColorStop(0, '#8d86c4'); g.addColorStop(0.35, '#c9a5cf'); g.addColorStop(0.65, '#f7c3b0'); g.addColorStop(1, '#ffe0a8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const sg = c.createRadialGradient(1420, 800, 10, 1420, 800, 620); sg.addColorStop(0, 'rgba(255,250,220,.95)'); sg.addColorStop(0.16, 'rgba(255,226,160,.7)'); sg.addColorStop(1, 'rgba(255,200,150,0)'); c.fillStyle = sg; c.fillRect(0, 0, W, H);
    // tirai
    c.lineCap = 'round'; for (const s of ST) { const [cx, w, L] = SH[s.g], o = s.x * 2 - 1, u = fr(t * 2 + s.p), len = 560 * L * (1 - o * o * 0.45), y0 = 210 + u * len, y1 = y0 + 300 * s.l, fade = hp(u) * (1 - u) ** 0.5, bend = (y: number) => cx + o * w + 46 * Math.sin((y - 200) / 260 + TAU * t + s.g) * ((y - 200) / 500) - (y - 200) * 0.12; c.globalAlpha = 0.34 * fade * (1 - Math.abs(o) ** 3); c.strokeStyle = s.o > 0.5 ? '#7a6bb0' : s.o > 0.2 ? '#f2d3e0' : '#9f8cc8'; c.lineWidth = s.w * 2; c.beginPath(); c.moveTo(bend(y0), y0); c.quadraticCurveTo(bend((y0 + y1) / 2), (y0 + y1) / 2, bend(y1), y1); c.stroke(); } c.globalAlpha = 1;
    // awan
    for (const p of PF) { const x = p.x + 20 * wave(t, 1, p.p), q = c.createRadialGradient(x - p.s * 0.1, p.y + p.s * 0.45, p.s * 0.05, x, p.y, p.s); const a = p.l > 0.5 ? '#a79ad2' : '#8f82c0'; q.addColorStop(0, p.y > 120 ? 'rgba(255,206,190,.85)' : 'rgba(206,186,226,.8)'); q.addColorStop(0.45, a); q.addColorStop(1, a + '00'); c.fillStyle = q; c.globalAlpha = 0.8; c.beginPath(); c.arc(x, p.y, p.s, 0, TAU); c.fill(); } c.globalAlpha = 1;
    // mesa + dataran
    const hill = (y: number, f: (x: number) => number, col: string) => { c.fillStyle = col; c.beginPath(); c.moveTo(-10, H); for (let x = -10; x <= W + 10; x += 12) c.lineTo(x, y - f(x)); c.lineTo(W + 10, H); c.fill(); };
    const mesa = (x: number, a: number, b: number, h: number) => h * Math.min(1, Math.max(0, (x - a) / 60)) * Math.min(1, Math.max(0, (b - x) / 60)); hill(838, (x) => mesa(x, 120, 460, 76) + mesa(x, 540, 690, 48) + mesa(x, 1560, 1870, 88) + 4 * Math.sin(x / 30), '#a98bb8'); hill(858, (x) => 8 * Math.sin(x / 200), '#c98f8a');
    const gr = c.createLinearGradient(0, 850, 0, H); gr.addColorStop(0, '#e0a878'); gr.addColorStop(1, '#a8687a'); c.fillStyle = gr; c.fillRect(0, 862, W, H);
    for (let i = 0; i < 260; i++) { const k = (i / 260) ** 1.6, y = 870 + k * 215, x = (i * 197.3) % W, h = 6 + k * 46, s = (2 + k * 12) * wave(t, 2, -x / 900 + i * 0.003); c.strokeStyle = i % 3 ? '#8d5570' : '#f4cf9a'; c.lineWidth = 1.5 + k * 4; c.globalAlpha = 0.6; for (const o of [-0.5, 0, 0.5]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + o * h * 0.4, y - h * 0.6, x + o * h + s, y - h); c.stroke(); } } c.globalAlpha = 1;
  }} />;
};
