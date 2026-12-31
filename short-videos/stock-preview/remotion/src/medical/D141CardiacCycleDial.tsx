import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Dail infografik kitaran jantung: jarum mengelilingi gelang fasa, gelombang tekanan radial, hati kecil di pusat menguncup ikut fasa. */
const P = (r: number, a: number) => `${(Math.sin(a) * r).toFixed(2)} ${(-Math.cos(a) * r).toFixed(2)}`;
const arc = (r0: number, r1: number, a: number, b: number) => `M${P(r1, a)}A${r1} ${r1} 0 ${b - a > Math.PI ? 1 : 0} 1 ${P(r1, b)}L${P(r0, b)}A${r0} ${r0} 0 ${b - a > Math.PI ? 1 : 0} 0 ${P(r0, a)}Z`;
const PH = [[0, 0.1, '#f2b45a'], [0.1, 0.17, '#e98a5b'], [0.17, 0.44, '#e25b57'], [0.44, 0.53, '#b7607e'], [0.53, 0.78, '#2f9c98'], [0.78, 1, '#7cc7bd']] as [number, number, string][];
const g = (u: number, c: number, w: number) => { const d = ((((u - c) % 1) + 1.5) % 1) - 0.5; return Math.exp(-((d / w) ** 2)); };
const pres = (u: number) => 0.12 + 0.16 * g(u, 0.05, 0.05) + 0.92 * g(u, 0.29, 0.105) + 0.2 * g(u, 0.19, 0.05);
const vol = (u: number) => 0.86 - 0.56 * (0.5 - 0.5 * Math.cos(TAU * Math.min(1, Math.max(0, u < 0.47 ? (u - 0.15) / 0.64 : 0.5 + (u - 0.47) / 1.06)))) + 0.05 * g(u, 0.05, 0.05);
const ecg = (u: number) => 26 * g(u, 0.98, 0.022) - 14 * g(u, 0.108, 0.006) + 92 * g(u, 0.122, 0.009) - 26 * g(u, 0.138, 0.008) + 28 * g(u, 0.4, 0.034);
const rad = (f: (u: number) => number, r0: number, k: number) => Array.from({length: 361}, (_, i) => `${i ? 'L' : 'M'}${P(r0 + f(i / 360) * k, (i / 360) * TAU)}`).join('') + 'Z';
const D1 = rad(pres, 252, 104), D2 = rad(vol, 252, 104), D3 = rad(ecg, 214, 0.34);
export const D141CardiacCycleDial: React.FC = () => {
  const t = useT(), N = 5, u = (t * N) % 1, a = u * TAU, ve = 1 - 0.24 * (0.86 - vol(u)) / 0.56, at = 1 - 0.13 * g(u, 0.05, 0.05);
  return (
    <AbsoluteFill style={{background: '#fbf5ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.34" cy="0.5" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#faf3e6" /><stop offset="1" stopColor="#ecdcc3" /></radialGradient>
          <radialGradient id="sh"><stop offset="0.8" stopColor="#8a6a4c" stopOpacity="0.28" /><stop offset="1" stopColor="#8a6a4c" stopOpacity="0" /></radialGradient>
          <linearGradient id="hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58b7e" /><stop offset="1" stopColor="#c93f4c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => Array.from({length: 14}, (_, q) => <circle key={`${i}${q}`} cx={1230 + q * 52} cy={330 + i * 52} r={3.4} fill="#d9c3a2" opacity={0.35} />))}
        <circle cx={666} cy={556} r={520} fill="url(#sh)" />
        <g transform="translate(660 540)" strokeLinejoin="round">
          <circle r={488} fill="#fffdf8" />
          {PH.map(([x, y, c], i) => { const on = Math.max(0, Math.min(1, (u - x) / 0.016, (y - u) / 0.016)), gp = 0.006; return <path key={i} d={arc(402, 458 + on * 18, (x + gp) * TAU, (y - gp) * TAU)} fill={c} opacity={0.62 + 0.38 * on} stroke={c} strokeWidth={6} />; })}
          {/* ikon injap pada setiap fasa: palang tertutup atau anak panah terbuka */}
          {PH.map(([x, y], i) => { const m = ((x + y) / 2) * TAU, s = 1 + 0.25 * Math.max(0, Math.min(1, (u - x) / 0.016, (y - u) / 0.016)); if (y - x < 0.08) return null; return <g key={i} transform={`translate(${Math.sin(m) * 431} ${-Math.cos(m) * 431}) rotate(${(m * 360) / TAU + (i === 2 ? 0 : i > 3 || i === 0 ? 180 : 0)}) scale(${s})`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round">{i === 3 ? <path d="M-14 0H14M-14 -8V8M14 -8V8" /> : <path d="M0 14V-14M-10 -4L0 -15L10 -4" />}</g>; })}
          {Array.from({length: 60}, (_, i) => { const q = (i / 60) * TAU, b = i % 5 === 0; return <path key={i} d={`M${P(388, q)}L${P(b ? 370 : 379, q)}`} stroke="#5b4a3e" strokeWidth={b ? 5 : 2.4} strokeLinecap="round" opacity={0.7} />; })}
          {[252, 304, 356].map((r) => <circle key={r} r={r} fill="none" stroke="#e3d3bb" strokeWidth={2.5} strokeDasharray="4 9" />)}
          <path d={D2 + `M${P(252, 0)}A252 252 0 1 0 ${P(252, Math.PI)}A252 252 0 1 0 ${P(252, 0)}Z`} fillRule="evenodd" fill="#2f9c98" opacity={0.2} /><path d={D2} fill="none" stroke="#2f9c98" strokeWidth={6} />
          <path d={D1} fill="#e25b57" fillOpacity={0.12} stroke="#e25b57" strokeWidth={7} /><path d={D3} fill="none" stroke="#5b4a3e" strokeWidth={4.5} />
          <path d={arc(196, 366, a - 0.5, a)} fill="#e25b57" opacity={0.08} /><path d={arc(196, 366, a - 0.22, a)} fill="#e25b57" opacity={0.1} />
          <circle r={176} fill="#fffaf0" stroke="#e3d3bb" strokeWidth={4} />
          {/* hati kecil: atrium dan ventrikel mengecut berasingan */}
          <g transform="translate(0 6)"><path d="M-46 -52C-60 -98 -64 -116 -60 -134M34 -58C30 -110 70 -130 92 -104M0 -60V-138" stroke="#c93f4c" strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-46 -52C-60 -98 -64 -116 -60 -134" stroke="#5a95b8" strokeWidth={24} fill="none" strokeLinecap="round" />
            <g transform={`translate(0 -34) scale(${at})`}><ellipse cx={-52} rx={52} ry={42} fill="#7fb4d0" stroke="#fffaf0" strokeWidth={6} /><ellipse cx={52} rx={52} ry={42} fill="#f28478" stroke="#fffaf0" strokeWidth={6} /></g>
            <g transform={`translate(0 -20) scale(${ve})`}><path d="M-104 0C-104 74 -40 122 14 150C70 116 106 70 104 0Z" fill="url(#hr)" stroke="#fffaf0" strokeWidth={6} /><path d="M-86 10C-80 62 -44 92 -8 112L-2 10Z" fill="#5a95b8" /><path d="M14 10L22 112C62 84 82 54 84 10Z" fill="#8f1f36" /></g></g>
          {/* jarum */}
          <g transform={`rotate(${u * 360})`}><path d="M-9 -186L0 -396L9 -186Z" fill="#3e332c" /><circle cy={-394} r={13} fill="#fffaf0" stroke="#3e332c" strokeWidth={7} /></g>
          {[[pres, 252, '#e25b57'], [vol, 252, '#2f9c98']].map(([f, r, c], i) => { const q = (r as number) + (f as (x: number) => number)(u) * 104; return <circle key={i} cx={Math.sin(a) * q} cy={-Math.cos(a) * q} r={12} fill={c as string} stroke="#fff" strokeWidth={5} />; })}
        </g>
        {/* bar tahap di kanan */}
        {[[pres(u), '#e25b57'], [vol(u), '#2f9c98'], [Math.min(1, Math.max(0.05, 0.12 + ecg(u) / 100)), '#5b4a3e']].map(([v, c], i) => <g key={i} transform={`translate(1290 ${430 + i * 90})`}><circle cx={-6} cy={0} r={13} fill={c as string} /><rect x={36} y={-13} width={420} height={26} rx={13} fill="#ead9bd" /><rect x={36} y={-13} width={Math.max(26, 420 * Math.min(1, v as number))} height={26} rx={13} fill={c as string} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
