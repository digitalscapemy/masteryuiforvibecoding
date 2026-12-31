import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pulau kecil Maldives isometrik: masjid batu karang berukir, ombak buih mengelilingi pantai, kawanan ikan berpusing dalam lagun. */
const CX = 1150, CY = 600;
const I = (x: number, y: number, z = 0): [number, number] => [CX + (x - y) * 0.866, CY + (x + y) * 0.5 - z];
const q = (...p: [number, number][]) => 'M' + p.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + 'Z';
const r = mulberry32(28);
const shore = (R: number, k: number, ph: number, t: number) => 'M' + Array.from({length: 72}, (_, i) => { const a = (i / 72) * TAU, w = R * (1 + 0.055 * Math.sin(a * 3 + 1) + 0.035 * Math.sin(a * 5) + k * Math.sin(a * 9 + ph + TAU * t)); return `${(CX + Math.cos(a) * w).toFixed(1)} ${(CY + Math.sin(a) * w * 0.54).toFixed(1)}`; }).join('L') + 'Z';
const FISH = Array.from({length: 34}, (_, i) => ({a: i / 34 * 0.42 + r() * 0.03, R: 640 + r() * 110, s: 0.7 + r() * 0.6, c: ['#ffd34f', '#ff8f5a', '#ffffff', '#ffd34f'][i % 4], p: r()}));
const NET = Array.from({length: 120}, () => ({x: r() * W, y: r() * H, s: 26 + r() * 50, p: r(), a: r() * 60}));
const PALMS = [{x: -245, y: 60, s: 1.15, b: -44}, {x: -190, y: 190, s: 0.95, b: -60}, {x: 230, y: -170, s: 1.1, b: 54}, {x: 60, y: -290, s: 0.9, b: 30}, {x: 300, y: 60, s: 1, b: 60}, {x: -80, y: -280, s: 0.8, b: -26}];
const CORAL = Array.from({length: 26}, (_, i) => { const a = r() * TAU, R = 560 + r() * 260; return {x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R * 0.54, s: 0.6 + r() * 0.9, c: ['#e8798f', '#c96bb0', '#f0a25a', '#5fa88a'][i % 4]}; }).filter((c) => c.y < H + 20);

export const M137CoralIsland: React.FC = () => {
  const t = useT();
  const box = (x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, c: [string, string, string], key?: string) => <g key={key}><path d={q(I(x0, y0, z1), I(x1, y0, z1), I(x1, y1, z1), I(x0, y1, z1))} fill={c[0]} /><path d={q(I(x0, y1, z1), I(x1, y1, z1), I(x1, y1, z0), I(x0, y1, z0))} fill={c[1]} /><path d={q(I(x1, y0, z1), I(x1, y1, z1), I(x1, y1, z0), I(x1, y0, z0))} fill={c[2]} /></g>;
  const ST: [string, string, string] = ['#fbf4e4', '#ece0c8', '#b9ab98'];
  const palm = (p: typeof PALMS[0], i: number) => { const [x, y] = I(p.x, p.y), sw = wave(t, 1, i * 0.17) * 6; return <g key={i} transform={`translate(${x} ${y}) scale(${p.s})`}><ellipse cx={42} cy={12} rx={62} ry={17} fill="#8a6a44" opacity={0.3} /><path d={`M-8 2Q${p.b * 0.1} -100 ${p.b + sw} -190L${p.b + 11 + sw} -188Q${p.b * 0.3 + 12} -96 9 2Z`} fill="#9c7048" /><g transform={`translate(${p.b + 5 + sw} -190)`}>{[-172, -142, -112, -84, -54, -24, 8, 36, 150].map((a, k) => <g key={a} transform={`rotate(${a + wave(t, 2, k * 0.1 + i * 0.2) * 5})`}><path d="M0 0C32 -24 78 -20 108 20C74 6 36 6 0 11Z" fill={k % 2 ? '#3f9a5a' : '#6cc06a'} /><path d="M4 2C36 -10 72 -8 98 12" stroke="#d3f0a4" strokeWidth={2.5} fill="none" opacity={0.7} /></g>)}<circle cx={-7} cy={11} r={9} fill="#7a5a2c" /><circle cx={9} cy={13} r={9} fill="#94703c" /></g></g>; };
  const A = 150, B = 104, WH = 92; // separuh saiz masjid
  const roof = (a: number, b: number, z: number, h: number, a2: number, b2: number, k: string) => <g key={k}><path d={q(I(-a, -b, z), I(a, -b, z), I(a2, -b2, z + h), I(-a2, -b2, z + h))} fill="#8fa8a4" /><path d={q(I(-a, b, z), I(a, b, z), I(a2, b2, z + h), I(-a2, b2, z + h))} fill="#e8f2ec" /><path d={q(I(a, -b, z), I(a, b, z), I(a2, b2, z + h), I(a2, -b2, z + h))} fill="#9cbcb8" /><path d={Array.from({length: 15}, (_, i) => { const u = -1 + (i * 2) / 14, p0 = I(a * u, b, z), p1 = I(a2 * u, b2, z + h); return `M${p0.join(' ')}L${p1.join(' ')}`; }).join('')} stroke="#a9c4c0" strokeWidth={2.6} /><path d={Array.from({length: 10}, (_, i) => { const u = -1 + (i * 2) / 9, p0 = I(a, b * u, z), p1 = I(a2, b2 * u, z + h); return `M${p0.join(' ')}L${p1.join(' ')}`; }).join('')} stroke="#7d9f9b" strokeWidth={2.6} /><path d={`M${I(-a, b, z).join(' ')}L${I(a, b, z).join(' ')}L${I(a, -b, z).join(' ')}`} stroke="#c9574a" strokeWidth={9} fill="none" strokeLinejoin="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#1fa9c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="se" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="1250" gradientTransform={`translate(0 ${CY * 0.36}) scale(1 0.64)`}><stop offset="0.3" stopColor="#a4f0df" /><stop offset="0.46" stopColor="#52d6d2" /><stop offset="0.66" stopColor="#1fa9c9" /><stop offset="1" stopColor="#0b5f98" /></radialGradient>
          <radialGradient id="sd" cx="0.42" cy="0.36"><stop offset="0" stopColor="#fff8e2" /><stop offset="0.8" stopColor="#f6e2b4" /><stop offset="1" stopColor="#e6c68c" /></radialGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#se)" />
        {NET.map((n, i) => <path key={i} d={`M${-n.s} 0Q${-n.s * 0.4} ${-n.s * 0.5} 0 0T${n.s} 0M0 0Q${n.s * 0.1} ${n.s * 0.4} ${n.s * 0.5} ${n.s * 0.5}`} stroke="#e8fffa" strokeWidth={2.6} fill="none" strokeLinecap="round" transform={`translate(${n.x + wave(t, 1, n.p) * 22} ${n.y + wave(t, 1, n.p + 0.25) * 9}) rotate(${n.a - 30}) scale(1 0.6)`} opacity={0.13 + 0.12 * wave(t, 2, n.p)} />)}
        {CORAL.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y}) scale(${c.s} ${c.s * 0.62})`} opacity={0.5}><circle r={26} fill={c.c} /><circle cx={26} cy={10} r={17} fill={c.c} /><circle cx={-22} cy={13} r={19} fill={c.c} /><circle cx={-6} cy={-7} r={8} fill="#fff" opacity={0.35} /></g>)}
        {/* ikan mengelilingi pulau */}
        {FISH.map((f, i) => { const a = (f.a + t) * TAU, w = Math.sin(TAU * (6 * t + f.p)) * 9, x = CX + Math.cos(a) * f.R, y = CY + Math.sin(a) * f.R * 0.54, dx = -Math.sin(a), dy = Math.cos(a) * 0.54, an = (Math.atan2(dy, dx) * 180) / Math.PI; return <g key={i} transform={`translate(${x} ${y}) rotate(${an}) scale(${f.s})`}><path d="M-24 0Q0 -14 26 0Q0 14 -24 0Z" fill="#0b4f78" opacity={0.28} transform="translate(6 24)" /><path d={`M-20 0L-40 ${-11 + w}L-35 ${w}L-40 ${11 + w}Z`} fill={f.c} opacity={0.85} /><path d="M-24 0Q0 -14 26 0Q0 14 -24 0Z" fill={f.c} opacity={0.95} /><path d="M-2 -9V9M8 -7V7" stroke="#17607f" strokeWidth={3} opacity={0.6} /><circle cx={17} cy={-2} r={2} fill="#17324a" /></g>; })}
        {/* buih ombak melingkar */}
        {[0, 1, 2, 3].map((i) => { const p = (t * 2 + i / 4) % 1; return <path key={i} d={shore(560 - p * 122, 0.012, i * 2, t)} fill="none" stroke="#fff" strokeWidth={4 + p * 9} opacity={Math.sin(p * Math.PI) * 0.8} strokeDasharray={`${60 + i * 26} ${14 + i * 6}`} />; })}
        <path d={shore(440 + wave(t, 2) * 9, 0.012, 0, t)} fill="#dff8ec" opacity={0.75} /><path d={shore(424 + wave(t, 2) * 6, 0.008, 1, t)} fill="#e6c68c" /><path d={shore(408, 0, 0, 0)} fill="url(#sd)" />
        {Array.from({length: 44}, (_, i) => { const a = i * 2.4, R = 130 + ((i * 53) % 250); return <ellipse key={i} cx={CX + Math.cos(a) * R} cy={CY + Math.sin(a) * R * 0.54} rx={8 + (i % 3) * 4} ry={3} fill={i % 2 ? '#fff' : '#d9b87c'} opacity={0.6} />; })}
        <path d={shore(300, 0, 0, 0)} fill="#a5cf7a" opacity={0.55} /><path d={shore(276, 0, 0, 0)} fill="#8fc26a" opacity={0.7} /><path d={q(I(-190, -145), I(190, -145), I(190, 145), I(-190, 145))} fill="#fdf3da" />
        {PALMS.filter((p) => p.x + p.y < -90).map(palm)}
        {/* bayang + masjid */}
        <path d={q(I(150, -104), I(330, 0), I(330, 160), I(150, 104))} fill="#6b6a4a" opacity={0.3} />
        {box(-176, -130, 176, 130, 0, 14, ['#e9dcc0', '#d8c7a4', '#a39378'])}{box(-164, -118, 164, 118, 14, 28, ['#f4ead2', '#e2d3b2', '#ada084'])}
        {box(-A, -B, A, B, 28, 28 + WH, ST)}
        {Array.from({length: 4}, (_, j) => <path key={j} d={`M${I(-A, B, 46 + j * 20).join(' ')}L${I(A, B, 46 + j * 20).join(' ')}L${I(A, -B, 46 + j * 20).join(' ')}`} stroke="#a3937c" strokeWidth={2} fill="none" opacity={0.6} />)}
        {/* ukiran batu karang */}
        {Array.from({length: 12}, (_, i) => { const u = -A + 14 + i * 24.6, [x, y] = I(u, B, 102); return <path key={i} d="M-9 -5L0 -14L9 5L0 14Z" fill="none" stroke="#c9574a" strokeWidth={2.6} transform={`translate(${x} ${y})`} />; })}{Array.from({length: 8}, (_, i) => { const u = -B + 14 + i * 25, [x, y] = I(A, u, 102); return <path key={i} d="M-9 5L0 -14L9 -5L0 14Z" fill="none" stroke="#a5463d" strokeWidth={2.6} transform={`translate(${x} ${y})`} />; })}
        {[-96, 96].map((u) => <g key={u}><path d={q(I(u - 24, B, 44), I(u + 24, B, 44), I(u + 24, B, 88), I(u - 24, B, 88))} fill="#2f6f7c" /><path d={Array.from({length: 4}, (_, k) => `M${I(u - 14 + k * 10, B, 44).join(' ')}L${I(u - 14 + k * 10, B, 88).join(' ')}`).join('')} stroke="#f4ead2" strokeWidth={3} /></g>)}
        <path d={q(I(-28, B, 28), I(28, B, 28), I(28, B, 92), I(0, B, 106), I(-28, B, 92))} fill="#7a3f2a" /><path d={`M${I(0, B, 28).join(' ')}L${I(0, B, 104).join(' ')}`} stroke="#e2a95c" strokeWidth={3} />{[-52, 0, 52].map((u) => <path key={u} d={q(I(A, u - 15, 44), I(A, u + 15, 44), I(A, u + 15, 88), I(A, u - 15, 88))} fill="#24545f" />)}
        {roof(A + 28, B + 28, 28 + WH, 62, A - 46, B - 58, 'r1')}{box(-A + 52, -B + 64, A - 52, B - 64, 176, 196, ['#c9574a', '#d8685a', '#96423a'])}{roof(A - 30, B - 42, 192, 58, A - 62, 1, 'r2')}
        {(() => { const [x, y] = I(0, 0, 252); return <g transform={`translate(${x} ${y})`}><path d="M-3 4V-26H3V4Z" fill="#e2a93b" /><circle cy={-14} r={6} fill="#ffd76a" /><path d="M13 -44A15 15 0 1 1 -13 -44A13 12 0 0 0 13 -44Z" fill="#ffd76a" transform="translate(0 2)" /></g>; })()}
        {/* perigi + batu nisan karang ringkas + laluan */}
        {(() => { const [x, y] = I(-60, 215); return <g transform={`translate(${x} ${y})`}><ellipse cy={5} rx={35} ry={19} fill="#b9ab98" /><ellipse rx={35} ry={19} fill="#ece0c8" /><ellipse rx={24} ry={12} fill="#1f8fae" /></g>; })()}
        <path d={q(I(-20, 145), I(20, 145), I(22, 370), I(-22, 370))} fill="#fff6e0" opacity={0.9} />{PALMS.filter((p) => p.x + p.y >= -90).map(palm)}
        {/* dhoni tertambat */}
        {(() => { const b = wave(t, 2) * 5; return <g transform={`translate(${CX - 600} ${CY + 262 + b}) rotate(${wave(t, 2, 0.2) * 2.4})`}><ellipse cx={16} cy={42} rx={150} ry={20} fill="#0b5f7a" opacity={0.35} /><path d="M-150 -44Q-140 -4 -106 14Q0 44 96 14Q142 0 158 -58Q130 -22 80 -14Q-20 4 -100 -14Q-136 -24 -150 -44Z" fill="#7a4526" /><path d="M-128 -24Q-20 18 90 -8Q136 -20 154 -50Q130 -30 80 -22Q-20 -6 -100 -24Z" fill="#c98a52" /><path d="M-150 -44Q-158 -84 -136 -98Q-144 -70 -134 -34Z" fill="#7a4526" /><path d="M-6 -6V-168" stroke="#5a3018" strokeWidth={6} /><path d={`M-2 -164Q${64 + wave(t, 2) * 10} -110 78 -22L-2 -18Z`} fill="#fff8e6" /><path d={`M-2 -110Q${46 + wave(t, 2) * 7} -96 ${59 + wave(t, 2) * 4} -78L-2 -72Z`} fill="#f0785a" /></g>; })()}
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
