// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };



const draw = (c, t) => {
re(c, 0, 0, W, H, rg(c, 860, 440, 1250, '#1f8f72', '#0f5a4a', '#062c28')); const S = 180; for (let j = -1; j < 8; j++) for (let i = -1; i < 12; i++) { const x = i * S + 60 * 0 + (W - 10 * S) / 2 * 0 + 60, y = j * S, d = Math.hypot(x - 960, y - 540) / 900, gl = Math.max(0, Math.cos(TAU * (t - d * 0.8))) ** 4; ci(c, x + S / 2, y + S / 2, 42 + 20 * gl, rg(c, x + S / 2, y + S / 2, 42 + 20 * gl, `rgba(120,240,190,${0.5 * gl + 0.08})`, 'rgba(80,220,170,0)')); }
for (const pass of [0, 1]) for (let j = -1; j < 8; j++) for (let i = -1; i < 12; i++) { const x = i * S + 60, y = j * S, d = Math.hypot(x - 960, y - 540) / 1100, a = (TAU / 4) * (Math.floor(0) + sm(0.1, 0.9, fr(t * 2 - d)) + ((i + j) % 2 ? 0 : 0)) * ((i + j) % 2 ? 1 : -1), w = 0.235 + 0.075 * Math.sin(TAU * (t * 2 - d)); c.save(); c.translate(x + (pass ? 0 : 7), y + (pass ? 0 : 12)); c.rotate(a); for (let q = 0; q < 4; q++) { c.rotate(TAU / 4); const P = () => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(S * 0.32, -S * w, S * 0.7, 0); c.quadraticCurveTo(S * 0.32, S * w, 0, 0); c.closePath(); }; c.rotate(TAU / 8); P(); if (!pass) { c.fillStyle = 'rgba(0,20,16,.5)'; c.fill(); } else { const th = a + ((q + 1) * TAU) / 4 + (TAU / 8) * (q + 1), l = 0.5 + 0.5 * Math.cos(th + 2.2); c.fillStyle = lg(c, 0, -S * 0.16, 0, S * 0.16, mc('#a8701c', '#fff0b4', 0.25 + 0.7 * l), mc('#8d5a14', '#f2c04c', 0.3 + 0.6 * l), mc('#6b420c', '#c9922c', l)); c.fill(); c.strokeStyle = 'rgba(255,240,180,.7)'; c.lineWidth = 2; c.stroke(); ln(c, S * 0.12, 0, S * 0.56, 0, 'rgba(110,66,8,.5)', 3); } c.rotate(-TAU / 8); } if (pass) { ci(c, 0, 0, 15, rg(c, -4, -5, 20, '#fff6cc', '#e9b240', '#8d5a14'), '#7d4f10', 2); } c.restore(); }
re(c, 0, 0, W, H, rg(c, 960, 540, 1200, 'rgba(0,0,0,0)', [0.55, 'rgba(0,0,0,0)'], 'rgba(0,20,16,.55)'));
};

/** Kekisi bulatan bertindih empat kelopak, setiap satu berputar dan berubah bentuk. */
export const X0954CoinLatticeTurn: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
