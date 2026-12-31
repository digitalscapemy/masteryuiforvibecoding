import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Burung hantu salji daripada felt bulu biri-biri: kepala menoleh kiri kanan, mata berkelip, salji kapas turun. */
type F = {x: number; y: number; a: number; l: number; v: number};
const store: Record<string, F[]> = {};
const fibres = (key: string, rx: number, ry: number, n: number) => (store[key] ??= (() => { const r = mulberry32(key.length * 97 + n), o: F[] = []; for (let i = 0; i < n; i++) { const a = r() * TAU, q = Math.sqrt(r()) * 1.0; o.push({x: q * rx * Math.cos(a), y: q * ry * Math.sin(a), a: r() * TAU, l: 9 + r() * 20, v: r()}); } return o; })());
export const M341SnowyOwl: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round';
    const g = c.createLinearGradient(0, 0, W * 0.6, H); g.addColorStop(0, '#2b4a86'); g.addColorStop(0.6, '#5f8fc4'); g.addColorStop(1, '#b4d3ea'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const mix = (A: number[], B: number[], k: number) => `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`;
    /** Gumpal felt: isi + gentian pendek; cahaya dari kiri atas. */
    const felt = (key: string, cx: number, cy: number, rx: number, ry: number, rot: number, A: number[], B: number[], n: number) => {
      c.save(); c.translate(cx, cy); c.rotate(rot); const s = c.createRadialGradient(-rx * 0.35, -ry * 0.4, 4, 0, 0, Math.max(rx, ry) * 1.15); s.addColorStop(0, mix(A, B, 0)); s.addColorStop(1, mix(A, B, 1)); c.fillStyle = s; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, TAU); c.fill();
      c.lineWidth = 2.1; for (const f of fibres(key, rx, ry, n)) { const k = Math.min(1, Math.max(0, 0.5 + (f.x / rx) * 0.3 + (f.y / ry) * 0.42 + (f.v - 0.5) * 0.7)); c.strokeStyle = mix(A, B, k); c.globalAlpha = 0.72; c.beginPath(); c.moveTo(f.x, f.y); c.quadraticCurveTo(f.x + f.l * 0.5 * Math.cos(f.a + 0.7), f.y + f.l * 0.5 * Math.sin(f.a + 0.7), f.x + f.l * Math.cos(f.a), f.y + f.l * Math.sin(f.a)); c.stroke(); } c.globalAlpha = 1; c.restore();
    };
    const sh = (x: number, y: number, rx: number, ry: number, o = 0.4) => { const s = c.createRadialGradient(0, 0, 0, 0, 0, 1); s.addColorStop(0, `rgba(20,36,76,${o})`); s.addColorStop(1, 'rgba(20,36,76,0)'); c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = s; c.beginPath(); c.arc(0, 0, 1, 0, TAU); c.fill(); c.restore(); };
    const WH = [255, 255, 255], SN = [186, 206, 230], NV = [44, 62, 108], NV2 = [22, 32, 66], YL = [255, 208, 92], YL2 = [226, 142, 40];
    // latar gentian besar + bukit felt
    const r = mulberry32(3); for (let i = 0; i < 2600; i++) { const x = r() * W, y = r() * H, a = r() * TAU, l = 16 + r() * 30; c.strokeStyle = r() > 0.5 ? 'rgba(255,255,255,.09)' : 'rgba(16,30,76,.1)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l * 0.5, y + 6, x + l * Math.cos(a), y + l * Math.sin(a)); c.stroke(); }
    // sabit felt
    c.save(); c.translate(360, 260); for (let i = 0; i < 1500; i++) { const a = r() * TAU, q = Math.sqrt(r()) * 124, x = q * Math.cos(a), y = q * Math.sin(a); const b = r(), l = 8 + r() * 14, e = r() * TAU; if (Math.hypot(x - 48, y + 34) < 100) continue; c.strokeStyle = mix(YL, YL2, Math.min(1, b * 0.8 + Math.max(0, y) / 260)); c.lineWidth = 3.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l * Math.cos(e), y + l * Math.sin(e)); c.stroke(); } c.restore();
    felt('hill1', 420, 1130, 900, 270, 0.02, [214, 230, 246], [120, 160, 206], 2600); felt('hill22', 1600, 1160, 820, 250, -0.03, [236, 245, 253], [140, 176, 216], 2400);
    // pokok felt jauh
    [[170, 880, 0.9], [330, 930, 0.62], [660, 936, 0.5]].forEach(([x, y, s], i) => { for (let k = 0; k < 4; k++) felt(`tree${k}`, x + wave(t, 1, i * 0.3) * 2 * k, y - k * 62 * s, (112 - k * 25) * s, 50 * s, 0, k % 2 ? [66, 116, 128] : [84, 140, 148], [28, 62, 84], 260); });
    // dahan
    const X = 1290, by = 838; c.lineWidth = 58; c.strokeStyle = '#4a3340'; c.beginPath(); c.moveTo(820, by + 60); c.bezierCurveTo(1080, by + 10, 1500, by + 70, 1950, by - 30); c.stroke(); for (let i = 0; i < 900; i++) { const u = r(), x = 820 + u * 1130, y = by + 60 - 150 * u * (1 - u) * 0.3 - u * u * 60 + 28 * Math.sin(u * 3) * 0.6 + (r() - 0.5) * 52; c.strokeStyle = mix([150, 108, 96], [58, 38, 50], r()); c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 24 + r() * 26, y + (r() - 0.6) * 7); c.stroke(); }
    [[900, 40, 90], [1040, 24, 70], [1560, 22, 110], [1760, 0, 120], [1660, 12, 60]].forEach(([x, dy, w], i) => felt(`sn${i}`, x, by + dy - 12, w, 20, -0.05, WH, SN, 260));
    // ekor + badan
    const br = 1 + 0.018 * wave(t, 3), hd = wave(t, 1) * 0.9 + wave(t, 2, 0.1) * 0.12, tilt = wave(t, 1, 0.12) * 0.1;
    felt('tail', X, by + 86, 74, 118, 0, WH, [140, 164, 200], 500); sh(X, by + 26, 210, 34, 0.5);
    felt('body!', X, 640, 206 * br, 252, 0, WH, [168, 192, 222], 3600);
    for (let y = 0; y < 8; y++) for (let x = -4; x <= 4; x++) { const bx = X + (x + (y % 2) * 0.5) * 44 * br, yy = 560 + y * 36, q = Math.hypot((bx - X) / 186, (yy - 640) / 236); if (q > 0.94) continue; c.strokeStyle = 'rgba(58,78,124,.78)'; c.lineWidth = 6.5; c.beginPath(); c.moveTo(bx - 11, yy); c.quadraticCurveTo(bx, yy + 11, bx + 11, yy); c.stroke(); }
    [-1, 1].forEach((s) => { const w = 0.16 + 0.03 * wave(t, 3, 0.1); felt(`wg${s}`, X + s * 186, 660, 66, 202, s * -w, WH, [150, 176, 212], 1000); for (let k = 0; k < 6; k++) { c.strokeStyle = 'rgba(58,78,124,.7)'; c.lineWidth = 7; c.beginPath(); c.moveTo(X + s * (166 + k * 3), 560 + k * 44); c.quadraticCurveTo(X + s * 192, 576 + k * 44, X + s * (220 - k * 4), 562 + k * 44); c.stroke(); } });
    [-1, 1].forEach((s) => { for (let k = -1; k <= 1; k++) felt(`toe${k}`, X + s * 78 + k * 27, by + 22, 17, 30, k * 0.2, WH, [176, 196, 224], 90); });
    // kepala menoleh: ciri muka bergeser ikut silinder
    c.save(); c.translate(X, 392); c.rotate(tilt); sh(0, 150, 190, 46, 0.42); felt('head', 0, 0, 200, 172, 0, WH, [176, 198, 226], 3000);
    for (let i = 0; i < 26; i++) { const a = -2.5 + (i % 9) * 0.24, y = -128 + Math.floor(i / 9) * 25, th = a + 1.5 + hd * 0.5; if (Math.abs(th) > 1.25) continue; const x = 178 * Math.sin(th) * Math.sqrt(Math.max(0, 1 - (y / 176) ** 2)); c.strokeStyle = 'rgba(58,78,124,.72)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 9, y); c.quadraticCurveTo(x, y + 8, x + 9, y); c.stroke(); }
    const fx = 74 * Math.sin(hd), bl = Math.max(0, 1 - Math.abs((((t * 3 + 0.35) % 1) - 0.5) * 26));
    [-1, 1].forEach((s) => { const th = s * 0.46 + hd * 0.5, x = 178 * Math.sin(th), w = Math.cos(th); felt(`disc${s}`, x, 14, 88 * w, 94, 0, WH, [206, 222, 240], 700); for (let k = 0; k < 30; k++) { const a = (k / 30) * TAU; c.strokeStyle = 'rgba(120,146,188,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 62 * w * Math.cos(a), 14 + 64 * Math.sin(a)); c.lineTo(x + 84 * w * Math.cos(a), 14 + 88 * Math.sin(a)); c.stroke(); } });
    [-1, 1].forEach((s) => { const th = s * 0.44 + hd * 0.52, x = 180 * Math.sin(th), w = Math.cos(th); c.save(); c.translate(x, 6); c.scale(w, 1); felt('eye', 0, 0, 50, 50, 0, YL, YL2, 260); c.fillStyle = '#141a34'; c.beginPath(); c.arc(hd * 7, 0, 28, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(hd * 7 - 9, -11, 9, 0, TAU); c.arc(hd * 7 + 9, 10, 4, 0, TAU); c.fill(); if (bl > 0.02) { c.save(); c.beginPath(); c.rect(-60, -60, 120, 8 + 112 * bl); c.clip(); felt('lid', 0, 0, 53, 53, 0, WH, [190, 208, 232], 260); c.restore(); } c.strokeStyle = '#2a3a68'; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 52, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); c.restore(); });
    felt('beak', fx * 1.32, 62, 18, 30, 0.02, NV, NV2, 120); felt('brow', fx * 1.2, -34, 15, 40, 0, WH, [206, 222, 240], 120); c.restore();
    // kon + daun pada dahan
    [[1010, 900], [1600, 900]].forEach(([x, y], i) => { const a = wave(t, 2, i * 0.3) * 0.12; c.save(); c.translate(x, y); c.rotate(a); for (let k = 0; k < 5; k++) felt(`cone${k}`, 0, 20 + k * 20, 30 - Math.abs(k - 1.6) * 6, 15, 0, [190, 128, 84], [96, 56, 48], 80); for (let k = 0; k < 14; k++) { const b = -0.4 + (k / 13) * 3.94; c.strokeStyle = mix([96, 156, 140], [36, 84, 92], (k % 3) / 2); c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(92 * Math.cos(b) * 0.9, 20 + 60 * Math.sin(b) * 0.7); c.stroke(); } c.restore(); });
    // salji kapas
    const q = mulberry32(50); for (let i = 0; i < 60; i++) { const u = (q() + t * (1 + (i % 2))) % 1, x = q() * W + wave(u, 1, q()) * 46, y = -30 + u * (H + 60), s = 5 + q() * 11; c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); c.strokeStyle = 'rgba(200,218,240,.9)'; c.lineWidth = 1.6; for (let k = 0; k < 6; k++) { const a = k * 1.05 + i; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + s * Math.cos(a + 0.5), y + s * Math.sin(a + 0.5), x + s * 1.35 * Math.cos(a), y + s * 1.35 * Math.sin(a)); c.stroke(); } }
  });
  return <AbsoluteFill style={{background: '#5f8fc4'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
