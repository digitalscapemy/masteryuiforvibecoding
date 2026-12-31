import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Cukilan lino: rumah api di atas batu, pancaran kuning berpusing menembusi kabus, ombak berlapis beralun. */
const NV = '#132a4a', CR = '#f2e6cb', YL = '#f6b92f', R = mulberry32(188), GG = Array.from({length: 210}, () => [R() * W, R() * 640, R(), R()]);
const LX = 1330, LY = 250;
export const D188HopeLighthouse: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = NV; g.fillRect(0, 0, W, H);
    // guratan pahat mendatar pada langit: panjang bergantung jarak dari lampu
    const ry = TAU * t;
    for (const p of GG) { const l = 26 + p[2] * 90, x = ((p[0] + t * (W + 160) * (p[3] > 0.7 ? 1 : 0)) % (W + 160)) - 80; g.strokeStyle = 'rgba(92,132,172,0.5)'; g.lineWidth = 2 + p[3] * 3; g.beginPath(); g.moveTo(x, p[1]); g.quadraticCurveTo(x + l / 2, p[1] - 6, x + l, p[1]); g.stroke(); }
    // pancaran: dua alur bertentangan, lebar unjuran mengikut putaran
    const beam = (a: number) => { const c = Math.cos(a), s = Math.sin(a), len = 1750 * Math.abs(c), dir = Math.sign(c), w = 40 + 170 * Math.abs(c) + 90 * Math.max(0, s), o = s < -0.2 ? 0.55 : 1; if (len < 30) return; const n = 9; for (let i = 0; i < n; i++) { const f0 = (i / n) * 2 - 1, f1 = ((i + 0.72) / n) * 2 - 1; g.globalAlpha = o * (i % 2 ? 0.86 : 1); g.fillStyle = i === 4 ? '#ffe08a' : YL; g.beginPath(); g.moveTo(LX, LY + f0 * 16); g.lineTo(LX + dir * len, LY - 50 + f0 * w - s * 60); g.lineTo(LX + dir * len, LY - 50 + f1 * w - s * 60); g.lineTo(LX, LY + f1 * 16); g.fill(); } g.globalAlpha = 1; };
    beam(ry); beam(ry + Math.PI);
    const gl = Math.abs(Math.sin(ry)); for (let k = 0; k < 28; k++) { const a = (k / 28) * TAU, r0 = 74, r1 = 104 + 70 * gl * (k % 2 ? 1 : 0.6); g.strokeStyle = YL; g.lineWidth = 7; g.beginPath(); g.moveTo(LX + Math.cos(a) * r0, LY + Math.sin(a) * r0); g.lineTo(LX + Math.cos(a) * r1, LY + Math.sin(a) * r1); g.stroke(); }
    // ombak jauh
    const wave = (y: number, amp: number, len: number, k: number, fill: string, cut: string, ph: number) => { const Y = (x: number) => y + amp * Math.sin((x / W) * TAU * len - TAU * k * t + ph) + amp * 0.35 * Math.sin((x / W) * TAU * len * 2 - TAU * 2 * k * t + ph); g.fillStyle = fill; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 12) g.lineTo(x, Y(x)); g.lineTo(W, H); g.fill(); for (let r = 0; r < 4; r++) { g.strokeStyle = cut; g.lineWidth = 7 - r * 1.3; g.setLineDash([54 + r * 24, 30 + r * 18]); g.lineDashOffset = ph * 40 + r * 31; g.beginPath(); for (let x = -12; x <= W + 12; x += 12) g.lineTo(x, Y(x) + 12 + r * 17); g.stroke(); } g.setLineDash([]); };
    wave(708, 12, 5, 1, '#1d3d66', '#6f9cc0', 0.4); wave(764, 17, 4, 1, '#17335a', '#a9c6d6', 2);
    // batu
    g.fillStyle = '#0c1c34'; g.beginPath(); g.moveTo(1010, 900); g.lineTo(1080, 780); g.lineTo(1150, 760); g.lineTo(1196, 700); g.lineTo(1280, 684); g.lineTo(1392, 690); g.lineTo(1470, 716); g.lineTo(1530, 780); g.lineTo(1630, 812); g.lineTo(1700, 900); g.fill(); g.strokeStyle = CR; g.lineWidth = 5; for (const d of ['M1090 800L1150 782L1196 724', 'M1130 830L1200 800', 'M1226 730L1262 712', 'M1210 780L1280 748L1330 756', 'M1420 724L1466 744L1506 800', 'M1380 760L1440 790', 'M1530 812L1610 836', 'M1300 800L1370 826', 'M1450 832L1540 862']) g.stroke(new Path2D(d));
    // menara berjalur
    const wd = (y: number) => 52 + ((y - 330) / 370) * 34; for (let i = 0; i < 6; i++) { const y0 = 330 + i * 60, y1 = y0 + 60; g.fillStyle = i % 2 ? '#c8452f' : CR; g.beginPath(); g.moveTo(LX - wd(y0), y0); g.lineTo(LX + wd(y0), y0); g.lineTo(LX + wd(y1), y1); g.lineTo(LX - wd(y1), y1); g.fill(); g.strokeStyle = i % 2 ? '#7c2418' : NV; g.lineWidth = 4; for (let k = 0; k < 5; k++) { const y = y0 + 9 + k * 11, a = wd(y); g.beginPath(); g.moveTo(LX + a - 6, y); g.lineTo(LX + a - 26 - (k % 3) * 16, y); g.stroke(); } } for (const [x, y] of [[-10, 420], [8, 540]]) { g.fillStyle = NV; g.beginPath(); g.roundRect(LX + x - 13, y, 26, 44, [13, 13, 0, 0]); g.fill(); g.fillStyle = YL; g.beginPath(); g.roundRect(LX + x - 7, y + 7, 14, 30, [7, 7, 0, 0]); g.fill(); } g.fillStyle = NV; g.beginPath(); g.roundRect(LX - 20, 636, 40, 58, [20, 20, 0, 0]); g.fill();
    g.fillStyle = '#0c1c34'; g.fillRect(LX - 82, 306, 164, 26); g.strokeStyle = CR; g.lineWidth = 5; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(LX - 76 + i * 19, 306); g.lineTo(LX - 76 + i * 19, 276); g.stroke(); } g.beginPath(); g.moveTo(LX - 80, 276); g.lineTo(LX + 80, 276); g.stroke(); g.fillStyle = NV; g.fillRect(LX - 46, 202, 92, 104); g.fillStyle = '#ffe9a6'; g.fillRect(LX - 38, 208, 76, 90); g.fillStyle = '#fffbe6'; g.beginPath(); g.ellipse(LX, 252, 13 + 17 * gl, 32, 0, 0, TAU); g.fill(); g.strokeStyle = NV; g.lineWidth = 6; for (const x of [-20, 20]) { g.beginPath(); g.moveTo(LX + x, 202); g.lineTo(LX + x, 304); g.stroke(); } g.fillStyle = '#c8452f'; g.beginPath(); g.moveTo(LX - 60, 204); g.quadraticCurveTo(LX - 40, 150, LX, 138); g.quadraticCurveTo(LX + 40, 150, LX + 60, 204); g.fill(); g.fillStyle = CR; g.beginPath(); g.arc(LX, 132, 11, 0, TAU); g.fill();
    // jalur kabus cukilan
    for (let i = 0; i < 6; i++) { const w = 520 + i * 60, x = ((i * 397 + (i % 2 ? 1 : -1) * t * (W + 700) + (W + 700) * 2) % (W + 700)) - 640, y = 470 + i * 46; for (let k = 0; k < 3; k++) { g.strokeStyle = 'rgba(214,226,226,0.55)'; g.lineWidth = 10 - k * 2; g.beginPath(); g.moveTo(x + k * 50, y + k * 17); g.bezierCurveTo(x + w * 0.3, y - 18 + k * 17, x + w * 0.6, y + 18 + k * 17, x + w - k * 80, y + k * 17); g.stroke(); } }
    wave(836, 24, 3, 1, '#234a78', '#f2e6cb', 1); wave(912, 27, 3, -1, '#17335a', '#8fb4cb', 3.2); wave(994, 24, 2, 1, '#0f2240', '#f2e6cb', 5);
    // percikan di batu
    for (let i = 0; i < 22; i++) { const u = (i * 0.618 + 2 * t) % 1, s = i % 2 ? 1 : -1, x = (s > 0 ? 1650 : 1040) + s * (10 + (i % 5) * 16) * u * 2, y = 850 - Math.sin(Math.PI * u) * (60 + (i % 4) * 26); g.fillStyle = CR; g.beginPath(); g.arc(x, y, 7 * (1 - u * 0.7), 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: NV}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
