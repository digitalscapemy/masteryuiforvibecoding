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

/** Dalam gerabak: tempat duduk biru, tingkap besar dengan gurun yang berlalu, langsir berayun. */
const TX = (() => { const r = mulberry32(31); return Array.from({length: 1800}, () => [r() * W, r() * H, 1 + r() * 3, r()]); })();
const ridge = (c: C, off: number, per: number, y: number, amp: number, f: string | CanvasGradient, sd: number) => { const h = (x: number) => { const a = (x / per) * TAU; return 0.5 + 0.22 * Math.sin(a * 2 + sd) + 0.16 * Math.sin(a * 5 + sd * 2.3) + 0.1 * Math.sin(a * 11 + sd * 5) + 0.05 * Math.sin(a * 23 + sd); }; c.fillStyle = f; c.beginPath(); c.moveTo(80, 900); for (let x = 80; x <= 1340; x += 8) c.lineTo(x, y - amp * h(x + off)); c.lineTo(1340, 900); c.fill(); };

export const K124TrainWindow: React.FC = () => {
  const t = useT(), jig = 1.3 * wave(t, 9) + 0.8 * wave(t, 14, 0.3);
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, 0, [0, '#e9dfcf'], [0.7, '#d9ccb9'], [1, '#b8a898']); c.fillRect(0, 0, W, H);
    c.save(); c.beginPath(); c.roundRect(150, 110, 1150, 600, 90); c.clip();
    c.fillStyle = lin(c, 0, 110, 0, 620, [0, '#5fa7c8'], [0.6, '#c5dcd3'], [1, '#fbdca8']); c.fillRect(100, 100, 1260, 640);
    c.fillStyle = rad(c, 980, 330, 420, [0, 'rgba(255,250,224,0.95)'], [0.12, 'rgba(255,244,204,0.7)'], [1, 'rgba(255,236,190,0)']); c.fillRect(100, 100, 1260, 640);
    for (let i = 0; i < 5; i++) { const x = fr(i / 5 + 0.03 - t) * 1700 - 100, y = 190 + (i % 3) * 52, s = 0.7 + (i % 2) * 0.5; c.fillStyle = 'rgba(255,253,244,0.75)'; c.beginPath(); c.ellipse(x, y, 130 * s, 13 * s, 0, 0, TAU); c.ellipse(x + 30 * s, y - 11 * s, 70 * s, 15 * s, 0, 0, TAU); c.fill(); }
    ridge(c, t * 1500, 1500, 560, 230, lin(c, 0, 380, 0, 580, [0, '#9a89a3'], [1, '#e3b99a']), 1.2); ridge(c, t * 2600, 2600, 590, 170, lin(c, 0, 460, 0, 620, [0, '#a06a5f'], [1, '#e0a87a']), 3.1);
    ridge(c, t * 6400, 3200, 640, 110, lin(c, 0, 540, 0, 700, [0, '#f0c184'], [1, '#d99a5c']), 0.4); ridge(c, t * 12000, 3000, 706, 90, lin(c, 0, 620, 0, 720, [0, '#e9ac68'], [1, '#bb7440']), 2.2);
    for (let i = 0; i < 9; i++) { const x = fr(i / 9 + ((i * 7) % 5) * 0.013 - t * 4) * 1800 - 200, s = 0.6 + ((i * 3) % 4) * 0.16; c.fillStyle = '#6b7a45'; for (let k = 0; k < 6; k++) { c.beginPath(); c.ellipse(x + (k - 2.5) * 13 * s, 668 - Math.abs(k - 2.5) * -5 * s, 15 * s, 24 * s, (k - 2.5) * 0.3, 0, TAU); c.fill(); } }
    for (let i = 0; i < 4; i++) { const x = fr(i / 4 - t * 9) * 2000 - 260; c.fillStyle = 'rgba(70,60,70,0.55)'; c.fillRect(x, 100, 13, 640); c.fillRect(x - 60, 170, 130, 7); c.fillStyle = 'rgba(255,244,214,0.13)'; c.fillRect(x - 50, 100, 110, 640); }
    c.strokeStyle = 'rgba(60,52,62,0.65)'; c.lineWidth = 3; for (const y of [150, 186]) { c.beginPath(); for (let x = 90; x <= 1360; x += 20) { const p = fr((x + t * 9 * 2000 + 260) / 500); c.lineTo(x, y + 34 * 4 * p * (1 - p)); } c.stroke(); }
    poly(c, 'rgba(255,255,255,0.13)', [330, 100], [520, 100], [240, 740], [50, 740]); poly(c, 'rgba(255,255,255,0.09)', [560, 100], [610, 100], [330, 740], [280, 740]);
    c.restore();
    c.strokeStyle = '#8c7e76'; c.lineWidth = 20; c.beginPath(); c.roundRect(150, 110, 1150, 600, 90); c.stroke(); c.strokeStyle = '#f7f0e3'; c.lineWidth = 9; c.beginPath(); c.roundRect(138, 98, 1174, 624, 100); c.stroke();
    // langsir kiri dan kanan
    for (const s of [-1, 1]) { const x0 = s < 0 ? 128 : 1322; for (let k = 0; k < 6; k++) { const sw = (12 * wave(t, 2, k * 0.07) + 7 * wave(t, 3, k * 0.1)), xa = x0 - s * k * 26, xb = xa - s * (30 + sw * 0.3); c.fillStyle = k % 2 ? '#2b5a77' : '#397291'; c.beginPath(); c.moveTo(xa, 70); c.lineTo(xb, 70); c.bezierCurveTo(xb + sw * 0.3, 320, xb - s * sw + sw, 520, xb + sw * 1.4, 744); c.lineTo(xa + sw * 1.1, 744); c.bezierCurveTo(xa + sw, 520, xa, 320, xa, 70); c.fill(); } }
    c.fillStyle = '#7a6d68'; c.fillRect(60, 58, 1330, 18); c.fillStyle = '#c9bba8'; c.fillRect(60, 58, 1330, 6);
    // dinding bawah dan rak
    c.fillStyle = '#cfc0ab'; c.fillRect(0, 770, W, 310); c.fillStyle = '#a99886'; c.fillRect(0, 770, W, 8); for (let i = 0; i < 27; i++) { c.save(); c.translate(i * 74 + 10, 800); c.rotate(TAU / 8); c.fillStyle = i % 2 ? '#2f8f83' : '#d5a24c'; c.fillRect(-9, -9, 18, 18); c.restore(); }
    // sapuan cahaya masuk
    for (let i = 0; i < 3; i++) { const u = fr(t * 3 + i / 3), x = 1500 - u * 1900; c.fillStyle = `rgba(255,240,200,${0.24 * Math.sin(Math.PI * u)})`; poly(c, c.fillStyle as string, [x + 200, 770], [x + 480, 770], [x + 260, 1080], [x - 60, 1080]); }
    c.save(); c.translate(0, jig);
    // meja lipat: gelas air dan kurma
    c.fillStyle = 'rgba(70,50,44,0.25)'; c.beginPath(); c.roundRect(470, 876, 560, 40, 18); c.fill(); c.fillStyle = '#f4ecdd'; c.beginPath(); c.roundRect(450, 836, 580, 36, 16); c.fill(); c.fillStyle = '#c5b39b'; c.beginPath(); c.roundRect(450, 860, 580, 14, 7); c.fill(); c.fillStyle = '#8c7e76'; c.fillRect(724, 874, 34, 210);
    { const x = 610, tl = 5 * wave(t, 3) + 3 * wave(t, 7, 0.2); c.fillStyle = 'rgba(225,244,246,0.55)'; poly(c, c.fillStyle as string, [x - 40, 716], [x + 40, 716], [x + 32, 836], [x - 32, 836]); poly(c, 'rgba(110,196,216,0.75)', [x - 37, 756 + tl], [x + 37, 756 - tl], [x + 32, 834], [x - 32, 834]); poly(c, '#d8f4f6', [x - 37, 756 + tl], [x + 37, 756 - tl], [x + 37, 760 - tl], [x - 37, 760 + tl]); poly(c, 'rgba(255,255,255,0.7)', [x - 30, 724], [x - 21, 724], [x - 17, 826], [x - 24, 826]); }
    c.fillStyle = '#d5a24c'; c.beginPath(); c.ellipse(830, 832, 108, 14, 0, 0, TAU); c.fill(); for (const [x, y, a] of [[770, 818, 0.2], [812, 812, -0.3], [856, 816, 0.4], [896, 820, -0.1], [792, 796, 0.5], [838, 792, -0.2], [874, 798, 0.2]]) { c.fillStyle = '#5b2c1d'; c.beginPath(); c.ellipse(x, y, 27, 14, a, 0, TAU); c.fill(); c.fillStyle = 'rgba(232,150,96,0.6)'; c.beginPath(); c.ellipse(x - 6, y - 5, 12, 3.4, a, 0, TAU); c.fill(); }
    // kerusi kanan
    c.fillStyle = 'rgba(50,36,40,0.3)'; c.beginPath(); c.roundRect(1390, 300, 420, 800, 80); c.fill(); c.fillStyle = lin(c, 1420, 0, 1800, 0, [0, '#3f7fa0'], [0.5, '#2c6484'], [1, '#1d4761']); c.beginPath(); c.moveTo(1450, 1090); c.bezierCurveTo(1400, 760, 1410, 470, 1470, 330); c.quadraticCurveTo(1500, 270, 1590, 270); c.quadraticCurveTo(1700, 276, 1730, 350); c.bezierCurveTo(1780, 560, 1800, 800, 1800, 1090); c.fill();
    c.fillStyle = '#f5eddc'; c.beginPath(); c.moveTo(1462, 352); c.quadraticCurveTo(1496, 262, 1592, 262); c.quadraticCurveTo(1706, 268, 1736, 356); c.lineTo(1752, 470); c.quadraticCurveTo(1600, 496, 1444, 470); c.fill(); for (let i = 0; i < 6; i++) { c.save(); c.translate(1486 + i * 46, 440); c.rotate(TAU / 8); c.fillStyle = i % 2 ? '#d5a24c' : '#2f8f83'; c.fillRect(-10, -10, 20, 20); c.restore(); }
    c.strokeStyle = 'rgba(16,44,64,0.4)'; c.lineWidth = 5; for (const k of [0, 1, 2]) { c.beginPath(); c.moveTo(1500 + k * 90, 500); c.bezierCurveTo(1494 + k * 98, 680, 1500 + k * 104, 860, 1508 + k * 108, 1080); c.stroke(); } c.fillStyle = 'rgba(255,255,255,0.12)'; c.beginPath(); c.moveTo(1464, 480); c.bezierCurveTo(1432, 680, 1440, 880, 1470, 1080); c.lineTo(1500, 1080); c.bezierCurveTo(1470, 880, 1468, 680, 1494, 484); c.fill();
    c.fillStyle = '#51474b'; c.beginPath(); c.roundRect(1330, 884, 190, 44, 22); c.fill(); c.fillStyle = '#766a6c'; c.beginPath(); c.roundRect(1336, 888, 176, 14, 7); c.fill(); c.fillStyle = '#51474b'; c.fillRect(1440, 910, 30, 180);
    c.restore();
    for (const [x, y, s, o] of TX) { c.fillStyle = o > 0.5 ? 'rgba(255,255,255,0.09)' : 'rgba(60,40,40,0.07)'; c.fillRect(x, y, s, s); }
    c.fillStyle = lin(c, 1500, 0, W, 0, [0, 'rgba(40,30,44,0)'], [1, 'rgba(40,30,44,0.4)']); c.fillRect(1500, 0, 420, H); c.fillStyle = lin(c, 0, 0, 260, 0, [0, 'rgba(40,30,44,0.32)'], [1, 'rgba(40,30,44,0)']); c.fillRect(0, 0, 260, H);
  }} /></AbsoluteFill>;
};
