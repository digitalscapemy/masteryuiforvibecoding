import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kartun vektor tebal: pelet makanan jatuh ke kolam, mulut ikan timbul bergilir dan meninggalkan riak. */
const INK = '#143a44';
const FX = [{x: 760, y: 720, s: 1.05, p: 0.02, c: 0}, {x: 1130, y: 640, s: 0.92, p: 0.3, c: 1}, {x: 1500, y: 720, s: 1.1, p: 0.62, c: 0}, {x: 960, y: 890, s: 1.25, p: 0.48, c: 1}, {x: 1350, y: 900, s: 1.3, p: 0.14, c: 0}, {x: 1700, y: 890, s: 1.15, p: 0.82, c: 1}, {x: 560, y: 900, s: 1.15, p: 0.72, c: 1}];
const COL = [['#f08a2c', '#ffc05a', '#c9601a'], ['#5a7f8d', '#a8c9c9', '#3c5b69']];
const r = mulberry32(5);
const PEL = Array.from({length: 58}, () => ({x: 640 + r() * 1080, y: 600 + r() * 380, ph: r(), k: 2, s: 11 + r() * 8, a: r() * 360, d: (r() - 0.5) * 120}));
const FLO = Array.from({length: 26}, () => ({x: 560 + r() * 1240, y: 590 + r() * 420, s: 9 + r() * 6, ph: r()}));
const ease = (v: number) => { const c = Math.max(0, Math.min(1, v)); return c * c * (3 - 2 * c); };
export const F318PelletSplash: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#2cb1ab'}}>
      <defs>
        <linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fdccb" /><stop offset="1" stopColor="#149399" /></linearGradient>
        {FX.map((f, i) => <clipPath key={i} id={`f${i}`}><rect x={-200} y={-420} width={400} height={420} /></clipPath>)}
      </defs>
      <rect width={W} height={H} fill="url(#w)" />
      {/* tebing + rumput atas */}
      <path d="M0 0H1920V250C1600 330 1300 270 960 300C600 330 300 270 0 340Z" fill={INK} opacity={0.25} transform="translate(0 34)" />
      <path d="M0 0H1920V250C1600 330 1300 270 960 300C600 330 300 270 0 340Z" fill="#c98f53" stroke={INK} strokeWidth={10} /><path d="M0 0H1920V206C1600 286 1300 226 960 256C600 286 300 226 0 296Z" fill="#ffe08c" />
      {Array.from({length: 34}, (_, i) => { const x = i * 58 + 10, y = 262 + 26 * Math.sin(x / 260 + 2.4) - (x > 960 ? 26 : 0) * 0.4, w = wave(t, 2, i * 0.11) * 9; return <path key={i} d={`M${x - 24} ${y + 22}Q${x - 20} ${y - 12} ${x - 34 + w} ${y - 34}Q${x - 8} ${y - 18} ${x - 4} ${y + 4}Q${x - 2} ${y - 34} ${x + 8 + w} ${y - 56}Q${x + 16} ${y - 20} ${x + 12} ${y + 4}Q${x + 22} ${y - 14} ${x + 36 + w} ${y - 26}Q${x + 30} ${y + 4} ${x + 24} ${y + 22}Z`} fill={i % 2 ? '#5fae4a' : '#7cc653'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />; })}
      {/* air: garis tenang */}
      {Array.from({length: 22}, (_, i) => { const x = (i * 401) % 1900, y = 400 + ((i * 97) % 650), w = wave(t, 1, i * 0.19) * 26; return <path key={i} d={`M${x + w} ${y}h${70 + (i * 31) % 90}`} stroke="#d5fff2" strokeWidth={9} strokeLinecap="round" opacity={0.4} />; })}
      {/* pelet terapung */}
      {FLO.map((p, i) => { let near = 0; FX.forEach((f) => { const v = ((t * 2 - f.p) % 1 + 1) % 1; if (Math.abs(p.x - f.x) < 105 && Math.abs(p.y - f.y) < 60) near = Math.max(near, Math.exp(-(((v - 0.3) / 0.16) ** 2))); }); return <g key={i} transform={`translate(${p.x + wave(t, 1, p.ph) * 7} ${p.y + wave(t, 2, p.ph) * 4}) scale(${1 - near})`}><ellipse cx={0} cy={5} rx={p.s + 9} ry={(p.s + 9) * 0.45} fill="none" stroke="#d5fff2" strokeWidth={4} opacity={0.7} /><circle r={p.s} fill="#a2592b" stroke={INK} strokeWidth={5} /><circle cx={-3} cy={-4} r={3.6} fill="#f0b069" /></g>; })}
      {/* ikan */}
      {FX.map((f, i) => {
        const v = ((t * 2 - f.p) % 1 + 1) % 1, up = ease(v / 0.22) * (1 - ease((v - 0.42) / 0.22)), op = 0.35 + 0.65 * ease(v / 0.2) * (1 - ease((v - 0.3) / 0.12)), c = COL[f.c];
        return <g key={i} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
          {/* bayang ikan di bawah air */}
          <path d={`M-40 24C-70 60 -66 120 -20 160L-46 196H40L16 160C64 120 70 60 40 24Z`} fill={INK} opacity={0.16 + 0.1 * up} />
          {[0, 1].map((k) => { const u = (((t * 2 - f.p - 0.12) + k / 2) % 1 + 1) % 1; return <ellipse key={k} rx={70 + u * 120} ry={18 + u * 34} cy={4} fill="none" stroke="#e6fff6" strokeWidth={11 * (1 - u)} opacity={Math.min(1, u * 6) * (0.3 + up * 0.7)} />; })}
          <g clipPath={`url(#f${i})`}><g transform={`translate(0 ${150 - up * 150}) rotate(${(i % 2 ? 1 : -1) * 7 * up})`}>
            <path d="M-78 40C-86 -30 -64 -96 -44 -128C-20 -146 20 -146 44 -128C64 -96 86 -30 78 40Z" fill={c[0]} stroke={INK} strokeWidth={10} /><path d="M-52 40C-56 -20 -44 -70 -30 -96C-10 -84 10 -84 30 -96C44 -70 56 -20 52 40Z" fill={c[1]} />
            <path d="M-72 -20C-98 -8 -112 14 -116 38L-76 30ZM72 -20C98 -8 112 14 116 38L76 30Z" fill={c[2]} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <ellipse cx={0} cy={-128} rx={44} ry={12 + 22 * op} fill={c[2]} stroke={INK} strokeWidth={10} /><ellipse cx={0} cy={-126} rx={30} ry={4 + 17 * op} fill="#5a1f2a" /><ellipse cx={0} cy={-114 + 6 * op} rx={17} ry={6 * op} fill="#ff8a8a" />
            {[-1, 1].map((s) => <g key={s}><circle cx={s * 50} cy={-74} r={18} fill="#fff" stroke={INK} strokeWidth={7} /><circle cx={s * 50} cy={-79} r={8} fill={INK} /></g>)}
            <path d="M-20 -60q20 12 40 0M-24 -34q24 14 48 0M-26 -8q26 14 52 0" stroke={c[0]} strokeWidth={6} fill="none" strokeLinecap="round" />
          </g></g>
          <path opacity={Math.min(1, up * 12)} d={`M${-92 * up - 1} 6Q${-60 * up} ${-26 * up} ${-30 * up} 2Q0 ${-18 * up} ${30 * up} 2Q${60 * up} ${-26 * up} ${92 * up + 1} 6Q0 ${34 * up} ${-92 * up - 1} 6Z`} fill="#e6fff6" stroke={INK} strokeWidth={7 * Math.min(1, up * 3)} strokeLinejoin="round" />
          {Array.from({length: 6}, (_, k) => { const u = Math.max(0, Math.min(1, v / 0.4)), d = (k - 2.5) * 42; return v < 0.4 ? <circle key={k} cx={d * (0.7 + u)} cy={-(200 + (k * 97) % 210) * u * (1 - u) * 1.4 - 8} r={10 * Math.sin(Math.PI * u)} fill="#e6fff6" stroke={INK} strokeWidth={4 * Math.sin(Math.PI * u)} /> : null; })}
        </g>;
      })}
      {/* pelet jatuh dalam lengkung */}
      {PEL.map((p, i) => { const u = (t * p.k + p.ph) % 1; if (u > 0.55) { const q = (u - 0.55) / 0.45; return <ellipse key={i} cx={p.x} cy={p.y} rx={6 + q * 34} ry={2 + q * 12} fill="none" stroke="#e6fff6" strokeWidth={6 * (1 - q)} />; } const q = u / 0.55; return <g key={i} transform={`translate(${p.x + p.d * (1 - q) - 260 * (1 - q)} ${p.y - 900 * (1 - q * q)}) rotate(${p.a + q * 360})`}><rect x={-p.s} y={-p.s * 0.8} width={p.s * 2} height={p.s * 1.6} rx={p.s * 0.6} fill="#a2592b" stroke={INK} strokeWidth={5} /><circle cx={-4} cy={-4} r={3.4} fill="#f0b069" /></g>; })}
    </svg>
  );
};
void TAU; void H;
