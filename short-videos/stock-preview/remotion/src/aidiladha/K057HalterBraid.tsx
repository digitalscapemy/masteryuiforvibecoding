import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Makro tali tambat dijalin tiga: untaian bersilang dan maju, gentian berputar, cahaya kena bahagian timbul. */
/** Canvas deterministik: dilukis semula setiap frame, resolusi q kali ganda untuk 4K. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; w?: number; h?: number; q?: number; style?: React.CSSProperties}> = ({draw, w = W, h = H, q = 2, style}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); draw(c); });
  return <canvas ref={ref} width={w * q} height={h * q} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
const COL = [[38, 62, 138], [236, 218, 180], [184, 52, 44]], PER = 1280, R = 92; // satu loop = satu kala jalinan
const FZ = (() => { const r = mulberry32(8); return Array.from({length: 520}, () => ({u: r(), s: Math.floor(r() * 3), a: r() * TAU, l: 14 + r() * 34, b: (r() - 0.5) * 2.2, p: r()})); })();
export const K057HalterBraid: React.FC = () => {
  const t = useT();
  const pos = (s: number, x: number): [number, number] => { const th = TAU * (x / PER + s / 3); return [Math.sin(th) * 148, Math.sin(2 * th) * 62]; }; // y, kedalaman
  const draw = (c: CanvasRenderingContext2D) => {
    const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#d8b98c'); bg.addColorStop(0.5, '#b98f5c'); bg.addColorStop(1, '#6b4a2a'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const r = mulberry32(2); for (let i = 0; i < 260; i++) { const y = r() * H; c.strokeStyle = `rgba(${r() > 0.5 ? '255,236,200' : '70,40,16'},${0.05 + r() * 0.1})`; c.lineWidth = 1 + r() * 5; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(600, y + (r() - 0.5) * 60, 1300, y + (r() - 0.5) * 60, W, y + (r() - 0.5) * 30); c.stroke(); }
    const CY = 650, off = t * PER, ax = (x: number) => CY + (x - 960) * -0.12; // tali condong sedikit
    // bayang
    c.save(); for (let k = 5; k > 0; k--) { c.strokeStyle = `rgba(40,20,6,${0.09})`; c.lineWidth = 330 + k * 26; c.beginPath(); c.moveTo(-60, ax(-60) + 84); c.lineTo(W + 60, ax(W + 60) + 84); c.stroke(); } c.restore();
    // cakera kecil sepanjang setiap untaian, diisih ikut kedalaman
    const D: {x: number; y: number; z: number; s: number; w: number}[] = []; const step = 3;
    const x0 = -150;
    for (let s = 0; s < 3; s++) for (let x = x0; x < W + 150; x += step) { const wx = x - off, [y, z] = pos(s, wx); D.push({x, y: ax(x) + y, z, s, w: wx}); }
    D.sort((a, b) => a.z - b.z || a.x - b.x);
    for (const d of D) {
      const [y1] = pos(d.s, d.w + 2), [y0] = pos(d.s, d.w - 2), an = Math.atan2(y1 - y0 - 0.48, 4), C = COL[d.s], hz = 0.72 + (d.z / 62) * 0.28;
      c.save(); c.translate(d.x, d.y); c.rotate(an);
      // jalur melintang: tepi gelap, tengah terang
      const n = 22; for (let i = 0; i < n; i++) { const v = (i + 0.5) / n * 2 - 1, L = Math.sqrt(1 - v * v), sh = (0.34 + 0.66 * Math.max(0, L * 0.72 - v * 0.62)) * hz; const tw = Math.sin((d.w * TAU * 11) / PER + Math.asin(v) * 2.6 + d.s), st = Math.sin((d.w * TAU * 43) / PER + Math.asin(v) * 5.2) * 0.07, k = sh * (0.84 + (tw * 0.1 - 0.42 * Math.max(0, Math.min(1, (tw - 0.6) * 4))) + st); c.fillStyle = `rgb(${C.map((q) => Math.min(255, Math.round(q * k * 1.12 + (L > 0.8 && v < 0 ? 26 * hz : 0)))).join(',')})`; c.fillRect(-step, v * R - R / n - 0.5, step * 2.4, (R * 2) / n + 1.2); }
      c.restore();
    }
    // gentian terkeluar
    c.lineCap = 'round';
    for (const f of FZ) { const wx = f.u * PER; for (let k = -1; k < 3; k++) { const x = wx + off - PER + k * PER; if (x < -60 || x > W + 60) continue; const [y, z] = pos(f.s, wx); if (z < 0) continue; const e = Math.sin(f.a) * R * 0.96, a = (e < 0 ? -1.2 : 1.2) + f.b, C = COL[f.s], q = f.l * (1 + 0.2 * Math.sin(TAU * (t * 2 + f.p))); c.strokeStyle = `rgba(${C.map((v) => Math.min(255, v + 50)).join(',')},.6)`; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, ax(x) + y + e); c.quadraticCurveTo(x + Math.cos(a) * q * 0.6 + 6, ax(x) + y + e + Math.sin(a) * q * 0.5, x + Math.cos(a) * q, ax(x) + y + e + Math.sin(a) * q); c.stroke(); } }
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,240,206,.22)'); g.addColorStop(0.45, 'rgba(255,240,206,0)'); g.addColorStop(1, 'rgba(30,14,4,.5)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) { const u = (t * (1 + (i % 2)) + i * 0.618) % 1; c.fillStyle = `rgba(255,240,205,${Math.sin(Math.PI * u) * 0.6})`; c.beginPath(); c.arc((i * 211) % W + Math.sin(u * TAU + i) * 30, 100 + ((i * 97) % 900) - u * 90, 1.4 + (i % 3), 0, TAU); c.fill(); }
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
