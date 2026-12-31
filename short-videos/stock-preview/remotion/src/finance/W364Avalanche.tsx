import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Cat pisau palet (canvas): awan runtuhan salji bergulung menuruni gunung ke arah pekan kecil bercahaya. */
type S = {x: number; y: number; w: number; h: number; a: number; c: string};
const r = mulberry32(364), pick = (a: string[]) => a[Math.floor(r() * a.length)];
const ridge = (x: number) => 230 + Math.abs(x - 1220) * 0.52 + 42 * Math.sin(x / 90) + 26 * Math.sin(x / 37 + 1);
const back: S[] = [], mt: S[] = [], fg: S[] = [];
for (let i = 0; i < 620; i++) back.push({x: r() * W, y: r() * 760, w: 60 + r() * 170, h: 14 + r() * 30, a: -0.25 + r() * 0.4, c: pick(['#5d86b5', '#7ba3cb', '#93b8d8', '#4a719f', '#a9c8e0', '#d9b8b4'])});
for (let i = 0; i < 2600; i++) { const x = -60 + r() * (W + 120), y0 = ridge(x), y = y0 + r() ** 0.9 * (980 - y0); const s = x > 1220 ? 1 : -1, li = s < 0 ? 0.34 : 0.1, n = r(); mt.push({x, y, w: 30 + r() * 90, h: 8 + r() * 20, a: s * (0.6 + r() * 0.4), c: n < li ? pick(['#d5e6f4', '#c0d8ec', '#e4d4d2']) : n < 0.8 ? pick(['#6d95c2', '#557fb0', '#86abd2', '#44699a']) : pick(['#2b446d', '#385683', '#223757'])}); }
for (let i = 0; i < 420; i++) fg.push({x: r() * W, y: 930 + r() * 160, w: 80 + r() * 190, h: 12 + r() * 26, a: -0.1 + r() * 0.2, c: pick(['#dcebf7', '#b7d2ea', '#ffffff', '#8fb2d6', '#a7c4e2'])});
const CL = Array.from({length: 340}, () => ({p: r(), u: r(), s: 0.6 + r() * 0.8, j: r(), k: 1 + Math.floor(r() * 2), c: pick(['#ffffff', '#f3f9fe', '#dbe9f6', '#c3d9ee', '#a9c6e3', '#f8e9e2'])}));
const knife = (c: CanvasRenderingContext2D, s: S, al = 1) => { c.save(); c.translate(s.x, s.y); c.rotate(s.a); c.globalAlpha = al; c.fillStyle = s.c; c.beginPath(); c.moveTo(-s.w / 2, -s.h * 0.3); c.lineTo(s.w * 0.42, -s.h / 2); c.lineTo(s.w / 2, s.h * 0.25); c.lineTo(-s.w * 0.4, s.h / 2); c.closePath(); c.fill(); c.globalAlpha = al * 0.55; c.strokeStyle = '#fff'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-s.w / 2, -s.h * 0.3); c.lineTo(s.w * 0.42, -s.h / 2); c.stroke(); c.globalAlpha = al * 0.22; c.strokeStyle = '#12305a'; c.beginPath(); c.moveTo(s.w / 2, s.h * 0.25); c.lineTo(-s.w * 0.4, s.h / 2); c.stroke(); c.restore(); };
let BG: HTMLCanvasElement | null = null;
const bg = () => { if (BG) return BG; const e = document.createElement('canvas'); e.width = W * 2; e.height = H * 2; const c = e.getContext('2d')!; c.scale(2, 2); c.fillStyle = '#7ba3cb'; c.fillRect(0, 0, W, H); back.forEach((s) => knife(c, s)); c.save(); c.beginPath(); c.moveTo(-60, 1100); for (let x = -60; x <= W + 60; x += 12) c.lineTo(x, ridge(x)); c.lineTo(W + 60, 1100); c.closePath(); c.clip(); c.fillStyle = '#5a82b2'; c.fillRect(-60, 0, W + 120, 1100); mt.forEach((s) => knife(c, s)); c.restore(); BG = e; return e; };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.drawImage(bg(), 0, 0, W, H);
  // laluan runtuhan: dari cenuram (1190,360) ke lembah kiri bawah (760,900)
  const parts = CL.map((d) => { const q = (t * d.k + d.p) % 1, e = q ** 1.35, sp = 50 + e * 330, x = 1200 - e * 330 + (d.u - 0.5) * 2 * sp, y = 350 + e * 530 + Math.sin(TAU * (q * 3 + d.j)) * 18 - (1 - Math.abs(d.u - 0.5) * 2) * e * 90, R = (22 + e * 92) * d.s; return {x, y, R, q, d}; }).sort((a, b) => a.y - b.y);
  parts.forEach(({x, y, R, q, d}) => { const al = Math.min(1, q * 7, (1 - q) * 5) * 0.95, rot = d.j * TAU + q * 2.4; for (let k = 0; k < 4; k++) { const a = rot + k * 1.7; knife(c, {x: x + Math.cos(a) * R * 0.42, y: y + Math.sin(a) * R * 0.34, w: R * 1.25, h: R * 0.62, a: a * 0.5, c: k === 0 ? '#8fb2d6' : d.c}, al); } });
  // bongkah salji melantun
  for (let i = 0; i < 46; i++) { const q = (t * 2 + i * 0.381) % 1, e = q ** 1.2, u = ((i * 0.618) % 1) - 0.5; knife(c, {x: 1180 - e * 380 + u * (120 + e * 760), y: 380 + e * 540 - Math.abs(Math.sin(q * 11 + i)) * 60, w: 14 + (i % 5) * 6, h: 11 + (i % 4) * 4, a: q * 9 + i, c: i % 3 ? '#ffffff' : '#c3d9ee'}, Math.min(1, q * 8, (1 - q) * 6)); }
  fg.forEach((s) => knife(c, s));
};
export const W364Avalanche: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), S2 = 2;
  useLayoutEffect(() => { const c = ref.current?.getContext('2d', {willReadFrequently: true}); if (c) { c.setTransform(S2, 0, 0, S2, 0, 0); draw(c, t); } }, [t]);
  return <AbsoluteFill style={{background: '#7ba3cb'}}><canvas ref={ref} width={W * S2} height={H * S2} style={{width: W, height: H, position: 'absolute'}} />
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}><defs><radialGradient id="g364"><stop offset="0" stopColor="#ffd98a" stopOpacity=".8" /><stop offset="1" stopColor="#ffb85a" stopOpacity="0" /></radialGradient></defs>
      {[[330, 960, 1, '#8f3f3a'], [450, 976, 1.2, '#5e4634'], [590, 962, 0.9, '#a3603a'], [700, 984, 1.15, '#6f3340'], [230, 990, 1.1, '#4d5a72'], [840, 968, 0.9, '#7c4a34']].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-26} r={80} fill="url(#g364)" opacity={0.6 + 0.1 * Math.sin(TAU * (t * 3 + i * 0.3))} /><path d="M-42 0V-46L0 -80L42 -46V0Z" fill={c as string} /><path d="M0 -80L42 -46V0H8Z" fill="#1d2b45" opacity={0.3} /><path d="M-54 -40L0 -88L54 -40L44 -34L0 -72L-44 -34Z" fill="#fff" /><rect x={-26} y={-36} width={18} height={18} fill="#ffe09a" /><rect x={6} y={-36} width={18} height={18} fill="#ffd070" /></g>)}
      <g transform="translate(520 940)"><path d="M-18 40V-60L0 -130L18 -60V40Z" fill="#e8eef6" /><path d="M-24 -56L0 -140L24 -56Z" fill="#46658f" /><circle cy={-30} r={7} fill="#ffd070" /></g>
      {[120, 960, 1080, 1700, 1810].map((x, i) => <path key={x} transform={`translate(${x} ${1010 + (i % 2) * 20}) scale(${1 + (i % 3) * 0.25})`} d="M0 -150L34 -84H18L46 -30H24L54 20H-54L-24 -30H-46L-18 -84H-34Z" fill="#24406a" />)}{[120, 960, 1080, 1700, 1810].map((x, i) => <path key={x} transform={`translate(${x} ${1010 + (i % 2) * 20}) scale(${1 + (i % 3) * 0.25})`} d="M0 -150L20 -108L-6 -96L-24 -104ZM-20 -78L18 -84L30 -58L-14 -48L-34 -54ZM-26 -24L24 -30L38 -8L-16 2L-44 -2Z" fill="#fff" opacity={0.9} />)}</svg></AbsoluteFill>;
};
