import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Kamera mara di laluan bertali penonton; kancang, tali dan panji berulang tepat satu period. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kamera perspektif: kedudukan (x,y,z), yaw, pitch (ke bawah +), fokus; pulang [sx, sy, kedalaman]. */
const cam = (cx: number, cy: number, cz: number, yaw: number, pit: number, f = 1100, ox = W / 2, oy = H / 2) => { const a = Math.cos(yaw), b = Math.sin(yaw), e = Math.cos(pit), g = Math.sin(pit); return (x: number, y: number, z: number): [number, number, number] => { const X = x - cx, Y = y - cy, Z = z - cz, u = X * a - Z * b, v = X * b + Z * a, q = v * e - Y * g, w = Y * e + v * g, D = Math.max(0.05, q); return [ox + (u / D) * f, oy - (w / D) * f, q]; }; };
const DZ = 6;

export const P0017GalleryRopes: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#a9dcf2'}}>
      <Cv d={(c) => {
        const C = cam(0.25 * Math.sin(TAU * t), 1.7 + 0.05 * Math.sin(TAU * 4 * t), 0, 0.03 * Math.sin(TAU * t), 0.02, 1000, W / 2, 520), off = t * DZ * 2, fg = (c0: number[], z: number) => { const k = cl(z / 75); return `rgb(${c0.map((v, i) => Math.round(lp(v, [176, 218, 226][i], k * 0.85))).join()})`; };
        const sk = c.createLinearGradient(0, 0, 0, 560); sk.addColorStop(0, '#4aa5dd'); sk.addColorStop(1, '#dff3f2'); c.fillStyle = sk; c.fillRect(0, 0, W, 560);
        for (let i = 0; i < 4; i++) { const x = fr(t + i * 0.27) * 2600 - 340, y = 90 + i * 66; c.fillStyle = 'rgba(255,255,255,0.85)'; for (let j = 0; j < 6; j++) { c.beginPath(); c.ellipse(x + j * 52 - 130, y - Math.sin((j / 5) * Math.PI) * 34, 62, 34, 0, 0, TAU); c.fill(); } }
        const q4 = (a: number[][], col: string) => { c.fillStyle = col; c.beginPath(); a.forEach((p, i) => { const v = C(p[0], p[1], p[2]); if (i) c.lineTo(v[0], v[1]); else c.moveTo(v[0], v[1]); }); c.closePath(); c.fill(); };
        const ln = (a: number[], b: number[], w: number, col: string) => { const u = C(a[0], a[1], a[2]), v = C(b[0], b[1], b[2]); c.strokeStyle = col; c.lineWidth = Math.max(0.6, (w * 1000) / u[2]); c.beginPath(); c.moveTo(u[0], u[1]); c.lineTo(v[0], v[1]); c.stroke(); };
        c.fillStyle = '#9fd3b8'; c.fillRect(0, 518, W, 600);
        for (let k = 46; k >= 0; k--) { const z0 = k * 2 - fr(off / 4) * 4 + 0.3, z1 = z0 + 2.06; if (z1 < 0.4) continue; const a = Math.max(0.3, z0), e = k % 2; q4([[-60, 0, a], [60, 0, a], [60, 0, z1], [-60, 0, z1]], fg(e ? [86, 170, 84] : [102, 186, 92], a)); q4([[-2.1, 0.01, a], [2.1, 0.01, a], [2.1, 0.01, z1], [-2.1, 0.01, z1]], fg(e ? [226, 214, 176] : [236, 225, 190], a)); }
        { const v = C(0, 0, 62); c.fillStyle = '#eaf7f4'; c.fillRect(v[0] - 120, v[1] - 66, 240, 62); c.fillStyle = '#4f9f86'; c.beginPath(); c.moveTo(v[0] - 140, v[1] - 64); c.lineTo(v[0] - 60, v[1] - 104); c.lineTo(v[0], v[1] - 74); c.lineTo(v[0] + 60, v[1] - 104); c.lineTo(v[0] + 140, v[1] - 64); c.fill(); c.fillStyle = '#7fb7a6'; for (let i = 0; i < 9; i++) c.fillRect(v[0] - 112 + i * 26, v[1] - 54, 14, 46); }
        for (let k = 13; k >= 0; k--) { const z = k * DZ - fr(off / DZ) * DZ + 0.9, z1 = z + DZ; if (z < 0.5) continue; c.lineCap = 'round';
          for (const s of [-1, 1]) { const tr = C(s * 9.5, 0, z), m = 1000 / tr[2]; c.fillStyle = fg([104, 74, 52], z); c.fillRect(tr[0] - 0.18 * m, tr[1] - 3 * m, 0.36 * m, 3 * m); for (const [dx, dy, rr, g] of [[0, 4.6, 2.4, 0], [-1.4, 3.8, 1.7, 1], [1.5, 3.9, 1.8, 2], [0.3, 5.8, 1.6, 1]]) { c.fillStyle = fg([[44, 120, 78], [58, 140, 86], [38, 106, 72]][g], z); c.beginPath(); c.arc(tr[0] + (dx + 0.06 * Math.sin(TAU * (t + dx))) * m, tr[1] - dy * m, rr * m, 0, TAU); c.fill(); }
            const sh = C(s * 2.6, 0, z); c.fillStyle = 'rgba(20,70,40,0.25)'; c.beginPath(); c.ellipse(sh[0] + 0.5 * (1000 / sh[2]), sh[1], 700 / sh[2], 70 / sh[2], 0, 0, TAU); c.fill(); ln([s * 2.6, 0, z], [s * 2.6, 1.12, z], 0.075, fg([28, 92, 66], z)); const tp = C(s * 2.6, 1.15, z); c.fillStyle = fg([255, 206, 72], z); c.beginPath(); c.arc(tp[0], tp[1], 75 / tp[2], 0, TAU); c.fill();
            for (const h of [1.02, 0.62]) { c.strokeStyle = fg([250, 250, 242], z); c.lineWidth = Math.max(0.8, 34 / sh[2]); c.beginPath(); for (let j = 0; j <= 12; j++) { const u = j / 12, v = C(s * 2.6, h - 0.9 * u * (1 - u) + 0.05 * Math.sin(TAU * 2 * t + k * 0) * Math.sin(Math.PI * u), z + DZ * u); if (j) c.lineTo(v[0], v[1]); else c.moveTo(v[0], v[1]); } c.stroke(); }
            if (true) { ln([s * 3.6, 0, z + 3], [s * 3.6, 3.9, z + 3], 0.06, fg([240, 244, 240], z)); const col = [[232, 72, 62], [255, 206, 72]][s > 0 ? 1 : 0], n = 8, P: number[][] = [], Q: number[][] = []; for (let j = 0; j <= n; j++) { const u = j / n, w = 0.16 * u * Math.sin(TAU * (2 * t - u * 1.1)); P.push([s * 3.6 + s * u * 1.5, 3.85 + w - u * 0.35, z + 3]); Q.unshift([s * 3.6 + s * u * 1.5, 3.05 + w + u * 0.35, z + 3]); } q4([...P, ...Q], fg(col, z)); } } }
        const vg = c.createLinearGradient(0, 760, 0, H); vg.addColorStop(0, 'rgba(10,50,30,0)'); vg.addColorStop(1, 'rgba(10,50,30,0.3)'); c.fillStyle = vg; c.fillRect(0, 760, W, 320);
      }} />
    </AbsoluteFill>
  );
};
