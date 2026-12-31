import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bordir: pankreas daripada jahitan satin kuning mustard atas linen, simpul biru insulin keluar sepanjang benang. */
type Q = [number, number];
const RAW: Q[] = [[470, 640], [500, 540], [590, 500], [690, 520], [790, 500], [900, 470], [1020, 470], [1140, 450], [1270, 430], [1390, 400], [1470, 390], [1530, 420], [1520, 480], [1440, 520], [1320, 550], [1190, 580], [1060, 600], [930, 620], [810, 640], [740, 690], [700, 770], [620, 830], [530, 810], [480, 740]];
const spl = (P: Q[], n: number) => {const o: Q[] = [], N = P.length; for (let i = 0; i < N; i++) for (let k = 0; k < n; k++) {const f = k / n, a = P[(i + N - 1) % N], b = P[i], c = P[(i + 1) % N], d = P[(i + 2) % N], q = (m: number) => 0.5 * (2 * b[m] + (c[m] - a[m]) * f + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * f * f + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * f ** 3); o.push([q(0), q(1)]);} return o;};
const OUT = spl(RAW, 8);
const ins = (x: number, y: number) => {let c = false; for (let i = 0, j = OUT.length - 1; i < OUT.length; j = i++) if (OUT[i][1] > y !== OUT[j][1] > y && x < ((OUT[j][0] - OUT[i][0]) * (y - OUT[i][1])) / (OUT[j][1] - OUT[i][1]) + OUT[i][0]) c = !c; return c;};
const r = mulberry32(45);
type S = {x: number; y: number; a: number; l: number; c: string; p: number};
const COL = ['#d99a22', '#e8b03a', '#f2c65a', '#c98316', '#edbd4c'];
const ST: S[] = [];
for (let y = 380; y < 840; y += 11) for (let x = 450; x < 1550; x += 15) {const X = x + (r() - 0.5) * 6 + ((y / 11) % 2) * 7, Y = y + (r() - 0.5) * 4; if (ins(X, Y)) {const lob = Math.sin(X / 34) * Math.cos(Y / 27); ST.push({x: X, y: Y, a: -0.25 + lob * 0.95, l: 13 + r() * 5, c: COL[Math.floor((lob * 0.5 + 0.5) * 3.4 + r() * 1.5) % 5], p: X / 1100 + r() * 0.05});}}
const ISL = [[610, 600], [760, 575], [905, 540], [1050, 530], [1200, 505], [1360, 470], [600, 735]].map(([x, y], i) => ({x, y, p: i * 0.23 % 1}));
const DUCT: Q[] = [[500, 720], [600, 670], [740, 610], [900, 555], [1060, 530], [1220, 500], [1380, 460], [1490, 432]];
const LV = Array.from({length: 9}, (_, i) => ({x: 190 + i * 195, y: 955 + Math.sin(i * 1.3) * 22}));

export const D219PancreasStitch: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    g.fillStyle = '#efe6d2'; g.fillRect(0, 0, W, H);
    // tenunan linen
    const R = mulberry32(5);
    for (let y = 0; y < H; y += 5) {g.strokeStyle = `rgba(150,128,92,${0.1 + R() * 0.16})`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + (R() - 0.5) * 2); g.stroke();}
    for (let x = 0; x < W; x += 5) {g.strokeStyle = `rgba(255,252,240,${0.18 + R() * 0.3})`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (R() - 0.5) * 2, H); g.stroke();}
    const stitch = (x: number, y: number, a: number, l: number, w: number, c: string, sh = 0) => {
      const dx = Math.cos(a) * l * 0.5, dy = Math.sin(a) * l * 0.5;
      g.strokeStyle = 'rgba(70,45,15,0.3)'; g.lineWidth = w; g.beginPath(); g.moveTo(x - dx + 2, y - dy + 3); g.lineTo(x + dx + 2, y + dy + 3); g.stroke();
      g.strokeStyle = c; g.beginPath(); g.moveTo(x - dx, y - dy); g.lineTo(x + dx, y + dy); g.stroke();
      g.strokeStyle = `rgba(255,255,240,${0.25 + sh * 0.6})`; g.lineWidth = w * 0.3; g.beginPath(); g.moveTo(x - dx * 0.6 - 1, y - dy * 0.6 - w * 0.2); g.lineTo(x + dx * 0.5 - 1, y + dy * 0.5 - w * 0.2); g.stroke();
    };
    g.save(); g.translate(0, 14); g.fillStyle = 'rgba(80,55,20,0.22)'; g.beginPath(); OUT.forEach(([x, y], i) => (i ? g.lineTo(x + 6, y) : g.moveTo(x + 6, y))); g.fill(); g.restore();
    g.fillStyle = '#b8770f'; g.beginPath(); OUT.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill();
    for (const s of ST) stitch(s.x, s.y, s.a, s.l, 7.5, s.c, Math.max(0, Math.cos(TAU * (2 * t - s.p))) ** 6);
    // garis luar jahitan rantai
    for (let i = 0; i < OUT.length; i += 2) {const a = OUT[i], b = OUT[(i + 2) % OUT.length]; stitch((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(b[1] - a[1], b[0] - a[0]), Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.86, 9, '#8a4b12', Math.max(0, Math.cos(TAU * (t - i / OUT.length))) ** 20);}
    // duktus: jahitan larian bergerak
    const D: Q[] = []; for (let i = 0; i < DUCT.length - 1; i++) for (let k = 0; k < 20; k++) {const f = k / 20; D.push([DUCT[i][0] + (DUCT[i + 1][0] - DUCT[i][0]) * f, DUCT[i][1] + (DUCT[i + 1][1] - DUCT[i][1]) * f]);}
    for (let i = 0; i < 35; i++) {const q = ((i + 1 - ((t * 6) % 1)) / 35) * 138, k = Math.min(137, Math.floor(q)), a = D[k], b = D[Math.min(139, k + 1)]; stitch(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), 20, 11, '#fff3d6', 0.3);}
    // pulau Langerhans + simpul insulin
    for (const s of ISL) {
      const pu = 1 + 0.08 * Math.sin(TAU * (3 * t + s.p));
      for (let q = 0; q < 3; q++) for (let k = 0; k < 7 + q * 6; k++) {const a = (k / (7 + q * 6)) * TAU + q, d = (7 + q * 12) * pu; stitch(s.x + Math.cos(a) * d, s.y + Math.sin(a) * d, a + 1.57, 13, 7.5, ['#fbe9ff', '#d583c4', '#a8479c'][q], 0.2);}
      for (let k = 0; k < 7; k++) {
        const u = (t * 2 + k / 7 + s.p) % 1, a = -Math.PI / 2 + (k - 3) * 0.3 + Math.sin(s.x) * 0.2, d = 44 + u * 250, x = s.x + Math.cos(a) * d, y = s.y + (s.y > 700 ? -Math.sin(a) * d * 0.65 : Math.sin(a) * d), z = 12.5 * Math.min(1, u * 7, (1 - u) * 5);
        g.fillStyle = 'rgba(40,40,70,0.28)'; g.beginPath(); g.arc(x + 3, y + 5, z, 0, TAU); g.fill();
        g.fillStyle = k % 2 ? '#2f6fb7' : '#4fa3d8'; g.beginPath(); g.arc(x, y, z, 0, TAU); g.fill();
        g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 2; for (let m = 0; m < 3; m++) {g.beginPath(); g.arc(x, y, z * (0.3 + m * 0.25), m * 2 + a, m * 2 + a + 2.4); g.stroke();}
      }
    }
    // hiasan daun bawah
    LV.forEach((l, i) => {const s = Math.sin(TAU * (t + i / 9)) * 0.12; for (let k = -4; k <= 4; k++) {const a = -Math.PI / 2 + k * 0.17 + s; stitch(l.x + Math.cos(a) * 24 + k * 4, l.y + Math.sin(a) * 24, a, 40, 7, i % 2 ? '#3f8f7a' : '#6fb58c', 0.2);} if (i < 8) for (let k = 0; k < 5; k++) stitch(l.x + 44 + k * 27, 962 + Math.sin((l.x + k * 27) / 60) * 10, 0.1, 18, 6, '#c9544a', 0.1);});
  });
  return <AbsoluteFill style={{background: '#efe6d2'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
