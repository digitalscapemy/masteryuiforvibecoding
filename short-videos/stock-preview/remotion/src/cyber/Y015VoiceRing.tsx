import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const r0 = mulberry32(77);
const HARM = Array.from({length: 9}, (_, i) => ({k: 3 + i * 2 + Math.floor(r0() * 3), m: 1 + Math.floor(r0() * 5), p: r0(), a: 1 / (1 + i * 0.28)}));
const DUST = Array.from({length: 150}, () => [r0() * W, r0() * H, r0(), 1 + Math.floor(r0() * 3), 0.6 + r0() * 1.8]);
const amp = (a: number, t: number, sh: number) => { let v = 0; for (const h of HARM) v += h.a * Math.sin(h.k * a + sh) * Math.sin(TAU * (h.m * t + h.p)); return v; };

/** Cap suara: dua gelang gelombang berwarna berpusing sehingga sepadan, bar spektrum bulat berdenyut. */
export const Y015VoiceRing: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!, s = ref.current!.width / W;
    c.setTransform(s, 0, 0, s, 0, 0);
    const bg = c.createRadialGradient(960, 540, 60, 960, 540, 1150);
    bg.addColorStop(0, '#2a1158'); bg.addColorStop(0.45, '#140a36'); bg.addColorStop(1, '#05030f'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (const [x, y, p, k, q] of DUST) { c.globalAlpha = 0.25 + 0.3 * Math.sin(TAU * (k * t + p)); if (c.globalAlpha > 0) { c.fillStyle = p > 0.5 ? '#ff7ad9' : '#6ab8ff'; c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); } }
    c.globalAlpha = 1; c.translate(960, 540);
    const e = 0.5 + 0.5 * Math.cos(TAU * t), match = Math.max(0, 1 - e * 2.2), env = 0.62 + 0.3 * Math.sin(TAU * 2 * t) * Math.sin(TAU * t) + 0.16 * Math.sin(TAU * 5 * t);
    const gl = c.createRadialGradient(0, 0, 80, 0, 0, 470); gl.addColorStop(0, `rgba(180,90,255,${0.32 + 0.2 * match})`); gl.addColorStop(1, 'rgba(120,60,255,0)'); c.fillStyle = gl; c.fillRect(-500, -500, 1000, 1000);
    const N = 180;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU, v = Math.abs(amp(a, t, 0)) * 34 * env + 8, h = i / N < 0.5 ? (i / N) * 2 : 2 - (i / N) * 2;
      c.strokeStyle = `rgb(${Math.round(255 - 170 * h)},${Math.round(90 + 110 * h)},${Math.round(215 + 40 * h)})`; c.lineWidth = 5.5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(Math.cos(a) * 330, Math.sin(a) * 330); c.lineTo(Math.cos(a) * (330 + v), Math.sin(a) * (330 + v)); c.stroke();
      c.globalAlpha = 0.3; c.beginPath(); c.moveTo(Math.cos(a) * 316, Math.sin(a) * 316); c.lineTo(Math.cos(a) * (316 - v * 0.45), Math.sin(a) * (316 - v * 0.45)); c.stroke(); c.globalAlpha = 1;
    }
    const ring = (off: number, col: string, sh: number) => {
      for (const [w, o] of [[18, 0.14], [5, 1]]) {
        c.strokeStyle = col; c.globalAlpha = o; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath();
        for (let i = 0; i <= 360; i++) { const a = (i / 360) * TAU, R = 208 + amp(a + off, 0.3, sh) * 13 * (0.8 + 0.2 * Math.sin(TAU * 3 * t)); c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * R, Math.sin(a) * R); }
        c.stroke();
      }
      c.globalAlpha = 1;
    };
    ring(0, match > 0.5 ? '#9dffcf' : '#ff5fd2', 0); ring(e * 1.5, match > 0.5 ? '#9dffcf' : '#4fc3ff', 0);
    c.strokeStyle = '#b79bff'; c.globalAlpha = 0.5; c.lineWidth = 2; for (let i = 0; i < 90; i++) { const a = ((i + t * 6) / 90) * TAU, q = i % 15 ? 8 : 20; c.beginPath(); c.moveTo(Math.cos(a) * 482, Math.sin(a) * 482); c.lineTo(Math.cos(a) * (482 + q), Math.sin(a) * (482 + q)); c.stroke(); } c.globalAlpha = 1;
    // mikrofon
    c.fillStyle = match > 0.5 ? '#9dffcf' : '#ffffff'; c.beginPath(); c.roundRect(-28, -92, 56, 112, 28); c.fill();
    c.strokeStyle = c.fillStyle; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.arc(0, -12, 56, 0.12, Math.PI - 0.12); c.stroke(); c.beginPath(); c.moveTo(0, 46); c.lineTo(0, 82); c.moveTo(-34, 82); c.lineTo(34, 82); c.stroke();
    c.strokeStyle = '#2a1158'; c.lineWidth = 5; for (const y of [-58, -38, -18]) { c.beginPath(); c.moveTo(-12, y); c.lineTo(12, y); c.stroke(); }
  });
  return <AbsoluteFill style={{background: '#05030f'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
