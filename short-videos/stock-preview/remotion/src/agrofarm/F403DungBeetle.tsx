import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro: kumbang tahi menolak bola menaiki tanah savana, bola berputar tepat ikut jarak. */
const R = 232, C = TAU * R, GY = 860;
const r = mulberry32(403);
const peb = Array.from({length: 34}, (_, i) => ({x: ((i + r()) * C) / 34, y: 12 + r() * r() * 190, s: 5 + r() * 18, c: ['#c4552a', '#7a2c23', '#f0a04b', '#94391f'][Math.floor(r() * 4)]}));
const tuft = Array.from({length: 7}, (_, i) => ({x: ((i + r() * 0.8) * C) / 7, y: 6 + r() * 170, s: 0.7 + r() * 0.8}));
const straw = Array.from({length: 64}, () => ({a: r() * TAU, d: Math.sqrt(r()) * R * 0.9, l: 20 + r() * 40, q: r() * 180, c: ['#e8b25c', '#3f2518', '#b9793a', '#54321f'][Math.floor(r() * 4)]}));
const lump = Array.from({length: 22}, () => ({a: r() * TAU, d: Math.sqrt(r()) * R * 0.8, s: 16 + r() * 36, k: r() > 0.5}));
const edge = Array.from({length: 40}, (_, i) => R + 5 * Math.sin(i * 2.1) + 4 * Math.sin(i * 5.3));
const BALL = edge.map((e, i) => `${i ? 'L' : 'M'}${(Math.cos((i / 40) * TAU) * e).toFixed(1)} ${(Math.sin((i / 40) * TAU) * e).toFixed(1)}`).join('') + 'Z';

const Acacia: React.FC<{x: number; y: number; s: number; c: string; c2: string}> = ({x, y, s, c, c2}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-9 0C-4 -60 -10 -90 -60 -140L-52 -146C-14 -116 -2 -104 2 -84C12 -116 40 -130 78 -150L84 -142C40 -120 16 -92 12 0Z" fill={c} />
    <path d="M-170 -140C-160 -176 -70 -190 -20 -176C10 -200 130 -196 170 -150C120 -138 40 -146 10 -140C-50 -132 -120 -128 -170 -140Z" fill={c} /><path d="M-150 -148C-130 -172 -70 -182 -24 -170C10 -190 100 -186 140 -160C70 -164 -60 -160 -150 -148Z" fill={c2} />
  </g>
);

export const F403DungBeetle: React.FC = () => {
  const t = useT(), off = t * 2 * C, bx = 860, by = GY - R + 6;
  const leg = (hx: number, hy: number, kx: number, ky: number, fx: number, fy: number, w: number, c: string, sp: number) => <g><path d={`M${hx} ${hy}L${kx} ${ky}L${fx} ${fy}`} stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" fill="none" />{[0.3, 0.55, 0.8].map((q) => { const x = kx + (fx - kx) * q, y = ky + (fy - ky) * q; return <path key={q} d={`M${x} ${y}l${sp} ${w * 0.5}`} stroke={c} strokeWidth={6} strokeLinecap="round" />; })}</g>;
  const st = (p: number) => { const q = (((t * 12 + p) % 1) + 1) % 1; return q < 0.6 ? {x: 0.5 - q / 0.6, l: 0} : {x: -0.5 + (q - 0.6) / 0.4, l: Math.sin((Math.PI * (q - 0.6)) / 0.4)}; };
  const f1 = st(0), f2 = st(0.5), h1 = wave(t, 12), h2 = wave(t, 12, 0.5), bob = wave(t, 24) * 5;
  const beetle = (far: boolean) => {
    const c = far ? '#0f1d24' : '#16323c', h = far ? h2 : h1, f = far ? f2 : f1, f3 = far ? f1 : f2, dx = far ? 26 : 0, w = far ? 19 : 24;
    return <g>
      {leg(-90 + dx, -210, -196 + dx, -300 + h * 16, -238 + dx, -196 + h * 34, w, c, -18)}
      {leg(-20 + dx, -160, -96 + dx, -96 + f.x * -16, -110 + dx + f.x * 60, -f.l * 34, w, c, -16)}
      {leg(120 + dx, -96, 190 + dx + f3.x * 26, -90 - f3.l * 16, 170 + dx + f3.x * 70, -f3.l * 30, w * 1.15, c, 18)}
    </g>;
  };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="gr" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="2" cy="2" r="1.15" fill="#5a1f1c" opacity="0.16" /></pattern>
          <clipPath id="bl"><path d={BALL} /></clipPath>
          <linearGradient id="wing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f8b8c" /><stop offset="0.5" stopColor="#1f5560" /><stop offset="1" stopColor="#12303b" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#f7c873" />
        <rect y={300} width={W} height={300} fill="#f4ab58" /><rect y={470} width={W} height={300} fill="#ee8b45" />
        {Array.from({length: 24}, (_, i) => { const a = (i + t * 2) * (TAU / 24), b = a + TAU / 48; return <path key={i} d={`M1420 640L${1420 + Math.cos(a) * 2200} ${640 + Math.sin(a) * 2200}L${1420 + Math.cos(b) * 2200} ${640 + Math.sin(b) * 2200}Z`} fill="#fde3a0" opacity={0.3} />; })}
        <circle cx={1420} cy={640} r={250} fill="#fff0c0" /><circle cx={1420} cy={640} r={205} fill="#e4573d" />
        <path d="M0 690L230 600L420 660L640 560L880 660L1120 620L1380 690L1600 610L1920 680V900H0Z" fill="#c2593b" /><path d="M230 600L420 660L330 720L200 720ZM640 560L880 660L700 740L600 730ZM1600 610L1920 680V760L1640 740Z" fill="#a4432f" />
        <g transform={`translate(${-((t * 1280) % 1280)} 0)`}>{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${k * 1280} 0)`}><Acacia x={210} y={790} s={0.95} c="#4b2630" c2="#7c3b35" /><Acacia x={760} y={778} s={0.55} c="#6e302f" c2="#94463a" /><Acacia x={1080} y={784} s={0.7} c="#5b2a30" c2="#873f36" /></g>)}</g>
        <rect y={770} width={W} height={40} fill="#8f3a2b" />
        <path d={`M0 ${GY - 60}H${W}V${H}H0Z`} fill="#d96b33" />
        <path d={`M0 ${GY - 6}H${W}V${H}H0Z`} fill="#b24a2a" /><rect y={GY + 96} width={W} height={140} fill="#7f2f25" /><rect y={GY + 168} width={W} height={140} fill="#561f20" />
        <g transform={`translate(${off % C - C} 0)`}>{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${k * C - 300} ${GY})`}>
          {peb.map((p, i) => <g key={i}><ellipse cx={p.x} cy={p.y} rx={p.s} ry={p.s * 0.45} fill={p.c} /><ellipse cx={p.x - p.s * 0.2} cy={p.y - p.s * 0.14} rx={p.s * 0.55} ry={p.s * 0.18} fill="#ffd08a" opacity={0.5} /></g>)}
          {tuft.map((g, i) => <path key={i} transform={`translate(${g.x} ${g.y}) scale(${g.s})`} d="M-26 4L-52 -60L-14 -6L-22 -92L0 -8L14 -100L12 -6L48 -70L24 4Z" fill={g.y > 100 ? '#2c1318' : '#f1a248'} />)}
        </g>)}</g>
        <ellipse cx={bx - 10} cy={GY + 8} rx={250} ry={22} fill="#3a1216" opacity={0.7} /><ellipse cx={bx + 460} cy={GY + 8} rx={270} ry={18} fill="#3a1216" opacity={0.6} />
        <g transform={`translate(${bx + 432} ${GY + bob * 0.4})`}>{beetle(true)}</g>
        <g transform={`translate(${bx} ${by + Math.abs(wave(t, 6)) * 2})`}>
          <g transform={`rotate(${-t * 720})`}><path d={BALL} fill="#8a5330" /><g clipPath="url(#bl)">
            {lump.map((l, i) => <circle key={i} cx={Math.cos(l.a) * l.d} cy={Math.sin(l.a) * l.d} r={l.s} fill={l.k ? '#754324' : '#9d6439'} />)}
            {straw.map((s, i) => <path key={i} transform={`translate(${Math.cos(s.a) * s.d} ${Math.sin(s.a) * s.d}) rotate(${s.q})`} d={`M${-s.l / 2} 0Q0 -8 ${s.l / 2} 0`} stroke={s.c} strokeWidth={5} fill="none" strokeLinecap="round" />)}
          </g></g>
          <path d={`M${R * 0.72} ${-R * 0.7}A${R} ${R} 0 0 1 ${-R * 0.72} ${R * 0.7}A${R * 1.25} ${R * 1.25} 0 0 0 ${R * 0.72} ${-R * 0.7}Z`} fill="#2f1615" opacity={0.42} transform="rotate(4)" />
          <path d={`M${-R * 0.86} ${-R * 0.3}A${R * 0.92} ${R * 0.92} 0 0 1 ${R * 0.2} ${-R * 0.88}`} stroke="#ffd790" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.75} transform={`scale(0.96)`} />
        </g>
        <g transform={`translate(${bx + 432} ${GY + bob * 0.4})`}>
          <path d="M150 -190C200 -186 236 -150 240 -104C256 -84 252 -62 226 -58C190 -56 150 -66 126 -96Z" fill="#12303b" /><path d="M232 -100L262 -74L238 -50L200 -54Z" fill="#1f5560" /><circle cx={204} cy={-118} r={11} fill="#f7c873" />
          <path d={`M232 -122q${34 + h1 * 6} -22 ${46 + h1 * 8} 4`} stroke="#12303b" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={280 + h1 * 8} cy={-116} r={12} fill="#e4573d" />
          <path d="M66 -290C140 -276 190 -220 186 -140C160 -104 110 -96 72 -110Z" fill="#1b4550" />
          <path d="M-130 -200C-150 -290 -60 -352 40 -320C110 -296 132 -210 96 -112C20 -74 -90 -100 -130 -200Z" fill="url(#wing)" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-118 + i * 14} ${-222 - i * 24}C${-60 + i * 14} ${-250 - i * 10} ${40 + i * 8} ${-210 - i * 26} ${92 - i * 2} ${-140 - i * 40}`} stroke="#7fc6b8" strokeOpacity={0.5} strokeWidth={4.5} fill="none" />)}
          <path d="M-116 -262C-80 -320 0 -334 56 -302C4 -310 -60 -290 -98 -238Z" fill="#b9ead0" opacity={0.55} />
          {beetle(false)}
        </g>
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
