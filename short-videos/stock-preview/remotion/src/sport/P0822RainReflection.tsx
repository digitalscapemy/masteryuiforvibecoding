import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {al, arr, Bike, Ctx, Cv, G, lg, mod, rg, rnd, S} from './kit1720';

/** Jalan bandar basah: roda memercik air, cahaya papan tanda terpantul, hujan. */
const DR = rnd(2, 260, (r) => ({x: r(), y: r(), l: 24 + r() * 50, k: 8 + Math.floor(r() * 5)})), SG = rnd(6, 15, (r, i) => ({x: 60 + i * 130 + r() * 40, y: 90 + r() * 330, w: 40 + r() * 70, h: 60 + r() * 170, c: ['#ffc93c', '#ff6b6b', '#4dd0e1', '#ff9f5a'][i % 4], p: r()})), RP = rnd(9, 40, (r) => ({x: r() * W, y: 800 + r() * 270, p: r(), k: 2 + Math.floor(r() * 3)}));
const back = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, 760, [[0, '#071923'], [1, '#123a4a']]); c.fillRect(0, 0, W, H);
  rnd(3, 17, (r, i) => { c.fillStyle = i % 2 ? '#0b2733' : '#0e303e'; const w = 130 + r() * 70, h = 360 + r() * 330; c.fillRect(i * 120 - 40, 720 - h, w, h); for (let k = 0; k < 22; k++) { c.fillStyle = r() > 0.55 ? '#ffd98a55' : '#1b4a5b'; c.fillRect(i * 120 - 24 + (k % 4) * 30, 742 - h + Math.floor(k / 4) * 52, 14, 24); } });
  const sign = (s: (typeof SG)[0], m: number) => { const k = 0.75 + 0.25 * wave(t, 3, s.p), y = m ? 1480 - s.y - s.h : s.y; if (!m) { c.fillStyle = rg(c, s.x + s.w / 2, y + s.h / 2, 210, [[0, al(s.c, 0.42 * k)], [1, al(s.c, 0)]]); c.fillRect(s.x - 210, y - 210, s.w + 420, s.h + 420); c.fillStyle = al(s.c, k); c.fillRect(s.x, y, s.w, s.h); c.fillStyle = '#0b2733'; c.fillRect(s.x + 8, y + 8, s.w - 16, s.h - 16); c.fillStyle = al(s.c, 0.8 * k); for (let q = 0; q < s.h / 34 - 1; q++) c.fillRect(s.x + 17, y + 20 + q * 32, (s.w - 34) * (0.5 + 0.5 * ((q * 7 + 3) % 5) / 5), 12); } else for (let q = 0; q < 40; q++) { const yy = 745 + q * 8.5, d = (7 + q * 0.55) * wave(t, 2, q * 0.13 + s.p); c.fillStyle = al(s.c, (0.34 - q * 0.007) * k); c.fillRect(s.x + d - q * 0.4, yy, s.w + q * 0.8, 6); } };
  SG.forEach((s) => sign(s, 0)); c.fillStyle = lg(c, 0, 730, 0, H, [[0, '#0a222c'], [1, '#05131a']]); c.fillRect(0, 728, W, 360); SG.forEach((s) => sign(s, 1)); c.fillStyle = '#1d5263'; c.fillRect(0, 724, W, 7);
  RP.forEach((p) => { const q = mod(t * p.k + p.p), r = q * 54; c.strokeStyle = `rgba(190,235,245,${0.55 * (1 - q)})`; c.lineWidth = 2; c.beginPath(); c.ellipse(p.x, p.y, r, r * 0.26, 0, 0, TAU); c.stroke(); });
};
const front = (c: Ctx, t: number) => {
  for (const hx of [700, 1100]) for (let i = 0; i < 70; i++) { const s = mod(Math.sin(i * 91.7 + hx) * 437.5), q = mod(t * (9 + (i % 4)) + s), a = Math.PI - 0.15 - (i % 13) * 0.085, v = 230 + 320 * mod(s * 7.3), x = hx - 30 + Math.cos(a) * v * q * 1.5, y = 952 - Math.sin(a) * v * q * 1.25 + 300 * q * q; if (y > 965) continue; c.fillStyle = i % 5 ? `rgba(205,240,250,${0.8 * (1 - q)})` : `rgba(255,214,120,${0.8 * (1 - q)})`; c.beginPath(); c.ellipse(x, y, 7 * (1 - q * 0.6), 3.4, a, 0, TAU); c.fill(); }
  c.lineCap = 'round'; DR.forEach((d) => { const y = mod(d.y + t * d.k) * (H + 120) - 60, x = d.x * (W + 200) - y * 0.12 + 60; c.strokeStyle = 'rgba(200,232,242,0.34)'; c.lineWidth = d.l > 50 ? 2.6 : 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x - d.l * 0.12, y + d.l); c.stroke(); });
};
export const P0822RainReflection: React.FC = () => {
  const t = useT(), x = 900 + 40 * wave(t, 1), b = (o: object) => <Bike x={x} y={952} s={1.38} a={t * 360 * 9} k={t * 360 * 4} n={16} deep={9} {...o} />;
  return <AbsoluteFill><Cv draw={back} /><S bg="transparent"><defs><G id="f" s={[[0, '#06161d', 0.25], [1, '#06161d', 1]]} v={[0, 952, 0, 1080]} u /><clipPath id="c"><rect y={952} width={1920} height={130} /></clipPath></defs>
    <g clipPath="url(#c)"><g transform={`translate(${5 * wave(t, 4)} 1906) scale(1 -1)`} opacity={0.55}>{b({c: {f: '#d39a1f', tire: '#02090c', rim: '#27454f', sp: '#6f929c'}})}</g><rect y={952} width={1920} height={130} fill="url(#f)" />{arr(7, (i) => <path key={i} d={`M${420 + 30 * wave(t, 2, i * 0.2)} ${964 + i * 17}h${900 - i * 60}`} stroke="#9fd4e0" strokeWidth={2} opacity={0.18} strokeDasharray="120 46 60 30" />)}</g>
    <ellipse cx={x} cy={954} rx={300} ry={9} fill="#02090c" opacity={0.7} />{b({c: {f: '#ffc93c', tire: '#0a1216', rim: '#2b4650', sp: '#d7eef3', seat: '#0a1216', bar: '#0a1216'}})}<circle cx={x - 236} cy={800} r={9} fill="#ff4d4d" opacity={wave(t, 10) > 0 ? 1 : 0.35} /></S><Cv draw={front} /></AbsoluteFill>;
};
