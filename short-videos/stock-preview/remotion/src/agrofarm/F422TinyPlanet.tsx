import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Planet kecil berputar satu pusingan: hutan, ladang, kolam, gunung bersalji dan awan hujan keliling sfera. */
const R = 300, CX = 960, CY = 600;
const r = mulberry32(422);
const at = (a: number, y = R) => `rotate(${a}) translate(0 ${-y})`;
const Pine: React.FC<{s: number; c?: string}> = ({s, c = '#2f7f63'}) => <g transform={`scale(${s})`}><rect x={-6} y={-24} width={12} height={34} fill="#7a4a3a" /><path d="M-44 -20L0 -84L44 -20Z" fill={c} /><path d="M-36 -56L0 -118L36 -56Z" fill={c} /><path d="M-27 -92L0 -146L27 -92Z" fill={c} /><path d="M0 -146L27 -92H8L36 -56H10L44 -20H0Z" fill="#0f3f4a" opacity={0.22} /></g>;
const Round: React.FC<{s: number; c: string; f?: string}> = ({s, c, f}) => <g transform={`scale(${s})`}><path d="M-7 8L-5 -60L5 -60L8 8Z" fill="#8b5a44" /><circle cy={-92} r={46} fill={c} /><circle cx={-32} cy={-70} r={30} fill={c} /><circle cx={34} cy={-72} r={28} fill={c} /><path d="M10 -138A46 46 0 0 1 40 -58A46 46 0 0 0 10 -138Z" fill="#0f3f4a" opacity={0.18} />{f && [[-26, -84], [4, -110], [22, -76], [-6, -70], [-40, -62], [38, -90]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={f} />)}</g>;
const Cloud: React.FC<{s: number}> = ({s}) => <g transform={`scale(${s})`}><path d="M-80 20C-110 18 -108 -22 -72 -22C-66 -58 -14 -66 2 -38C24 -60 66 -46 64 -16C98 -16 98 20 68 20Z" fill="#fff" /><path d="M-80 20C-100 18 -104 0 -92 -12C-60 6 30 4 88 -4C92 10 84 20 68 20Z" fill="#d7dcf2" /></g>;
const stars = Array.from({length: 70}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 5, p: r(), k: 1 + Math.floor(r() * 3)})).filter((s) => Math.hypot(s.x - CX, s.y - CY) > 500);
const fl = Array.from({length: 54}, (_, i) => ({a: 292 + (i / 54) * 58 + r(), c: ['#ff7d8f', '#ffd45e', '#ffffff', '#b78cf0'][i % 4], h: 12 + r() * 18, y: R - 2 - r() * 8}));

export const F422TinyPlanet: React.FC = () => {
  const t = useT(), rot = t * 360;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.55" r="0.75"><stop offset="0" stopColor="#ffd9c4" /><stop offset="0.45" stopColor="#f7b3b0" /><stop offset="1" stopColor="#8f7fc4" /></radialGradient>
          <radialGradient id="pl" cx="0.34" cy="0.28" r="0.85"><stop offset="0" stopColor="#fff" stopOpacity="0.3" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1b2b62" stopOpacity="0.55" /></radialGradient>
          <clipPath id="cp"><circle r={R} /></clipPath>
          <radialGradient id="at"><stop offset="0.6" stopColor="#fff3df" stopOpacity="0.7" /><stop offset="1" stopColor="#fff3df" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[760, 620, 500].map((q, i) => <circle key={q} cx={CX} cy={CY} r={q + 8 * wave(t, 1, i * 0.2)} fill="#fff" opacity={0.08} />)}
        {stars.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) scale(${s.s * (0.75 + 0.4 * wave(t, s.k, s.p))})`} d="M0 -2.2L.45 -.45L2.2 0L.45 .45L0 2.2L-.45 .45L-2.2 0L-.45 -.45Z" fill="#fff8e4" opacity={0.85} />)}
        <circle cx={CX} cy={CY} r={R + 190} fill="url(#at)" />
        <g transform={`translate(${CX} ${CY}) rotate(${rot})`}>
          {/* gunung bersalji */}
          {[[196, 1], [212, 1.35], [230, 0.95]].map(([a, s], i) => <g key={a} transform={`${at(a, R - 16)} scale(${s})`}><path d="M-86 14L0 -124L86 14Z" fill={i % 2 ? '#8e86c9' : '#7a78bd'} /><path d="M0 -124L86 14H20Z" fill="#5a5a9e" /><path d="M-30 -76L0 -124L30 -76L14 -84L2 -66L-12 -84Z" fill="#fff" /></g>)}
          {/* hutan pain */}
          {Array.from({length: 13}, (_, i) => <g key={i} transform={at(118 + i * 5.4 + (i % 3) * 1.2, R - 6)}><g transform={`rotate(${1.5 * wave(t, 2, i * 0.1)})`}><Pine s={0.7 + ((i * 7) % 5) * 0.12} c={['#2f7f63', '#3f9a6c', '#256b5c'][i % 3]} /></g></g>)}
          <g clipPath="url(#cp)">
            <circle r={R} fill="#6fbf6a" />
            {/* sektor ladang */}
            {Array.from({length: 13}, (_, i) => { const a = (-6 + i * 5.2) * Math.PI / 180 - Math.PI / 2; const b = a + 0.0907; return <path key={i} d={`M${Math.cos(a) * 150} ${Math.sin(a) * 150}L${Math.cos(a) * R} ${Math.sin(a) * R}L${Math.cos(b) * R} ${Math.sin(b) * R}L${Math.cos(b) * 150} ${Math.sin(b) * 150}Z`} fill={i % 2 ? '#f5c451' : '#e2a53c'} />; })}
            <path d="M0 0L-300 40L-260 260L-30 300Z" fill="#58ab72" /><path d="M-40 -300C-120 -200 -210 -190 -300 -110L-300 -300Z" fill="#8fd07a" />
            <path d="M280 30C230 50 170 40 168 96C166 150 240 150 262 200L320 180V20Z" fill="#53b9d6" /><path d="M290 60C250 74 206 66 204 100C202 134 256 140 276 172" stroke="#c6f0f4" strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="34 22" strokeDashoffset={-t * 56 * 3} />
            <circle r={186} fill="#b9764f" /><circle r={176} fill="#9d5f43" />{Array.from({length: 26}, (_, i) => <ellipse key={i} cx={Math.cos(i * 2.4) * (36 + ((i * 37) % 128))} cy={Math.sin(i * 2.4) * (36 + ((i * 37) % 128))} rx={8 + (i % 4) * 4} ry={6 + (i % 3) * 3} fill={i % 2 ? '#c98d62' : '#7d4736'} />)}
            {Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15 + 4})`} d={`M0 -186q${i % 2 ? 7 : -7} 16 ${i % 2 ? -3 : 3} ${26 + (i % 3) * 9}`} stroke="#f0cf9e" strokeWidth={3} fill="none" opacity={0.75} />)}
            <circle r={98} fill="#f18a55" /><circle r={70} fill="#ffb35e" /><circle r={42} fill="#ffe08a" />
          </g>
          {/* gandum */}
          {Array.from({length: 40}, (_, i) => <g key={i} transform={at(-5 + i * 1.62, R - 4)}><g transform={`rotate(${6 * wave(t, 3, i * 0.045)})`}><path d="M0 6V-40" stroke="#c98a2e" strokeWidth={3} /><path d="M0 -34C-10 -46 -7 -62 0 -72C7 -62 10 -46 0 -34Z" fill="#ffd76a" stroke="#d99a35" strokeWidth={2} /></g></g>)}
          <g transform={at(72, R - 6)}><path d="M-46 8V-46L0 -88L46 -46V8Z" fill="#e05a4f" /><path d="M-58 -40L0 -96L58 -40L48 -30L0 -76L-48 -30Z" fill="#7c3f63" /><path d="M-18 8V-28H18V8Z" fill="#fff0dc" /><path d="M-18 8L18 -28M18 8L-18 -28" stroke="#e05a4f" strokeWidth={4} /><path d="M58 8V-92Q74 -116 90 -92V8Z" fill="#e9e3f2" /><path d="M58 -92Q74 -122 90 -92Z" fill="#8f86b8" /></g>
          <g transform={at(88, R - 4)}><path d="M-9 8L-5 -112H5L9 8Z" fill="#fff6ea" /><g transform={`translate(0 -112) rotate(${t * 360 * 4})`}>{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M-3 0L-13 -66L9 -66L3 0Z" fill="#ff9d6b" />)}</g><circle cy={-112} r={8} fill="#7c3f63" /></g>
          {/* paya + kincir reed */}
          {Array.from({length: 9}, (_, i) => <g key={i} transform={at(99 + i * 1.7, R - 6)}><g transform={`rotate(${4 * wave(t, 2, i * 0.09)})`}><path d={`M0 8V${-34 - (i % 3) * 12}`} stroke="#3f8a56" strokeWidth={4} /><rect x={-4} y={-50 - (i % 3) * 12} width={8} height={22} rx={4} fill="#8a4f35" /></g></g>)}
          {/* dusun berbuah */}
          {[248, 260, 272, 283].map((a, i) => <g key={a} transform={at(a, R - 5)}><g transform={`rotate(${2 * wave(t, 2, i * 0.2)})`}><Round s={0.86 + (i % 2) * 0.18} c={i % 2 ? '#58b368' : '#3f9e63'} f={i % 2 ? '#ff6b5e' : '#ffc84a'} /></g></g>)}
          {fl.map((f, i) => <g key={i} transform={at(f.a, f.y)}><path d={`M0 6V${-f.h}`} stroke="#3f9a5c" strokeWidth={3} /><circle cy={-f.h} r={7} fill={f.c} /><circle cy={-f.h} r={3} fill="#e08a3a" /></g>)}
        </g>
        <circle cx={CX} cy={CY} r={R} fill="url(#pl)" />
        {/* awan orbit dua pusingan */}
        <g transform={`translate(${CX} ${CY}) rotate(${rot * 2})`}>{[[20, 520, 0.9], [150, 500, 0.72], [262, 545, 1.05]].map(([a, y, s], i) => <g key={i} transform={at(a, y - 40)}>{i === 1 ? null : Array.from({length: 7}, (_, k) => { const p = (t * 8 + k * 0.29) % 1; return <path key={k} d={`M${-50 * s + k * 17 * s} ${28 + p * 46}v14`} stroke="#6fa8e8" strokeWidth={5} strokeLinecap="round" opacity={Math.sin(Math.PI * p)} />; })}<Cloud s={s} /></g>)}</g>
        <g transform={`translate(${CX} ${CY}) rotate(${-rot})`}>{[60, 74, 190, 310].map((a, i) => { const f = Math.abs(wave(t, 15, i * 0.2)); return <g key={a} transform={`${at(a, 470 + (i % 2) * 26 + 10 * wave(t, 3, i * 0.3))} scale(0.9)`}><path d={`M0 0C-8 ${-26 * f} -34 ${-34 * f - 6} -44 ${-16 * f - 8}C-26 -4 -12 2 0 4C12 2 26 -4 44 ${-16 * f - 8}C34 ${-34 * f - 6} 8 ${-26 * f} 0 0Z`} fill="#4d4a86" /></g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
