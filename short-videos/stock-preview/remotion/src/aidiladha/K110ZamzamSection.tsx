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

/** Keratan rentas telaga: air memancut dari rekahan batu ke takungan, baldi turun naik. */
const LAYERS: [number, string, string][] = [[300, '#e2b877', '#c79a58'], [392, '#cf9560', '#b57a48'], [520, '#b0714c', '#965a3b'], [650, '#8d5644', '#744236'], [800, '#6b4240', '#553234'], [940, '#4d3138', '#3c252d']];
const PEB = (() => { const r = mulberry32(12); return Array.from({length: 240}, () => { const y = 330 + r() * 740; return {x: r() * W, y, s: 4 + r() * 15, a: r() * 3, k: r()}; }); })();
const edge = (y: number, x: number, i: number) => y + 14 * Math.sin(x / 190 + i * 2.1) + 7 * Math.sin(x / 71 + i);
const SPR = [[[40, 610], [190, 640], [330, 700], [470, 748], [610, 800]], [[250, 1010], [340, 950], [470, 910], [600, 880]], [[1560, 560], [1430, 610], [1330, 690], [1190, 740], [1050, 800]], [[1500, 960], [1360, 930], [1210, 900], [1060, 878]]];
const trace = (c: C, p: number[][]) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[p.length - 1][0], p[p.length - 1][1]); };

export const K110ZamzamSection: React.FC = () => {
  const t = useT(), X = 830, lvl = 842 + 10 * wave(t, 1);
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 310, [0, '#8fd0dc'], [1, '#f8edcf']); c.fillRect(0, 0, W, 330);
    c.fillStyle = '#fff4cf'; c.beginPath(); c.arc(250, 120, 48, 0, TAU); c.fill(); c.fillStyle = rad(c, 250, 120, 190, [0, 'rgba(255,240,190,0.7)'], [1, 'rgba(255,240,190,0)']); c.fillRect(0, 0, 460, 330);
    poly(c, '#d9b38f', [0, 306], [0, 216], [120, 160], [240, 210], [390, 130], [560, 230], [700, 306]); poly(c, '#c39878', [0, 306], [0, 262], [160, 226], [330, 250], [470, 214], [640, 306]); poly(c, '#dcb893', [1080, 306], [1250, 226], [1390, 256], [1580, 160], [1740, 224], [1920, 180], [1920, 306]);
    LAYERS.forEach(([y, a, b], i) => { c.fillStyle = a; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 24) c.lineTo(x, i ? edge(y, x, i) : 302); c.lineTo(W, H); c.fill(); c.strokeStyle = b; c.lineWidth = 7; c.beginPath(); for (let x = 0; x <= W; x += 24) c.lineTo(x, (i ? edge(y, x, i) : 302) + 4); c.stroke(); c.globalAlpha = 0.35; c.lineWidth = 2.5; c.setLineDash([60, 34, 18, 40]); c.beginPath(); for (let x = 0; x <= W; x += 24) c.lineTo(x, edge(y, x, i) + 46); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; });
    for (const p of PEB) { const L = LAYERS.filter((l) => l[0] < p.y).pop()!; c.fillStyle = p.k > 0.5 ? L[2] : 'rgba(255,232,196,0.16)'; c.beginPath(); c.ellipse(p.x, p.y, p.s, p.s * 0.62, p.a, 0, TAU); c.fill(); }
    // rekahan dan air mengalir
    c.lineCap = 'round'; c.lineJoin = 'round';
    SPR.forEach((p, i) => { trace(c, p); c.strokeStyle = '#2f1f2a'; c.lineWidth = 42; c.stroke(); c.strokeStyle = '#1f83a8'; c.lineWidth = 30; c.stroke(); c.strokeStyle = '#45b7cf'; c.lineWidth = 18; c.stroke(); c.setLineDash([34, 46]); c.lineDashOffset = -80 * (6 * t + i * 0.3); c.strokeStyle = '#c6f3f2'; c.lineWidth = 6; c.stroke(); c.setLineDash([12, 68]); c.lineDashOffset = -80 * (8 * t + i * 0.6); c.lineWidth = 4; c.strokeStyle = '#fff'; c.translate(0, 8); c.stroke(); c.translate(0, -8); c.setLineDash([]); });
    // gua takungan
    const cave = () => { c.beginPath(); c.moveTo(560, 850); c.bezierCurveTo(560, 750, 700, 726, X - 86, 730); c.lineTo(X + 86, 730); c.bezierCurveTo(980, 726, 1110, 760, 1106, 860); c.bezierCurveTo(1090, 1000, 960, 1016, 820, 1010); c.bezierCurveTo(680, 1016, 566, 980, 560, 850); };
    cave(); c.fillStyle = '#2b1a26'; c.fill(); c.strokeStyle = '#8a5a4d'; c.lineWidth = 12; c.stroke();
    // lubang telaga
    c.fillStyle = '#33202a'; c.fillRect(X - 86, 290, 172, 470);
    c.save(); cave(); c.clip();
    c.fillStyle = lin(c, 0, lvl, 0, 1010, [0, '#66d2de'], [0.4, '#2597ba'], [1, '#12557f']); c.beginPath(); c.moveTo(540, H); for (let x = 540; x <= 1130; x += 10) c.lineTo(x, lvl + 7 * wave(t, 3, x / 210) + 4 * wave(t, 5, -x / 120)); c.lineTo(1130, H); c.fill();
    c.strokeStyle = '#e6fbf7'; c.lineWidth = 5; c.beginPath(); for (let x = 540; x <= 1130; x += 10) c.lineTo(x, lvl + 7 * wave(t, 3, x / 210) + 4 * wave(t, 5, -x / 120)); c.stroke();
    for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(200,248,250,${0.12 + 0.08 * wave(t, 2, i / 9)})`; const x = 600 + i * 58 + 24 * wave(t, 1, i * 0.2); poly(c, c.fillStyle as string, [x, lvl], [x + 34, lvl], [x - 10, 1010], [x - 80, 1010]); }
    const r = mulberry32(6); for (let i = 0; i < 60; i++) { const u = fr(r() + (1 + Math.floor(r() * 3)) * t), x = 600 + r() * 460 + 12 * wave(t, 3, r()), y = 1000 - u * (1000 - lvl), s = (3 + r() * 9) * Math.sin(Math.PI * Math.min(1, u * 1.05)); if (s <= 0) continue; c.strokeStyle = 'rgba(230,252,255,0.85)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, s, 0, TAU); c.stroke(); c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.arc(x - s * 0.3, y - s * 0.3, s * 0.25, 0, TAU); c.fill(); }
    c.restore();
    // dinding batu telaga
    for (let y = 0; y < 11; y++) for (const s of [-1, 1]) { const yy = 306 + y * 40, o = y % 2 ? 10 : 0; c.fillStyle = ['#d8c3a4', '#c5ab8a', '#b79a7c'][(y + (s > 0 ? 1 : 0)) % 3]; c.beginPath(); c.roundRect(s < 0 ? X - 122 - o : X + 78, yy, 44 + o, 36, 9); c.fill(); c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(s < 0 ? X - 116 - o : X + 84, yy + 5, 26, 5); }
    // tali, baldi
    const by = 470 + 330 * (0.5 - 0.5 * Math.cos(TAU * t)), sw = 5 * wave(t, 2) * (by - 200) / 600;
    c.strokeStyle = '#f0dcae'; c.lineWidth = 6; c.beginPath(); c.moveTo(X + 24, 176); c.quadraticCurveTo(X + 24, (176 + by) / 2, X + sw, by); c.stroke(); c.beginPath(); c.moveTo(X - 24, 176); c.lineTo(X - 70, 270); c.stroke();
    c.save(); c.translate(X + sw, by); c.strokeStyle = '#5b4634'; c.lineWidth = 6; c.beginPath(); c.arc(0, 26, 30, Math.PI, 0); c.stroke(); poly(c, '#b9713c', [-37, 24], [37, 24], [28, 92], [-28, 92]); poly(c, '#db9556', [-37, 24], [-14, 24], [-12, 92], [-28, 92]); c.fillStyle = '#5b4634'; c.fillRect(-36, 38, 72, 7); c.fillRect(-31, 74, 62, 7); if (by > 640) { c.fillStyle = `rgba(110,214,226,${Math.min(1, (by - 640) / 60)})`; } else c.fillStyle = '#6ed6e2'; c.beginPath(); c.ellipse(0, 24, 36, 8, 0, 0, TAU); c.fill(); c.restore();
    // rangka atas tanah
    c.fillStyle = '#efe1c5'; c.beginPath(); c.roundRect(X - 150, 262, 300, 48, 10); c.fill(); c.fillStyle = '#cdb893'; c.fillRect(X - 150, 294, 300, 14); for (let i = 0; i < 7; i++) { c.fillStyle = '#d9c6a2'; c.fillRect(X - 132 + i * 40, 268, 3, 26); }
    for (const s of [-1, 1]) { c.fillStyle = '#8b5a3a'; c.fillRect(X + s * 112 - 9, 118, 18, 148); c.fillStyle = '#b98055'; c.fillRect(X + s * 112 - 9, 118, 6, 148); }
    c.fillStyle = '#8b5a3a'; c.fillRect(X - 128, 162, 256, 14); poly(c, '#2f8a80', [X - 160, 124], [X, 36], [X + 160, 124]); poly(c, '#4bb0a1', [X - 160, 124], [X, 36], [X - 30, 124]); c.fillStyle = '#f1c35b'; c.beginPath(); c.arc(X, 32, 11, 0, TAU); c.fill();
    c.save(); c.translate(X, 172); c.rotate(TAU * (0.5 - 0.5 * Math.cos(TAU * t)) * 2); c.fillStyle = '#5b4634'; c.beginPath(); c.arc(0, 0, 30, 0, TAU); c.fill(); c.fillStyle = '#d7a05e'; c.beginPath(); c.arc(0, 0, 22, 0, TAU); c.fill(); c.strokeStyle = '#5b4634'; c.lineWidth = 5; for (let i = 0; i < 4; i++) { c.rotate(TAU / 8); c.beginPath(); c.moveTo(-22, 0); c.lineTo(22, 0); c.stroke(); } c.restore();
    // pokok kecil di permukaan dengan akar
    for (const [x, s, p] of [[1290, 1, 0.2], [430, 0.8, 0.6]]) { c.save(); c.translate(x, 304); c.scale(s, s); c.strokeStyle = '#f2ddb6'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo((i - 2) * 16, 46, (i - 2) * 46, 78 + (i % 2) * 34); c.stroke(); } c.fillStyle = '#7f5537'; c.beginPath(); c.moveTo(-8, 0); c.quadraticCurveTo(-3, -70, 4, -124); c.lineTo(12, -124); c.quadraticCurveTo(8, -60, 9, 0); c.fill(); c.translate(8, -124); for (let i = 0; i < 9; i++) { c.save(); c.rotate(-2.9 + i * 0.66 + 0.06 * wave(t, 2, p + i * 0.08)); c.fillStyle = i % 2 ? '#3f8a55' : '#5ca862'; c.beginPath(); c.moveTo(0, -3); c.quadraticCurveTo(42, -28, 84, 10); c.quadraticCurveTo(40, -6, 0, 5); c.fill(); c.restore(); } c.restore(); }
  }} /></AbsoluteFill>;
};
