import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Kanvas: ribuan silang 18 px muncul dalam gelombang serong lalu terbuka semula; kain aida berlubang halus. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const CS = 20, NX = 96, NY = 54, CC = (() => { const o: string[] = []; const ga = (x: number, y: number, a: number, b: number, rx: number, ry: number) => ((x - a) / rx) ** 2 + ((y - b) / ry) ** 2 < 1; for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { let k = y < 12 ? '#bfe0f2' : y < 22 ? '#d3ecf5' : '#fbe3d6'; if (ga(x, y, 20, 12, 7, 7)) k = '#ffd98f'; if (ga(x, y, 50, 9, 9, 3) || ga(x, y, 54, 7, 5, 3) || ga(x, y, 78, 14, 8, 3) || ga(x, y, 75, 12, 4, 3)) k = '#ffffff'; const h1 = 29 - 5 * Math.sin(x / 13) - 3 * Math.sin(x / 6), h2 = 34 + 3 * Math.sin(x / 11 + 2), h3 = 41 - 4 * Math.sin(x / 20 + 0.4); if (y > h1) k = '#b9c9ea'; if (y > h2) k = (x + y) % 7 ? '#9fd6b4' : '#86c7a0'; for (const [tx, ty] of [[8, 36], [14, 38], [30, 37], [84, 35], [90, 37]]) { if (ga(x, y, tx, ty - 5, 3.4, 5)) k = (x + y) % 3 ? '#6fb58c' : '#5aa47a'; if (x === tx && y >= ty && y < ty + 3) k = '#b08a6a'; } if (y > h3) k = Math.floor((x + y * 0.5) / 6) % 2 ? '#b5e3a0' : '#a5d98f'; if (ga(x, y, 62, 43, 19, 4.5)) k = '#d6f2b0'; if (ga(x, y, 30, 48, 9, 2.6)) k = '#f9e6bb'; if (x === 64 && y > 17 && y < 43) k = '#9a8a94'; if (x > 64 && x < 79 - Math.abs(y - 22) * 2.4 && y > 17 && y < 27) k = '#f2818a'; if (y === 43 && x > 62 && x < 67) k = '#5f7a6a'; if (ga(x, y, 52, 43, 1.8, 1.8)) k = '#ffffff'; o.push(k); } return o; })();

export const P0169CrossStitchGreen: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.4);
  return (
    <AbsoluteFill style={{background: '#f6f0e4'}}>
      <Cv d={(c) => {
        c.fillStyle = '#f6efe0'; c.fillRect(0, 0, W, H); c.fillStyle = '#e6dcc6'; for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) c.fillRect(x * CS - 2, y * CS - 2, 4, 4); c.lineCap = 'round';
        for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const q = ((x * 0.6 + (NY - y)) / 112) * 0.3 + (((x * 37 + y * 91) % 17) / 17) * 0.03, a = cl((u - 0.03 - q) / 0.03) * (1 - cl((u - 0.64 - q) / 0.03)); if (a <= 0) continue; const X = x * CS, Y = y * CS, m = 3.5, e = CS - m, a1 = cl(a * 2), a2 = cl(a * 2 - 1), k = CC[y * NX + x]; c.lineWidth = 7; c.strokeStyle = 'rgba(70,60,70,0.16)'; c.beginPath(); c.moveTo(X + m + 1, Y + e + 2); c.lineTo(X + m + (e - m) * a1 + 1, Y + e - (e - m) * a1 + 2); c.stroke(); c.strokeStyle = k; c.beginPath(); c.moveTo(X + m, Y + e); c.lineTo(X + m + (e - m) * a1, Y + e - (e - m) * a1); c.stroke(); if (a2 > 0) { c.strokeStyle = 'rgba(70,60,70,0.14)'; c.beginPath(); c.moveTo(X + m + 1, Y + m + 2); c.lineTo(X + m + (e - m) * a2 + 1, Y + m + (e - m) * a2 + 2); c.stroke(); c.strokeStyle = k; c.beginPath(); c.moveTo(X + m, Y + m); c.lineTo(X + m + (e - m) * a2, Y + m + (e - m) * a2); c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(X + m + 1, Y + m - 1); c.lineTo(X + m + (e - m) * a2, Y + m + (e - m) * a2 - 2); c.stroke(); } }
      }} />
    </AbsoluteFill>
  );
};
