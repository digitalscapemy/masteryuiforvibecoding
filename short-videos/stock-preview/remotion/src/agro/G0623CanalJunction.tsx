import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas marbling: empat terusan bertemu, jalur warna berpilin ke pusaran tengah. */
const CX = 860, CY = 540, HW = 190, COL = ['#0b3c6f', '#1672a8', '#5cc0d8', '#eaf6ef', '#124f86', '#f0a04b', '#0e5b90', '#9adbe2'];
export const G0623CanalJunction: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    c.fillStyle = '#d9742f'; c.fillRect(0, 0, W, H);
    // petak ladang
    const q = [[0, 0, CX - HW, CY - HW], [CX + HW, 0, W, CY - HW], [0, CY + HW, CX - HW, H], [CX + HW, CY + HW, W, H]];
    q.forEach(([a, b, e, f], n) => { c.save(); c.beginPath(); c.rect(a, b, e - a, f - b); c.clip(); c.fillStyle = ['#e58a3a', '#f2b45c', '#cf6429', '#e9983f'][n]; c.fillRect(a, b, e - a, f - b); c.lineWidth = 11; for (let i = -4; i < 40; i++) { c.strokeStyle = i % 2 ? 'rgba(122,44,16,.28)' : 'rgba(255,226,160,.35)'; c.beginPath(); for (let k = 0; k <= 30; k++) { const s = k / 30, x = n % 3 ? a + i * 30 : mix(a, e, s), y = n % 3 ? mix(b, f, s) : b + i * 30, w = 7 * Math.sin(s * 9 + i * 0.35 + TAU * t); n % 3 ? (k ? c.lineTo(x + w, y) : c.moveTo(x + w, y)) : (k ? c.lineTo(x, y + w) : c.moveTo(x, y + w)); } c.stroke(); } c.restore(); });
    // klip terusan + bulatan tengah
    c.save(); c.beginPath(); c.rect(CX - HW, -10, HW * 2, H + 20); c.rect(-10, CY - HW, W + 20, HW * 2); c.arc(CX, CY, 330, 0, TAU); c.clip(); c.fillStyle = COL[0]; c.fillRect(0, 0, W, H);
    // jalur: setiap lengan menghantar jalur yang berpilin ke tengah
    const NB = 11; c.lineJoin = 'round';
    for (let arm = 0; arm < 4; arm++) { const A = (arm * TAU) / 4; for (let b = 0; b < NB; b++) { const o = (b + 0.5) / NB * 2 - 1; c.strokeStyle = COL[(b * 3 + arm) % 8]; c.beginPath(); for (let k = 0; k <= 130; k++) { const s = k / 130, d = 1240 * (1 - s) ** 1.25, tw = d < 380 ? ((380 - d) / 380) ** 1.5 * 7.2 : 0, rr = Math.max(0, d), lat = o * HW * Math.min(1, 0.06 + d / 400) + 15 * Math.sin(d / 74 + TAU * (2 * t + b * 0.11 + arm * 0.25)) * Math.min(1, d / 260); const x0 = rr, y0 = lat, a = A + tw + 0.1 * Math.sin(TAU * t); const x = CX + Math.cos(a) * x0 - Math.sin(a) * y0, y = CY + Math.sin(a) * x0 + Math.cos(a) * y0; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.lineWidth = HW * 2 / NB * 0.94; c.stroke(); } }
    // urat halus + sikat marbling
    for (let arm = 0; arm < 4; arm++) for (let b = 0; b < 9; b++) { const A = (arm * TAU) / 4, o = (b + 1) / 10 * 2 - 1; c.setLineDash([26 + (b % 3) * 20, 60 - (b % 3) * 20 + 14]); c.lineDashOffset = -t * 100 * (6 + (b % 3)) ; c.strokeStyle = b % 3 ? 'rgba(255,255,255,.8)' : '#f6b766'; c.lineWidth = 3.5; c.beginPath(); for (let k = 0; k <= 130; k++) { const d = 1240 * (1 - k / 130) ** 1.25, tw = d < 380 ? ((380 - d) / 380) ** 1.5 * 7.2 : 0, lat = o * HW * Math.min(1, 0.06 + d / 400) + 15 * Math.sin(d / 74 + TAU * (2 * t + b * 0.13 + arm * 0.25)) * Math.min(1, d / 260), a = A + tw + 0.1 * Math.sin(TAU * t), x = CX + Math.cos(a) * d - Math.sin(a) * lat, y = CY + Math.sin(a) * d + Math.cos(a) * lat; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.setLineDash([]);
    const e = c.createRadialGradient(CX, CY, 4, CX, CY, 130); e.addColorStop(0, '#041f3d'); e.addColorStop(0.35, 'rgba(5,38,74,.8)'); e.addColorStop(1, 'rgba(5,38,74,0)'); c.fillStyle = e; c.fillRect(CX - 140, CY - 140, 280, 280); c.restore();
    // tebing
    const edge = (w: number, s: string) => { c.strokeStyle = s; c.lineWidth = w; const al = Math.acos(HW / 330), y = 330 * Math.sin(al); for (let n = 0; n < 4; n++) { c.save(); c.translate(CX, CY); c.rotate((n * TAU) / 4); c.beginPath(); c.moveTo(HW, 1300); c.lineTo(HW, y); c.arc(0, 0, 330, al, TAU / 4 - al, true); c.lineTo(1300, HW); c.stroke(); c.restore(); } }; edge(30, '#7a2c10'); edge(18, '#ffe3b0');
  }} />;
};
