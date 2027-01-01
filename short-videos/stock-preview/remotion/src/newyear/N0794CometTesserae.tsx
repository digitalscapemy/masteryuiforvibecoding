import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const r = mulberry32(794), S = 24;
const TS = Array.from({length: 47}, (_, j) => Array.from({length: 82}, (_, i) => ({x: i * S - 10 + (r() - 0.5) * 3, y: j * S - 10 + (r() - 0.5) * 3, a: (r() - 0.5) * 0.3, s: S * (0.8 + r() * 0.1), p: r(), q: r()}))).flat();
/** Komet merentas langit malam dalam mozek kepingan kaca. */
export const N0794CometTesserae: React.FC = () => {
  const t = useT();
  const u = md(t + 0.4), cx = 2500 - u * 3900, cy = -60 + u * 820 - 0, ux = -3900 / 3985, uy = 820 / 3985;
  const draw = (c: CanvasRenderingContext2D) => { c.fillStyle = '#060b1c'; c.fillRect(0, 0, W, H); TS.forEach((o) => { const n = o.y / H, dx = o.x - cx, dy = o.y - cy, al = dx * -ux + dy * -uy, pr = Math.abs(dx * -uy + dy * ux); const sw = Math.sin(o.x * 0.006 + o.y * 0.012 + Math.sin(o.y * 0.006) * 2 + TAU * t) * 0.5 + 0.5; let R = 12 + sw * 22 + n * 24 + o.p * 14, G = 34 + sw * 52 + n * 46 + o.p * 18, B = 96 + sw * 84 + n * 36 + o.p * 30; if (o.q > 0.975) { const k = 0.5 + 0.5 * Math.sin(TAU * (t * 3 + o.p)); R += k * 220; G += k * 200; B += k * 90; } const hl = 850 + 60 * Math.sin(o.x * 0.004) + 26 * Math.sin(o.x * 0.013 + 1); if (o.y > hl) { const k = o.p; R = 8 + k * 16; G = 26 + k * 34; B = 46 + k * 40; } else { const w = 34 + Math.max(0, al) * 0.11, tail = al > -20 && al < 1500 ? Math.exp(-((pr / w) ** 2)) * (1 - Math.max(0, al) / 1500) : 0, tw = 0.7 + 0.3 * Math.sin(TAU * (t * 8 + o.p)); const hd = Math.exp(-((Math.hypot(dx, dy) / 62) ** 2)), ha = Math.exp(-((Math.hypot(dx, dy) / 210) ** 2)) * 0.45; const k = Math.min(1, tail * tw + hd * 1.3 + ha * (0.5 + o.p * 0.5)), cr = Math.min(1, tail * 0.6 + hd); R += (150 + 105 * cr - R) * k; G += (215 + 40 * cr - G) * k; B += (255 - B) * k; } const gl = Math.max(0, Math.sin(TAU * (t + o.p * 3) + o.x * 0.004)) ** 14 * 60; c.save(); c.translate(o.x + S / 2, o.y + S / 2); c.rotate(o.a); const s = o.s / 2; c.fillStyle = `rgb(${R + gl | 0},${G + gl | 0},${B + gl | 0})`; c.beginPath(); c.moveTo(-s, -s * 0.9); c.lineTo(s * 0.94, -s); c.lineTo(s, s * 0.92); c.lineTo(-s * 0.92, s); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,0.16)'; c.fillRect(-s * 0.86, -s * 0.86, s * 1.6, s * 0.34); c.fillStyle = 'rgba(0,0,20,0.18)'; c.fillRect(-s * 0.8, s * 0.56, s * 1.64, s * 0.32); c.restore(); }); };
  return (
    <AbsoluteFill style={{background: '#0a1636'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
