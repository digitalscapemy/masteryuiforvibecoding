import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Dalam khemah Mina, gaya buku cerita: pintu kain berkibar, kipas berpusing, debu cahaya. */
const DUST = (() => { const r = mulberry32(3); return Array.from({length: 46}, () => ({x: 380 + r() * 900, y: 330 + r() * 560, p: r(), k: 1 + Math.floor(r() * 2), s: 1.5 + r() * 3})); })();
const GRAIN = (() => { const r = mulberry32(9); return Array.from({length: 1400}, () => [r() * W, r() * H, 1 + r() * 4, r()]); })();
const blob = (c: C, f: string, x: number, y: number, w: number, h: number) => { c.fillStyle = f; c.beginPath(); c.moveTo(x - w * 0.5, y); c.bezierCurveTo(x - w * 0.56, y - h * 0.7, x - w * 0.4, y - h, x, y - h * 0.94); c.bezierCurveTo(x + w * 0.42, y - h, x + w * 0.56, y - h * 0.66, x + w * 0.5, y); c.bezierCurveTo(x + w * 0.3, y + h * 0.1, x - w * 0.3, y + h * 0.1, x - w * 0.5, y); c.fill(); };

export const K114TentInterior: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#f0dcb8'; c.fillRect(0, 0, W, H);
    // bumbung kain berjalur bertemu di puncak
    const ax = 1010, ay = -210;
    for (let i = 0; i < 22; i++) { const x0 = -500 + i * 135, x1 = x0 + 135, b = 9 * wave(t, 1, i * 0.09), y = (x: number) => 392 + 22 * Math.sin(x / 88) + b * 0.4; c.fillStyle = i % 2 ? '#f6e7c9' : '#e7c898'; c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo((ax + x0) / 2, (ay + 392) / 2 + 74 + b, x0, y(x0)); c.lineTo(x1, y(x1)); c.quadraticCurveTo((ax + x1) / 2, (ay + 392) / 2 + 74 + b, ax, ay); c.fill(); if (i % 2) { c.strokeStyle = 'rgba(150,96,56,0.22)'; c.lineWidth = 3; c.stroke(); } }
    // dinding kain
    for (let i = 0; i < 17; i++) { const x = i * 118 - 30, s = 7 * wave(t, 1, i * 0.13); c.fillStyle = i % 2 ? '#efd9b0' : '#e2bf8b'; c.beginPath(); c.moveTo(x, 372); c.quadraticCurveTo(x + s, 580, x + s * 0.5, 800); c.lineTo(x + 120 + s * 0.5, 800); c.quadraticCurveTo(x + 120 + s, 580, x + 120, 372); c.fill(); }
    // renda tepi bumbung
    for (let i = 0; i < 30; i++) { const x = i * 68 - 20, y = 384 + 5 * wave(t, 2, i * 0.08); c.fillStyle = i % 2 ? '#c4513f' : '#2f7a69'; c.beginPath(); c.moveTo(x, y - 10); c.lineTo(x + 68, y - 10); c.quadraticCurveTo(x + 60, y + 52, x + 34, y + 56); c.quadraticCurveTo(x + 8, y + 52, x, y - 10); c.fill(); c.fillStyle = '#f6e7c9'; c.beginPath(); c.arc(x + 34, y + 24, 7, 0, TAU); c.fill(); }
    c.fillStyle = '#8c4a31'; c.fillRect(0, 364, W, 14);
    // pemandangan luar pintu
    c.save(); c.beginPath(); c.moveTo(620, 800); c.lineTo(664, 420); c.lineTo(1050, 420); c.lineTo(1094, 800); c.closePath(); c.clip();
    c.fillStyle = lin(c, 0, 420, 0, 800, [0, '#8fd0e0'], [0.6, '#fdeec4'], [1, '#f1c98d']); c.fillRect(600, 400, 520, 420); poly(c, '#c99a80', [600, 660], [700, 560], [790, 620], [900, 520], [1010, 610], [1120, 570], [1120, 700], [600, 700]); poly(c, '#b18071', [600, 680], [760, 610], [880, 660], [1120, 600], [1120, 720], [600, 720]);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9 - r * 2; i++) { const s = 0.62 + r * 0.32, x = 606 + (i + (r % 2) * 0.4) * 88 * s + r * 4, y = 690 + r * 34; poly(c, '#fffaf0', [x, y], [x + 34 * s, y - 52 * s], [x + 68 * s, y], [x + 64 * s, y + 24 * s], [x + 4 * s, y + 24 * s]); poly(c, '#e0cbb4', [x + 34 * s, y - 52 * s], [x + 68 * s, y], [x + 64 * s, y + 24 * s], [x + 40 * s, y + 24 * s]); }
    c.fillStyle = '#f3d6a2'; c.fillRect(600, 772, 520, 40); c.restore();
    // lantai dan permaidani
    c.fillStyle = lin(c, 0, 790, 0, H, [0, '#b9764c'], [1, '#8a4a36']); c.fillRect(0, 792, W, H);
    poly(c, '#a83a35', [340, 822], [1420, 822], [1720, 1080], [60, 1080]); poly(c, '#f0cf8e', [372, 834], [1390, 834], [1660, 1080], [120, 1080]); poly(c, '#b8433b', [392, 842], [1372, 842], [1626, 1080], [154, 1080]);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const k = [0.5, 0.68, 0.92][r], y = [872, 938, 1030][r], x = 880 + (i - 4) * 204 * k; if (x < 190 - r * 40 + 80 || x > 1600) continue; poly(c, i % 2 ? '#2f7a69' : '#f0cf8e', [x, y - 34 * k], [x + 74 * k, y], [x, y + 34 * k], [x - 74 * k, y]); poly(c, i % 2 ? '#f0cf8e' : '#8a2b2e', [x, y - 18 * k], [x + 38 * k, y], [x, y + 18 * k], [x - 38 * k, y]); }
    // cahaya pintu ke lantai
    const br = 0.5 + 0.12 * wave(t, 1); poly(c, `rgba(255,238,186,${br * 0.75})`, [640, 800], [1074, 800], [1330, 1080], [300, 1080]);
    c.fillStyle = `rgba(255,240,196,${br * 0.35})`; poly(c, c.fillStyle as string, [664, 420], [1050, 420], [1330, 1080], [300, 1080]);
    // pintu kain
    for (const s of [-1, 1]) { const x0 = 857 + s * 193, sw = 26 * wave(t, 2, s * 0.12) + 14 * wave(t, 1, 0.3); c.fillStyle = s < 0 ? '#cf6a4b' : '#c4513f'; c.beginPath(); c.moveTo(x0 - s * 120, 414); c.bezierCurveTo(x0 - s * (70 - sw * 0.4), 520, x0 - s * (6 - sw), 590, x0 + s * 26, 636); c.bezierCurveTo(x0 + s * 8 - s * sw, 700, x0 - s * (30 + sw), 760, x0 - s * (10 + sw * 1.2), 806); c.lineTo(x0 + s * 86, 806); c.lineTo(x0 + s * 50, 636); c.lineTo(x0 + s * 26, 414); c.fill(); c.strokeStyle = 'rgba(90,24,22,0.35)'; c.lineWidth = 5; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x0 - s * (84 - k * 34), 424); c.quadraticCurveTo(x0 + s * (0 + k * 8), 560, x0 + s * 34, 630); c.stroke(); } c.fillStyle = '#f0cf8e'; c.beginPath(); c.roundRect(x0 + s * 38 - 28, 624, 56, 22, 10); c.fill(); }
    // tiang khemah
    for (const x of [500, 1230]) { c.fillStyle = 'rgba(80,30,20,0.25)'; c.fillRect(x + 14, 380, 10, 440); c.fillStyle = '#7a4a2e'; c.fillRect(x - 9, 340, 20, 486); c.fillStyle = '#ab7046'; c.fillRect(x - 9, 340, 7, 486); }
    // tilam dan bantal kanan
    for (const [x, y, w, a, b] of [[1590, 900, 560, '#2f7a69', '#25604f'], [230, 896, 430, '#d9a441', '#b27f2b']] as [number, number, number, string, string][]) { c.fillStyle = 'rgba(70,24,18,0.3)'; c.beginPath(); c.ellipse(x, y + 58, w * 0.56, 22, 0, 0, TAU); c.fill(); c.fillStyle = b; c.beginPath(); c.roundRect(x - w / 2, y - 14, w, 70, 26); c.fill(); c.fillStyle = a; c.beginPath(); c.roundRect(x - w / 2, y - 32, w, 54, 26); c.fill(); c.fillStyle = 'rgba(255,240,210,0.7)'; for (let k = 0; k < w / 46 - 1; k++) c.fillRect(x - w / 2 + 34 + k * 46, y - 6, 24, 5); }
    blob(c, '#c4513f', 1450, 872, 190, 128); blob(c, '#f0cf8e', 1610, 874, 176, 112); blob(c, '#e58a5c', 1750, 874, 200, 134); blob(c, '#c4513f', 130, 868, 160, 112); blob(c, '#f6e7c9', 270, 870, 150, 94);
    for (const [x, y] of [[1450, 812], [1750, 808], [130, 814]]) { c.save(); c.translate(x, y); for (let k = 0; k < 8; k++) { c.rotate(TAU / 8); c.fillStyle = '#f6e7c9'; c.beginPath(); c.ellipse(0, -18, 6, 13, 0, 0, TAU); c.fill(); } c.fillStyle = '#d9a441'; c.beginPath(); c.arc(0, 0, 7, 0, TAU); c.fill(); c.restore(); }
    // dulang teh berwap
    c.fillStyle = '#b0762f'; c.beginPath(); c.ellipse(1200, 962, 130, 32, 0, 0, TAU); c.fill(); c.fillStyle = '#e8b65c'; c.beginPath(); c.ellipse(1200, 955, 126, 29, 0, 0, TAU); c.fill();
    c.fillStyle = '#2f7a69'; c.beginPath(); c.moveTo(1130, 950); c.bezierCurveTo(1112, 896, 1140, 868, 1166, 868); c.bezierCurveTo(1196, 868, 1218, 896, 1202, 950); c.closePath(); c.fill(); c.strokeStyle = '#2f7a69'; c.lineWidth = 11; c.beginPath(); c.moveTo(1204, 922); c.quadraticCurveTo(1236, 916, 1240, 884); c.stroke(); c.beginPath(); c.arc(1128, 910, 20, 1.4, 4.9); c.stroke(); c.fillStyle = '#e8b65c'; c.beginPath(); c.arc(1166, 860, 9, 0, TAU); c.fill(); c.fillRect(1140, 868, 52, 6);
    for (const x of [1252, 1296]) { c.fillStyle = '#fff8e8'; c.beginPath(); c.moveTo(x - 17, 926); c.lineTo(x + 17, 926); c.lineTo(x + 12, 958); c.lineTo(x - 12, 958); c.fill(); c.fillStyle = '#a4502c'; c.beginPath(); c.ellipse(x, 927, 15, 4.5, 0, 0, TAU); c.fill(); for (let k = 0; k < 3; k++) { const u = fr(t * 2 + k / 3 + x * 0.01); c.strokeStyle = `rgba(255,250,236,${0.55 * Math.sin(Math.PI * u)})`; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 8 * Math.sin(u * 7 + k), 916 - u * 90); c.quadraticCurveTo(x + 18 * Math.sin(u * 7 + 1 + k), 898 - u * 90, x + 8 * Math.sin(u * 7 + 2 + k), 880 - u * 90); c.stroke(); } }
    // kipas berdiri
    const fx = 1560, fy = 610; c.fillStyle = '#5d6b70'; c.fillRect(fx - 6, fy, 12, 256); c.save(); c.translate(fx, fy); c.rotate(0.03 * wave(t, 1)); c.fillStyle = 'rgba(70,40,26,0.2)'; c.beginPath(); c.arc(12, 12, 98, 0, TAU); c.fill(); c.fillStyle = 'rgba(240,248,244,0.45)'; c.beginPath(); c.arc(0, 0, 98, 0, TAU); c.fill(); for (let i = 0; i < 3; i++) { c.save(); c.rotate(TAU * (7 * t + i / 3)); c.fillStyle = '#2f8c86'; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(20, -70, 70, -78, 82, -36); c.bezierCurveTo(74, -8, 40, 4, 0, 0); c.fill(); c.restore(); } c.strokeStyle = '#e8eeea'; c.lineWidth = 2.5; for (let i = 0; i < 18; i++) { c.rotate(TAU / 18); c.beginPath(); c.moveTo(20, 0); c.lineTo(96, 0); c.stroke(); } c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 98, 0, TAU); c.stroke(); c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 62, 0, TAU); c.stroke(); c.fillStyle = '#c4513f'; c.beginPath(); c.arc(0, 0, 21, 0, TAU); c.fill(); c.restore();
    for (const d of DUST) { c.fillStyle = `rgba(255,250,220,${0.35 + 0.35 * wave(t, 2, d.p)})`; c.beginPath(); c.arc(d.x + 34 * wave(t, d.k, d.p), d.y + 24 * wave(t, 1, d.p * 3), d.s, 0, TAU); c.fill(); }
    for (const [x, y, s, o] of GRAIN) { c.fillStyle = o > 0.5 ? 'rgba(255,248,226,0.14)' : 'rgba(110,54,30,0.10)'; c.fillRect(x, y, s * 2, s * 0.8); }
    c.fillStyle = rad(c, 860, 620, 1250, [0.45, 'rgba(70,24,20,0)'], [1, 'rgba(70,24,20,0.5)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
