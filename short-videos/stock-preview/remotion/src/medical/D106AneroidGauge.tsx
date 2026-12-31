import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Tolok tekanan darah aneroid: jarum naik bila pam dimampat, turun perlahan sambil berdenyut; dail tanpa angka. */
const ease = (x: number) => x * x * (3 - 2 * x);
const level = (t: number) => (t < 0.32 ? ease(t / 0.32) * (1 - 0) - 0.02 * Math.sin((t / 0.32) * TAU * 4) * Math.sin((Math.PI * t) / 0.32) : 1 - ease((t - 0.32) / 0.68) + 0.022 * Math.sin(((t - 0.32) / 0.68) * TAU * 9) * Math.sin((Math.PI * (t - 0.32)) / 0.68));
export const D106AneroidGauge: React.FC = () => {
  const t = useT(), L = level(t), ang = -140 + 235 * L, sq = t < 0.32 ? 0.5 - 0.5 * Math.cos((t / 0.32) * TAU * 4) : 0;
  const A = (d: number, r: number) => [Math.sin((d * Math.PI) / 180) * r, -Math.cos((d * Math.PI) / 180) * r];
  const arc = (a: number, b: number, r: number) => { const [x, y] = A(a, r), [u, v] = A(b, r); return `M${x} ${y}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${u} ${v}`; };
  const hose = 'M1290 905C1290 1010 1120 1040 960 985C800 930 700 830 590 800';
  return (
    <AbsoluteFill style={{background: '#0f2138'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.68" cy="0.38" r="0.85"><stop offset="0" stopColor="#36567d" /><stop offset="0.5" stopColor="#1b3352" /><stop offset="1" stopColor="#0a1628" /></radialGradient>
          <linearGradient id="cr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.22" stopColor="#9fb0c0" /><stop offset="0.42" stopColor="#f2f7fb" /><stop offset="0.6" stopColor="#5a6b7c" /><stop offset="0.8" stopColor="#c9d5df" /><stop offset="1" stopColor="#3b4958" /></linearGradient>
          <linearGradient id="cr2" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#f7fbff" /><stop offset="0.5" stopColor="#6f8192" /><stop offset="1" stopColor="#2d3946" /></linearGradient>
          <radialGradient id="face" cx="0.42" cy="0.36" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#eef2f3" /><stop offset="1" stopColor="#c3ccd2" /></radialGradient>
          <radialGradient id="rub" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stopColor="#6c7f95" /><stop offset="0.35" stopColor="#2f3f54" /><stop offset="1" stopColor="#0d1520" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#02060d" stopOpacity="0.7" /><stop offset="1" stopColor="#02060d" stopOpacity="0" /></radialGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.62" /><stop offset="1" stopColor="#fff" stopOpacity="0.02" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d3654" /><stop offset="1" stopColor="#0a1525" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 830H1920V1080H0Z" fill="url(#tb)" /><path d="M0 830H1920" stroke="#5d83ad" strokeWidth={2} opacity={0.35} />
        <ellipse cx={1330} cy={985} rx={470} ry={52} fill="url(#sh)" /><ellipse cx={430} cy={935} rx={330} ry={46} fill="url(#sh)" />
        {/* hos */}
        <g fill="none" strokeLinecap="round"><path d={hose} stroke="#060b13" strokeWidth={46} /><path d={hose} stroke="#2b3b50" strokeWidth={36} /><path d={hose} transform="translate(-3 -9)" stroke="#7f95ad" strokeWidth={6} opacity={0.7} /></g>
        {/* pam bulb */}
        <g transform="translate(420 800) rotate(-14)">
          <g transform={`scale(${1 + 0.05 * sq} ${1 - 0.27 * sq})`}><path d="M-215 0C-215 -92 -120 -122 -30 -116C70 -110 128 -62 168 -34V34C128 62 70 110 -30 116C-120 122 -215 92 -215 0Z" fill="url(#rub)" />
            {[-120, -70, -20, 30].map((x) => <path key={x} d={`M${x} -112C${x + 34} -50 ${x + 34} 50 ${x} 112`} stroke="#0b121c" strokeWidth={5} fill="none" opacity={0.6} />)}
            <path d="M-170 -52C-120 -92 -40 -96 40 -80" stroke="#b9cbdd" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.55} /></g>
          <rect x={160} y={-34} width={74} height={68} rx={12} fill="url(#cr)" /><g transform={`rotate(${t > 0.32 ? 90 * Math.sin((Math.PI * (t - 0.32)) / 0.68) : 0} 197 -52)`}><rect x={176} y={-62} width={42} height={20} rx={8} fill="url(#cr2)" /></g><rect x={186} y={-52} width={22} height={22} fill="#7b8b9b" />
        </g>
        {/* tolok */}
        <g transform="translate(1290 478)">
          <rect x={-40} y={330} width={80} height={104} rx={12} fill="url(#cr)" /><path d="M-40 362H40M-40 384H40" stroke="#4b5a69" strokeWidth={4} opacity={0.7} />
          <circle r={392} fill="#050b14" opacity={0.4} transform="translate(16 22)" /><circle r={385} fill="url(#cr)" /><circle r={352} fill="url(#cr2)" /><circle r={330} fill="url(#face)" />
          <path d={arc(-140, -48, 262)} stroke="#43b59b" strokeWidth={30} fill="none" /><path d={arc(-45, 20, 262)} stroke="#f2b84b" strokeWidth={30} fill="none" /><path d={arc(23, 140, 262)} stroke="#df4c4c" strokeWidth={30} fill="none" />
          {Array.from({length: 57}, (_, i) => { const d = -140 + i * 5, b = i % 7 === 0, [x, y] = A(d, 312), [u, v] = A(d, b ? 284 : 297); return <path key={i} d={`M${x} ${y}L${u} ${v}`} stroke="#1e2c3a" strokeWidth={b ? 7 : 3} strokeLinecap="round" />; })}
          <path d="M0 150C-62 108 -58 58 -28 58C-12 58 0 70 0 80C0 70 12 58 28 58C58 58 62 108 0 150Z" fill="#df4c4c" transform={`translate(0 105) scale(${1 + 0.13 * Math.max(0, wave(t, 13))}) translate(0 -105)`} opacity={0.92} />
          <g transform={`translate(7 12) rotate(${ang})`} opacity={0.25}><path d="M-9 60L-3 -275L3 -275L9 60Z" /><circle r={36} /></g>
          <g transform={`rotate(${ang})`}><path d="M-10 70L-3 -278H3L10 70Z" fill="#16222f" /><path d="M-10 70L-3 -278H0V70Z" fill="#40536a" /></g><circle r={36} fill="url(#cr)" /><circle r={15} fill="#2c3946" />
          <path d="M-318 -40A320 320 0 0 1 60 -314C-60 -210 -190 -140 -318 -40Z" fill="url(#gl)" /><path d={arc(110, 160, 318)} stroke="#fff" strokeWidth={8} opacity={0.4} fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
