import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Papan kedudukan LED titik: baris saling bertukar tempat, pantulan di tasik. Diunjur dengan kamera sendiri. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
/** Kamera perspektif: kedudukan (x,y,z), yaw, pitch (ke bawah +), fokus; pulang [sx, sy, kedalaman]. */
const cam = (cx: number, cy: number, cz: number, yaw: number, pit: number, f = 1100, ox = W / 2, oy = H / 2) => { const a = Math.cos(yaw), b = Math.sin(yaw), e = Math.cos(pit), g = Math.sin(pit); return (x: number, y: number, z: number): [number, number, number] => { const X = x - cx, Y = y - cy, Z = z - cz, u = X * a - Z * b, v = X * b + Z * a, q = v * e - Y * g, w = Y * e + v * g, D = Math.max(0.05, q); return [ox + (u / D) * f, oy - (w / D) * f, q]; }; };
const C = cam(-430, 150, -790, 0.3, 0.02, 1150, W / 2, 575);
const COL = ['#ffd23f', '#3ee08f', '#58c8ff', '#ff6b6b', '#c79bff', '#ff9f45', '#f4f7ff', '#7df0e0'];
const ORD = [[0, 1, 2, 3, 4, 5, 6, 7], [1, 0, 2, 4, 3, 5, 7, 6], [1, 2, 0, 4, 5, 3, 7, 6], [2, 1, 4, 0, 5, 7, 3, 6]];
const SC = [30, 27, 25, 21, 18, 15, 12, 8];

export const P0007DotLeaderboard: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0b1626'}}>
      <Cv d={(c) => {
        const sky = c.createLinearGradient(0, 0, 0, 720); sky.addColorStop(0, '#07101f'); sky.addColorStop(0.7, '#1c3b5a'); sky.addColorStop(1, '#4b6f7c'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
        const r = mulberry32(4); for (let i = 0; i < 120; i++) { const x = r() * W, y = r() * 480, p = r(); c.globalAlpha = 0.35 + 0.35 * Math.sin(TAU * (t * (1 + (i % 2)) + p)); c.fillStyle = '#dcefff'; c.fillRect(x, y, 2.2, 2.2); } c.globalAlpha = 1;
        c.fillStyle = '#0d2431'; for (let i = 0; i < 46; i++) { const x = i * 44 - 20, h = 60 + r() * 90; c.beginPath(); c.ellipse(x, 712, 42, h, 0, 0, TAU); c.fill(); }
        const wg = c.createLinearGradient(0, 700, 0, H); wg.addColorStop(0, '#2b5664'); wg.addColorStop(1, '#06121f'); c.fillStyle = wg; c.fillRect(0, 716, W, H - 716);
        const pos = (k: number) => { const s = Math.floor(t * 4) % 4, e = ss(0.35, 0.8, fr(t * 4)); return lp(ORD[s].indexOf(k), ORD[(s + 1) % 4].indexOf(k), e); };
        const quad = (x0: number, y0: number, x1: number, y1: number, z: number, m: number) => { const f = (a: number, b: number) => C(a, m ? -b - 8 : b, z); const q = [f(x0, y0), f(x1, y0), f(x1, y1), f(x0, y1)]; c.beginPath(); q.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); c.fill(); };
        for (const m of [1, 0]) {
          c.globalAlpha = m ? 0.4 : 1; c.fillStyle = '#1b2c3d'; for (const x of [-210, 190]) quad(x - 16, 0, x + 16, 60, 4, m);
          c.fillStyle = '#2d4357'; quad(-330, 52, 330, 478, 2, m); c.fillStyle = '#05080f'; quad(-314, 66, 314, 464, 0, m);
          c.fillStyle = '#e6c34a'; quad(-314, 440, 314, 446, -0.5, m);
          for (let k = 0; k < 8; k++) { const p = pos(k), y = 412 - p * 46, mv = Math.abs(p - Math.round(p)) > 0.02; const n = SC[Math.round(p)] + (Math.sin(TAU * (t * 2 + k * 0.2)) > 0 ? 1 : 0);
            for (let j = 0; j < 46; j++) for (let q = 0; q < 3; q++) { const X = -296 + j * 12.9, lit = j < 3 ? (q === 1 || j === 1) : j > 4 && j < 5 + n ? true : j > 42; if (m && (j + q) % 2) continue; const v = C(X, m ? -(y + (q - 1) * 11) - 8 : y + (q - 1) * 11, -1), R = (4.3 * 1150) / v[2]; c.fillStyle = lit ? (j > 42 ? (mv ? '#3ee08f' : '#5b6d80') : COL[k]) : '#16202e'; c.globalAlpha = (m ? 0.35 : 1) * (lit ? 0.86 + 0.14 * Math.sin(TAU * (t * 3 - j * 0.03)) : 0.8); c.beginPath(); c.arc(v[0] + (m ? 6 * Math.sin(y * 0.3 + TAU * 2 * t) : 0), v[1], R, 0, TAU); c.fill(); } }
        } c.globalAlpha = 1;
        for (let i = 0; i < 60; i++) { const y = 730 + i * 6 + (i * i) / 30, x = r() * W, w = 60 + r() * 220; c.fillStyle = '#a8d8e4'; c.globalAlpha = 0.1 + 0.08 * Math.sin(TAU * (t + r())); c.fillRect(x + 16 * Math.sin(TAU * (t + r())), y, w, 2 + i * 0.03); } c.globalAlpha = 1;
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <path d="M0 1080V960Q300 890 760 960T1500 1010Q1760 1000 1920 940V1080Z" fill="#07160f" /><path d="M0 1080V985Q300 920 760 985T1500 1032Q1760 1020 1920 965V1080Z" fill="#123a24" /><path d={blades(9, 220, -10, 1930, 1085, 90, t, 9, 4)} fill="#0c2a1a" />
        <rect x={250} y={690} width={5} height={270} fill="#eef5ee" /><path d={flagD(110, 62, t, 2, 10)} transform="translate(255 692)" fill="#ffd23f" />
      </svg>
    </AbsoluteFill>
  );
};
