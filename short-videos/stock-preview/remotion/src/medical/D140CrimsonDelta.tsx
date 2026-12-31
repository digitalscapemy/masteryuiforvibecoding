import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pandangan satelit: delta sungai merah bercabang seperti pokok salur darah merentas pasir ke laut teal, kilau mengalir. */
const R = mulberry32(140);
type B = {p: number[][]; w0: number; w1: number; d: number; len: number};
const BR: B[] = [];
const grow = (x: number, y: number, a: number, w: number, d: number, dep: number) => {
  const n = 16, L = (dep === 0 ? 560 : 300 + R() * 140) * (0.9 ** dep), p = [[x, y]]; let aa = a; const cv = (R() - 0.5) * 0.09;
  for (let i = 0; i < n; i++) { aa += cv + 0.12 * Math.sin(i * 0.9 + dep * 2 + x) + (a * -0.012); x += (Math.cos(aa) * L) / n; y += (Math.sin(aa) * L) / n; p.push([x, y]); }
  const w1 = w * (dep === 0 ? 0.86 : 0.72); BR.push({p, w0: w, w1, d, len: L});
  if (dep < 6 && x < 1560) { const s = 0.26 + R() * 0.22; grow(x, y, aa + s, w1 * (0.66 + R() * 0.14), d + L, dep + 1); grow(x, y, aa - s * (0.9 + R() * 0.4), w1 * (0.62 + R() * 0.16), d + L, dep + 1); if (dep === 1) grow(x, y, aa + 0.03, w1 * 0.5, d + L, dep + 1); }
};
grow(-60, 500, 0.02, 74, 0, 0);
const coast = (y: number) => 1440 + 90 * Math.sin(y / 170 + 0.6) + 46 * Math.sin(y / 71) + 18 * Math.sin(y / 29);
const DUNE = Array.from({length: 420}, () => ({x: R() * 1560, y: R() * H, w: 50 + R() * 190, h: 10 + R() * 26, a: -0.35 + R() * 0.3, c: R()}));
const VEG = Array.from({length: 900}, () => { const b = BR[Math.floor(R() * BR.length)], q = b.p[Math.floor(R() * b.p.length)], s = R() > 0.5 ? 1 : -1; return {x: q[0] + (R() - 0.5) * 60, y: q[1] + s * (b.w0 * 0.6 + 8 + R() * R() * 90), r: 4 + R() * 11, c: R()}; });
export const D140CrimsonDelta: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let q: CanvasGradient = g.createLinearGradient(0, 0, 1500, H); q.addColorStop(0, '#e9c79a'); q.addColorStop(0.5, '#dcae7c'); q.addColorStop(1, '#c99566'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (const d of DUNE) { g.save(); g.translate(d.x, d.y); g.rotate(d.a); g.fillStyle = d.c > 0.5 ? 'rgba(255,232,196,0.2)' : 'rgba(140,84,52,0.13)'; g.beginPath(); g.moveTo(-d.w, 0); g.quadraticCurveTo(0, -d.h, d.w, 0); g.quadraticCurveTo(0, -d.h * 0.2, -d.w, 0); g.fill(); g.restore(); }
    // laut berjalur kedalaman; tepi beralun
    for (let k = 0; k < 9; k++) { const o = k * k * 5 + k * 14; g.beginPath(); g.moveTo(W, -10); g.lineTo(coast(-10) + o, -10); for (let y = -10; y <= H + 20; y += 14) g.lineTo(coast(y) + o + (5 + k) * Math.sin(y / 60 - TAU * (2 * t) + k * 0.9), y); g.lineTo(W, H + 20); g.closePath(); g.fillStyle = ['rgba(250,240,210,0.85)', '#b9d9c4', '#86c4ba', '#55a9ab', '#378f99', '#267a89', '#1b6679', '#145468', '#0e4459'][k]; g.fill(); }
    // gumpalan air merah menyebar di muara
    for (const b of BR) { const e = b.p.find((q) => q[0] > coast(q[1]) + 24); if (!e || b.p[0][0] > coast(b.p[0][1]) + 24) continue; for (let k = 0; k < 4; k++) { const u = (k / 4 + t * 2) % 1, x = e[0] + 20 + u * 210, r = 20 + u * 84; q = g.createRadialGradient(x, e[1], 0, x, e[1], r); q.addColorStop(0, `rgba(196,40,52,${0.42 * (1 - u) * Math.min(1, u * 6)})`); q.addColorStop(1, 'rgba(196,40,52,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, e[1], r, 0, TAU); g.fill(); } }
    for (const v of VEG) { if (v.x > coast(v.y) - 8) continue; g.fillStyle = v.c > 0.6 ? 'rgba(96,122,70,0.6)' : v.c > 0.3 ? 'rgba(68,100,62,0.55)' : 'rgba(150,150,84,0.5)'; g.beginPath(); g.arc(v.x, v.y, v.r, 0, TAU); g.fill(); }
    const lay = (add: number, col: string | ((d: number) => string), dx = 0, dy = 0) => { for (const b of BR) { const n = b.p.length - 1; for (let i = 0; i < n; i++) { if (b.p[i][0] > coast(b.p[i][1]) + 34) break; const f = i / n, w = b.w0 + (b.w1 - b.w0) * f; g.lineWidth = Math.max(2.5, w + add); g.strokeStyle = typeof col === 'string' ? col : col(b.d + f * b.len); g.beginPath(); g.moveTo(b.p[i][0] + dx, b.p[i][1] + dy); g.lineTo(b.p[i + 1][0] + dx, b.p[i + 1][1] + dy); g.stroke(); } } };
    lay(22, 'rgb(236,205,164)'); lay(9, 'rgb(120,40,38)', 2, 4);
    const wv = (d: number) => { const u = (((d / 430 - t * 6) % 1) + 1) % 1; return Math.exp(-(((u - 0.5) / 0.16) ** 2)); };
    lay(0, (d) => { const k = wv(d); return `rgb(${[176 + 60 * k, 26 + 34 * k, 40 + 22 * k].map(Math.round).join()})`; }); lay(-14, (d) => { const k = wv(d); return `rgba(${[214 + 40 * k, 58 + 70 * k, 60 + 50 * k].map(Math.round).join()},${0.35 + 0.4 * k})`; }, -1, -3);
    // garis kilau air
    for (const b of BR) if (b.w0 > 14) for (let k = 0; k < 5; k++) { const u = (k / 5 + t * 3) % 1, i = Math.min(b.p.length - 2, Math.floor(u * (b.p.length - 1))), f = u * (b.p.length - 1) - i, x = b.p[i][0] + (b.p[i + 1][0] - b.p[i][0]) * f, y = b.p[i][1] + (b.p[i + 1][1] - b.p[i][1]) * f, a = Math.atan2(b.p[i + 1][1] - b.p[i][1], b.p[i + 1][0] - b.p[i][0]), o = ((k % 3) - 1) * b.w0 * 0.24; g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = `rgba(255,220,196,${0.6 * Math.sin(Math.PI * u)})`; g.lineWidth = 3; g.beginPath(); g.moveTo(-14, o); g.quadraticCurveTo(0, o - 4, 14, o); g.stroke(); g.restore(); }
    // ombak kecil dan bayang awan
    for (let i = 0; i < 40; i++) { const x = 1590 + ((i * 97) % 340), y = (i * 173) % H, o = 0.3 + 0.3 * Math.sin(TAU * (2 * t + i * 0.21)); g.strokeStyle = `rgba(220,245,240,${o})`; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x - 16, y); g.quadraticCurveTo(x, y - 6, x + 16, y); g.stroke(); }
    for (let i = 0; i < 3; i++) { const u = (i / 3 + t) % 1, x = -400 + u * 2700, y = 180 + i * 330; for (const [a, b, r] of [[0, 0, 170], [130, 30, 130], [-140, 24, 120], [40, -50, 120]]) { q = g.createRadialGradient(x + a + 70, y + b + 100, 0, x + a + 70, y + b + 100, r); q.addColorStop(0, 'rgba(60,30,30,0.13)'); q.addColorStop(1, 'rgba(60,30,30,0)'); g.fillStyle = q; g.beginPath(); g.arc(x + a + 70, y + b + 100, r, 0, TAU); g.fill(); q = g.createRadialGradient(x + a, y + b, 0, x + a, y + b, r); q.addColorStop(0, 'rgba(255,250,244,0.4)'); q.addColorStop(0.6, 'rgba(255,250,244,0.17)'); q.addColorStop(1, 'rgba(255,250,244,0)'); g.fillStyle = q; g.beginPath(); g.arc(x + a, y + b, r, 0, TAU); g.fill(); } }
  }, [t]);
  return <AbsoluteFill style={{background: '#dcae7c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
