import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, rgba, rnd, F, shuttleCv, Cv, glow, vig, vgrad, fillP, strokeP, netFront} from './bm';

export const P0438TinRoofMonsoon: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#8fa39f'], [0.6, '#b9c9bf'], [1, '#7d9488']]); c.fillRect(0, 0, W, H);
    const hill = (y: number, a: number, s: number, col: string) => { const q = rnd(s); let d = `M0 ${H}L0 ${y}`; for (let i = 0; i <= 12; i++) d += `Q${i * 160 + 80} ${F(y - a * q())} ${(i + 1) * 160} ${F(y - a * 0.3 * q())}`; fillP(c, d + `L${W} ${H}Z`, col); }; hill(560, 150, 2, '#8aa59a'); hill(610, 120, 5, '#6b8d7c'); for (let i = 0; i < 40; i++) { const q = rnd(i + 20), x = q() * W, r = 40 + q() * 60; glow(c, x, 640 - q() * 40, r * 1.4, '#4c7561', 0.9); } fillP(c, `M0 640H${W}V820H0Z`, '#5f8a66');
    const rr = rnd(6); for (let i = 0; i < 260; i++) { const k = 6 + Math.floor(rr() * 5), u = mod(rr() + t * k), x = rr() * 2100 - 60, z = 0.4 + rr() * 0.6; strokeP(c, `M${F(x - u * 50)} ${F(-40 + u * 860)}l-4 ${F(46 * z)}`, `rgba(235,246,242,${0.35 * z})`, 1.6 * z + 0.6); }
    // lantai dewan
    c.fillStyle = vgrad(c, [[0, '#3f6b55'], [1, '#1e3b30']], 780, H); c.fillRect(0, 790, W, H - 790); fillP(c, `M420 800H1500L1900 ${H}H20Z`, '#2c8a63'); strokeP(c, `M470 812H1450L1790 ${H + 20}M470 812L130 ${H + 20}M540 812L250 ${H + 20}M1380 812L1670 ${H + 20}M442 840H1478M960 812V840M330 930H1590M960 930V${H}`, 'rgba(240,255,246,.9)', 8);
    for (let i = 0; i < 7; i++) glow(c, 240 + i * 250, 870 + (i % 3) * 60, 260, '#d5e6dc', 0.16 + 0.05 * wave(t, 1, i / 7), 0.16);
    const n = netFront(360, 1560, 590, 150, t, 12, 70, 8, 10); strokeP(c, n.mesh, 'rgba(30,55,46,.6)', 1.5); fillP(c, n.tape, '#f7faf6'); strokeP(c, 'M360 580V850M1560 580V850', '#d3a53a', 15);
    // bumbung zink + cucur
    const ed = 300, N = 32; c.fillStyle = '#1b2a26'; c.fillRect(0, 0, W, 70); for (let i = 0; i < N; i++) { const x = (i * W) / N, w = W / N, g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#56665f'); g.addColorStop(0.45, '#c3cfc9'); g.addColorStop(1, '#4a5953'); fillP(c, `M${960 + (x - 960) * 0.72} 60H${960 + (x + w - 960) * 0.72}L${x + w} ${ed}Q${x + w / 2} ${ed + 24} ${x} ${ed}Z`, g); if ((i * 7) % 5 === 0) fillP(c, `M${960 + (x - 960) * 0.8} 120H${960 + (x + w - 960) * 0.8}L${x + w} ${ed - 40}H${x}Z`, 'rgba(150,82,42,.28)'); }
    for (const x of [150, 1770]) { fillP(c, `M${x - 20} 60H${x + 20}V${H}H${x - 20}Z`, '#4a3a2a'); fillP(c, `M${x - 20} 60H${x - 8}V${H}H${x - 20}Z`, '#7a6248'); } fillP(c, `M0 130H${W}V158H0Z`, '#5a4632');
    for (let i = 0; i < N; i++) { const x = ((i + 0.5) * W) / N, q = rnd(i + 90), k = 5 + Math.floor(q() * 3), st = q() > 0.45; if (st) { const d = `M${x - 2.5} ${ed + 10}Q${F(x + 5 * wave(t, 3, q()))} 560 ${F(x - 3 + 5 * wave(t, 3, q()))} 800`; strokeP(c, d, 'rgba(240,250,247,.5)', 6); c.setLineDash([40, 26]); c.lineDashOffset = -t * 66 * k * 3; strokeP(c, d, 'rgba(255,255,255,.8)', 3); c.setLineDash([]); }
      for (let j = 0; j < 3; j++) { const u = mod(q() + t * k + j / 3), y = ed + 14 + u * u * 500; if (!st) { c.fillStyle = 'rgba(245,252,250,.9)'; c.beginPath(); c.ellipse(x, y, 3.4, 9 + u * 7, 0, 0, TAU); c.fill(); } const v = mod(u + 0.1); c.strokeStyle = `rgba(245,255,250,${0.75 * (1 - v)})`; c.lineWidth = 2.5; c.beginPath(); c.ellipse(x, 812, 6 + v * 40, 2 + v * 9, 0, 0, TAU); c.stroke(); for (const s of [-1, 1]) { c.fillStyle = `rgba(245,255,250,${1 - v})`; c.beginPath(); c.arc(x + s * v * 26, 810 - Math.sin(v * Math.PI) * 30, 2.6, 0, TAU); c.fill(); } } }
    const g = c.createLinearGradient(0, 760, 0, 860); g.addColorStop(0, 'rgba(225,238,232,0)'); g.addColorStop(0.5, 'rgba(225,238,232,.5)'); g.addColorStop(1, 'rgba(225,238,232,0)'); c.fillStyle = g; c.fillRect(0, 760, W, 100);
    glow(c, 1290, 1010, 170, '#0c241b', 0.6, 0.16); shuttleCv(c, 1310, 964, 2.1, 158, 0.3, 0.3, {v2: '#a9bcb4'}); vig(c, 0.42, '#0a1a14');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
