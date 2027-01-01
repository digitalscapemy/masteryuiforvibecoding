import React from 'react';
import {TAU, useT} from '../lib';
import {Cv, fr, mix, seq} from './P0601StartCorral';
import {mulberry32} from '../lib';

const COL = ['#ff5a5f', '#ff9f3f', '#ffd23f', '#4fc97a', '#2fb7d9', '#5a6ff0', '#b45af0', '#ff7ab8'], r = mulberry32(831);
const UM = [...seq(11, (i) => ({x: 150 + i * 172, y: 176 + 26 * Math.sin(i * 1.3), s: 84 + (i % 3) * 9, c: i % 8, d: i % 2 ? 1 : -1})), ...seq(11, (i) => ({x: 70 + i * 176, y: 910 + 24 * Math.sin(i * 1.7 + 1), s: 86 + ((i + 1) % 3) * 9, c: (i + 4) % 8, d: i % 2 ? -1 : 1})), ...seq(11, (i) => ({x: 30 + i * 190, y: 20 + 10 * Math.sin(i), s: 76, c: (i * 3 + 2) % 8, d: 1})), ...seq(11, (i) => ({x: 120 + i * 190, y: 1064 + 10 * Math.sin(i), s: 78, c: (i * 3 + 5) % 8, d: -1}))];
const RP = seq(74, () => [r() * 1920, r() * 1080, r(), 2 + Math.floor(r() * 2)]), LN = seq(130, () => [r() * 1920, r() * 1080, r()]), PD = seq(9, (i) => [100 + i * 225, 420 + r() * 260, 60 + r() * 90, 20 + r() * 26]);
/** Payung warna sepanjang laluan hujan, dari atas tegak. */
export const P0733UmbrellaCourse: React.FC = () => <Cv draw={(c, t) => {
  const g = c.createLinearGradient(0, 300, 0, 800); c.fillStyle = '#8b94a0'; c.fillRect(0, 0, 1920, 1080); g.addColorStop(0, '#47505c'); g.addColorStop(0.5, '#5b6673'); g.addColorStop(1, '#434c58');
  // turapan kaki lima
  c.strokeStyle = '#7b8490'; c.lineWidth = 3; for (let x = -40; x < 1960; x += 60) for (const y of [0, 60, 120, 180, 240, 810, 870, 930, 990, 1050]) c.strokeRect(x + ((y / 60) % 2 ? 30 : 0), y, 60, 60);
  c.fillStyle = g; c.fillRect(0, 300, 1920, 486); c.fillStyle = '#d3d8de'; c.fillRect(0, 292, 1920, 11); c.fillRect(0, 783, 1920, 11); c.fillStyle = '#9aa3ae'; c.fillRect(0, 303, 1920, 5);
  // pantulan payung pada jalan basah
  UM.slice(0, 22).forEach((u, i) => { const up = i < 11, y = up ? 380 : 706, gg = c.createRadialGradient(u.x, y, 5, u.x, y, 110); gg.addColorStop(0, COL[u.c] + '70'); gg.addColorStop(1, COL[u.c] + '00'); c.save(); c.translate(0, y); c.scale(1, 0.75); c.translate(0, -y); c.fillStyle = gg; c.fillRect(u.x - 120, y - 120, 240, 240); c.restore(); });
  PD.forEach(([x, y, a, b]) => { c.fillStyle = 'rgba(190,210,225,.2)'; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(230,240,248,.16)'; c.beginPath(); c.ellipse(x - a * 0.2, y - b * 0.2, a * 0.6, b * 0.4, 0, 0, TAU); c.fill(); });
  // garis jalan + kon bergerak (kenderaan pendahulu tiada; penanda anak panah mengalir)
  for (let i = 0; i < 13; i++) { const x = i * 160 + fr(t * 2) * 160 - 120; c.fillStyle = 'rgba(245,248,250,.85)'; c.fillRect(x, 537, 84, 11); }
  for (let i = 0; i < 9; i++) { const x = fr(i / 9 + t) * 2240 - 160, y = i % 3 === 0 ? 420 : i % 3 === 1 ? 668 : 470; c.strokeStyle = '#ffd23f'; c.lineWidth = 15; c.lineCap = 'round'; c.lineJoin = 'round'; for (let k = 0; k < 2; k++) { c.beginPath(); c.moveTo(x - 22 - k * 36, y - 26); c.lineTo(x - k * 36, y); c.lineTo(x - 22 - k * 36, y + 26); c.stroke(); } }
  // riak
  RP.forEach(([x, y, p, n]) => { const u = fr(t * n * 2 + p), on = y > 300 && y < 786; if (!on) return; c.strokeStyle = `rgba(225,238,248,${0.7 * (1 - u)})`; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, 4 + u * 36, 3 + u * 27, 0, 0, TAU); c.stroke(); if (u > 0.25) { c.lineWidth = 2; c.beginPath(); c.ellipse(x, y, (u - 0.25) * 36, (u - 0.25) * 27, 0, 0, TAU); c.stroke(); } });
  // payung
  const umb = (u: (typeof UM)[number], i: number) => { const a0 = TAU * (u.d * t / 1 * 1 + i * 0.13), R = u.s * (1 + 0.018 * Math.sin(TAU * (2 * t + i * 0.3))), X = u.x + 9 * Math.sin(TAU * (t + i * 0.17)), Y = u.y + 7 * Math.cos(TAU * (t + i * 0.23)), N = 8, b = COL[u.c], alt = i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? mix(b, '#ffffff', 0.28) : COL[(u.c + 2) % 8];
    c.fillStyle = 'rgba(25,30,42,.3)'; c.beginPath(); c.arc(X + 17, Y + 21, R * 0.97, 0, TAU); c.fill();
    for (let k = 0; k < N; k++) { const a = a0 + (k / N) * TAU, e = a + TAU / N, m = (a + e) / 2, lg = 0.5 + 0.5 * Math.cos(m + 2.2), base = k % 2 ? alt : b; c.fillStyle = mix(base, lg > 0.5 ? '#ffffff' : '#1a2040', lg > 0.5 ? (lg - 0.5) * 0.4 : (0.5 - lg) * 0.5); c.beginPath(); c.moveTo(X, Y); c.lineTo(X + Math.cos(a) * R, Y + Math.sin(a) * R); c.quadraticCurveTo(X + Math.cos(m) * R * 0.87, Y + Math.sin(m) * R * 0.87, X + Math.cos(e) * R, Y + Math.sin(e) * R); c.fill(); c.strokeStyle = 'rgba(25,30,50,.28)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + Math.cos(a) * R, Y + Math.sin(a) * R); c.stroke(); c.fillStyle = '#eef2f6'; c.beginPath(); c.arc(X + Math.cos(a) * (R + 2), Y + Math.sin(a) * (R + 2), 4, 0, TAU); c.fill(); }
    for (let k = 0; k < 6; k++) { const q = fr(t * 2 + k / 6 + i * 0.1), aa = k * 1.05 + i; c.fillStyle = `rgba(255,255,255,${0.75 * (1 - q)})`; c.beginPath(); c.arc(X + Math.cos(aa) * R * (0.3 + q * 0.75), Y + Math.sin(aa) * R * (0.3 + q * 0.75), 3.4, 0, TAU); c.fill(); }
    c.fillStyle = '#eef2f6'; c.beginPath(); c.arc(X, Y, 8, 0, TAU); c.fill(); c.fillStyle = '#8b94a0'; c.beginPath(); c.arc(X + 2, Y + 2, 4, 0, TAU); c.fill(); };
  [...UM.slice(22), ...UM.slice(0, 22)].forEach(umb);
  // hujan dilihat dari atas: garis pendek menuju pusat
  LN.forEach(([x, y, p]) => { const u = fr(t * 8 + p), dx = (x - 960) / 960, dy = (y - 540) / 540, k = 1 - u, l = 34; c.strokeStyle = `rgba(235,244,252,${0.5 * Math.sin(Math.PI * u)})`; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x + dx * k * 120, y + dy * k * 120); c.lineTo(x + dx * (k * 120 + l), y + dy * (k * 120 + l)); c.stroke(); });
}} />;
