import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0269MustardSeedJar: React.FC = () => {
  const t = useT();
  const D = useMemo(() => { const r = mulberry32(99); return R(11500).map(() => [r() * W, r() * H, r(), r(), r()]); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#2d5a8c'; g.fillRect(0, 0, W, H); const pk = (a: string[], k: number) => a[Math.floor(k * a.length)];
    for (const [x, y, a, b, c] of D) { const dx = x - 680, dy = y - 550, d = Math.hypot(dx, dy), an = Math.atan2(dy, dx); let k = '', s = 8.5 + a * 3.5; if (d > 440) { const sh = Math.hypot(x - 730, y - 610) < 480, pl = (Math.floor(x / 160) + Math.floor(y / 160)) % 2; k = sh ? pk(['#1d3b62', '#234a78', '#2a3a6c', '#16304f'], b) : pl ? pk(['#4a86c0', '#5f9ccf', '#3f78b4', '#8ab6dc', '#4f8fa8'], b) : pk(['#2d5a8c', '#3a6ba0', '#31659c', '#5a7fb8', '#2a5f88'], b); }
      else if (d > 376) { const l = Math.cos(an + 2.3); k = l > 0.3 ? pk(['#e9e0cc', '#fff6e0', '#d9cdb4', '#f6d9a8'], b) : l > -0.4 ? pk(['#c5b69a', '#b3a48c', '#d3c19c', '#a79ab0'], b) : pk(['#8d7d6c', '#7a6c70', '#9c8a70', '#6b6488'], b); }
      else { const sh = Math.hypot(x - 730, y - 600) > 360 ? 0 : 1, sw = Math.sin(an * 2 - TAU * 2 * t + d / 44 + Math.sin(an * 3 + TAU * t) * 0.4); k = sw > 0.45 ? pk(['#ffe98a', '#ffdc4e', '#fff3b8', '#ffc93c'], b) : sw > -0.4 ? pk(['#f2b61f', '#e8a317', '#ffd04a', '#dd9a2a', '#c9b02e'], b) : pk(['#b8741a', '#c98a1e', '#9a5c1c', '#a88a24'], b); if (!sh && d > 330) k = mix(k, '#5a3a20', 0.45); }
      g.fillStyle = k; g.beginPath(); g.arc(x, y, s * (0.92 + 0.14 * wave(t, 2, c)), 0, TAU); g.fill(); }
    const r = mulberry32(5); for (let i = 0; i < 260; i++) { const q = 90 + Math.pow(r(), 0.6) * 262, a0 = r() * TAU, a = a0 + TAU * t * (q > 260 ? 1 : 2) + Math.sin(TAU * t + i) * 0.05, x = 680 + Math.cos(a) * q, y = 550 + Math.sin(a) * q, c = ['#5a2e14', '#7d4a1e', '#e9c35a', '#3c1e10'][i % 4], s = 9 + r() * 5; g.fillStyle = 'rgba(70,34,10,.5)'; g.beginPath(); g.arc(x + 4, y + 5, s, 0, TAU); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); g.fillStyle = mix(c, '#ffffff', 0.55); g.beginPath(); g.arc(x - s * 0.3, y - s * 0.35, s * 0.33, 0, TAU); g.fill(); }
    const pa = TAU * t * 2, px0 = 680 + Math.cos(pa) * 150, py0 = 550 + Math.sin(pa) * 150; const tx = 1060, ty = 60; for (let i = 0; i < 900; i++) { const u = r(), w = (r() * 2 - 1), L = Math.hypot(tx - px0, ty - py0), nx = -(ty - py0) / L, ny = (tx - px0) / L, wd = 62 - u * 22 + (u < 0.06 ? -18 : 0), x = lerp(px0, tx, u) + nx * w * wd, y = lerp(py0, ty, u) + ny * w * wd; g.fillStyle = w < -0.35 ? pk(['#fff1d0', '#f0d5a8', '#ffe2b0'], r()) : w < 0.4 ? pk(['#d3a874', '#c4945c', '#ddb888'], r()) : pk(['#8d5f3c', '#7a4f3c', '#a0704a', '#6b4a5c'], r()); g.beginPath(); g.arc(x, y, 8.5, 0, TAU); g.fill(); }
  };
  return <Cv draw={draw} />;
};
