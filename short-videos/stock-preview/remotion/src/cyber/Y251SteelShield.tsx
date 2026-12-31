import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Perisai keluli menepis anak panah merah yang datang dari kanan; percikan dan gelombang pada setiap hentaman. */
const X = 1060, Y = 540, R = mulberry32(251);
const AR = Array.from({length: 9}, (_, i) => ({p: (i * 2 % 9) / 9, y: -250 + ((i * 137) % 500), k: 3, b: R() > 0.5 ? 1 : -1, dy: (R() - 0.5) * 240, q: R()}));
const SPK = Array.from({length: 14}, (_, i) => ({a: -1.2 + (i / 13) * 2.4, v: 120 + R() * 220, s: 3 + R() * 5}));
const HEX = Array.from({length: 26}, () => ({x: R() * W, y: R() * H, r: 30 + R() * 60, p: R()}));
const SH = 'M0 -350C90 -300 190 -280 280 -290C300 -60 250 190 0 370C-250 190 -300 -60 -280 -290C-190 -280 -90 -300 0 -350Z';
const edge = (y: number) => 268 - Math.max(0, (y - 20) / 330) ** 2 * 190;
const Arrow: React.FC = () => <g><path d="M0 0L46 -19L36 0L46 19Z" fill="#ffd4cb" /><path d="M0 0L46 -19L36 0Z" fill="#fff" /><rect x={34} y={-5} width={170} height={10} fill="url(#sh)" /><path d="M176 0L214 -24H250L216 0L250 24H214Z" fill="#ff3b30" /><path d="M176 0L214 -24H250L216 0Z" fill="#ff7a6e" /></g>;

export const Y251SteelShield: React.FC = () => {
  const t = useT();
  const hits = AR.map((a) => { const u = (a.p + t * a.k) % 1; return {...a, u, h: u > 0.5 ? (u - 0.5) / 0.5 : -1}; });
  const kick = hits.reduce((s, a) => s + (a.h >= 0 ? Math.exp(-a.h * 14) * Math.min(1, a.h * 30) : 0), 0);
  return (
    <AbsoluteFill style={{background: '#070a14'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.55" cy="0.5" r="0.8"><stop offset="0" stopColor="#1f3f7a" /><stop offset="0.45" stopColor="#0e1c3c" /><stop offset="1" stopColor="#050811" /></radialGradient>
          <radialGradient id="rd" cx="1" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff3b30" stopOpacity="0.5" /><stop offset="1" stopColor="#ff3b30" stopOpacity="0" /></radialGradient>
          <linearGradient id="st" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f6fbff" /><stop offset="0.2" stopColor="#9fb4c8" /><stop offset="0.38" stopColor="#e8f1f8" /><stop offset="0.55" stopColor="#74899f" /><stop offset="0.78" stopColor="#c0d0de" /><stop offset="1" stopColor="#4d6178" /></linearGradient>
          <linearGradient id="s2" x1="1" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#dfeaf3" /><stop offset="0.4" stopColor="#6a8199" /><stop offset="0.7" stopColor="#a9bccd" /><stop offset="1" stopColor="#3b4d61" /></linearGradient>
          <linearGradient id="bl" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#4da3ff" /><stop offset="1" stopColor="#123f9c" /></linearGradient>
          <linearGradient id="sh" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ff9c90" /><stop offset="1" stopColor="#8f1712" /></linearGradient>
          <linearGradient id="sw" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <radialGradient id="fl"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor="#ffd98a" stopOpacity="0.8" /><stop offset="1" stopColor="#ff7a3a" stopOpacity="0" /></radialGradient>
          <clipPath id="c"><path d={SH} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#rd)" opacity={0.75 + 0.2 * wave(t, 2)} />
        {HEX.map((h, i) => <path key={i} d={'M' + [0, 1, 2, 3, 4, 5].map((k) => `${h.x + Math.cos((k * TAU) / 6) * h.r} ${h.y + Math.sin((k * TAU) / 6) * h.r}`).join('L') + 'Z'} fill="none" stroke="#5d8fd6" strokeWidth={2} opacity={0.12 + 0.1 * wave(t, 1, h.p)} />)}
        <ellipse cx={X} cy={985} rx={330} ry={34} fill="#000" opacity={0.5} />
        {[0, 0.5].map((p) => { const u = (t * 2 + p) % 1; return <path key={p} d={SH} transform={`translate(${X} ${Y}) scale(${1 + u * 0.45})`} fill="none" stroke="#4da3ff" strokeWidth={6 * (1 - u)} opacity={(1 - u) * 0.45} />; })}
        <g transform={`translate(${X - kick * 11} ${Y}) rotate(${-kick * 1.1})`}>
          <path d={SH} fill="#000" opacity={0.5} transform="translate(-22 26)" /><path d={SH} fill="url(#s2)" /><path d={SH} fill="none" stroke="#f3f9ff" strokeWidth={5} opacity={0.8} />
          <g transform="scale(0.88)"><path d={SH} fill="#24364d" /><g transform="scale(0.965)"><path d={SH} fill="url(#st)" /></g></g>
          <g transform="scale(0.62)"><path d={SH} fill="#0c2a63" /><g transform="scale(0.95)"><path d={SH} fill="url(#bl)" /><path d="M0 -350C90 -300 190 -280 280 -290C300 -60 250 190 0 370Z" fill="#081f52" opacity={0.42} /></g></g>
          <path d="M-88 10L-24 78L100 -74" fill="none" stroke="#0a2050" strokeWidth={48} strokeLinecap="round" strokeLinejoin="round" transform="translate(5 9)" opacity={0.6} /><path d="M-88 10L-24 78L100 -74" fill="none" stroke="#f3f9ff" strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
          {[[-238, -248], [238, -248], [0, -306], [-250, -60], [250, -60], [-176, 170], [176, 170], [0, 318]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={12} fill="#2a3b50" /><circle cx={x - 1} cy={y - 2} r={9} fill="#dfeaf3" /></g>)}
          <g clipPath="url(#c)"><path transform={`translate(${-700 + ((t * 2) % 1) * 1400} 0) skewX(-20)`} d="M-70 -400H70V400H-70Z" fill="url(#sw)" /></g>
        </g>
        {hits.map((a, i) => {
          const ex = X + edge(a.y) + 6, ey = Y + a.y;
          if (a.h < 0) { const q = a.u / 0.5; return <g key={i} transform={`translate(${W + 60 - (W + 60 - ex) * q} ${ey})`}><path d="M250 -4L620 0L250 4Z" fill="#ff5a4d" opacity={0.4} /><Arrow /></g>; }
          const h = a.h, x = ex + 420 * h, y = ey + a.dy * h - 180 * h + 760 * h * h;
          return <g key={i}><g transform={`translate(${x} ${y}) rotate(${a.b * 620 * h})`} opacity={Math.min(1, (1 - h) * 3)}><Arrow /></g><circle cx={ex} cy={ey} r={150 * Math.min(1, h * 6 + 0.3)} fill="url(#fl)" opacity={Math.max(0, 1 - h * 5)} />{h < 0.5 ? SPK.map((s, k) => { const d = 1 - (1 - h * 2) ** 2; return <path key={k} d={`M${ex + Math.cos(s.a) * s.v * d * 0.7} ${ey + Math.sin(s.a) * s.v * d * 0.7 + 90 * h * h}L${ex + Math.cos(s.a) * s.v * d} ${ey + Math.sin(s.a) * s.v * d + 120 * h * h}`} stroke={k % 3 ? '#ffcf7a' : '#fff'} strokeWidth={s.s * (1 - h * 2)} strokeLinecap="round" />; }) : null}</g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
