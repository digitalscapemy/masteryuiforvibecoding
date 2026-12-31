import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const r = mulberry32(186);
const SNOW = Array.from({length: 230}, () => [r() * W, r() * H, r(), 0.8 + r() * 2.2, 1 + Math.floor(r() * 2)]);
const J = [{x: 1230, y: 330, s: 1.25, p: 0, h: 312}, {x: 560, y: 560, s: 0.52, p: 0.3, h: 200}, {x: 1700, y: 700, s: 0.44, p: 0.6, h: 260}, {x: 210, y: 250, s: 0.34, p: 0.8, h: 285}];
/** Obor-obor pengintip bercahaya: loceng berdenyut, mata kanta di tengah, tentakel membawa bit data naik dari laut dalam. */
export const Y086JellyfishSpy: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1;
    const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#123a86'); bg.addColorStop(0.4, '#0a1c56'); bg.addColorStop(1, '#030616'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) { const x = 160 + i * 330 + 40 * Math.sin(TAU * (t + i * 0.2)), g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, `rgba(140,200,255,${0.12 + 0.05 * Math.sin(TAU * (t * 2 + i * 0.3))})`); g.addColorStop(1, 'rgba(140,200,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 110, 0); c.lineTo(x - 60, 760); c.lineTo(x - 280, 760); c.fill(); }
    for (const [x, y, p, s, k] of SNOW) { const yy = (((y + t * k * H) % H) + H) % H; c.globalAlpha = 0.2 + 0.25 * Math.sin(TAU * (t * 2 + p)) ** 2; c.fillStyle = '#bfe0ff'; c.beginPath(); c.arc(x + 14 * Math.sin(TAU * (t + p)), yy, s, 0, TAU); c.fill(); }
    c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    for (const j of [...J].reverse()) {
      const ph = t * 4 + j.p, pu = 0.5 + 0.5 * Math.sin(TAU * ph), RX = 210 * (1.06 - 0.17 * pu), RY = 190 * (0.92 + 0.16 * pu), bob = -26 * Math.sin(TAU * (ph - 0.18)), HUE = (a: number, l: number, o: number) => `hsla(${j.h + a},95%,${l}%,${o})`;
      c.save(); c.translate(j.x + 24 * Math.sin(TAU * (t + j.p)), j.y + bob * j.s); c.scale(j.s, j.s); c.rotate(0.07 * Math.sin(TAU * (t + j.p + 0.2)));
      let g = c.createRadialGradient(0, -20, 20, 0, 0, 470); g.addColorStop(0, HUE(0, 62, 0.5)); g.addColorStop(1, HUE(0, 55, 0)); c.fillStyle = g; c.fillRect(-480, -480, 960, 960);
      // tentakel
      const T = j.s > 1 ? 15 : 11;
      for (let i = 0; i < T; i++) {
        const u = i / (T - 1) - 0.5, x0 = u * 2 * RX * 0.86, L = 520 + 130 * Math.cos(i * 2.1), P = (v: number) => [x0 * (1 - 0.25 * v) + Math.sin(TAU * (v * 1.15 - ph * 0.5 * 1 + i * 0.13)) * 44 * v * (j.s > 1 ? 1 : 0.9), 26 + v * L * (1 - 0.07 * pu)];
        const ph2 = Math.round(1); void ph2; for (const [w, l, o] of [[15, 60, 0.1], [4.5, 74, 0.75]]) { c.strokeStyle = HUE(i % 2 ? 24 : -20, l, o); c.lineWidth = w; c.beginPath(); for (let k = 0; k <= 26; k++) { const [x, y] = P(k / 26); c[k ? 'lineTo' : 'moveTo'](x, y); } c.stroke(); }
        for (let b = 0; b < 3; b++) { const v = 1 - ((t * 2 + b / 3 + i * 0.137) % 1), [x, y] = P(v), a = Math.sin(Math.PI * v); c.fillStyle = `rgba(255,255,255,${a})`; c.fillRect(x - 6, y - 6, 12, 12); c.fillStyle = HUE(30, 70, 0.3 * a); c.fillRect(x - 14, y - 14, 28, 28); }
      }
      // lengan mulut berenda
      for (let i = -1; i <= 1; i++) { c.beginPath(); const L = 330; for (let k = 0; k <= 30; k++) { const v = k / 30, x = i * 46 + Math.sin(TAU * (v * 0.9 - ph * 0.5 + i * 0.2)) * 34 * v + Math.sin(v * 46) * 13 * (1 - v * 0.5) + 22 * (1 - v); c[k ? 'lineTo' : 'moveTo'](x, 20 + v * L); } for (let k = 30; k >= 0; k--) { const v = k / 30, x = i * 46 + Math.sin(TAU * (v * 0.9 - ph * 0.5 + i * 0.2)) * 34 * v + Math.sin(v * 46 + 2) * 13 * (1 - v * 0.5) - 22 * (1 - v); c.lineTo(x, 20 + v * L); } c.closePath(); c.fillStyle = HUE(10, 76, 0.4); c.fill(); c.strokeStyle = HUE(10, 86, 0.6); c.lineWidth = 2.5; c.stroke(); }
      // loceng
      const bell = () => { c.beginPath(); c.moveTo(-RX, 20); c.bezierCurveTo(-RX * 1.04, -RY * 0.7, -RX * 0.56, -RY, 0, -RY); c.bezierCurveTo(RX * 0.56, -RY, RX * 1.04, -RY * 0.7, RX, 20); for (let k = 0; k < 8; k++) { const x0 = RX - (k * RX) / 4, x1 = RX - ((k + 1) * RX) / 4; c.quadraticCurveTo((x0 + x1) / 2, 62 - 22 * pu, x1, 20); } c.closePath(); };
      bell(); g = c.createRadialGradient(-40, -RY * 0.55, 10, 0, -30, 260); g.addColorStop(0, HUE(20, 92, 0.95)); g.addColorStop(0.4, HUE(0, 66, 0.7)); g.addColorStop(1, HUE(-30, 42, 0.62)); c.fillStyle = g; c.fill(); c.strokeStyle = HUE(20, 88, 0.95); c.lineWidth = 5; c.stroke();
      c.save(); bell(); c.clip(); c.strokeStyle = HUE(20, 92, 0.32); c.lineWidth = 4; for (let k = -4; k <= 4; k++) { c.beginPath(); c.moveTo(0, -RY); c.quadraticCurveTo(k * RX * 0.3, -RY * 0.6, k * RX * 0.25, 40); c.stroke(); } c.restore();
      // mata kanta
      c.fillStyle = 'rgba(12,8,40,.85)'; c.beginPath(); c.arc(0, -RY * 0.36, 62, 0, TAU); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.stroke(); g = c.createRadialGradient(-8, -RY * 0.36 - 8, 4, 0, -RY * 0.36, 44); g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, HUE(30, 70, 1)); g.addColorStop(1, HUE(0, 34, 1)); c.fillStyle = g; const lx = 13 * Math.sin(TAU * (t + j.p)); c.beginPath(); c.arc(lx, -RY * 0.36, 36, 0, TAU); c.fill(); c.fillStyle = '#0c0828'; c.beginPath(); c.arc(lx, -RY * 0.36, 14, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(lx - 11, -RY * 0.36 - 12, 7, 0, TAU); c.fill();
      c.restore();
    }
  });
  return <AbsoluteFill style={{background: '#030616'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
