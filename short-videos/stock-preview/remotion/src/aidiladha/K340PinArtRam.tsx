import {useEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const NX = 74, NY = 42, SP = 24.5;
/** Ketinggian relief kepala biri-biri jantan pada (x,y) ternormal -1..1. */
const hgt = (x: number, y: number) => {
  let h = 0; const a = Math.abs(x), el = (cx: number, cy: number, rx: number, ry: number, k: number) => { const d = 1 - ((a - cx) / rx) ** 2 - ((y - cy) / ry) ** 2; if (d > 0) h = Math.max(h, Math.sqrt(d) * k); };
  el(0, 0.14, 0.24, 0.52, 1); el(0, 0.5, 0.17, 0.2, 1.2); el(0, -0.4, 0.27, 0.17, 1.05); el(0.35, 0.16, 0.16, 0.075, 0.6);
  const dx = a - 0.6, dy = y + 0.16, d = Math.hypot(dx, dy), an = (Math.atan2(dy, -dx) + TAU) % TAU; for (const tn of [0, 1]) { const u = (an + tn * TAU) / (TAU * 1.55), R = 0.4 - u * 0.3, w = 0.135 - u * 0.06; if (u < 1) { const q = 1 - ((d - R) / w) ** 2; if (q > 0) h = Math.max(h, Math.sqrt(q) * (1.15 - u * 0.35) * (0.92 + 0.08 * Math.sin(an * 14))); } }
  if (Math.hypot(a - 0.12, y - 0.06) < 0.045) h -= 0.6; if (Math.hypot(a - 0.06, y - 0.54) < 0.028) h -= 0.5; return Math.max(0, h);
};
const pts = Array.from({length: NX * NY}, (_, i) => { const c = i % NX, r = Math.floor(i / NX), x = (c - NX / 2 + 0.5 + (r % 2) * 0.5) * SP, y = (r - NY / 2 + 0.5) * SP; return {x, y, h: hgt((x - 40) / 500, (y - 10) / 470)}; });
export const K340PinArtRam: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), t = useT();
  useEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); // dilukis pada resolusi 4K
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#26406e'); bg.addColorStop(1, '#0c1630'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.translate(W / 2, H / 2); const cp = Math.cos(0.42 + wave(t, 1) * 0.12), sp = Math.sin(0.42 + wave(t, 1) * 0.12), q = 0.5 + 0.5 * Math.cos(TAU * t), amt = q * q * (3 - 2 * q), list: [number, number, number, number][] = [];
    for (const p of pts) { const rip = 0.12 * wave(t, 3, -Math.hypot(p.x, p.y) / 520), z = 40 + (p.h * amt + rip * (1 - amt * 0.7)) * 150; list.push([p.x, p.y, z, p.h]); }
    // pin: garis dari papan ke kepala, unjuran serong
    for (const [x, y, z] of list) { const X = x * cp, X2 = X + z * sp, Y = y - z * 0.16; g.strokeStyle = 'rgba(150,180,220,0.28)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(X, y); g.lineTo(X2, Y); g.stroke(); }
    list.sort((a, b) => a[2] - b[2]);
    for (const [x, y, z] of list) { const X = x * cp + z * sp, Y = y - z * 0.16, k = Math.min(1, Math.max(0, (z - 25) / 175)), R = 8.6 + k * 3.4; g.fillStyle = 'rgba(4,10,26,0.45)'; g.beginPath(); g.arc(X + 3, Y + 4, R, 0, TAU); g.fill(); const e = Math.min(1, k * 1.05) ** 1.3; g.fillStyle = `rgb(${52 + e * 203},${88 + e * 146},${150 + e * 44})`; g.beginPath(); g.arc(X, Y, R, 0, TAU); g.fill(); g.fillStyle = `rgba(255,255,255,${0.28 + k * 0.6})`; g.beginPath(); g.arc(X - R * 0.32, Y - R * 0.36, R * 0.34, 0, TAU); g.fill(); }
    const v = g.createRadialGradient(0, 0, 500, 0, 0, 1150); v.addColorStop(0, 'rgba(6,12,30,0)'); v.addColorStop(1, 'rgba(6,12,30,0.8)'); g.fillStyle = v; g.fillRect(-W / 2, -H / 2, W, H);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
