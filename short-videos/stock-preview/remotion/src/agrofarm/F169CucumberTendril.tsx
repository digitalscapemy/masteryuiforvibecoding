import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sulur timun melilit dawai lalu jadi spring yang menarik dan melepaskan buah. */
const coil = (len: number, r: number, n: number, open: number) => { // spring: n lilitan, open 0 = lurus beralun
  const N = n * 26, p: string[] = []; for (let i = 0; i <= N; i++) { const u = i / N, a = u * n * TAU, env = Math.min(1, u * 7, (1 - u) * 7) * open; p.push(`${(Math.sin(a) * r * env).toFixed(1)} ${(u * len + (1 - Math.cos(a)) * r * 0.62 * env - r * 0.6 * env * 0).toFixed(1)}`); } return 'M' + p.join('L');
};
const bumps = (() => { const r = mulberry32(15); return Array.from({length: 46}, (_, i) => ({u: 0.08 + (i / 46) * 0.84, v: -0.95 + ((i * 0.618) % 1) * 1.9, s: 3.4 + r() * 2.6})); })();
const Cuke: React.FC<{s: number; l: number}> = ({s, l}) => (
  <g transform={`scale(${s})`}>
    <path d={`M-46 20C-78 ${l * 0.3} -76 ${l * 0.75} -50 ${l - 30}C-34 ${l + 6} 34 ${l + 6} 50 ${l - 30}C76 ${l * 0.75} 78 ${l * 0.3} 46 20C30 -14 -30 -14 -46 20Z`} fill="#2f9e44" />
    <path d={`M8 -4C60 ${l * 0.3} 58 ${l * 0.75} 22 ${l + 2}C40 ${l} 46 ${l - 16} 50 ${l - 30}C76 ${l * 0.75} 78 ${l * 0.3} 46 20C38 2 24 -5 8 -4Z`} fill="#1b7a36" />
    {[-36, -14, 10, 32].map((x, i) => <path key={i} d={`M${x * 0.7} ${40 + i * 6}C${x * 1.3} ${l * 0.35} ${x * 1.25} ${l * 0.7} ${x * 0.8} ${l - 24}`} stroke="#8fd45f" strokeWidth={i % 2 ? 5 : 8} fill="none" strokeDasharray={`${l * 0.32} 22 ${l * 0.2} 14`} strokeLinecap="round" opacity={0.85} />)}
    {bumps.map((b, i) => { const h = Math.sin(Math.PI * b.u) ** 0.35; return <g key={i}><circle cx={b.v * 44 * h} cy={b.u * l} r={b.s} fill="#1d6e30" /><circle cx={b.v * 44 * h - 2} cy={b.u * l - 2} r={b.s * 0.45} fill="#d6f59b" /></g>; })}
    <path d={`M-20 ${l - 2}L0 ${l + 26}L20 ${l - 2}Z`} fill="#f4c22b" /><path d="M-32 6C-24 -22 24 -22 32 6C16 16 -16 16 -32 6Z" fill="#8fd45f" />
  </g>
);
const LV = 'M0 0C-50 -14 -96 -4 -140 -40C-120 -64 -140 -92 -128 -124C-100 -120 -86 -138 -64 -168C-44 -150 -16 -170 0 -206C16 -170 44 -150 64 -168C86 -138 100 -120 128 -124C140 -92 120 -64 140 -40C96 -4 50 -14 0 0Z';
const Leaf: React.FC<{x: number; y: number; a: number; s: number; t: number; p: number; c?: string}> = ({x, y, a, s, t, p, c = '#37a34a'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, p) * 6}) scale(${s})`}><path d={LV} fill={c} /><path d="M0 0C50 -14 96 -4 140 -40C120 -64 140 -92 128 -124C100 -120 86 -138 64 -168C44 -150 16 -170 0 -206Z" fill="#000" opacity={0.14} /><path d="M0 0V-180M0 -20L-116 -50M0 -20L116 -50M0 -50L-100 -110M0 -50L100 -110M0 -90L-54 -146M0 -90L54 -146" stroke="#bfe98b" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
);
const Flower: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M0 0C-40 -20 -44 -70 0 -96C44 -70 40 -20 0 0Z" fill="#ffd43b" /><path d="M0 -8V-76M-8 -12L-18 -56M8 -12L18 -56" stroke="#e8a90c" strokeWidth={4} /></g>)}<circle r={15} fill="#e8910c" /></g>;

export const F169CucumberTendril: React.FC = () => {
  const t = useT(), c = (p: number) => 0.5 + 0.5 * Math.cos(TAU * (t + p));
  const T = [{x: 1010, p: 0, s: 1.18, l: 440, n: 7, f: 0}, {x: 1370, p: 0.36, s: 1.3, l: 400, n: 8, f: 1}, {x: 1700, p: 0.68, s: 1.02, l: 430, n: 7, f: 0}];
  return (
    <AbsoluteFill style={{background: '#0f3d2e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.66" cy="0.42" r="0.85"><stop offset="0" stopColor="#1f6a4c" /><stop offset="0.55" stopColor="#134a37" /><stop offset="1" stopColor="#0b2d22" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g stroke="#2c7a58" strokeWidth={4} opacity={0.5}>{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 0V1080`} />)}{Array.from({length: 7}, (_, i) => <path key={i} d={`M0 ${i * 160 + 60}H1920`} />)}</g>
        <g opacity={0.32}>{[[130, 420, 20], [420, 900, -30], [1180, 960, 10], [1830, 940, -20], [640, 330, 170], [250, 1040, 0]].map(([x, y, a], i) => <Leaf key={i} x={x} y={y} a={a} s={1.5} t={t} p={i * 0.17} c="#2a7d56" />)}</g>
        <path d="M0 128C500 146 1300 112 1920 130" stroke="#0a241b" strokeWidth={12} fill="none" opacity={0.5} transform="translate(0 14)" /><path d="M0 128C500 146 1300 112 1920 130" stroke="#c9b78a" strokeWidth={9} fill="none" />
        <path d="M0 210C160 96 330 78 520 132S820 192 1010 128S1300 76 1460 124S1740 184 1920 96" stroke="#5fb84a" strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M0 206C160 92 330 74 520 128S820 188 1010 124S1300 72 1460 120S1740 180 1920 92" stroke="#b6e77a" strokeWidth={6} fill="none" />
        {[300, 660, 880, 1190, 1560, 1800].map((x, i) => <path key={i} d={`M${x} ${106}c-16 0 -16 44 0 44s16 -44 2 -44`} stroke="#a7db5c" strokeWidth={8} fill="none" />)}
        {T.map((q, i) => {
          const o = 0.08 + 0.92 * c(q.p), len = 330 - 178 * o, y0 = 140, sw = wave(t, 1, q.p + 0.2) * 3.4;
          return (
            <g key={i} transform={`translate(${q.x} ${y0}) rotate(${sw})`}>
              <path d={coil(len, 46, q.n, o)} stroke="#0a2a1f" strokeWidth={15} fill="none" opacity={0.45} transform="translate(12 12)" /><path d={coil(len, 46, q.n, o)} stroke="#8ccc45" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={coil(len, 46, q.n, o)} stroke="#e4f9a6" strokeWidth={4} fill="none" transform="translate(-3 -2)" />
              <g transform={`translate(0 ${len + 6}) rotate(${sw * 1.4})`}><g transform="translate(20 22)" opacity={0.28}><path d={`M${-50 * q.s} 0V${q.l * q.s}Q0 ${(q.l + 40) * q.s} ${50 * q.s} ${q.l * q.s}V0Z`} fill="#04150f" /></g><Cuke s={q.s} l={q.l} />{q.f ? <Flower x={0} y={q.l * q.s + 26} s={0.72} a={wave(t, 1) * 14} /> : null}</g>
            </g>
          );
        })}
        <Leaf x={1190} y={130} a={186} s={0.98} t={t} p={0.1} /><Leaf x={860} y={160} a={150} s={0.95} t={t} p={0.4} c="#2f9444" /><Leaf x={1540} y={130} a={196} s={0.88} t={t} p={0.6} c="#43b053" /><Leaf x={520} y={132} a={170} s={1.05} t={t} p={0.8} /><Leaf x={250} y={96} a={206} s={0.9} t={t} p={0.3} c="#43b053" /><Leaf x={60} y={170} a={150} s={0.9} t={t} p={0.55} c="#2f9444" /><Leaf x={1840} y={130} a={170} s={0.8} t={t} p={0.9} />
        <Flower x={690} y={160} s={0.95} a={wave(t, 1, 0.3) * 16} /><Flower x={1460} y={104} s={0.7} a={wave(t, 1, 0.6) * 16} /><Flower x={390} y={110} s={0.7} a={wave(t, 1, 0.9) * 16} />
      </svg>
    </AbsoluteFill>
  );
};
