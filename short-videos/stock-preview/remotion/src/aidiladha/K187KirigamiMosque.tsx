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

/** Kirigami: kertas putih bertoreh ditarik terbuka membentuk kubah dan gerbang. */
const RG = (() => { const r = mulberry32(17); return Array.from({length: 2600}, () => [r() * W, r() * H, r()]); })();
const CX = 660, CY = 600;
/** Bentuk kubah bawang: titik u -1..1 pada paras s (0 luar .. 1 dalam). */
const prof = (u: number, s: number, op: number): [number, number] => {
  const w = 335 * (1 - s * 0.94), v = 1 - Math.abs(u), H2 = 505 * (1 - s) + 24; void op;
  const x = Math.pow(Math.cos((v * Math.PI) / 2), 0.86) * (1 + 0.3 * Math.sin(Math.PI * Math.pow(v, 0.8)));
  return [Math.sign(u) * x * w, -H2 * (0.8 * v + 0.2 * Math.pow(v, 5))];
};

export const K187KirigamiMosque: React.FC = () => {
  const t = useT(); const op = 0.5 - 0.5 * Math.cos(TAU * (t + 0.36));
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#ff8a73'], [1, '#e8553f']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, 520, 330, 1200, [0, 'rgba(255,220,190,0.55)'], [1, 'rgba(255,200,170,0)']); c.fillRect(0, 0, W, H);
    // helaian kertas utama
    const P = [90, 80, 1230, 1000]; c.shadowColor = 'rgba(110,20,20,0.42)'; c.shadowBlur = 44; c.shadowOffsetX = 18; c.shadowOffsetY = 24; c.fillStyle = '#fffaf4'; c.fillRect(P[0], P[1], P[2] - P[0], P[3] - P[1]); c.shadowColor = 'transparent'; c.fillStyle = lin(c, P[0], P[1], P[2], P[3], [0, '#fffdf9'], [1, '#efe2d8']); c.fillRect(P[0], P[1], P[2] - P[0], P[3] - P[1]);
    // corak toreh berombak di tepi atas dan bawah: celah membuka
    const slit = (x: number, y: number, L: number, o: number) => { c.beginPath(); c.moveTo(x - L, y); c.quadraticCurveTo(x, y - o, x + L, y); c.quadraticCurveTo(x, y + o, x - L, y); c.closePath(); c.fillStyle = '#d2452f'; c.fill(); c.beginPath(); c.moveTo(x - L, y); c.quadraticCurveTo(x, y + o * 0.35, x + L, y); c.quadraticCurveTo(x, y + o, x - L, y); c.fillStyle = '#ffcfbd'; c.fill(); c.strokeStyle = 'rgba(120,50,40,0.35)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - L, y); c.quadraticCurveTo(x, y - o, x + L, y); c.stroke(); };
    for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const x = 146 + i * 94 + (r % 2) * 47; if (x > 1190) continue; const k = 0.5 + 0.5 * wave(t, 1, i * 0.08 + r * 0.05 + 0.4); slit(x, 116 + r * 19, 36, 2 + 15 * k); }
    // lapisan kubah: jalur sepusat terangkat makin tinggi ke dalam
    const N = 15; for (let k = 0; k < N; k++) { const s = k / N, lift = op * Math.pow(s, 0.85), dx = -46 * lift, dy = 30 * lift, y0 = CY + 150; const ring = (g: number) => { c.beginPath(); for (let i = 0; i <= 80; i++) { const [px, py] = prof(-1 + i / 40, s, op); c.lineTo(CX + px * (1 + g) + dx, y0 + py * (1 + g) - 14 * lift * 3 + dy * 0); } c.closePath(); };
      // bayang jurang di bawah jalur
      c.save(); ring(0.012 + 0.02 * op); c.fillStyle = `rgba(190,60,40,${0.2 + 0.62 * op})`; c.fill(); c.restore(); c.save(); c.translate(9 * op, 13 * op); ring(0); c.fillStyle = `rgba(120,30,24,${0.1 + 0.2 * op})`; c.fill(); c.restore(); ring(0); const v = k % 2; c.fillStyle = lin(c, CX - 420, 200, CX + 420, 780, [0, '#ffffff'], [0.55, v ? '#fdeee4' : '#fff7f0'], [1, v ? '#e3bfae' : '#eed3c4']); c.fill(); c.strokeStyle = 'rgba(150,70,54,0.32)'; c.lineWidth = 1.7; c.stroke();
      // jambatan kertas yang tertinggal pada torehan
      c.fillStyle = '#fff4ea'; for (let j = 0; j < 5; j++) { const u = -0.8 + j * 0.4 + (v ? 0.2 : 0); if (u > 0.9) continue; const [px, py] = prof(u, s, op), [qx, qy] = prof(u, s - 1 / N, op), pl = op * Math.pow(Math.max(0, s - 1 / N), 0.85); if (!k) continue; c.strokeStyle = '#fff4ea'; c.lineWidth = 9; c.beginPath(); c.moveTo(CX + px + dx, y0 + py - 42 * lift); c.lineTo(CX + qx - 46 * pl, y0 + qy - 42 * pl); c.stroke(); } }
    { const lf = op, x = CX - 46 * lf, y = CY + 150 - 480 - 6; void x; void y; c.save(); c.translate(CX, CY + 150 - 505); c.shadowColor = 'rgba(120,30,24,0.4)'; c.shadowBlur = 8; c.shadowOffsetX = 5; c.shadowOffsetY = 7; c.fillStyle = '#fffaf4'; c.fillRect(-4, -34, 8, 44); c.beginPath(); c.arc(0, -54, 22, 0.35 - 1.4, Math.PI * 2 - 0.35 - 1.9, false); c.arc(5, -60, 16, Math.PI * 2 - 0.35 - 1.9, 0.35 - 1.4, true); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.restore(); }
    // deretan gerbang: pintu kertas melipat terbuka
    for (let i = 0; i < 9; i++) { const x = 196 + i * 116, w = 42, y = 958, h = 150, a = 0.5 - 0.5 * Math.cos(TAU * (t + 0.36 + 0.05 * Math.abs(i - 4))), A = () => { c.beginPath(); c.moveTo(x - w, y); c.lineTo(x - w, y - h * 0.62); c.quadraticCurveTo(x - w, y - h * 0.86, x, y - h); c.quadraticCurveTo(x + w, y - h * 0.86, x + w, y - h * 0.62); c.lineTo(x + w, y); c.closePath(); }; A(); c.fillStyle = lin(c, 0, y - h, 0, y, [0, '#c23a28'], [1, '#ff9a7c']); c.fill(); c.save(); A(); c.clip(); c.fillStyle = 'rgba(90,16,16,0.3)'; c.fillRect(x - w, y - h, 12, h); c.restore(); for (const d of [-1, 1]) { const cs = Math.cos(a * 1.95), ex = x + d * w - d * w * cs, sk = -a * 16 * Math.sin(a * 1.95 * 0.8); c.beginPath(); c.moveTo(x + d * w, y); c.lineTo(x + d * w, y - h * 0.62); c.quadraticCurveTo((x + d * w + ex) / 2 + d * w * 0.16 * Math.sign(-cs + 0.01), y - h * 0.86 + sk * 0.5, ex, y - h + sk); c.lineTo(ex, y + sk * -0.7); c.closePath(); c.fillStyle = d < 0 ? (cs > 0 ? '#fff6ee' : '#f4d6c6') : (cs > 0 ? '#f6ddd0' : '#fff8f2'); c.fill(); c.strokeStyle = 'rgba(150,70,54,0.35)'; c.lineWidth = 1.6; c.stroke(); } }
    // menara: jalur zigzag berlipat naik turun
    for (const x of [172, 1148]) { const n = 11, b = 778, st = 26 + 18 * op; for (let i = 0; i < n; i++) { const y = b - i * st, w = 32 - i * 0.7; poly(c, i % 2 ? '#f0cdbd' : '#fffaf4', [x - w, y], [x + w, y], [x + w - 5 + (i % 2) * 5, y - st], [x - w + 5 - (i % 2) * 5, y - st]); c.strokeStyle = 'rgba(150,70,54,0.35)'; c.lineWidth = 1.7; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x + w, y); c.stroke(); } const y = b - n * st; poly(c, '#fff8f0', [x - 27, y], [x, y - 66], [x + 27, y]); poly(c, '#e9bdaa', [x, y], [x, y - 66], [x + 27, y]); }
    // perca kertas halus berlegar di ruang salinan
    for (let i = 0; i < 16; i++) { const q = RG[i], x = 1330 + (q[0] / W) * 560, y = fr(q[1] / H - t * (1 + (i % 2))) * 1240 - 80, r = 8 + q[2] * 15; c.save(); c.translate(x + 26 * wave(t, 1, q[2]), y); c.rotate(q[2] * 6 + 0.8 * wave(t, 1, q[2])); c.scale(1, 0.4 + 0.5 * Math.abs(wave(t, 1, q[2] * 2))); poly(c, 'rgba(140,30,24,0.25)', [6, -r + 9], [r + 6, 9], [6, r + 9], [-r + 6, 9]); poly(c, '#fff6ee', [0, -r], [r, 0], [0, r], [-r, 0]); poly(c, '#f3cfbf', [0, -r], [r, 0], [0, r]); c.restore(); }
    for (const [x, y, a] of RG) { c.fillStyle = a > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(110,30,20,0.05)'; c.fillRect(x, y, 2.6, 2.6); }
  }} /></AbsoluteFill>;
};
