import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas udara: traktor pegun di tengah, ladang bergulir ke bawah, dua kipas butir bertindih. */
const r = mulberry32(82), CX = 960, TY = 330, GS = R(1500, () => [r() * W, r() * 1080, 5 + r() * 9, r()]), PR = R(1500, () => ({s: r() > 0.5 ? 1 : -1, a: r(), p: r(), v: 0.45 + r() * 0.55, k: 5 + Math.floor(r() * 3), w: 3.4 + r() * 4.4}));
export const G0682SpreaderDiscs: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#5fae3c'); g.addColorStop(0.5, '#74c44a'); g.addColorStop(1, '#5fae3c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const sc = t * 1080 * 2; // ke atas relatif traktor ke bawah? ladang bergerak ke bawah
    for (let i = 0; i < 64; i++) { const x = i * 30 + 15; c.fillStyle = i % 2 ? 'rgba(30,96,30,.34)' : 'rgba(170,228,110,.25)'; c.fillRect(x - 7, 0, 14, H); }
    c.lineWidth = 3; c.lineCap = 'round'; for (const q of GS) { const y = fr((q[1] + sc) / 1080) * 1140 - 30, w = 2.5 * wave(t, 4, q[0] / 600); c.strokeStyle = q[3] > 0.6 ? '#c2ef86' : q[3] > 0.3 ? '#3f8f2e' : '#2b6f26'; c.beginPath(); c.moveTo(q[0], y); c.lineTo(q[0] - q[2] * 0.6 + w, y - q[2]); c.moveTo(q[0], y); c.lineTo(q[0] + q[2] * 0.6 + w, y - q[2] * 1.1); c.stroke(); }
    // laluan tayar
    for (const s of [-1, 1]) { c.fillStyle = '#8a6a3c'; c.fillRect(CX + s * 66 - 15, 0, 30, H); c.fillStyle = '#6b4f2a'; for (let k = 0; k < 46; k++) { const y = fr((k * 24 + sc) / 1104) * 1128 - 24; c.fillRect(CX + s * 66 - 13, y, 26, 9); } }
    // kipas
    for (const p of PR) { const u = fr(t * p.k + p.p), a = Math.PI / 2 + p.s * (-0.5 + 1.95 * p.a), d = 40 + 900 * p.v * (1 - (1 - u) ** 1.7), x = CX + p.s * 46 + Math.cos(a) * d, y = TY + 236 + Math.sin(a) * d * 0.66 + 60 * u; c.globalAlpha = Math.min(1, u * 10) * (1 - u) ** 0.5; c.strokeStyle = p.p > 0.3 ? '#ffffff' : '#bfe3ff'; c.lineWidth = p.w; const L = 20 * (1 - u) + 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - Math.cos(a) * L, y - Math.sin(a) * L * 0.66); c.stroke(); } c.globalAlpha = 1;
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; for (let k = 0; k < 3; k++) for (const s of [-1, 1]) { const u = fr(t * 3 + k / 3); c.globalAlpha = 0.5 * (1 - u); c.beginPath(); c.ellipse(CX + s * 46, TY + 236, 80 + 800 * u, 50 + 540 * u, 0, Math.PI / 2 - s * 1.45 - (s > 0 ? 0 : 0), Math.PI / 2 + s * 0.5, s < 0); c.stroke(); } c.globalAlpha = 1;
    // traktor menghala ke atas
    c.save(); c.translate(CX, TY + 3 * wave(t, 12)); c.fillStyle = 'rgba(10,40,10,.35)'; c.fillRect(-84, -190, 200, 440);
    const RR = (x: number, y: number, w: number, h: number, q: number, f: string) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, q); c.fill(); };
    for (const s of [-1, 1]) { RR(s * 66 - 24, -40, 48, 150, 14, '#1d2226'); RR(s * 60 - 17, -196, 34, 86, 10, '#1d2226'); c.fillStyle = '#3f474d'; for (let k = 0; k < 8; k++) c.fillRect(s * 66 - 22, -36 + fr((k - t * 30) / 8) * 142, 44, 5); for (let k = 0; k < 5; k++) c.fillRect(s * 60 - 15, -192 + fr((k - t * 30) / 5) * 78, 30, 4); }
    RR(-36, -210, 72, 210, 20, '#d8382c'); RR(-26, -202, 20, 180, 10, '#ff7a66'); for (let k = 0; k < 4; k++) RR(-22, -190 + k * 14, 44, 6, 3, '#8f1f18'); RR(-58, -14, 116, 112, 20, '#a82820'); RR(-48, -4, 96, 92, 16, '#f4f7f8'); RR(-38, 6, 76, 26, 8, '#8fc8de'); RR(-16, -6, 32, 14, 6, Math.floor(t * 20) % 2 ? '#ffb02e' : '#ffe0a0');
    c.fillStyle = '#5a6268'; c.fillRect(-8, 96, 16, 46); RR(-110, 134, 220, 104, 16, '#2f6fb0'); RR(-100, 142, 200, 88, 12, '#1f4f86'); for (const s of [-1, 1]) { c.fillStyle = '#f2f6fa'; c.beginPath(); c.ellipse(s * 50, 186, 44, 36, 0, 0, TAU); c.fill(); c.fillStyle = '#cfe3f5'; c.beginPath(); c.ellipse(s * 50, 190, 28 * (1 + 0.05 * wave(t, 6)), 22, 0, 0, TAU); c.fill(); }
    for (const s of [-1, 1]) { c.save(); c.translate(s * 46, 240); c.rotate(s * TAU * t * 14); c.fillStyle = '#dfe5e8'; c.beginPath(); c.arc(0, 0, 36, 0, TAU); c.fill(); c.fillStyle = '#6f7a82'; for (let k = 0; k < 4; k++) { c.rotate(TAU / 4); c.fillRect(5, -4, 30, 8); } c.fillStyle = '#39434a'; c.beginPath(); c.arc(0, 0, 9, 0, TAU); c.fill(); c.restore(); } c.restore();
  }} />;
};
