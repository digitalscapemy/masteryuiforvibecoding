import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Siluet: batu besar bergolek naik bukit curam lalu berundur semula, tak pernah sampai puncak. */
const r = mulberry32(9);
const hill = (x: number) => 990 - 560 / (1 + Math.exp(-(x - 1130) / 190)) + 22 * Math.sin(x / 130) * 0.5;
const R = 128;
const PATH = Array.from({length: 97}, (_, i) => `L${i * 20} ${hill(i * 20)}`).join('');
const ROCK = Array.from({length: 22}, (_, i) => { const a = (i / 22) * TAU, k = R * (0.955 + r() * 0.07); return [Math.cos(a) * k, Math.sin(a) * k]; });
const CR = Array.from({length: 9}, () => { const a = r() * TAU, q = 30 + r() * 70; return {x: Math.cos(a) * q, y: Math.sin(a) * q, s: 7 + r() * 16}; });
const GR = Array.from({length: 190}, () => { const x = r() * W; return {x, h: 9 + r() * 26, p: r(), l: (r() - 0.5) * 12}; });
const BIRD = Array.from({length: 7}, (_, i) => ({x: 230 + i * 74 + r() * 30, y: 300 + Math.abs(i - 3) * 34 + r() * 14, p: r()}));
const S0 = 520, S1 = 1250;
// panjang lengkok untuk putaran tanpa gelincir
const ARC = (() => { const a = [0]; for (let x = S0 + 2; x <= S1; x += 2) a.push(a[a.length - 1] + Math.hypot(2, hill(x) - hill(x - 2))); return a; })();

export const W110BoulderHill: React.FC = () => {
  const t = useT();
  const u = t < 0.62 ? (1 - Math.cos((Math.PI * t) / 0.62)) / 2 : (1 + Math.cos((Math.PI * (t - 0.62)) / 0.38)) / 2;
  const st = t < 0.62 ? 0.016 * Math.sin((t / 0.62) * TAU * 7) * Math.sin((Math.PI * t) / 0.62) : 0;
  const x = S0 + (S1 - S0) * Math.min(1, Math.max(0, u + st)), y = hill(x), sl = (hill(x + 3) - hill(x - 3)) / 6, n = Math.hypot(1, sl), cx = x + (sl / n) * R, cy = y - R / n + 5;
  const ar = ARC[Math.min(ARC.length - 1, Math.floor((x - S0) / 2))] / R;
  return (
    <AbsoluteFill style={{background: '#f7a4a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b3a86" /><stop offset=".38" stopColor="#c4629a" /><stop offset=".7" stopColor="#ff9c8f" /><stop offset="1" stopColor="#ffd9a6" /></linearGradient>
          <radialGradient id="sn"><stop offset="0" stopColor="#fff6dc" /><stop offset=".3" stopColor="#ffe3ac" /><stop offset=".34" stopColor="#ffd6a0" stopOpacity=".5" /><stop offset="1" stopColor="#ffb48c" stopOpacity="0" /></radialGradient>
          <linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b1c4f" /><stop offset="1" stopColor="#150c2c" /></linearGradient>
          <radialGradient id="ds"><stop offset="0" stopColor="#ffd3ae" stopOpacity=".8" /><stop offset="1" stopColor="#ffb9a0" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <circle cx={760} cy={640} r={470} fill="url(#sn)" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-300 + i * 420 + wave(t, 1, i * 0.21) * 40} ${200 + (i * 97) % 260}c120 -26 260 -22 380 0c-120 18 -260 20 -380 0Z`} fill={i % 2 ? '#ffc7b4' : '#7d4a97'} opacity={0.42} />)}
        <path d="M0 820C200 740 330 790 470 730S760 790 930 720S1300 760 1500 640S1800 660 1920 600V1080H0Z" fill="#a4508f" opacity={0.55} /><path d="M0 910C220 850 420 890 600 850S960 890 1180 810S1600 800 1920 740V1080H0Z" fill="#6b3580" opacity={0.75} />
        {BIRD.map((b, i) => { const f = wave(t, 8, b.p) * 9, dx = wave(t, 1, 0.1) * 60; return <path key={i} d={`M${b.x + dx - 24} ${b.y - f}Q${b.x + dx - 9} ${b.y - 12 - f * 0.3} ${b.x + dx} ${b.y}Q${b.x + dx + 9} ${b.y - 12 - f * 0.3} ${b.x + dx + 24} ${b.y - f}`} stroke="#2b1c4f" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
        {/* alur ditinggalkan */}
        <path d={`M-20 1100${PATH}L1960 1100Z`} fill="url(#hl)" />
        <path d={`M-20 ${hill(-20)}${PATH}`} stroke="#ff9f93" strokeWidth={6} fill="none" opacity={0.75} />
        <path d={`M${S0 - 60} ${hill(S0 - 60) + 12}` + Array.from({length: Math.max(1, Math.floor((x - S0 + 60) / 20))}, (_, i) => `L${S0 - 60 + (i + 1) * 20} ${hill(S0 - 60 + (i + 1) * 20) + 13 + (i % 2) * 5}`).join('')} stroke="#6b3580" strokeWidth={10} fill="none" />
        {GR.map((g, i) => <path key={i} d={`M${g.x - 3} ${hill(g.x) + 3}Q${g.x + g.l * 0.4} ${hill(g.x) - g.h * 0.6} ${g.x + g.l + wave(t, 2, g.p) * 5} ${hill(g.x) - g.h}Q${g.x + g.l * 0.5 + 3} ${hill(g.x) - g.h * 0.5} ${g.x + 4} ${hill(g.x) + 3}Z`} fill="#24173f" />)}
        {Array.from({length: 16}, (_, i) => { const q = (t * 6 + i / 16) % 1, sp = Math.abs(Math.sin(Math.PI * u)); return <circle key={i} cx={x - 30 - q * 150 + (i % 5) * 16} cy={y + 6 - q * (40 + (i % 4) * 22)} r={(12 + (i % 4) * 9) * (0.4 + q)} fill="url(#ds)" opacity={sp * (1 - q) * 0.9} />; })}
        {[0, 1, 2, 3, 4].map((i) => { const q = (t * 5 + i / 5) % 1, px = x - q * (190 + i * 26); return <path key={i} transform={`translate(${px} ${hill(px) - Math.abs(Math.sin(q * Math.PI * 3)) * 38 * (1 - q)}) rotate(${-q * 500}) scale(${(1 - q) * Math.min(1, q * 8)})`} d="M-12 5L-5 -10L9 -8L12 6L0 11Z" fill="#24173f" />; })}
        <g transform={`translate(${cx} ${cy})`}>
          <g transform={`rotate(${(ar * 360) / TAU})`}><path d={'M' + ROCK.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'} fill="#1b1136" />{CR.map((c, i) => <path key={i} d={`M${c.x - c.s} ${c.y}l${c.s * 0.7} ${-c.s * 0.6}l${c.s} ${c.s * 0.3}l${c.s * 0.5} ${c.s}`} stroke="#4b3078" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</g>
          <path d={`M${-R * 0.95} ${-R * 0.2}A${R * 0.97} ${R * 0.97} 0 0 1 ${R * 0.05} ${-R * 0.96}`} stroke="#ffb7a2" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.95} />
        </g>
        {/* puncak: pokok kecil + batu tanda */}
        <g transform={`translate(1690 ${hill(1690) + 6})`} fill="#1b1136"><path d="M-9 0C-4 -60 -14 -110 6 -176L18 -172C4 -110 12 -60 12 0Z" />{[[-34, -196, 52], [30, -214, 62], [66, -174, 42], [-60, -160, 36]].map(([a, b, c], i) => <circle key={i} cx={a + wave(t, 1, i * 0.2) * 5} cy={b} r={c} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
