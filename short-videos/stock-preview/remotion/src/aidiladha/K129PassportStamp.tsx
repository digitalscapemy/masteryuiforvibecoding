import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Kolaj kertas dari atas: buku pasport, tiket, kad laluan; cop kayu turun meninggalkan tanda kubus. */
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const FIB = (() => { const r = mulberry32(4); return Array.from({length: 900}, () => [r() * W, r() * H, r() * TAU, 8 + r() * 26, r()]); })();
const MOT = (() => { const r = mulberry32(15); return Array.from({length: 150}, () => [(r() - 0.5) * 250, (r() - 0.5) * 250, 1 + r() * 4]); })();
const tear = (c: C, x: number, y: number, w: number, h: number, f: string, sd: number, amp = 5) => { const r = mulberry32(sd); c.fillStyle = f; c.beginPath(); const e = (x0: number, y0: number, x1: number, y1: number) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 16); for (let i = 0; i < n; i++) c.lineTo(x0 + ((x1 - x0) * i) / n + (r() - 0.5) * amp, y0 + ((y1 - y0) * i) / n + (r() - 0.5) * amp); }; e(x, y, x + w, y); e(x + w, y, x + w, y + h); e(x + w, y + h, x, y + h); e(x, y + h, x, y); c.closePath(); c.fill(); };
const mark = (c: C, k: string) => { c.strokeStyle = k; c.fillStyle = k; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 118, 0, TAU); c.stroke(); c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 103, 0, TAU); c.stroke(); for (let i = 0; i < 24; i++) { c.save(); c.rotate((i / 24) * TAU); c.beginPath(); c.moveTo(0, -101); c.lineTo(6, -92); c.lineTo(0, -83); c.lineTo(-6, -92); c.fill(); c.restore(); } c.beginPath(); c.moveTo(-48, -30); c.lineTo(4, -44); c.lineTo(50, -28); c.lineTo(50, 40); c.lineTo(4, 58); c.lineTo(-48, 40); c.fill(); };

export const K129PassportStamp: React.FC = () => {
  const t = useT(), cy = fr(t * 2), dn = ease((cy - 0.12) / 0.16) * (1 - ease((cy - 0.4) / 0.16)), hit = cy > 0.28, ink = hit ? 1 - 0.0 * cy : 1, k = Math.floor(t * 2) % 2;
  // dua tempat cop: setiap satu dicop sekali satu gelung, dakwat pudar sebelum dicop semula
  const op = (i: number) => { const a = fr(t - i * 0.5 - 0.14); return a < 0.8 ? 1 - 0.28 * ease(a / 0.4) : 0.72 * (1 - ease((a - 0.8) / 0.14)); };
  const POS = [[1180, 440, -0.14], [1500, 650, 0.12]], [sx, sy, sr] = [POS[0], POS[1]].map((p, i) => [p, i] as const).reduce((m, [p, i]) => { const w = i === k ? 1 : 0; return [m[0] + p[0] * w, m[1] + p[1] * w, m[2] + p[2] * w]; }, [0, 0, 0]); void ink;
  const nx = POS[(k + 1) % 2], mv = ease((cy - 0.6) / 0.4), hx = sx + (nx[0] - sx) * mv, hy = sy + (nx[1] - sy) * mv, hr = sr + (nx[2] - sr) * mv, lift = 1 - dn;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#22594f'; c.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#26635a' : '#1f534a'; c.fillRect(i * 170, 0, 168, H); }
    for (const [x, y, a, l, o] of FIB) { c.strokeStyle = o > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.09)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + 0.5) * l * 1.7, y + Math.sin(a + 0.5) * l * 1.7); c.stroke(); }
    const sh = (o: number, b: number, x: number, y: number) => { c.shadowColor = `rgba(6,26,24,${o})`; c.shadowBlur = b; c.shadowOffsetX = x; c.shadowOffsetY = y; }, ns = () => { c.shadowColor = 'transparent'; };
    // peta kertas koyak
    c.save(); c.rotate(-0.06); sh(0.4, 22, 8, 12); tear(c, 40, 620, 720, 520, '#e9cf9c', 3, 12); ns(); tear(c, 54, 634, 690, 500, '#f3dfb6', 4, 9); c.strokeStyle = '#c9a56a'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); for (let x = 80; x < 730; x += 20) { const y = 700 + i * 66 + 26 * Math.sin(x / 90 + i) + 9 * Math.sin(x / 31); x === 80 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } c.setLineDash([16, 13]); c.lineDashOffset = -29 * 6 * t; c.strokeStyle = '#c4553f'; c.lineWidth = 7; c.beginPath(); c.moveTo(120, 980); c.bezierCurveTo(260, 760, 420, 1010, 640, 740); c.stroke(); c.setLineDash([]); c.fillStyle = '#c4553f'; c.beginPath(); c.arc(640, 716, 26, Math.PI * 0.85, Math.PI * 0.15); c.lineTo(640, 760); c.fill(); c.fillStyle = '#fff4dc'; c.beginPath(); c.arc(640, 712, 10, 0, TAU); c.fill(); c.restore();
    // tiket penerbangan
    c.save(); c.translate(560, 270); c.rotate(-0.2 + 0.012 * wave(t, 1)); sh(0.42, 20, 8, 12); c.fillStyle = '#fbf3e0'; c.beginPath(); c.roundRect(-330, -110, 660, 220, 18); c.fill(); ns(); c.fillStyle = '#c4553f'; c.beginPath(); c.roundRect(-330, -110, 660, 58, [18, 18, 0, 0]); c.fill(); c.fillStyle = '#e8b34b'; c.fillRect(-330, -54, 660, 8); c.strokeStyle = '#b9a98c'; c.lineWidth = 4; c.setLineDash([4, 12]); c.beginPath(); c.moveTo(176, -104); c.lineTo(176, 104); c.stroke(); c.setLineDash([]); for (const [x, y, w] of [[-300, -20, 150], [-300, 14, 220], [-300, 48, 110], [-40, -20, 120], [-40, 14, 80], [206, 58, 90]]) { c.fillStyle = '#d3c5a8'; c.beginPath(); c.roundRect(x, y, w, 16, 8); c.fill(); } for (let i = 0; i < 17; i++) { c.fillStyle = '#28433f'; c.fillRect(204 + i * 6.4, -26, [2, 4, 3][i % 3], 68); } c.fillStyle = '#fff4dc'; c.save(); c.translate(-210, -80); c.rotate(0.3); c.beginPath(); c.moveTo(34, 0); c.quadraticCurveTo(24, -8, 6, -6); c.lineTo(-10, -26); c.lineTo(-18, -26); c.lineTo(-9, -5); c.lineTo(-24, -4); c.lineTo(-31, -12); c.lineTo(-36, -12); c.lineTo(-31, 1); c.lineTo(-36, 13); c.lineTo(-31, 13); c.lineTo(-24, 6); c.lineTo(-9, 6); c.lineTo(-18, 26); c.lineTo(-10, 26); c.lineTo(6, 7); c.quadraticCurveTo(24, 9, 34, 0); c.fill(); c.restore(); c.restore();
    // buku pasport terbuka
    c.save(); c.translate(1340, 545); c.rotate(0.05); sh(0.5, 34, 14, 22); c.fillStyle = '#7d2f35'; c.beginPath(); c.roundRect(-430, -330, 860, 660, 30); c.fill(); ns(); c.fillStyle = '#d9a94c'; for (let i = 0; i < 2; i++) { c.lineWidth = 3; c.strokeStyle = '#d9a94c'; c.beginPath(); c.roundRect(-420 + i * 0, -320, 840, 640, 24); c.stroke(); }
    for (let q = 3; q >= 0; q--) { c.fillStyle = q % 2 ? '#e3d6bb' : '#f8efda'; c.beginPath(); c.roundRect(-408 - q * 3, -308, 408 + q * 3, 616, [18, 0, 0, 18]); c.fill(); c.beginPath(); c.roundRect(0, -308, 408 + q * 3, 616, [0, 18, 18, 0]); c.fill(); }
    c.save(); c.beginPath(); c.rect(-404, -304, 808, 608); c.clip(); for (let i = 0; i < 26; i++) { c.strokeStyle = i % 2 ? 'rgba(42,125,116,0.17)' : 'rgba(196,85,63,0.13)'; c.lineWidth = 2; c.beginPath(); for (let x = -404; x <= 404; x += 14) { const y = -300 + i * 25 + 16 * Math.sin(x / 46 + i * 0.6) + 7 * Math.sin(x / 19); x === -404 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } c.restore();
    c.fillStyle = lin(c, -90, 0, 90, 0, [0, 'rgba(90,60,40,0)'], [0.5, 'rgba(90,60,40,0.34)'], [1, 'rgba(90,60,40,0)']); c.fillRect(-90, -308, 180, 616);
    // cop lama yang pudar
    c.save(); c.translate(-250, 170); c.rotate(0.3); c.strokeStyle = 'rgba(48,82,140,0.5)'; c.lineWidth = 7; c.beginPath(); c.roundRect(-96, -58, 192, 116, 14); c.stroke(); c.fillStyle = 'rgba(48,82,140,0.5)'; for (const [y, w] of [[-26, 130], [2, 150], [30, 90]]) { c.beginPath(); c.roundRect(-w / 2, y - 7, w, 13, 6); c.fill(); } c.restore();
    c.save(); c.translate(230, -180); c.rotate(-0.25); c.strokeStyle = 'rgba(126,80,150,0.42)'; c.lineWidth = 7; c.beginPath(); for (let i = 0; i <= 16; i++) { const a = (i / 16) * TAU, R = i % 2 ? 76 : 88; c.lineTo(Math.cos(a) * R, Math.sin(a) * R); } c.stroke(); c.beginPath(); c.arc(0, 0, 40, 0.5, 5); c.stroke(); c.restore();
    c.restore();
    // tanda cop
    POS.forEach(([x, y, a], i) => { const o = op(i); if (o < 0.01) return; c.save(); c.translate(x, y); c.rotate(a); c.globalAlpha = o; mark(c, '#1d6b57'); c.fillStyle = '#fff4dc'; c.beginPath(); c.moveTo(-48, -12); c.lineTo(4, -24); c.lineTo(50, -10); c.lineTo(50, 0); c.lineTo(4, -12); c.lineTo(-48, 0); c.fill(); c.beginPath(); c.rect(22, 10, 14, 32); c.fill(); c.fillStyle = '#f5ecd6'; c.globalAlpha = o * 0.7; for (const [mx, my, ms] of MOT) { c.beginPath(); c.arc(mx, my, ms * 0.8, 0, TAU); c.fill(); } c.restore(); });
    // cop kayu dari atas serong
    const L = 190 * lift; c.save(); c.translate(hx, hy); c.fillStyle = `rgba(8,30,28,${0.42 - 0.2 * lift})`; c.beginPath(); c.ellipse(L * 0.62, L * 0.72, 138 + 34 * lift, 128 + 34 * lift, 0, 0, TAU); c.fill(); c.translate(-L * 0.12, -L * 0.62); c.scale(1 + 0.16 * lift, 1 + 0.16 * lift); c.rotate(hr);
    const cyl = (r: number, y0: number, y1: number, a: string, b: string, d: string, top: string) => { c.fillStyle = lin(c, -r, 0, r, 0, [0, a], [0.35, b], [1, d]); c.beginPath(); c.ellipse(0, y0, r, r * 0.62, 0, 0, Math.PI); c.lineTo(-r, y1); c.ellipse(0, y1, r, r * 0.62, 0, Math.PI, 0); c.closePath(); c.fill(); c.fillStyle = top; c.beginPath(); c.ellipse(0, y1, r, r * 0.62, 0, 0, TAU); c.fill(); };
    cyl(126, 6, -18, '#26312f', '#4d5d59', '#1a2321', '#33413e'); cyl(122, -18, -56, '#8d4f2a', '#d08b52', '#6d3819', '#bb7743'); cyl(104, -56, -66, '#c78a4e', '#edbb7e', '#9b5f2e', '#d99c60'); cyl(38, -62, -170, '#7a4122', '#cb854c', '#5e2f15', '#b8733f'); c.fillStyle = rad(c, -26, -224, 104, [0, '#ffd9a4'], [0.35, '#d58d50'], [1, '#6d3819']); c.beginPath(); c.arc(0, -196, 66, 0, TAU); c.fill(); c.strokeStyle = 'rgba(94,47,21,0.35)'; c.lineWidth = 3; for (const r of [20, 36, 52]) { c.beginPath(); c.ellipse(0, -196, r, 62, 0.2, 0, TAU); c.stroke(); } c.fillStyle = '#d9a94c'; c.fillRect(-39, -84, 78, 8); c.restore();
  }} /></AbsoluteFill>;
};
