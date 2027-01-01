import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Tukul besar menghentak kepala besi membara di atas andas empat kali; percikan kanvas, bara dan asap relau. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kepala kayu besi (muka menghala kanan), hosel di (0,0) ke atas. */
const IRON = 'M-9 -60L9 -60L10 -6C14 8 30 10 52 2C86 -12 118 -26 134 -22C146 -18 148 10 142 34C136 54 120 62 96 62L10 60C-10 60 -18 48 -16 30Z';

export const P0147IronForge: React.FC = () => {
  const t = useT();
  const f = fr(t * 4 + 0.27), dn = f < 0.18 ? (f / 0.18) ** 2 : 1 - ss(0.26, 0.86, f), hit = pulse(f, 0.19, 0.05), gl = 0.72 + 0.16 * hit + 0.08 * wave(t, 3);
  return (
    <AbsoluteFill style={{background: '#0c0705'}}>
      <Cv d={(c) => {
        const g = c.createRadialGradient(1000, 640, 60, 1000, 620, 1150); g.addColorStop(0, `rgba(150,62,20,${0.85 + 0.15 * hit})`); g.addColorStop(0.4, '#3a1810'); g.addColorStop(1, '#0a0504'); c.fillStyle = '#0a0504'; c.fillRect(0, 0, W, H); c.fillStyle = g; c.fillRect(0, 0, W, H);
        for (let j = 0; j < 9; j++) for (let i = 0; i < 13; i++) { const x = i * 160 - (j % 2) * 80, y = j * 84; c.fillStyle = `rgba(${70 + ((i * 7 + j * 5) % 4) * 9},${34 + ((i + j) % 3) * 5},24,0.5)`; c.fillRect(x + 4, y + 4, 150, 74); }
        const fx = 1620, fy = 470; c.fillStyle = '#1c0e0a'; c.beginPath(); c.moveTo(1360, 860); c.lineTo(1360, 420); c.quadraticCurveTo(1620, 130, 1880, 420); c.lineTo(1880, 860); c.fill(); c.fillStyle = '#4a2418'; c.beginPath(); c.moveTo(1420, 760); c.lineTo(1420, 470); c.quadraticCurveTo(fx, 250, 1820, 470); c.lineTo(1820, 760); c.fill(); c.save(); c.beginPath(); c.moveTo(1450, 740); c.lineTo(1450, 490); c.quadraticCurveTo(fx, 300, 1790, 490); c.lineTo(1790, 740); c.clip(); const q = c.createLinearGradient(0, 420, 0, 740); q.addColorStop(0, '#5a1408'); q.addColorStop(1, '#ff8a1f'); c.fillStyle = q; c.fillRect(1440, 300, 360, 450);
        for (let l = 0; l < 3; l++) { c.fillStyle = ['rgba(255,90,20,0.8)', 'rgba(255,160,40,0.85)', 'rgba(255,236,150,0.9)'][l]; c.beginPath(); c.moveTo(1440, 750); for (let i = 0; i <= 24; i++) { const x = 1440 + i * 15, h = (200 - l * 56) * (0.55 + 0.25 * Math.sin(i * 1.3 + l + TAU * 5 * t) + 0.22 * Math.sin(i * 2.7 - TAU * 7 * t + l * 2)); c.lineTo(x, 750 - Math.max(10, h)); } c.lineTo(1800, 750); c.fill(); } for (let i = 0; i < 26; i++) { const r = mulberry32(i); c.fillStyle = `rgba(${200 + r() * 55},${70 + r() * 60 + 30 * Math.sin(TAU * (t * 2 + r()))},20,1)`; c.beginPath(); c.ellipse(1450 + r() * 340, 726 + r() * 22, 22, 14, 0, 0, TAU); c.fill(); } c.restore(); void fy;
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="a" c={['#aab4ba', '#5f6a70', '#22292d']} /><LG id="h" c={['#8f9aa0', '#4a5459', '#1c2225']} /><LG id="w" c={['#c98a4c', '#7a4a22']} /><RG id="i" cx={0.45} cy={0.45} r={0.8} c={['#fffbe0', '#ffd24a', '#ff7a1f', '#c9301a']} /><RG id="gw" c={['#ffb03acc', '#ff7a1f55', '#ff6a1f00']} /><LG id="st" c={['#6b4a30', '#2c1a0e']} /></defs>
        <path d="M0 980H1920V1080H0Z" fill="#140a07" /><path d="M640 840H1180L1230 1060H590Z" fill="url(#st)" />{[690, 790, 900, 1010, 1110].map((x) => <path key={x} d={`M${x} 842L${x + (x - 910) * 0.14} 1058`} stroke="#1c0f07" strokeWidth={6} />)}<path d="M620 870H1200V894H612ZM602 990H1218V1014H596Z" fill="#4a5459" />
        <path d="M560 640H1240Q1250 690 1180 712H1030Q1000 740 1030 800H1110V846H710V800H790Q820 740 780 712H700Q600 700 380 648Q460 636 560 640Z" fill="url(#a)" /><path d="M560 640H1240L1236 656H580Q480 654 380 648Q460 636 560 640Z" fill="#dfe6ea" /><path d="M700 642H1180V652H700Z" fill="#ffb04a" opacity={gl * 0.9} /><path d="M800 720Q1000 730 1020 716Q990 760 1020 800H800Q830 750 800 720Z" fill="#ff8a2e" opacity={0.15 + 0.15 * hit} />
        <ellipse cx={960} cy={610} rx={430} ry={210} fill="url(#gw)" opacity={gl} /><g transform={`translate(0 ${4 * hit})`}><g transform="translate(1000 640) rotate(-84) scale(1.5)"><path d={IRON} fill="url(#i)" stroke="#ffe08a" strokeWidth={3} />{A(6, (k) => <path key={k} d={`M36 ${14 + k * 7}H${112 - k * 2}`} stroke="#ff9a2e" strokeWidth={3} opacity={0.8} />)}<path d="M-9 -300H9V-56H-9Z" fill="#7a2c14" /><path d="M-9 -130H9V-56H-9Z" fill="#ff7a1f" /></g><path d="M520 590L760 606L756 626L516 622Z" fill="url(#h)" /><path d="M520 638L740 634L746 618L516 616Z" fill="url(#h)" /></g>
        <g transform={`rotate(${-46 * (1 - dn)} 330 640)`}><path d="M300 430L1010 452V486L300 470Z" fill="url(#w)" /><path d="M300 430L1010 452V462L300 442Z" fill="#e9b47a" /><path d="M900 350H1080V560H900Z" fill="url(#h)" /><path d="M886 340H1094V376H886ZM886 530H1094V566H886Z" fill="url(#a)" /><path d="M886 548H1094V566H886Z" fill="#ffb04a" opacity={0.25 + 0.6 * dn} /></g>
      </svg>
      <Cv d={(c) => {
        c.lineCap = 'round'; for (let i = 0; i < 190; i++) { const r = mulberry32(i + 7), T = fr(f - 0.19) * (1.1 + r() * 0.5), a = -Math.PI / 2 + (r() - 0.5) * 2.7, v = 380 + r() * 950, X = 980 + (r() - 0.5) * 190; if (T > 1) continue; const d = (1 - Math.exp(-2.2 * T)) / 2.2 * 2.2, x = X + Math.cos(a) * v * d, y = 590 + Math.sin(a) * v * d * 0.8 + 640 * T * T; if (y > 1040) continue; const x2 = X + Math.cos(a) * v * Math.max(0, d - 0.05), y2 = 590 + Math.sin(a) * v * Math.max(0, d - 0.05) * 0.8 + 640 * (T - 0.035) ** 2; c.strokeStyle = T < 0.25 ? '#fffbe0' : T < 0.55 ? '#ffc24a' : '#ff6a1f'; c.globalAlpha = (1 - T) * 0.95; c.lineWidth = (2 + r() * 4) * (1 - T * 0.6); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x, y); c.stroke(); } c.globalAlpha = 1; for (let i = 0; i < 46; i++) { const r = mulberry32(i + 400), u = fr(r() + t * (1 + (i % 2))); c.fillStyle = `rgba(255,${120 + r() * 90},50,${0.8 * Math.sin(Math.PI * u)})`; c.beginPath(); c.arc(r() * W + 60 * Math.sin(TAU * (t + r())), 1000 - u * 950, 1.5 + r() * 3, 0, TAU); c.fill(); }
      }} />
    </AbsoluteFill>
  );
};
