import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jam saku perak berayun pada rantai: muka terbuka menampakkan roda imbang berdenyut dan gear, ukiran arabesque, bokeh wain. */
const PX = 1180, PY = -260, L = 718;
const rn = mulberry32(52);
const BOK = Array.from({length: 46}, () => ({x: rn() * W, y: rn() * H, r: 22 + rn() * 92, o: 0.05 + rn() * 0.17, c: ['#ffb36b', '#ff7a8a', '#e6507a', '#ffd9a0'][Math.floor(rn() * 4)], p: rn(), k: 1 + Math.floor(rn() * 2)}));
const gear = (n: number, r: number, h: number) => { let d = ''; for (let i = 0; i < n; i++) for (const [u, q] of [[0, r], [0.2, r + h], [0.45, r + h], [0.65, r]]) { const a = TAU * ((i + u) / n); d += `${d ? 'L' : 'M'}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; } return d + 'Z'; };
const SPIR = Array.from({length: 130}, (_, i) => { const a = i * 0.2, r = 8 + a * 1.7; return `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; }).join('');

export const M297PocketWatch: React.FC = () => {
  const t = useT();
  const an = 13 * wave(t, 2), lag = 5 * wave(t, 2, -0.09), bal = 130 * wave(t, 10), gl = wave(t, 2, 0.05);
  const Gear = ({x, y, n, r, h, a, c = 'url(#gd)', k = 5}: {x: number; y: number; n: number; r: number; h: number; a: number; c?: string; k?: number}) => <g transform={`translate(${x} ${y})`}><path d={gear(n, r, h)} fill="#1a0a10" opacity={0.55} transform={`translate(4 6) rotate(${a})`} /><g transform={`rotate(${a})`}><path d={gear(n, r, h)} fill={c} stroke="#5a3408" strokeWidth={1.4} /><circle r={r * 0.76} fill="#2a1218" /><circle r={r * 0.24} fill={c} />{Array.from({length: k}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / k})`} d={`M${-r * 0.06} ${-r * 0.1}L${-r * 0.09} ${-r * 0.8}H${r * 0.09}L${r * 0.06} ${-r * 0.1}Z`} fill={c} />)}</g><circle r={r * 0.1} fill="#d8455f" /><circle cx={-r * 0.03} cy={-r * 0.03} r={r * 0.035} fill="#fff" /></g>;
  const NL = 12;
  return (
    <AbsoluteFill style={{background: '#2a0a16'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.6" cy="0.5" r="0.85"><stop offset="0" stopColor="#7a1f3a" /><stop offset="0.5" stopColor="#40101f" /><stop offset="1" stopColor="#14050b" /></radialGradient>
          <linearGradient id="sv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset={0.22 + 0.05 * gl} stopColor="#a9adb8" /><stop offset={0.45 + 0.07 * gl} stopColor="#f2f3f8" /><stop offset="0.72" stopColor="#6d7080" /><stop offset="1" stopColor="#c9ccd6" /></linearGradient>
          <linearGradient id="sv2" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#f4f5fa" /><stop offset="0.5" stopColor="#8d909e" /><stop offset="1" stopColor="#3d404c" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.45" stopColor="#d9a243" /><stop offset="1" stopColor="#8a5614" /></linearGradient>
          <radialGradient id="fc" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#fffdf6" /><stop offset="1" stopColor="#ddd6cc" /></radialGradient>
          <radialGradient id="bk"><stop offset="0.6" stopColor="#fff" stopOpacity="0.6" /><stop offset="0.92" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.42" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <clipPath id="fcp"><circle r={196} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOK.map((b, i) => <g key={i}><circle cx={b.x + wave(t, 1, b.p) * 18} cy={b.y + wave(t, 1, b.p + 0.3) * 12} r={b.r} fill={b.c} opacity={b.o * (0.85 + 0.25 * wave(t, b.k, b.p))} /><circle cx={b.x + wave(t, 1, b.p) * 18} cy={b.y + wave(t, 1, b.p + 0.3) * 12} r={b.r} fill="none" stroke={b.c} strokeWidth={2.4} opacity={b.o * 1.3} /></g>)}
        <g transform={`translate(${PX} ${PY}) rotate(${an})`}>
          {/* rantai */}
          {Array.from({length: NL}, (_, i) => { const y = 250 + i * 34; return i % 2 ? <g key={i} transform={`translate(0 ${y})`}><rect x={-5} y={-21} width={10} height={42} rx={5} fill="url(#sv2)" stroke="#2f313b" strokeWidth={1.4} /></g> : <g key={i} transform={`translate(0 ${y})`}><ellipse rx={13} ry={22} fill="none" stroke="#2f313b" strokeWidth={10} /><ellipse rx={13} ry={22} fill="none" stroke="url(#sv)" strokeWidth={7} /></g>; })}
          <g transform={`translate(0 ${L - 30}) rotate(${lag})`}>
            <circle cy={-2} r={33} fill="none" stroke="#2f313b" strokeWidth={16} /><circle cy={-2} r={33} fill="none" stroke="url(#sv)" strokeWidth={12} />
            <rect x={-19} y={26} width={38} height={36} rx={8} fill="url(#sv)" stroke="#2f313b" strokeWidth={2} />{[-12, -6, 0, 6, 12].map((x) => <path key={x} d={`M${x} 28V60`} stroke="#4a4d5a" strokeWidth={2} />)}
            <g transform="translate(0 300)">
              <circle r={252} fill="#12040a" opacity={0.4} transform="translate(10 16)" /><circle r={248} fill="url(#sv)" /><circle r={240} fill="url(#sv2)" /><circle r={232} fill="url(#sv)" />
              {/* ukiran arabesque pada bezel */}
              {Array.from({length: 24}, (_, i) => <g key={i} transform={`rotate(${i * 15})`}><path d="M-22 -210C-12 -228 8 -228 10 -214C10 -206 0 -206 0 -213M10 -214C20 -222 26 -218 28 -208" fill="none" stroke="#3d404c" strokeWidth={3} strokeLinecap="round" /><circle cy={-226} r={2.6} fill="#3d404c" /></g>)}
              <circle r={203} fill="#3d404c" /><circle r={198} fill="url(#fc)" />
              <g clipPath="url(#fcp)">
                {Array.from({length: 60}, (_, i) => i % 5 ? <path key={i} transform={`rotate(${i * 6})`} d="M0 -190V-180" stroke="#5a2030" strokeWidth={2.4} /> : <g key={i} transform={`rotate(${i * 6})`}><path d="M0 -190L9 -168L0 -146L-9 -168Z" fill={i % 15 ? '#8a2f48' : '#1f1d2b'} /></g>)}
                {/* bukaan mekanisme */}
                <circle r={128} fill="#1f0b12" /><circle r={128} fill="none" stroke="url(#gd)" strokeWidth={7} /><circle r={116} fill="none" stroke="#5a3408" strokeWidth={2} />
                <g clipPath="circle(122px)"><Gear x={-62} y={-54} n={32} r={62} h={8} a={t * 360} /><Gear x={48} y={-72} n={20} r={38} h={7} a={-t * 540} c="url(#sv)" k={4} /><Gear x={80} y={6} n={24} r={34} h={6} a={t * 360} k={3} />
                  <path d="M-118 60C-60 30 0 30 30 58C50 84 40 116 10 128H-118Z" fill="url(#sv2)" stroke="#2f313b" strokeWidth={2} opacity={0.95} />{[[-90, 74], [-64, 98]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><circle r={8} fill="#4a6fd0" /><path d="M-6 -4L6 4" stroke="#1d2a5c" strokeWidth={3} /></g>)}
                  {/* roda imbang */}
                  <g transform="translate(22 58)"><circle r={58} fill="none" stroke="#1a0a10" strokeWidth={10} opacity={0.5} cx={4} cy={6} /><g transform={`rotate(${bal})`}><circle r={56} fill="none" stroke="url(#gd)" strokeWidth={9} /><path d="M-54 0H54" stroke="#e0ad52" strokeWidth={7} />{Array.from({length: 12}, (_, i) => <circle key={i} cx={56 * Math.cos((i * TAU) / 12)} cy={56 * Math.sin((i * TAU) / 12)} r={3.6} fill="#fff0b8" />)}</g><g transform={`rotate(${bal * 0.5}) scale(${0.94 + 0.08 * wave(t, 10)})`}><path d={SPIR} fill="none" stroke="#4a6fd0" strokeWidth={2.4} /></g><circle r={9} fill="#d8455f" /><circle cx={-3} cy={-3} r={3} fill="#fff" /></g></g>
                {/* jarum */}
                <g transform="rotate(-52)"><path d="M-7 24L-5 -70C-16 -80 -12 -98 0 -112C12 -98 16 -80 5 -70L7 24Z" fill="#1f1d2b" /></g><g transform={`rotate(${t * 360 + 60})`}><path d="M-5 34L-3 -118C-11 -128 -8 -146 0 -168C8 -146 11 -128 3 -118L5 34Z" fill="#1f1d2b" /></g><circle r={12} fill="url(#gd)" stroke="#5a3408" strokeWidth={2} />
              </g>
              <circle r={198} fill="url(#gs)" /><path d={`M${-150 + gl * 24} -110A186 186 0 0 1 ${-20 + gl * 24} -184`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} />
            </g>
          </g>
        </g>
        {BOK.slice(0, 7).map((b, i) => <circle key={i} cx={(b.x * 1.7) % W + wave(t, 1, b.p) * 40} cy={H - 20 - (b.y % 130)} r={b.r * 1.5} fill={b.c} opacity={0.07} />)}
      </svg>
    </AbsoluteFill>
  );
};
