import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Hati kaca tebal berisi cecair rose: permukaan berombak, paras naik turun, buih memanjat, kaustik di meja. */
const hp = (a: number) => [16 * Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))];
const CX = 1230, CY = 500, S = 23.5;
export const D145GlassHeartFill: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let q: CanvasGradient = g.createLinearGradient(0, 0, 0, 860); q.addColorStop(0, '#f4eef0'); q.addColorStop(1, '#dccfd5'); g.fillStyle = q; g.fillRect(0, 0, W, H); q = g.createLinearGradient(0, 840, 0, H); q.addColorStop(0, '#eadfe3'); q.addColorStop(0.1, '#e3d6db'); q.addColorStop(1, '#c4b2ba'); g.fillStyle = q; g.fillRect(0, 840, W, H - 840);
    q = g.createRadialGradient(620, 220, 30, 700, 300, 900); q.addColorStop(0, 'rgba(255,255,255,0.85)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, W, 850);
    const lv = 0.5 - 0.5 * Math.cos(TAU * t), Y = 640 - 330 * lv, slo = Math.sin(TAU * 2 * t) * 0.05;
    // bayang dan kaustik merah
    g.save(); g.translate(CX + 70, 958); g.scale(1, 0.16); q = g.createRadialGradient(0, 0, 20, 0, 0, 470); q.addColorStop(0, 'rgba(110,60,80,0.5)'); q.addColorStop(0.5, 'rgba(150,90,110,0.24)'); q.addColorStop(1, 'rgba(150,90,110,0)'); g.fillStyle = q; g.fillRect(-480, -480, 960, 960); g.restore();
    for (let i = 0; i < 5; i++) { const w = 190 - i * 22, x = CX + 170 + i * 16 + 10 * Math.sin(TAU * (t + i * 0.2)); g.strokeStyle = `rgba(255,120,140,${(0.16 + 0.05 * Math.sin(TAU * (2 * t + i * 0.3))) * (0.5 + 0.5 * lv)})`; g.lineWidth = 9 - i; g.beginPath(); g.ellipse(x, 985 + i * 5, w, 24 - i * 3, 0.03, 0, TAU); g.stroke(); }
    const heart = (k: number, dy = 0) => { g.beginPath(); for (let i = 0; i <= 120; i++) { const [x, y] = hp((i / 120) * TAU); g.lineTo(CX + x * S * k, CY + y * S * k + dy); } g.closePath(); };
    heart(1); q = g.createLinearGradient(CX - 380, CY - 300, CX + 380, CY + 400); q.addColorStop(0, 'rgba(255,255,255,0.7)'); q.addColorStop(0.5, 'rgba(226,212,220,0.42)'); q.addColorStop(1, 'rgba(176,150,164,0.55)'); g.fillStyle = q; g.fill();
    // rongga dalam
    g.save(); heart(0.9, 3); g.clip(); q = g.createRadialGradient(CX, CY, 60, CX, CY, 420); q.addColorStop(0, 'rgba(255,250,252,0.6)'); q.addColorStop(1, 'rgba(196,172,186,0.6)'); g.fillStyle = q; g.fillRect(CX - 400, 100, 800, 850);
    const wv = (x: number, ph: number) => Y + (x - CX) * slo + 11 * Math.sin((x - CX) / 72 - TAU * (3 * t) + ph) + 6 * Math.sin((x - CX) / 41 + TAU * (2 * t) + ph * 2);
    const surf = (ph: number, dy: number) => { g.beginPath(); for (let x = CX - 400; x <= CX + 400; x += 8) g.lineTo(x, wv(x, ph) + dy); g.lineTo(CX + 400, 1000); g.lineTo(CX - 400, 1000); g.closePath(); };
    surf(1.7, -19); g.fillStyle = 'rgba(226,96,122,0.75)'; g.fill();
    surf(0, 0); q = g.createLinearGradient(CX - 340, 0, CX + 340, 0); q.addColorStop(0, '#a51c44'); q.addColorStop(0.2, '#de3f64'); q.addColorStop(0.5, '#f0607d'); q.addColorStop(0.8, '#cf2d56'); q.addColorStop(1, '#8c1238'); g.fillStyle = q; g.fill(); q = g.createLinearGradient(0, Y, 0, 930); q.addColorStop(0, 'rgba(255,170,180,0.3)'); q.addColorStop(0.3, 'rgba(255,170,180,0)'); q.addColorStop(1, 'rgba(80,4,36,0.6)'); g.fillStyle = q; g.fill();
    g.strokeStyle = 'rgba(255,214,220,0.9)'; g.lineWidth = 4; g.beginPath(); for (let x = CX - 400; x <= CX + 400; x += 8) g.lineTo(x, wv(x, 0)); g.stroke();
    for (let i = 0; i < 30; i++) { const u = (i * 0.618 + t * (1 + (i % 2))) % 1, y = 900 - u * 620, x = CX + Math.sin(i * 2.4) * 250 * (0.35 + 0.65 * (1 - Math.abs(y - 420) / 560)) + 10 * Math.sin(TAU * (2 * t + i * 0.3)), r = 4 + (i % 5) * 2.6; if (y < wv(x, 0) + r + 2) continue; const o = Math.min(1, u * 8); q = g.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r); q.addColorStop(0, `rgba(255,255,255,${0.75 * o})`); q.addColorStop(0.5, `rgba(255,190,200,${0.22 * o})`); q.addColorStop(1, `rgba(255,225,230,${0.7 * o})`); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    g.restore();
    // ketebalan kaca dan kilau
    heart(0.9, 3); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 3; g.stroke(); heart(0.955, 1); g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 19; g.stroke(); heart(1); g.strokeStyle = 'rgba(140,110,126,0.75)'; g.lineWidth = 3.4; g.stroke();
    const seg = (a0: number, a1: number, k: number, w: number, o: number) => { g.beginPath(); for (let i = 0; i <= 26; i++) { const [x, y] = hp(a0 + ((a1 - a0) * i) / 26); g.lineTo(CX + x * S * k, CY + y * S * k); } g.strokeStyle = `rgba(255,255,255,${o})`; g.lineWidth = w; g.stroke(); };
    seg(5.72, 5.05, 0.82, 25, 0.62); seg(4.92, 4.72, 0.82, 20, 0.45); seg(1.2, 2.0, 0.945, 8, 0.6); seg(3.5, 3.9, 0.95, 7, 0.55); seg(0.35, 0.8, 0.86, 13, 0.4);
    const cp = TAU * t; seg(cp, cp + 0.42, 0.965, 9, 0.75);
    // muncung kecil + penyumbat di lekuk
    g.fillStyle = 'rgba(214,196,206,0.8)'; g.beginPath(); g.roundRect(CX - 30, CY - 226, 60, 88, 10); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 4; g.stroke(); q = g.createLinearGradient(CX - 36, 0, CX + 36, 0); q.addColorStop(0, '#b98a5c'); q.addColorStop(0.4, '#e6c096'); q.addColorStop(1, '#976a40'); g.fillStyle = q; g.beginPath(); g.roundRect(CX - 36, CY - 276, 72, 62, 10); g.fill(); g.fillStyle = 'rgba(90,56,30,0.35)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(CX - 26 + ((i * 17) % 54), CY - 266 + ((i * 23) % 44), 3, 2, 0, 0, TAU); g.fill(); }
    // kaki pemegang kayu
    q = g.createLinearGradient(0, 878, 0, 960); q.addColorStop(0, '#c69a74'); q.addColorStop(1, '#7d553a'); g.fillStyle = q; g.beginPath(); g.moveTo(CX - 128, 960); g.quadraticCurveTo(CX - 90, 868, CX - 44, 862); g.quadraticCurveTo(CX, 912, CX + 44, 862); g.quadraticCurveTo(CX + 90, 868, CX + 128, 960); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,235,210,0.6)'; g.lineWidth = 3; g.beginPath(); g.moveTo(CX - 106, 912); g.quadraticCurveTo(CX - 82, 872, CX - 46, 866); g.stroke();
  }, [t]);
  return <AbsoluteFill style={{background: '#f4eef0'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
