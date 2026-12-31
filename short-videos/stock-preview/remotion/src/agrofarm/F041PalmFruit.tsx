import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Minyak sawit merah-oren berpusar (marbling per piksel) di belakang tandan sawit yang dipotong rentas dan buah terbelah. */
const BW = 960, BH = 540;
type Fr = {x: number; y: number; r: number; a: number; o: number; c: number};
const BUNCH: Fr[] = (() => { const r = mulberry32(41), o: Fr[] = []; for (let ring = 0; ring < 5; ring++) { const n = 13 + ring * 6, q = 0.5 + ring * 0.125; for (let i = 0; i < n; i++) { const a = ((i + (ring % 2) * 0.5) / n) * TAU + (r() - 0.5) * 0.05; o.push({x: 350 * q * Math.cos(a), y: 400 * q * Math.sin(a), r: 34 + ring * 3 + r() * 5, a, o: ring, c: r()}); } } return o.sort((a, b) => a.o - b.o); })();
const FL = [{x: 330, y: 780, s: 1.5, p: 0, a: -20}, {x: 610, y: 910, s: 1.050, p: 0.35, a: 30}, {x: 170, y: 470, s: 0.86, p: 0.7, a: 70}];

const Cut: React.FC = () => <g><path d="M0 -86C48 -78 70 -30 66 12C62 60 34 84 0 86C-34 84 -62 60 -66 12C-70 -30 -48 -78 0 -86Z" fill="#7a1408" /><path d="M0 -78C42 -70 62 -28 58 12C54 54 30 76 0 78C-30 76 -54 54 -58 12C-62 -28 -42 -70 0 -78Z" fill="url(#f41p)" />{Array.from({length: 30}, (_, i) => <path key={i} d="M0 -44V-68" stroke="#ffd36a" strokeWidth={3} opacity={0.6} transform={`rotate(${i * 12}) scale(0.95 1.08)`} />)}<ellipse cy={4} rx={38} ry={45} fill="#2a120a" /><ellipse cy={4} rx={31} ry={38} fill="#5a3018" /><ellipse cy={4} rx={26} ry={33} fill="url(#f41k)" /><path d="M-10 -14C-16 0 -14 16 -6 24" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9} /><path d="M-40 -46C-30 -62 -16 -68 -4 -70" stroke="#fff0c0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} /></g>;

export const F041PalmFruit: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current?.getContext('2d'); if (!c) return; const im = c.createImageData(BW, BH), D = im.data, T = TAU * t;
    const s1 = Math.sin(T), c1 = Math.cos(T), s2 = Math.sin(2 * T), c2 = Math.cos(2 * T);
    for (let j = 0; j < BH; j++) for (let i = 0; i < BW; i++) {
      const x = i / 270, y = j / 270, dx = x - 1.05, dy = y - 1.0, rr = Math.sqrt(dx * dx + dy * dy), an = 2.6 * Math.exp(-rr * 1.1) + 0.35 * s1, ca = Math.cos(an), sa = Math.sin(an), u = dx * ca - dy * sa, v = dx * sa + dy * ca;
      const q1 = Math.sin(1.9 * u + 1.3 * v + 0.9 * s1) + 0.6 * Math.sin(3.7 * v - 1.6 * u + 1.1 * c1), q2 = Math.sin(2.2 * v - 1.1 * u + 1.2 * c1 + 1.7) + 0.6 * Math.sin(3.3 * u + 1.9 * v + 0.8 * s2);
      const w = 3.1 * u + 1.45 * q1, z = 2.7 * v + 1.45 * q2, f = Math.sin(w + 1.5 * Math.sin(z + 0.8 * s1)) * 0.5 + Math.sin(z * 1.7 - w * 0.8 + 0.9 * c2) * 0.3 + 0.5;
      const band = 0.5 + 0.5 * Math.sin(f * 11 + w), g = Math.max(0, Math.min(1, f)), hl = Math.pow(band, 14) * 0.75, dark = Math.min(1, Math.max(0.16, 0.3 + (i / BW) * 0.62 + g * 0.14));
      let R = 92 + 163 * g, G = 8 + 128 * g * g + 26 * band * g, B = 6 + 22 * g * g; R = R * dark + 255 * hl * 0.5 * dark; G = G * dark + 200 * hl * 0.55 * dark; B = B * dark + 96 * hl * 0.5 * dark;
      const k = (j * BW + i) * 4; D[k] = R; D[k + 1] = G; D[k + 2] = B; D[k + 3] = 255; }
    c.putImageData(im, 0, 0);
  }, [t]);
  const rot = 5 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#2a0604'}}>
      <canvas ref={ref} width={BW} height={BH} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="f41p"><stop offset="0.5" stopColor="#ffb52e" /><stop offset="0.8" stopColor="#ff8a1c" /><stop offset="1" stopColor="#e2560f" /></radialGradient>
          <radialGradient id="f41k" cx="0.4" cy="0.35"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#f3ead8" /><stop offset="1" stopColor="#cbb796" /></radialGradient>
          <radialGradient id="f41f" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffb25a" /><stop offset="0.35" stopColor="#e2481c" /><stop offset="0.75" stopColor="#8f1509" /><stop offset="1" stopColor="#3a0805" /></radialGradient>
          <radialGradient id="f41g" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#ff9348" /><stop offset="0.35" stopColor="#b52a12" /><stop offset="0.7" stopColor="#4a0c0a" /><stop offset="1" stopColor="#1c0504" /></radialGradient>
          <radialGradient id="f41s"><stop offset="0" stopColor="#f8e6bd" /><stop offset="0.6" stopColor="#e6c68c" /><stop offset="1" stopColor="#a87a3e" /></radialGradient>
          <radialGradient id="f41sh"><stop offset="0.55" stopColor="#180302" stopOpacity="0.75" /><stop offset="1" stopColor="#180302" stopOpacity="0" /></radialGradient>
          <linearGradient id="f41v"><stop offset="0" stopColor="#180302" stopOpacity="0.5" /><stop offset="0.5" stopColor="#180302" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f41v)" />
        <g transform={`translate(1380 ${540 + 8 * wave(t, 1, 0.25)})`}><ellipse cx={26} cy={40} rx={500} ry={540} fill="url(#f41sh)" />
          <g transform={`rotate(${rot})`}>
            {/* duri hujung tandan */}
            {Array.from({length: 54}, (_, i) => { const a = (i / 54) * TAU; return <path key={i} d="M-7 0L0 -66L7 0Z" fill={i % 2 ? '#5a3a1c' : '#7d5428'} transform={`translate(${392 * Math.cos(a)} ${448 * Math.sin(a)}) rotate(${(a * 180) / Math.PI + 90 + 9 * Math.sin(i * 3)})`} />; })}
            {[...BUNCH].reverse().map((f, i) => { const cut = f.o < 3, bl = 1 + 0.012 * wave(t, 2, f.c); return <g key={i} transform={`translate(${f.x * bl} ${f.y * bl}) rotate(${(f.a * 180) / Math.PI + 90}) scale(${f.r / 78})`}>{cut ? <g transform="scale(1.080)"><path d="M0 -90C52 -80 76 -30 70 14C66 64 36 90 0 92C-36 90 -66 64 -70 14C-76 -30 -52 -80 0 -90Z" fill="#2a0805" /><Cut /></g> : <g><path d="M0 -104C60 -92 84 -34 78 16C72 70 40 96 0 98C-40 96 -72 70 -78 16C-84 -34 -60 -92 0 -104Z" fill={f.c > 0.42 ? 'url(#f41f)' : 'url(#f41g)'} stroke="#1c0504" strokeWidth={5} transform={`rotate(${-(f.a * 180) / Math.PI - 90})`} /><path d="M-10 -96L0 -112L10 -96Z" fill="#1c0504" /></g>}</g>; })}
            {/* teras tandan */}
            <path d={'M' + Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, k = i % 2 ? 1.080 : 0.94; return `${(168 * k * Math.cos(a)).toFixed(1)} ${(196 * k * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z'} fill="url(#f41s)" stroke="#7d5428" strokeWidth={6} strokeLinejoin="round" />{Array.from({length: 70}, (_, i) => { const a = i * 2.4, q = Math.sqrt(i / 70); return <path key={i} d={`M${140 * q * Math.cos(a)} ${164 * q * Math.sin(a)}l${9 * Math.cos(a)} ${11 * Math.sin(a)}`} stroke={i % 2 ? '#8f6430' : '#fff6dc'} strokeWidth={4.500} strokeLinecap="round" opacity={0.75} />; })}
          </g></g>
        {FL.map((f, i) => { const y = f.y + 16 * wave(t, 1, f.p), x = f.x + 10 * wave(t, 1, f.p + 0.25); return <g key={i}><ellipse cx={x + 16} cy={y + 24} rx={96 * f.s} ry={104 * f.s} fill="url(#f41sh)" />{[0, 0.5].map((q) => { const u = (2 * t + q + f.p) % 1; return <ellipse key={q} cx={x} cy={y} rx={(74 + 70 * u) * f.s} ry={(92 + 70 * u) * f.s} fill="none" stroke="#ffcf6a" strokeWidth={5 * (1 - u)} opacity={0.6 * Math.sin(Math.PI * u)} />; })}<g transform={`translate(${x} ${y}) rotate(${f.a + 9 * wave(t, 1, f.p + 0.1)}) scale(${f.s})`}><Cut /></g></g>; })}
        {/* gelembung minyak */}
        {Array.from({length: 22}, (_, i) => { const u = ((1 + (i % 2)) * t + i * 0.137) % 1, x = (i * 173) % 900 + 20 * Math.sin(TAU * (u + i * 0.1)), y = 1090 - 1100 * u, r = (6 + (i % 5) * 4) * Math.min(1, u * 8, (1 - u) * 8); return <g key={i}><circle cx={x} cy={y} r={r} fill="#ffb12e" opacity={0.5} /><circle cx={x} cy={y} r={r} fill="none" stroke="#ffe08a" strokeWidth={2.500} opacity={0.8} /><circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.26} fill="#fff" opacity={0.9} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
