import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan tanah: barisan benih kacang bergerak satu tapak setiap loop sambil membesar dari biji ke anak pokok (peringkat s = i + t). */
const GAP = 430, SY = 560, GR = 430;
const sm = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const STONE = (() => { const r = mulberry32(12); return Array.from({length: 120}, () => ({x: r() * 2 * GAP, y: 470 + r() * 600, s: 5 + r() ** 3 * 34, a: r() * 90, c: Math.floor(r() * 4), e: 0.6 + r() * 0.4})); })();
const GRIT = (() => { const r = mulberry32(22); return Array.from({length: 520}, () => ({x: r() * 2 * GAP, y: 440 + r() * 640, s: 1.5 + r() * 4, c: r()})); })();

const Plant: React.FC<{s: number; t: number}> = ({s, t}) => {
  // s 0 = biji kering, 5 = anak pokok
  const swell = 1 + 0.16 * sm(0.2, 1, s), split = sm(0.9, 1.7, s), root = sm(1, 4.6, s), side = sm(2.1, 4.8, s), up = sm(1.9, 3.5, s), open = sm(3.3, 4.6, s), leaf = sm(3.8, 5.2, s), lift = sm(2.05, 3.1, s);
  const RL = 400 * root, bend = 20 * Math.sin(s * 1.4), sw = 4 * wave(t, 2, 0.1) * open;
  const rootAt = (q: number): [number, number] => [12 + bend * Math.sin(q * 4.2) * q + 16 * Math.sin(q * 9) * q, 26 + RL * q];
  const rp = (q0: number, q1: number, w: number) => { const L: string[] = [], R: string[] = []; for (let i = 0; i <= 26; i++) { const q = i / 26, [x, y] = rootAt(q), ww = w * (1 - q) ** 0.8 + 1.5; L.push(`${x - ww} ${y}`); R.push(`${x + ww} ${y}`); } void q0; void q1; return 'M' + L.join('L') + 'L' + R.reverse().join('L') + 'Z'; };
  const topY = mix(-10, -330, up) - 40 * open, hook = 1 - sm(3, 3.8, s), cx = 60 * hook + sw * 2, cyl = topY; // hujung batang
  const seedY = mix(0, cyl + 14, lift), seedX = mix(0, cx, lift), sr = mix(0, 180 * hook * lift + 0, lift);
  return (
    <g>
      {root > 0.01 ? <g>
        {Array.from({length: 13}, (_, i) => { const q = 0.12 + i * 0.062, a = Math.max(0, side - i * 0.055) * 1.3; if (a <= 0 || q * 1 > root + 0.2) return null; const [x, y] = rootAt(q), d = i % 2 ? 1 : -1, l = Math.min(1, a) * (150 - i * 6); return <g key={i}><path d={`M${x} ${y}C${x + d * l * 0.4} ${y + l * 0.1} ${x + d * l * 0.7} ${y + l * 0.3} ${x + d * l} ${y + l * 0.62 + 5 * wave(t, 1, i * 0.17)}`} stroke="#f3e2bd" strokeWidth={6 * (1 - i * 0.04)} fill="none" strokeLinecap="round" />{[0.45, 0.7].map((f, k) => <path key={k} d={`M${x + d * l * f} ${y + l * f * f * 0.62 + l * 0.06}q${d * l * 0.14} ${l * (k ? -0.02 : 0.2)} ${d * l * 0.24} ${l * (k ? 0.02 : 0.3)}`} stroke="#e8d3a6" strokeWidth={2.600} fill="none" strokeLinecap="round" />)}</g>; })}
        <path d={rp(0, 1, 13)} fill="#f6e8c8" /><path d={'M' + Array.from({length: 20}, (_, i) => { const [x, y] = rootAt(i / 20); return `${x - 5 * (1 - i / 20)} ${y}`; }).join('L')} stroke="#fff9e6" strokeWidth={4} fill="none" opacity={0.8} />
        {root < 0.98 ? Array.from({length: 16}, (_, i) => { const q = 0.35 + (i / 16) * 0.5, [x, y] = rootAt(q), d = i % 2 ? 1 : -1; return <path key={i} d={`M${x} ${y}l${d * 20} ${6}`} stroke="#fff5da" strokeWidth={1.800} opacity={0.6 * Math.min(1, root * 5)} />; }) : null}
      </g> : null}
      {up > 0.01 ? <g><path d={`M10 30C-6 ${topY * 0.3} ${-26 * hook} ${topY - 70 * hook} ${cx * 0.4 - 4} ${topY - 46 * hook}Q${cx * 0.9} ${topY - 60 * hook} ${cx} ${cyl}`} stroke="#5f9434" strokeWidth={24} fill="none" strokeLinecap="round" /><path d={`M6 30C-12 ${topY * 0.3} ${-30 * hook} ${topY - 74 * hook} ${cx * 0.4 - 8} ${topY - 50 * hook}`} stroke="#b7dc6f" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} /></g> : null}
      {leaf > 0.01 ? <g transform={`translate(${cx} ${cyl})`}>
        <path d={`M0 0Q4 ${-50 * leaf} ${sw} ${-96 * leaf}`} stroke="#6aa33a" strokeWidth={13} fill="none" strokeLinecap="round" />
        {[-1, 1].map((d) => <g key={d} transform={`translate(${sw} ${-94 * leaf}) rotate(${d * mix(12, 58, leaf) + 3 * wave(t, 2, d * 0.1)}) scale(${leaf})`}><path d="M0 0C-52 -34 -62 -110 0 -186C62 -110 52 -34 0 0Z" fill={d > 0 ? '#5aa436' : '#74bd44'} /><path d="M0 -6V-168M0 -44L-30 -72M0 -44L30 -72M0 -84L-30 -112M0 -84L30 -112" stroke="#d5efa0" strokeWidth={4} fill="none" strokeLinecap="round" /></g>)}
      </g> : null}
      {/* biji: dua kotiledon membuka */}
      <g transform={`translate(${seedX} ${seedY}) rotate(${sr}) scale(${swell})`}>
        <g transform={`rotate(${-24 * split * (1 - open) - 74 * open} 0 ${mix(34, 6, open)})`}><path d="M2 38C-52 36 -66 -10 -42 -38C-22 -58 2 -44 2 -20Z" fill={open > 0.3 ? 'url(#f20ct)' : 'url(#f20in)'} /><path d="M2 38C-52 36 -66 -10 -42 -38C-22 -58 2 -44 2 -20Z" fill="url(#f20co)" opacity={1 - sm(1.8, 3, s)} /></g>
        <g transform={`rotate(${24 * split * (1 - open) + 74 * open} 0 ${mix(34, 6, open)})`}><path d="M-2 38C52 36 66 -10 42 -38C22 -58 -2 -44 -2 -20Z" fill={open > 0.3 ? 'url(#f20ct)' : 'url(#f20in)'} /><path d="M-2 38C52 36 66 -10 42 -38C22 -58 -2 -44 -2 -20Z" fill="url(#f20co)" opacity={1 - sm(1.8, 3, s)} /></g>
        <path d="M-30 -26C-20 -40 -8 -42 2 -36" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.65 * (1 - sm(0.9, 1.4, s))} />
      </g>
    </g>);
};

export const F020SeedGermination: React.FC = () => {
  const t = useT(), sh = -GAP * t;
  return (
    <AbsoluteFill style={{background: '#dff0e2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f20s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfeaf0" /><stop offset="1" stopColor="#fbf6d8" /></linearGradient>
          <linearGradient id="f20e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4a28" /><stop offset="0.35" stopColor="#5a331b" /><stop offset="1" stopColor="#2c170c" /></linearGradient>
          <radialGradient id="f20co" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#e39b6b" /><stop offset="0.6" stopColor="#a8542c" /><stop offset="1" stopColor="#632a13" /></radialGradient>
          <radialGradient id="f20in" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff6d2" /><stop offset="1" stopColor="#dcc27c" /></radialGradient>
          <radialGradient id="f20ct" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#d9ee8f" /><stop offset="1" stopColor="#7fb23c" /></radialGradient>
          <radialGradient id="f20l"><stop offset="0" stopColor="#ffd99a" stopOpacity="0.32" /><stop offset="1" stopColor="#ffd99a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={GR + 30} fill="url(#f20s)" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${200 + i * 480 + 40 * wave(t, 1, i / 4)} -20h150l-190 480h-230Z`} fill="#fffbe0" opacity={0.42 + 0.14 * wave(t, 1, i / 4 + 0.2)} />)}
        <path d="M0 360C300 320 600 350 900 334C1200 318 1600 352 1920 326V460H0Z" fill="#b9d9ae" opacity={0.75} />
        <path d={`M0 ${GR}H${W}V${H}H0Z`} fill="url(#f20e)" />
        <g transform={`translate(${2 * sh} 0)`}>{[0, 1, 2, 3, 4].map((o) => <g key={o} transform={`translate(${o * 2 * GAP - 200} 0)`}>
          <path d={`M0 ${GR + 20}` + Array.from({length: 44}, (_, i) => `Q${i * 20 + 10} ${GR - 14 - 9 * Math.sin((i / 43) * TAU * 3)} ${(i + 1) * 19.55} ${GR + 6 + 5 * Math.sin(((i + 1) / 44) * TAU * 5)}`).join('') + `V${GR + 40}H0Z`} fill="#7a4a28" />
          {GRIT.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.c > 0.66 ? '#a06c40' : g.c > 0.33 ? '#1f0f07' : '#8a5630'} opacity={0.55} />)}
          {STONE.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`}><ellipse rx={q.s} ry={q.s * q.e * 0.8} fill={['#8b7462', '#6d5646', '#a58d74', '#54392a'][q.c]} opacity={0.85} /><ellipse cx={-q.s * 0.25} cy={-q.s * 0.3} rx={q.s * 0.45} ry={q.s * 0.2} fill="#f3dcbc" opacity={0.3} /></g>)}
        </g>)}</g>
        {Array.from({length: 7}, (_, i) => { const s = i - 0.6 + t, x = 1920 - 60 - (s) * GAP + 0; return s > 5 || s < -0.6 ? null : <g key={i} transform={`translate(${x} ${SY})`}><circle r={230} cy={30} fill="url(#f20l)" /><Plant s={s * 1.38} t={t} /></g>; })}
        {/* titis air meresap */}
        {Array.from({length: 22}, (_, i) => { const u = (2 * t + i * 0.173) % 1, x = (i * 283) % 1920; return <path key={i} transform={`translate(${x + 8 * Math.sin(u * 9)} ${GR + 30 + 420 * u}) scale(${0.9 * Math.sin(Math.PI * u)})`} d="M0 -17C8 -5 11 1 11 6A11 11 0 0 1 -11 6C-11 1 -8 -5 0 -17Z" fill="#8fd0e6" opacity={0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
