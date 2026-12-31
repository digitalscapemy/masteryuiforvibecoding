import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const r = mulberry32(188), S = 40, NX = W / S, NY = 23, PX = 960, PY = 1130;
const PIC = Array.from({length: NX * NY}, (_, n) => {
  const x = (n % NX) + 0.5, y = Math.floor(n / NX) + 0.5, sun = Math.hypot(x - 35, y - 7), h1 = 13.5 - 4 * Math.sin(x * 0.19 + 0.5) - 1.2 * Math.sin(x * 0.5), h2 = 17 - 2 * Math.sin(x * 0.24 + 3), q = r() * 16 - 8;
  let c = [70 + y * 12, 120 + y * 7, 190 - y * 2]; if (sun < 3.4) c = [255, 206, 92]; else if (sun < 5) c = [255, 166, 110]; if (y > h1) c = [54, 96, 150]; if (y > h2) c = [232, 118, 74]; if (y > 19.5) c = [30, 58, 104]; if (y > 19.5 && (x + y) % 5 < 1.2) c = [255, 190, 110];
  return {x: (n % NX) * S, y: Math.floor(n / NX) * S, c: c.map((v) => Math.max(0, Math.min(255, v + q))), e: r(), a: (Math.atan2(Math.floor(n / NX) * S + S / 2 - PY, (n % NX) * S + S / 2 - PX)), d: Math.hypot(Math.floor(n / NX) * S + S / 2 - PY, (n % NX) * S + S / 2 - PX)};
});
const RAIN = Array.from({length: 170}, () => [r() * W, r() * 940, 2 + r() * 6, r()]);
const A0 = -Math.PI * 0.955, A1 = -Math.PI * 0.045;
/** Bilah pengelap memadam mozek data: jubin gugur di belakang bilah menjadi kosong, sapuan balik memulihkan gambar. */
export const Y088WiperBlade: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1;
    const u = (t + 0.2) % 1, e = (k: number) => { const q = Math.min(1, Math.max(0, k)); return q * q * (3 - 2 * q); }, fw = e((u - 0.04) / 0.4), bk = e((u - 0.54) / 0.4), pos = fw - bk, ang = A0 + (A1 - A0) * pos;
    const bg = c.createLinearGradient(0, 0, 0, 920); bg.addColorStop(0, '#1b2838'); bg.addColorStop(1, '#2c3e52'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (const p of PIC) {
      const inR = p.d < 1055 && p.d > 170, k = (p.a - A0) / (A1 - A0); let s = 1, fall = 0;
      if (inR) { const tk = u < 0.54 ? (fw >= k ? Math.min(1, (fw - k) * 9 + 0.0) : 0) : bk >= 1 - k ? 0 : 1; if (u < 0.54) { fall = tk; s = 1 - tk; } else s = bk >= 1 - k ? Math.min(1, (bk - (1 - k)) * 9 + 0.0) : 0; }
      c.fillStyle = 'rgba(120,150,180,.12)'; c.fillRect(p.x + 2, p.y + 2, S - 4, S - 4);
      if (s > 0.02) { const z = (S - 4) * s, cx = p.x + S / 2 + (fall ? (p.e - 0.2) * 70 * fall : 0), cy = p.y + S / 2 + fall * fall * 120, tw = 0.92 + 0.08 * Math.sin(TAU * (2 * t + p.e)); c.save(); c.translate(cx, cy); if (fall) c.rotate(fall * 2.4 * (p.e - 0.5)); c.fillStyle = `rgb(${p.c.map((v) => Math.round(v * tw)).join(',')})`; c.beginPath(); c.roundRect(-z / 2, -z / 2, z, z, 5 * s); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(-z / 2 + 4, -z / 2 + 4, z - 8, 3.5); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(-z / 2 + 3, z / 2 - 5, z - 6, 4); c.restore(); }
    }
    // titisan hujan
    for (const [x, y, s, p] of RAIN) { const a = Math.atan2(y - PY, x - PX), d = Math.hypot(x - PX, y - PY), k = (a - A0) / (A1 - A0), inR = d < 1055 && d > 170, since = inR ? (((u - (0.04 + 0.4 * k)) % 1) + 1) % 1 : 1, s2 = inR ? (((u - (0.54 + 0.4 * (1 - k))) % 1) + 1) % 1 : 1, m = Math.min(since, s2), g = Math.min(1, m * (3 + p * 3)); if (g < 0.08) continue; const z = s * g; c.fillStyle = 'rgba(210,232,250,.4)'; c.beginPath(); c.ellipse(x, y, z, z * 1.2, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(x - z * 0.3, y - z * 0.4, z * 0.3, 0, TAU); c.fill(); }
    // bilah
    c.save(); c.translate(PX, PY); c.rotate(ang); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(150, 16, 910, 26, 8); c.fill();
    const mt = c.createLinearGradient(0, -20, 0, 16); mt.addColorStop(0, '#8b97a3'); mt.addColorStop(0.4, '#3a434c'); mt.addColorStop(1, '#14191e'); c.fillStyle = mt; c.beginPath(); c.moveTo(0, -30); c.lineTo(640, -26); c.lineTo(640, -4); c.lineTo(0, 30); c.fill(); c.fillStyle = '#0c1014'; c.beginPath(); c.roundRect(170, -2, 890, 19, 7); c.fill(); c.fillStyle = mt; c.beginPath(); c.roundRect(190, -22, 850, 21, 9); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(200, -18, 830, 3); c.fillStyle = '#59646f'; c.beginPath(); c.roundRect(590, -40, 96, 48, 10); c.fill(); c.fillStyle = '#ff7a3c'; c.fillRect(600, -14, 76, 7);
    c.restore();
    // papan pemuka
    const ds = c.createLinearGradient(0, 930, 0, H); ds.addColorStop(0, '#2b333c'); ds.addColorStop(1, '#0c1014'); c.fillStyle = ds; c.beginPath(); c.moveTo(0, 985); c.quadraticCurveTo(960, 905, W, 985); c.lineTo(W, H); c.lineTo(0, H); c.fill(); c.strokeStyle = '#6b7885'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 985); c.quadraticCurveTo(960, 905, W, 985); c.stroke();
    c.fillStyle = '#1a2027'; c.beginPath(); c.arc(PX, PY, 128, 0, TAU); c.fill(); c.strokeStyle = '#59646f'; c.lineWidth = 6; c.stroke();
  });
  return <AbsoluteFill style={{background: '#1b2838'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
