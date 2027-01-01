import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const YR = [2, 0, 2, 8];
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const G = 27, NX = 71, NY = 15;
const UP = ['0001000', '0011100', '0111110', '1101011', '0001000', '0001000', '0001000'], BARS = ['000000011', '000000011', '000011011', '000011011', '011011011', '011011011', '011011011'];
const STR = (() => { const c: number[][] = []; const add = (rows: string[], col: number) => { for (let i = 0; i < rows[0].length; i++) c.push(rows.map((r) => (r[i] === '1' ? col : 0))); for (let i = 0; i < 2; i++) c.push(Array(7).fill(0)); }; YR.forEach((d) => add(BM[d], 1)); c.push(...Array.from({length: 4}, () => Array(7).fill(0))); add(UP, 2); c.push(...Array.from({length: 2}, () => Array(7).fill(0))); add(BARS, 3); c.push(...Array.from({length: 5}, () => Array(7).fill(0))); return c; })();
const L = STR.length, COL = ['', '#ffb22e', '#4dff9a', '#ff5a4a'];
/** Papan LED titik menatal 2028 dan anak panah naik bergilir. */
export const N0728DotTicker: React.FC = () => {
  const t = useT();
  const off = t * L + L - 1, fi = Math.floor(off * 2) / 2;
  const draw = (c: CanvasRenderingContext2D) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#22232b'); g.addColorStop(1, '#0a0a0d'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#050507'; c.fillRect(0, 240, W, 600); c.fillStyle = '#3a3c48'; c.fillRect(0, 226, W, 14); c.fillRect(0, 840, W, 14);
    const S = 35, n0 = 56; for (let i = 0; i < n0; i++) for (let j = 0; j < 15; j++) { const x = i * S + 6, y = 295 + j * S; const ci = ((Math.floor(off) + Math.floor(i / 1 / 1)) % L + L) % L; const jj = Math.floor((j - 0.5) / 2), cc = (Math.floor((Math.floor(off * 2) + i) / 2) % L + L) % L, v = jj >= 0 && jj < 7 && j > 0 ? STR[cc][jj] : 0; const w = 0.9 + 0.1 * Math.sin(TAU * (t * 6 + i * 0.05)); if (v) { c.fillStyle = COL[v]; c.globalAlpha = 0.16; c.beginPath(); c.arc(x, y, 25, 0, TAU); c.fill(); c.globalAlpha = w; c.beginPath(); c.arc(x, y, 13.5, 0, TAU); c.fill(); c.globalAlpha = 0.75; c.fillStyle = '#fff'; c.beginPath(); c.arc(x - 3, y - 4, 5, 0, TAU); c.fill(); c.globalAlpha = 1; } else { c.fillStyle = '#1b1c22'; c.beginPath(); c.arc(x, y, 11, 0, TAU); c.fill(); } }
    for (let i = 0; i < 64; i++) { const k = (i / 64 + t * 2) % 1; c.fillStyle = `rgba(255,178,46,${0.12 + 0.5 * Math.max(0, Math.sin(TAU * (i / 16 - t * 4)))})`; c.fillRect(i * 30 + 6, 872, 18, 7); c.fillRect(i * 30 + 6, 202, 18, 7); }
    const r = c.createLinearGradient(0, 860, 0, H); r.addColorStop(0, 'rgba(255,178,46,0.16)'); r.addColorStop(1, 'rgba(255,178,46,0)'); c.fillStyle = r; c.fillRect(0, 880, W, 200); };
  return (
    <AbsoluteFill style={{background: '#0b0b0e'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
