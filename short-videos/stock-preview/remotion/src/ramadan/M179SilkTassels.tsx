import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jumbai sutera pada rel loyang: setiap satu berpusing ulang-alik, benangnya mengembang ketika laju dan berayun. */
const TS = [
  {x: 300, l: 150, s: 0.86, c: ['#0f6b54', '#1f9a78', '#7fe0bd'], p: 0}, {x: 620, l: 260, s: 1.05, c: ['#a01f3c', '#d63a5a', '#ff9db0'], p: 0.18}, {x: 960, l: 110, s: 1.22, c: ['#b47a1a', '#e8b23e', '#fff0b0'], p: 0.36},
  {x: 1300, l: 260, s: 1.05, c: ['#24408e', '#3f68c9', '#a8c4ff'], p: 0.54}, {x: 1620, l: 150, s: 0.86, c: ['#6b2a78', '#9d4bab', '#e6aef0'], p: 0.72},
];
const RN = (() => { const r = mulberry32(6); return Array.from({length: 90}, () => [r(), r(), r()]); })();

const Tassel: React.FC<{d: (typeof TS)[0]; t: number; i: number}> = ({d, t, i}) => {
  const sw = wave(t, 1, d.p) * 4.2, spin = TAU * 1.5 * Math.sin(TAU * (t * 1 + d.p)), v = Math.abs(Math.cos(TAU * (t + d.p))), fl = 0.42 + 0.58 * v * v, lag = -wave(t, 1, d.p + 0.2) * 16;
  const st = RN.slice(0, 64).map((q, k) => { const a = (k / 64) * TAU + spin, z = Math.cos(a), x = Math.sin(a), rr = 0.62 + 0.38 * q[0], L = 262 + q[1] * 26 - fl * 26, B = (52 + 78 * fl) * rr, tw = -Math.cos(TAU * (t + d.p)) * 0.5; return {z, d: `M${(x * 34 * rr).toFixed(1)} 0C${(x * 50).toFixed(1)} 50 ${(Math.sin(a + tw * 0.4) * B * 0.86).toFixed(1)} 130 ${(Math.sin(a + tw) * B + lag).toFixed(1)} ${L}`, c: d.c[q[2] > 0.72 ? 2 : q[2] > 0.36 ? 1 : 0], w: 5 + q[0] * 3}; }).sort((a, b) => a.z - b.z);
  return (
    <g transform={`translate(${d.x} 118) rotate(${sw})`}>
      <path d={`M-7 0V${d.l}M7 0V${d.l}`} stroke={d.c[0]} strokeWidth={9} />{Array.from({length: Math.floor(d.l / 15)}, (_, k) => <path key={k} d={`M-10 ${k * 15 + 4}L10 ${k * 15 + 13}`} stroke={k % 2 ? '#ffe7a0' : d.c[2]} strokeWidth={5} strokeLinecap="round" />)}
      <g transform={`translate(0 ${d.l}) scale(${d.s})`}>
        <circle cy={6} r={20} fill="url(#au)" /><circle cy={6} r={20} fill="none" stroke="#7a5210" strokeWidth={2} />
        <g transform="translate(0 92)">{st.map((s, k) => <path key={k} d={s.d} stroke={s.c} strokeWidth={s.w} strokeOpacity={0.62 + 0.38 * (s.z + 1) / 2} fill="none" strokeLinecap="round" />)}</g>
        <path d="M-22 22C-58 30 -64 74 -44 98H44C64 74 58 30 22 22Z" fill={d.c[0]} />{Array.from({length: 9}, (_, k) => { const a = (k / 9) * TAU + spin, z = Math.cos(a); return z > -0.1 ? <path key={k} d={`M${Math.sin(a) * 20} 23C${Math.sin(a) * 56} 40 ${Math.sin(a) * 58} 76 ${Math.sin(a) * 42} 97`} stroke={k % 3 ? d.c[1] : '#ffe7a0'} strokeWidth={4 + 6 * Math.max(0, z)} fill="none" /> : null; })}
        <path d="M-47 90H47C50 102 50 108 46 116H-46C-50 108 -50 102 -47 90Z" fill="url(#au)" />{Array.from({length: 12}, (_, k) => { const a = (k / 12) * TAU + spin, z = Math.cos(a); return z > 0 ? <ellipse key={k} cx={Math.sin(a) * 42} cy={103} rx={7 * z + 1} ry={8} fill={d.c[1]} stroke="#7a5210" strokeWidth={1.5} /> : null; })}
        <path d="M-34 36C-42 52 -42 68 -34 82" stroke="#fff" strokeOpacity={0.55} strokeWidth={6} strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
};

export const M179SilkTassels: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f3e4d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9cdb6" /><stop offset="0.6" stopColor="#f7e9da" /><stop offset="1" stopColor="#fff7ee" /></linearGradient>
          <linearGradient id="au" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f6318" /><stop offset="0.3" stopColor="#fff0b4" /><stop offset="0.6" stopColor="#d9a53a" /><stop offset="1" stopColor="#7a5210" /></linearGradient>
          <linearGradient id="rl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c2" /><stop offset="0.4" stopColor="#d9a53a" /><stop offset="1" stopColor="#6d470e" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${192 + i * 384} 0)`} opacity={0.5}><path d="M-160 1080V420C-160 250 -70 180 0 120C70 180 160 250 160 420V1080" fill="none" stroke="#e3bfa2" strokeWidth={10} /><path d="M-136 1080V430C-136 270 -60 206 0 152C60 206 136 270 136 430V1080" fill="#fff" opacity={0.25} /></g>)}
        <g opacity={0.17} transform="translate(46 40)">{TS.map((d, i) => <g key={i} transform={`translate(${d.x} 118) rotate(${wave(t, 1, d.p) * 4.2})`}><rect x={-9} width={18} height={d.l} fill="#5a2c14" /><path transform={`translate(0 ${d.l}) scale(${d.s})`} d={`M-22 10C-60 30 -50 90 -46 110C-60 190 ${-60 - 50 * Math.cos(TAU * (t + d.p)) ** 2} 280 ${-60 - 60 * Math.cos(TAU * (t + d.p)) ** 2} 350H${60 + 60 * Math.cos(TAU * (t + d.p)) ** 2}C${60 + 50 * Math.cos(TAU * (t + d.p)) ** 2} 280 60 190 46 110C50 90 60 30 22 10Z`} fill="#5a2c14" /></g>)}</g>
        <rect x={-20} y={86} width={1960} height={34} rx={17} fill="url(#rl)" />{TS.map((d) => <g key={d.x}><rect x={d.x - 24} y={78} width={48} height={52} rx={12} fill="url(#au)" stroke="#7a5210" strokeWidth={2} /><circle cx={d.x} cy={104} r={8} fill={d.c[1]} stroke="#7a5210" strokeWidth={2} /></g>)}
        {TS.map((d, i) => <Tassel key={i} d={d} t={t} i={i} />)}
      </svg>
    </AbsoluteFill>
  );
};
