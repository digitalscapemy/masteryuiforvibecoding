import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Beras mencurah ke dalam guni jut: butir jatuh, membina bukit dan menggelongsor turun. Canvas 2D deterministik. */
const CX = 1240, TOP = 560, RIM = 735, RX = 400, RY = 92;
type G = {a: number; u: number; r: number; s: number; h: number; k: number; b: number};
const mk = (seed: number, n: number): G[] => { const r = mulberry32(seed); return Array.from({length: n}, () => ({a: r() * TAU, u: r(), r: r() * TAU, s: 0.8 + r() * 0.5, h: r(), k: 1 + Math.floor(r() * 2), b: r()})); };
const BASE = mk(3, 5200).map((g) => ({...g, u: Math.sqrt(g.u)})).sort((a, b) => Math.sin(a.a) * a.u - Math.sin(b.a) * b.u), SLIDE = mk(8, 1500), FALL = mk(13, 760), BOUNCE = mk(19, 110), LOOSE = mk(27, 130);
/** Titik atas bukit: q 0 puncak .. 1 bibir guni. */
const surf = (a: number, q: number): [number, number] => { const hh = (RIM - TOP) * (1 - q) ** 1.12 * (1 + 0.12 * Math.sin(3 * a) * q * (1 - q) * 4); return [CX + RX * q * Math.cos(a), RIM + RY * q * Math.sin(a) - hh]; };
const jute = (() => { const r = mulberry32(5); return Array.from({length: 1400}, () => [r(), r(), r()]); })();

export const F017RiceGrainPour: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), ref2 = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const draw = (cv: HTMLCanvasElement | null, f: (c: CanvasRenderingContext2D) => void) => { const c = cv?.getContext('2d'); if (!c) return; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); f(c); };
    const grain = (c: CanvasRenderingContext2D, x: number, y: number, rot: number, s: number, l: number, o = 1) => {
      const L = 11.5 * s, w = 3.9 * s; c.globalAlpha = o; c.save(); c.translate(x, y); c.rotate(rot);
      c.fillStyle = `rgb(${150 * l + 60},${128 * l + 50},${100 * l + 34})`; c.beginPath(); c.ellipse(0.6, 1.4, L, w + 0.7, 0, 0, TAU); c.fill();
      c.fillStyle = `rgb(${Math.min(255, 236 * l + 22)},${Math.min(255, 226 * l + 22)},${Math.min(255, 204 * l + 20)})`; c.beginPath(); c.ellipse(0, 0, L, w, 0, 0, TAU); c.fill();
      c.fillStyle = `rgba(255,255,250,${0.75 * l})`; c.beginPath(); c.ellipse(-L * 0.15, -w * 0.35, L * 0.55, w * 0.28, 0, 0, TAU); c.fill(); c.restore(); };
    draw(ref.current, (c) => {
      for (const g of BASE) { const [x, y] = surf(g.a, g.u), l = Math.max(0.36, 0.72 - 0.36 * Math.cos(g.a - 0.5) * (0.3 + g.u * 0.7) + 0.1 * (g.h - 0.5) - (g.u > 0.93 ? (g.u - 0.93) * 4 : 0)); grain(c, x, y, g.r, g.s, l); }
      for (const g of SLIDE) { const u = (g.k * t + g.u) % 1, q = 0.02 + 0.93 * u ** 1.25, a = g.a + 0.25 * (g.h - 0.5) * u, [x, y] = surf(a, q), l = Math.max(0.45, 0.84 - 0.34 * Math.cos(a - 0.5) * (0.3 + q * 0.7)); grain(c, x, y - 4 - 5 * Math.abs(Math.sin(u * 40 + g.h * 9)) * (1 - u), g.r + u * 7 * (g.h - 0.5) * 2, g.s, l, Math.min(1, u * 12, (1 - u) * 8)); }
    });
    draw(ref2.current, (c) => {
      for (const g of FALL) { const u = (g.k * 6 * t + g.u) % 1, q = u ** 1.55, y = -40 + (TOP + 62) * q, spr = 62 - 30 * q + 26 * q * q; const x = CX - 6 + (g.h - 0.5) * 2 * spr * (0.4 + 0.6 * g.b) + 10 * Math.sin(TAU * (3 * t - u)) * (1 - q); grain(c, x, y, g.r + u * 10 * (g.b - 0.5) + (Math.PI / 2) * 0.6, g.s * 1.05, 0.72 + 0.28 * g.b); }
      for (const g of BOUNCE) { const u = (g.k * 5 * t + g.u) % 1, d = (90 + 190 * g.h) * u, x = CX + d * Math.cos(g.a), y = TOP + 8 + 0.35 * d * Math.sin(g.a) + 0.42 * d - (150 + 160 * g.b) * u * (1 - u) * 2; grain(c, x, y, g.r + u * 12, g.s, 0.95, Math.min(1, (1 - u) * 7, u * 10)); }
      for (const g of LOOSE) { const x = 640 + g.h * 1180, y = 1022 + g.b * 44; c.globalAlpha = 0.3; c.fillStyle = '#2a1608'; c.beginPath(); c.ellipse(x + 3, y + 4, 12, 5, g.r, 0, TAU); c.fill(); grain(c, x, y, g.r, g.s * 1.1, 0.9); }
    });
  }, [t]);
  return (
    <AbsoluteFill style={{background: '#6f4a2b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="f17bg" cx="0.66" cy="0.36" r="0.85"><stop offset="0" stopColor="#b98a59" /><stop offset="0.5" stopColor="#7a5232" /><stop offset="1" stopColor="#2c1a0e" /></radialGradient>
          <linearGradient id="f17tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d5f38" /><stop offset="1" stopColor="#4a2c17" /></linearGradient>
          <radialGradient id="f17sh"><stop offset="0" stopColor="#150a04" stopOpacity="0.8" /><stop offset="1" stopColor="#150a04" stopOpacity="0" /></radialGradient>
          <linearGradient id="f17ry" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9bf" stopOpacity="0.28" /><stop offset="1" stopColor="#ffe9bf" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f17bg)" />
        <path d={`M0 890H${W}V${H}H0Z`} fill="url(#f17tb)" />{[930, 985, 1046].map((y, i) => <path key={y} d={`M0 ${y}C500 ${y - 6 + i * 4} 1300 ${y + 8} ${W} ${y - 2}`} stroke="#35200f" strokeWidth={4} fill="none" opacity={0.6} />)}<path d={`M0 890H${W}`} stroke="#d9a76c" strokeWidth={4} opacity={0.6} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${-100 + i * 260} -20H${60 + i * 260}L${900 + i * 330} 1100H${600 + i * 330}Z`} fill="url(#f17ry)" opacity={0.55 + 0.18 * wave(t, 1, i / 3)} />)}
        <ellipse cx={CX - 40} cy={1010} rx={640} ry={74} fill="url(#f17sh)" />
        <ellipse cx={CX} cy={RIM + 6} rx={RX + 6} ry={RY + 8} fill="#3a2312" />
      </svg>
      <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="f17j"><stop offset="0" stopColor="#dcb27a" /><stop offset="0.35" stopColor="#c69659" /><stop offset="0.75" stopColor="#8d6232" /><stop offset="1" stopColor="#5a3b1b" /></linearGradient>
          <linearGradient id="f17rl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0cd97" /><stop offset="0.5" stopColor="#c39355" /><stop offset="1" stopColor="#7c5328" /></linearGradient>
          <pattern id="f17wv" width={16} height={16} patternUnits="userSpaceOnUse"><path d="M0 4H8M8 12H16" stroke="#f3d6a3" strokeWidth={5} opacity={0.4} /><path d="M4 8V16M12 0V8" stroke="#5e3d1b" strokeWidth={5} opacity={0.35} /></pattern>
          <clipPath id="f17c"><path d={`M${CX - RX - 6} ${RIM}A${RX + 6} ${RY + 6} 0 0 0 ${CX + RX + 6} ${RIM}C${CX + 490} 850 ${CX + 480} 960 ${CX + 440} 1004C${CX + 250} 1040 ${CX - 250} 1040 ${CX - 440} 1004C${CX - 480} 960 ${CX - 490} 850 ${CX - RX - 6} ${RIM}Z`} /></clipPath>
        </defs>
        <g clipPath="url(#f17c)"><rect x={700} y={680} width={1100} height={400} fill="url(#f17j)" /><rect x={700} y={680} width={1100} height={400} fill="url(#f17wv)" />
          {[[-330, 0.7, -40], [-190, 1, -20], [-30, 0.9, 6], [150, 1, 26], [310, 0.8, 46]].map(([x, o, d], i) => <g key={i}><path d={`M${CX + x} ${RIM + 70}C${CX + x + d} 860 ${CX + x - d} 940 ${CX + x + d * 1.5} 1040`} stroke="#4a2e12" strokeWidth={26} fill="none" opacity={0.2 * o} strokeLinecap="round" /><path d={`M${CX + x - 20} ${RIM + 70}C${CX + x + d - 20} 860 ${CX + x - d - 20} 940 ${CX + x + d * 1.5 - 20} 1040`} stroke="#ffe2ae" strokeWidth={14} fill="none" opacity={0.22 * o} strokeLinecap="round" /></g>)}
          {jute.map(([a, b, c], i) => <path key={i} d={`M${720 + a * 1060} ${720 + b * 330}l${c * 9 - 4} ${-5 + c * 4}`} stroke={i % 2 ? '#f6dcae' : '#4d3115'} strokeWidth={1.500} opacity={0.4} />)}</g>
        {/* bibir guni bergulung */}
        <path d={`M${CX - RX - 34} ${RIM - 10}C${CX - RX - 44} ${RIM + 40} ${CX - 230} ${RIM + 118} ${CX} ${RIM + 122}C${CX + 230} ${RIM + 118} ${CX + RX + 44} ${RIM + 40} ${CX + RX + 34} ${RIM - 10}C${CX + RX + 20} ${RIM - 42} ${CX + RX - 6} ${RIM - 40} ${CX + RX - 6} ${RIM - 8}A${RX - 6} ${RY - 4} 0 0 1 ${CX - RX + 6} ${RIM - 8}C${CX - RX + 6} ${RIM - 40} ${CX - RX - 20} ${RIM - 42} ${CX - RX - 34} ${RIM - 10}Z`} fill="url(#f17rl)" /><path d={`M${CX - RX - 34} ${RIM - 10}C${CX - RX - 44} ${RIM + 40} ${CX - 230} ${RIM + 118} ${CX} ${RIM + 122}C${CX + 230} ${RIM + 118} ${CX + RX + 44} ${RIM + 40} ${CX + RX + 34} ${RIM - 10}C${CX + RX + 20} ${RIM - 42} ${CX + RX - 6} ${RIM - 40} ${CX + RX - 6} ${RIM - 8}A${RX - 6} ${RY - 4} 0 0 1 ${CX - RX + 6} ${RIM - 8}C${CX - RX + 6} ${RIM - 40} ${CX - RX - 20} ${RIM - 42} ${CX - RX - 34} ${RIM - 10}Z`} fill="url(#f17wv)" />
        <path d={`M${CX - RX - 26} ${RIM + 12}C${CX - RX - 10} ${RIM + 44} ${CX - 230} ${RIM + 98} ${CX} ${RIM + 102}C${CX + 230} ${RIM + 98} ${CX + RX + 10} ${RIM + 44} ${CX + RX + 26} ${RIM + 12}`} stroke="#6b4520" strokeWidth={6} strokeDasharray="22 14" fill="none" opacity={0.8} />
      </svg>
      <canvas ref={ref2} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
