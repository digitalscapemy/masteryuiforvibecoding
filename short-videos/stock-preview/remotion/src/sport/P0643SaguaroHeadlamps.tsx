import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {clamp, Cv, fr, lerp, seq} from './P0601StartCorral';

const r = mulberry32(251), ST = seq(420, () => ({a: r() * TAU, d: 40 + r() * 1500, s: 0.6 + r() * 1.5, c: ['#ffffff', '#ffdcb0', '#b8d4ff'][Math.floor(r() * 3)], o: 0.35 + r() * 0.6}));
const SG = [[190, 820, 1.5], [560, 740, 0.75], [1480, 760, 0.95], [1770, 850, 1.75], [980, 700, 0.42], [1240, 704, 0.38], [760, 706, 0.34], [60, 720, 0.5], [1620, 712, 0.4]].sort((a, b) => a[1] - b[1]);
const road = (u: number) => { const k = u ** 1.5; return [960 + 560 * Math.sin(u * 7.2 + 0.4) * (0.12 + k), 690 + 420 * k]; };
/** Jejak lampu kepala dedahan panjang antara kaktus saguaro. */
export const P0643SaguaroHeadlamps: React.FC = () => <Cv draw={(c, t) => {
  let g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#060a24'); g.addColorStop(0.45, '#1c2560'); g.addColorStop(0.64, '#6a4480'); g.addColorStop(0.645, '#2a1c3f'); g.addColorStop(1, '#120b22'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  // jejak bintang: lengkok berputar pada kutub; putaran penuh ikut simetri tidak perlu, pusingan 1 penuh terlalu laju -> denyut panjang
  const px = 960, py = 560; c.save(); c.beginPath(); c.rect(0, 0, 1920, 694); c.clip(); c.lineCap = 'round';
  ST.forEach((s, i) => { const len = 0.16 + 0.1 * Math.sin(TAU * (t + i * 0.137)), a = s.a + 0.12 * Math.sin(TAU * t); c.globalAlpha = s.o * 0.75; c.strokeStyle = s.c; c.lineWidth = s.s; c.beginPath(); c.arc(px, py, s.d, a, a + len); c.stroke(); }); c.restore(); c.globalAlpha = 1;
  // bukit meja
  c.fillStyle = '#2b1f4a'; c.beginPath(); c.moveTo(0, 690); [[0, 640], [180, 630], [220, 570], [430, 566], [480, 640], [700, 660], [1180, 655], [1260, 600], [1290, 560], [1520, 556], [1560, 620], [1750, 640], [1920, 610], [1920, 700], [0, 700]].forEach(([x, y]) => c.lineTo(x, y)); c.fill();
  // cahaya tanah sepanjang laluan
  for (let i = 0; i < 26; i++) { const u = i / 25, [x, y] = road(u), R = 40 + 260 * u ** 1.5; g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, 'rgba(255,190,110,.2)'); g.addColorStop(1, 'rgba(255,170,90,0)'); c.fillStyle = g; c.save(); c.translate(0, y * 0.68); c.scale(1, 0.32); c.fillRect(x - R, y - R, R * 2, R * 2); c.restore(); }
  // kaktus
  const sag = ([x, y, s]: number[]) => {
    const lim = (pts: number[][], w: number) => { const P = () => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; c.quadraticCurveTo(pts[i][0], pts[i][1], i === pts.length - 2 ? pts[i + 1][0] : mx, i === pts.length - 2 ? pts[i + 1][1] : my); } if (pts.length === 2) c.lineTo(pts[1][0], pts[1][1]); }; c.lineCap = 'round'; c.lineJoin = 'round'; P(); c.strokeStyle = '#0c1a24'; c.lineWidth = w; c.stroke(); for (let k = -2; k <= 2; k++) { c.save(); c.translate(k * w * 0.17, 0); P(); c.strokeStyle = (x < 960) === (k > 0) && k ? 'rgba(255,186,110,.5)' : 'rgba(60,110,110,.45)'; c.lineWidth = w * 0.045; c.stroke(); c.restore(); } };
    c.save(); c.translate(x, y); c.scale(s, s); g = c.createRadialGradient(0, 0, 0, 0, 0, 120); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.save(); c.scale(1, 0.18); c.fillRect(-120, -120, 240, 240); c.restore();
    lim([[-6, -170], [-92, -170], [-92, -210], [-92, -300]], 40); lim([[6, -120], [84, -120], [84, -170], [84, -250]], 36); lim([[0, 0], [0, -410]], 64); c.restore();
  };
  SG.filter((q) => q[1] < 745).forEach(sag);
  // jejak lampu: 7 aliran
  c.lineCap = 'round';
  for (let k = 0; k < 7; k++) { const off = (k - 3) * 13, col = k % 3 === 2 ? '255,96,70' : k % 2 ? '255,214,140' : '235,245,255'; for (let i = 0; i < 90; i++) { const u0 = i / 90, u1 = (i + 1.2) / 90, a = road(u0), b = road(u1), z = 0.12 + u0 ** 1.5, fl = 0.3 + 0.7 * Math.max(0, Math.sin(TAU * (u0 * 3 + (k % 3 === 2 ? 2 : -2) * t + k * 0.29))), wob = 7 * Math.sin(u0 * 60 + k * 2) * z; c.strokeStyle = `rgba(${col},${(fl * 0.2).toFixed(3)})`; c.lineWidth = 15 * z; c.beginPath(); c.moveTo(a[0] + off * 3 * z, a[1] - 90 * z + off * z + wob); c.lineTo(b[0] + off * 3 * z, b[1] - 90 * z + off * z + wob); c.stroke(); c.strokeStyle = `rgba(${col},${fl.toFixed(3)})`; c.lineWidth = Math.max(1, 3.6 * z); c.stroke(); } }
  SG.filter((q) => q[1] >= 745).forEach(sag);
  // penanda laluan reflektif
  for (let i = 1; i < 9; i++) { const u = i / 9, [x, y] = road(u), z = 0.12 + u ** 1.5, d = i % 2 ? 1 : -1, X = x + d * 150 * z, o = clamp(0.4 + 0.6 * Math.sin(TAU * (2 * t - u * 2))); c.strokeStyle = '#d9c9ee'; c.lineWidth = 5 * z; c.beginPath(); c.moveTo(X, y); c.lineTo(X, y - 95 * z); c.stroke(); c.fillStyle = `rgba(255,140,50,${lerp(0.5, 1, o)})`; c.fillRect(X - 13 * z, y - 105 * z, 26 * z, 34 * z); c.fillStyle = `rgba(255,255,255,${o})`; c.fillRect(X - 13 * z, y - 92 * z, 26 * z, 7 * z); }
  void fr;
}} />;
