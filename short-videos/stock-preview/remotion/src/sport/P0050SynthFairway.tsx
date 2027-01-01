import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Grid neon 3D bergerak ke hadapan: rupa bumi beralun berkala, tiang bendera dan nyiur wireframe melintas. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kamera perspektif: kedudukan (x,y,z), yaw, pitch (ke bawah +), fokus; pulang [sx, sy, kedalaman]. */
const cam = (cx: number, cy: number, cz: number, yaw: number, pit: number, f = 1100, ox = W / 2, oy = H / 2) => { const a = Math.cos(yaw), b = Math.sin(yaw), e = Math.cos(pit), g = Math.sin(pit); return (x: number, y: number, z: number): [number, number, number] => { const X = x - cx, Y = y - cy, Z = z - cz, u = X * a - Z * b, v = X * b + Z * a, q = v * e - Y * g, w = Y * e + v * g, D = Math.max(0.05, q); return [ox + (u / D) * f, oy - (w / D) * f, q]; }; };
const PZ = 24, hg = (x: number, z: number) => { const a = Math.max(0, Math.abs(x) - 4.2); return a * (0.28 + 0.24 * Math.sin((z / PZ) * TAU * 2 + x * 0.7) + 0.2 * Math.sin((z / PZ) * TAU * 3 - x * 1.1)); };

export const P0050SynthFairway: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0d0524'}}>
      <Cv d={(c) => {
        const C = cam(0, 2.2, 0, 0, 0.0, 900, W / 2, 560), off = t * PZ, g = c.createLinearGradient(0, 0, 0, 580); g.addColorStop(0, '#0c0322'); g.addColorStop(0.55, '#3a0f5e'); g.addColorStop(1, '#c8328c'); c.fillStyle = g; c.fillRect(0, 0, W, 580); c.fillStyle = '#0a0420'; c.fillRect(0, 560, W, 520);
        const r = mulberry32(3); for (let i = 0; i < 130; i++) { c.globalAlpha = 0.4 + 0.5 * Math.sin(TAU * (t * (1 + (i % 3)) + r())); c.fillStyle = i % 5 ? '#fff' : '#7df9ff'; const x = r() * W, y = r() * 380; if (c.globalAlpha > 0.05) c.fillRect(x, y, 2.4, 2.4); } c.globalAlpha = 1;
        const sg = c.createLinearGradient(0, 190, 0, 560); sg.addColorStop(0, '#ffe66b'); sg.addColorStop(0.5, '#ff8a5c'); sg.addColorStop(1, '#ff2f92'); const gl = c.createRadialGradient(960, 400, 150, 960, 400, 470); gl.addColorStop(0, 'rgba(255,110,150,0.6)'); gl.addColorStop(1, 'rgba(255,80,160,0)'); c.fillStyle = gl; c.fillRect(480, 0, 960, 560); c.save(); c.beginPath(); c.rect(0, 0, W, 560); for (let i = 0; i < 9; i++) { const u = fr((i + t * 2) / 9), y = 340 + u * 230, h = 3 + u * 22; c.moveTo(600, y); c.lineTo(600, y + h); c.lineTo(1320, y + h); c.lineTo(1320, y); c.closePath(); } c.clip('evenodd'); c.beginPath(); c.arc(960, 400, 214, 0, TAU); c.fillStyle = sg; c.fill(); c.restore();
        const line = (p: number[][], col: string, w: number) => { c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.strokeStyle = col; c.globalAlpha *= 0.28; c.lineWidth = w * 3.6; c.stroke(); c.globalAlpha /= 0.28; c.lineWidth = w; c.stroke(); };
        c.lineJoin = 'round'; const XS = A(33, (i) => (i - 16) * 1.05), rows = 44; for (let k = rows; k >= 0; k--) { const z = k * 1 + 1 - fr(off), wz = z + off, n = XS.map((x) => C(x, hg(x, wz), z)), fa = cl((rows - z) / 30) ; const n2 = XS.map((x) => C(x, hg(x, wz + 1), z + 1)); if (k < rows) { c.beginPath(); n.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); for (let i = n2.length - 1; i >= 0; i--) c.lineTo(n2[i][0], n2[i][1]); c.closePath(); c.fillStyle = '#0c0526'; c.fill(); const a = C(-3, 0, z), b = C(3, 0, z), d = C(3, 0, z + 1), e = C(-3, 0, z + 1); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.closePath(); c.fillStyle = `rgba(40,255,170,${0.16 * fa})`; c.fill(); }
          c.globalAlpha = fa; line(n, '#ff4fd8', Math.min(4, 12 / z + 0.8)); c.globalAlpha = fa * 0.8; for (let i = 0; i < XS.length; i++) line([n[i], n2[i]], Math.abs(XS[i]) < 3.3 ? '#3dffb5' : '#a34bff', Math.min(3, 9 / z + 0.6)); c.globalAlpha = 1;
          const m = ((k + Math.floor(off)) % PZ + PZ) % PZ; if (m % 6 === 2) { const s = m % 12 === 2 ? 1 : -1, x = s * 3.6, b = C(x, 0, z), p = C(x, 3.4, z), w = Math.min(7, 22 / z); c.globalAlpha = fa; line([b, p], '#7df9ff', w); const q: number[][] = []; for (let j = 0; j <= 8; j++) { const u = j / 8; q.push(C(x + s * u * 1.5, 3.35 - u * 0.1 + 0.14 * u * Math.sin(TAU * (2 * t - u)), z)); } for (let j = 8; j >= 0; j--) { const u = j / 8; q.push(C(x + s * u * 1.5, 2.45 + u * 0.1 + 0.14 * u * Math.sin(TAU * (2 * t - u)), z)); } q.push(q[0]); c.beginPath(); q.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.fillStyle = s > 0 ? 'rgba(255,230,80,0.3)' : 'rgba(255,80,150,0.3)'; c.fill(); line(q, s > 0 ? '#ffe650' : '#ff5096', w * 0.8); c.globalAlpha = 1; }
          if (m % 8 === 5) for (const s of [-1, 1]) { const x = s * 5.6, y0 = hg(x, wz), w = Math.min(6, 20 / z); c.globalAlpha = fa; line(A(6, (j) => C(x + s * 0.3 * Math.sin(j * 0.5), y0 + j * 0.75, z)), '#ff9be8', w); const tx = x + s * 0.3 * Math.sin(2.5), ty = y0 + 3.75; for (let f = 0; f < 7; f++) { const a = (f / 6) * Math.PI; line(A(6, (j) => { const u = j / 5; return C(tx + Math.cos(a) * u * 1.7, ty + Math.sin(a) * u * 1.1 - u * u * 1.15, z); }), '#3dffb5', w * 0.8); } c.globalAlpha = 1; } }
        const hz = c.createLinearGradient(0, 520, 0, 620); hz.addColorStop(0, 'rgba(255,90,190,0)'); hz.addColorStop(0.45, 'rgba(255,120,200,0.55)'); hz.addColorStop(1, 'rgba(255,90,190,0)'); c.fillStyle = hz; c.fillRect(0, 520, W, 100);
      }} />
    </AbsoluteFill>
  );
};
