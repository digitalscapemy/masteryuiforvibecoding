import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** gerbang separuh bulat bersusun; jalur mengalir melalui gerbang */

export const C0991RainbowArches: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    const KS = ['#c9573a', '#f4e4c6', '#2f6a94', '#e8a24a', '#f4e4c6', '#8fb8c4'], S = 240; full(c, '#f4e4c6'); for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) { const x = i * S + S / 2, y = j * S + S / 2 - 60, o = [0, 1, 0, 3, 2, 1, 3, 2, 0, 2, 1, 0][(i * 5 + j * 7) % 12], d = (i + j) % 2 ? 1 : -1; c.save(); c.beginPath(); c.rect(x - S / 2, y - S / 2, S, S); c.clip(); c.fillStyle = (i + j) % 2 ? '#2f6a94' : '#c9573a'; c.fillRect(x - S / 2, y - S / 2, S, S); c.translate(x, y); c.rotate((o * Math.PI) / 2); const w = 20, u = mod(t * 2) * 6; c.beginPath(); c.rect(-S / 2, -S / 2 - 1, S, S + 2); const ps = (o + i) % 3 === 0 ? [[-S / 2, S / 2, S - 2]] : [[0, S / 2, S / 2], [0, 0, S / 2]]; for (const [px, py, R] of ps) { c.save(); c.beginPath(); c.moveTo(px - R, py); c.arc(px, py, R, Math.PI, TAU); c.closePath(); c.clip(); const n = Math.ceil(R / w) + 7; for (let q = n; q >= -6; q--) { const rr = (q + (d > 0 ? mod(u, 1) : 1 - mod(u, 1))) * w, id = d > 0 ? q - Math.floor(u) : q + Math.floor(u) + 1; if (rr <= 0 || rr - w > R) continue; c.beginPath(); c.arc(px, py, rr, 0, TAU); c.fillStyle = KS[mod(id, 6)]; c.fill(); } c.restore(); c.beginPath(); c.arc(px, py, R - 1, Math.PI, TAU); c.strokeStyle = '#4a2a2033'; c.lineWidth = 3; c.stroke(); } c.restore(); } grain(c, 0.1);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
