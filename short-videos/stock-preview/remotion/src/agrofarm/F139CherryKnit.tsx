import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kain kait bermotif ceri: jahitan V beralun, corak bergulung ke atas tepat satu ulangan, panel krim kosong. Ruang teks tengah. */
const SW = 24, SH = 20, PX = 20, PY = 24; // saiz jahitan; ulangan corak (jahitan)
const M = [ // . latar, r merah, d merah tua, h kilau, g hijau, s tangkai
  '....................', '.........ggg........', '........ggggg.......', '.......sggggg.......', '......s.sggg........', '.....s...s..........', '.....s....s.........', '....s......s........', '....s......s........', '...s........s.......', '..rrr......rrr......', '.rrrrr....rrrrr.....', '.rhhrrr..rrhhrrr....', '.rhrrrd..rrhrrrd....', '.rrrrrd..rrrrrrd....', '.rrrrdd..rrrrrdd....', '..rrdd....rrrdd.....', '...dd......ddd......', '....................', '................b...', '...............bbb..', '................b...', '....................', '....................'];
const COL: Record<string, number[]> = {'.': [246, 234, 212], r: [206, 40, 54], d: [146, 20, 44], h: [255, 170, 160], g: [66, 140, 84], s: [98, 122, 62], b: [120, 176, 190]};
const PANEL = {x0: 20, x1: 60, y0: 14, y1: 40};
const NS = Array.from({length: 4000}, (() => { const r = mulberry32(6); return () => r(); })());

export const F139CherryKnit: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#7d5f4e'; g.fillRect(0, 0, W, H); g.lineCap = 'round';
    const off = t * PY * SH, base = Math.floor(off / SH), fr = off - base * SH, cols = W / SW, rows = H / SH;
    const disp = (x: number, y: number): [number, number, number] => { const a = TAU * (x / W - t), b = TAU * (y / H * 1.5 + 2 * t), h = Math.sin(a * 2 + y / 260) * 0.6 + Math.sin(b + x / 420) * 0.5; return [x + Math.sin(b + x / 300) * 5, y + Math.sin(a * 2 + y / 260) * 5, h]; };
    const yarn = (x: number, y: number, c: number[], n: number, lit: number, wd = 1) => {
      const jx = (n - 0.5) * 1.6, L = 0.88 + n * 0.14, col = (k: number) => `rgb(${c.map((v) => Math.min(255, v * k * lit * L) | 0).join(',')})`;
      for (const s of [-1, 1]) { const x0 = x + s * SW * 0.4 * wd, y0 = y - SH * 0.62, x1 = x + s * 2.2, y1 = y + SH * 0.52, cx = x + s * SW * 0.36 * wd, cy = y + SH * 0.12; const pth = (dx: number, dy: number) => { g.beginPath(); g.moveTo(x0 + dx + jx, y0 + dy); g.quadraticCurveTo(cx + dx + jx, cy + dy, x1 + dx, y1 + dy); g.stroke(); }; g.strokeStyle = `rgba(60,34,26,.42)`; g.lineWidth = 11.4; pth(1.2, 2.2); g.strokeStyle = col(0.82); g.lineWidth = 10.6; pth(0, 0); g.strokeStyle = col(1); g.lineWidth = 7; pth(-0.9 * 1, -0.9); g.strokeStyle = col(1.14); g.lineWidth = 1.8; pth(-2.2, -1.4); pth(1.6, -0.6);
        g.strokeStyle = col(0.7); g.lineWidth = 1; for (let k = 1; k < 4; k++) { const u = k / 4, px = x0 + (x1 - x0) * u + (cx - (x0 + x1) / 2) * 2 * u * (1 - u), py = y0 + (y1 - y0) * u; g.beginPath(); g.moveTo(px - 4, py + 2); g.lineTo(px + 4, py - 2.6); g.stroke(); } }
    };
    for (let j = -2; j < rows + 3; j++) for (let i = -1; i <= cols; i++) {
      const x = i * SW + SW / 2, ys = j * SH + SH - fr, wr = j + base; // baris dunia
      const px = x / SW, py = (ys - SH / 2) / SH; if (px > PANEL.x0 && px < PANEL.x1 && py > PANEL.y0 && py < PANEL.y1) continue;
      const row = ((wr % PY) + PY) % PY, sh = Math.floor(i + 200) % PX, ch = M[row][sh], n = NS[(row * 131 + ((i + 5) * 37)) % 4000], [dx, dy, h] = disp(x, ys); yarn(dx, dy, COL[ch] ?? COL['.'], n, 0.9 + 0.13 * h + 0.06 * (1 - ys / H));
    }
    // panel kosong: kait halus krim (tidak bergulung), bingkai jalur merah dan simpulan
    const X0 = PANEL.x0 * SW, X1 = PANEL.x1 * SW, Y0 = PANEL.y0 * SH, Y1 = PANEL.y1 * SH; g.fillStyle = 'rgba(60,34,26,.38)'; g.fillRect(X0 - 4, Y0 + 6, X1 - X0 + 22, Y1 - Y0 + 14); g.fillStyle = '#d9c4a4'; g.fillRect(X0 - 8, Y0 - 8, X1 - X0 + 16, Y1 - Y0 + 16);
    for (let j = 0; j <= PANEL.y1 - PANEL.y0; j++) for (let i = PANEL.x0; i < PANEL.x1; i++) { const x = i * SW + SW / 2, y = Y0 + j * SH, k = j < 1 || j > PANEL.y1 - PANEL.y0 - 1 || i < PANEL.x0 + 1 || i > PANEL.x1 - 2, [dx, dy, h] = disp(x, y); yarn(dx, dy, k ? COL.r : [252, 243, 226], NS[(j * 61 + i * 17) % 4000] * 0.6 + 0.2, 0.95 + 0.07 * h); }
    // bulu halus
    const r = mulberry32(2); g.lineWidth = 0.9; for (let i = 0; i < 420; i++) { const x = r() * W, y = r() * H, a = r() * TAU, l = 6 + r() * 14, q = Math.sin(TAU * (t + r())) * 3; g.strokeStyle = 'rgba(255,248,236,.5)'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + q, y + Math.sin(a) * l * 0.5 - q, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    const v = g.createRadialGradient(700, 300, 300, 960, 540, 1200); v.addColorStop(0, 'rgba(255,240,210,.12)'); v.addColorStop(0.5, 'rgba(80,40,30,0)'); v.addColorStop(1, 'rgba(60,24,24,.42)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#7d5f4e'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
