// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };

const DS = (() => { const r = mulberry32(33), o = []; for (let i = 0; i < 46; i++) o.push({x: -60 + (i % 9) * 255 + 110 * (r() - 0.5), y: 20 + Math.floor(i / 9) * 232 + 100 * (r() - 0.5), R: 110 + 110 * r(), p: r(), d: r() > 0.5 ? 1 : -1, m: r() < 0.24 ? 1 : 0, z: r()}); return o.sort((a, b) => a.z - b.z); })();

const draw = (c, t) => {
re(c, 0, 0, W, H, '#8f0f1a'); const ring = oc('bw', 460, 460, (g) => { g.translate(230, 230); for (let r = 4; r < 228; r += 1.5) ci(g, 0, 0, r, null, hs(r, 3) > 0.5 ? `rgba(255,250,220,${0.16 * hs(r, 1)})` : `rgba(60,30,0,${0.2 * hs(r, 2)})`, 1.3); }); for (const e of DS) { const a = TAU * (e.d * t + e.p), b = TAU / 2, s = 1 + 0.02 * wave(t, 1, e.p); ci(c, e.x + 14, e.y + 24, e.R * 1.02, rg(c, e.x + 14, e.y + 24, e.R * 1.08, 'rgba(40,0,4,.75)', [0.9, 'rgba(40,0,4,.6)'], 'rgba(40,0,4,0)')); const g = c.createConicGradient(a, e.x, e.y), C0 = e.m ? ['#7a0c16', '#e5484a', '#a8141f', '#ff8a7a', '#7a0c16', '#d12f36', '#8f1019', '#f0696a', '#7a0c16'] : ['#8d5a14', '#f9dc8c', '#c98f2c', '#fffbe0', '#9c6618', '#f2c65a', '#b57c20', '#fff0b4', '#8d5a14']; C0.forEach((f, i) => g.addColorStop(i / 8, f)); ci(c, e.x, e.y, e.R * s, g); c.save(); c.globalAlpha = 0.85; c.drawImage(ring, e.x - e.R * s, e.y - e.R * s, e.R * 2 * s, e.R * 2 * s); c.restore(); ci(c, e.x, e.y, e.R * s - 3, null, e.m ? '#f9a08a' : '#fff6cc', 4); ci(c, e.x, e.y, e.R * s - 9, null, 'rgba(70,30,0,.4)', 3); ci(c, e.x + 2, e.y + 3, 13, 'rgba(50,20,0,.6)'); ci(c, e.x, e.y, 12, rg(c, e.x - 4, e.y - 4, 17, '#fff6cc', '#d9a038', '#7a4a10')); }
re(c, 0, 0, W, H, rg(c, 760, 380, 1400, 'rgba(255,240,200,.1)', 'rgba(0,0,0,0)', 'rgba(40,0,6,.5)'));
};

/** Cakera emas berus bertindih dengan kilau berputar pada setiap cakera. */
export const X0958BrushedGoldDiscs: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
