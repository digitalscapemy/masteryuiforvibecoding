import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan musim sejuk: anak gandum hijau terlindung bawah selimut salji, haba tanah naik, tikus tidur dalam lubang. */
const r = mulberry32(441);
const snowY = (x: number) => 520 + 26 * Math.sin(x / 260 + 0.6) + 12 * Math.sin(x / 97);
const soilY = (x: number) => 742 + 10 * Math.sin(x / 180) + 5 * Math.sin(x / 61 + 1);
const line = (f: (x: number) => number, dy = 0) => { let d = ''; for (let x = -20; x <= W + 20; x += 14) d += `${d ? 'L' : 'M'}${x} ${(f(x) + dy).toFixed(1)}`; return d; };
const brush = Array.from({length: 170}, () => { const x = r() * W, y = 540 + r() * 190; return {x, y, l: 50 + r() * 150, w: 6 + r() * 14, c: r()}; });
const soilB = Array.from({length: 240}, () => ({x: r() * W, y: 760 + r() * 320, l: 20 + r() * 90, w: 6 + r() * 16, c: Math.floor(r() * 4)}));
const flakes = Array.from({length: 130}, () => ({x: r() * W, p: r(), s: 2.5 + r() * 6, k: 1 + Math.floor(r() * 2), w: r()}));
const plants = Array.from({length: 19}, (_, i) => ({x: 52 + i * 101 + (r() - 0.5) * 24, s: 0.82 + r() * 0.34, p: r(), k: r()}));
const cryst = Array.from({length: 46}, () => ({x: r() * W, y: 560 + r() * 160, s: 7 + r() * 11, p: r(), k: 1 + Math.floor(r() * 3)}));
const stone = Array.from({length: 34}, () => ({x: r() * W, y: 800 + r() * 260, s: 9 + r() * 22, a: r() * 360}));
const HX = 1420, HY = 930;

export const F441SnowBlanket: React.FC = () => {
  const t = useT(), br = 1 + 0.03 * wave(t, 3);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb3d4" /><stop offset="0.7" stopColor="#d5e3ee" /><stop offset="1" stopColor="#f5e6e0" /></linearGradient>
          <linearGradient id="sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#e2eef8" /><stop offset="1" stopColor="#a9c8e2" /></linearGradient>
          <linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d4835" /><stop offset="1" stopColor="#3a241b" /></linearGradient>
          <radialGradient id="wm"><stop offset="0" stopColor="#ffb469" stopOpacity="0.55" /><stop offset="1" stopColor="#ff9a4a" stopOpacity="0" /></radialGradient>
          <linearGradient id="ht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9a0" stopOpacity="0" /><stop offset="0.5" stopColor="#ffb769" stopOpacity="0.95" /><stop offset="1" stopColor="#ff8a3c" stopOpacity="0" /></linearGradient>
          <radialGradient id="ho" cx="0.5" cy="0.6"><stop offset="0" stopColor="#4a2b1d" /><stop offset="1" stopColor="#22120c" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[200, 150, 420], [900, 90, 560], [1500, 210, 460], [500, 280, 380], [1250, 330, 500]].map(([x, y, l], i) => <path key={i} d={`M${x + 24 * wave(t, 1, i * 0.2)} ${y}q${l / 2} -26 ${l} 4`} stroke="#fff" strokeOpacity={0.22} strokeWidth={46} strokeLinecap="round" fill="none" />)}
        <path d="M0 470C240 410 420 440 640 420C900 396 1180 450 1400 416C1600 390 1780 430 1920 410V600H0Z" fill="#b7cce0" />
        {Array.from({length: 15}, (_, i) => { const x = 60 + i * 132 + 40 * Math.sin(i * 2.3), s = 0.7 + 0.35 * Math.abs(Math.sin(i * 1.7)), y = 446 + 8 * Math.sin(i); return Math.abs(x - 1180) < 90 ? null : <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-5 20V-20H5V20Z" fill="#6d7f98" /><path d="M-40 0L0 -60L40 0ZM-32 -34L0 -88L32 -34ZM-22 -64L0 -112L22 -64Z" fill="#7f9bb8" /><path d="M-22 -64L0 -112L22 -64Q10 -72 0 -66T-22 -64ZM-32 -34L-18 -58L0 -46L18 -58L32 -34Q14 -44 0 -36T-32 -34Z" fill="#fff" /></g>; })}
        <g transform="translate(1180 470)"><path d="M-62 30V-34L0 -74L62 -34V30Z" fill="#a8564a" /><path d="M-78 -26L0 -88L78 -26L66 -10L0 -62L-66 -10Z" fill="#fff" /><path d="M-14 30V-14H14V30Z" fill="#ffd38a" /><path d="M30 -58V-92H44V-48Z" fill="#7d4038" />{[0, 1, 2].map((i) => { const p = (t * 2 + i / 3) % 1; return <circle key={i} cx={37 + p * 46 + 8 * Math.sin(p * 7)} cy={-98 - p * 96} r={7 + 17 * p} fill="#fff" opacity={0.7 * Math.sin(Math.PI * p)} />; })}</g>
        {flakes.map((f, i) => i % 2 ? null : (() => { const p = (t * f.k + f.p) % 1; return <circle key={i} cx={f.x + 34 * Math.sin(TAU * (p + f.w))} cy={-20 + p * 560} r={f.s * 0.8} fill="#fff" opacity={0.85 * Math.min(1, (1 - p) * 8)} />; })())}
        {/* selimut salji */}
        <path d={line(snowY) + `L${W + 20} 800H-20Z`} fill="url(#sn)" />
        {brush.map((b, i) => b.y > snowY(b.x) + 22 ? <path key={i} d={`M${b.x} ${b.y}q${b.l / 2} -7 ${b.l} 1`} stroke={b.c > 0.6 ? '#fff' : b.c > 0.3 ? '#c3d9ec' : '#9dbfdc'} strokeOpacity={0.42} strokeWidth={b.w} strokeLinecap="round" fill="none" /> : null)}
        <path d={line(snowY, 7)} stroke="#fff" strokeWidth={13} fill="none" /><path d={line(snowY, 24)} stroke="#c9ddf0" strokeOpacity={0.6} strokeWidth={9} fill="none" />
        {cryst.map((c, i) => <g key={i} transform={`translate(${c.x} ${Math.max(c.y, snowY(c.x) + 36)}) rotate(${c.p * 60}) scale(${c.s * (0.85 + 0.2 * wave(t, c.k, c.p))})`} opacity={0.65 + 0.3 * wave(t, c.k, c.p)}>{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M-1 0H1M-.65 -.25L-.4 0L-.65 .25M.65 -.25L.4 0L.65 .25" stroke="#fff" strokeWidth={0.17} fill="none" strokeLinecap="round" />)}</g>)}
        {/* poket udara hangat */}
        {plants.map((p, i) => <ellipse key={i} cx={p.x} cy={soilY(p.x) - 46} rx={84} ry={92 + 5 * wave(t, 2, p.p)} fill="url(#wm)" opacity={0.75 + 0.25 * wave(t, 2, p.p)} />)}
        <path d={line(soilY) + `L${W + 20} 1100H-20Z`} fill="url(#so)" />
        {soilB.map((b, i) => b.y > soilY(b.x) + 16 ? <path key={i} d={`M${b.x} ${b.y}q${b.l / 2} 6 ${b.l} -2`} stroke={['#8a5c42', '#4a2e22', '#a3725a', '#2d1a13'][b.c]} strokeOpacity={0.42} strokeWidth={b.w} strokeLinecap="round" fill="none" /> : null)}
        {stone.map((s, i) => Math.hypot(s.x - HX, (s.y - HY) * 1.6) < 280 ? null : <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`}><ellipse rx={s.s} ry={s.s * 0.7} fill="#8c7468" /><ellipse cx={-s.s * 0.2} cy={-s.s * 0.2} rx={s.s * 0.5} ry={s.s * 0.25} fill="#b9a294" opacity={0.7} /></g>)}
        {/* akar + daun */}
        {plants.map((p, i) => { const y = soilY(p.x) + 4; return <g key={i} transform={`translate(${p.x} ${y}) scale(${p.s})`}>
          <path d={`M0 0C-6 40 8 70 0 116M0 10C-20 40 -44 56 -52 96M0 14C22 40 40 60 48 104M-2 40C-18 60 -24 84 -26 110M4 46C16 66 22 80 22 126`} stroke="#ecd6b4" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.85} />
          {[[-46, 82, -34], [-20, 118, -14], [6, 136, 8], [28, 112, 22], [50, 78, 40]].map(([dx, h, b], k) => { const s = 5 * wave(t, 2, p.p + k * 0.1); return <path key={k} d={`M-5 4C${b * 0.2 - 6} ${-h * 0.5} ${b * 0.7 + s * 0.5} ${-h * 0.86} ${dx + s} ${-h}C${b * 0.9 + 8 + s * 0.5} ${-h * 0.6} ${b * 0.3 + 9} ${-h * 0.3} 6 4Z`} fill={['#3f8f4a', '#5fb258', '#7ccb62', '#4fa152', '#358247'][k]} />; })}
          <ellipse cy={4} rx={13} ry={8} fill="#d9e8b0" />
        </g>; })}
        {/* haba naik */}
        {Array.from({length: 16}, (_, i) => { const p = (t * 2 + (i * 0.381) % 1) % 1, x = 70 + i * 118; return Math.abs(x - HX) < 170 ? null : <path key={i} transform={`translate(${x} ${1030 - p * 230})`} d={`M0 60C${16 * Math.sin(p * 5 + i)} 34 -16 22 0 0S16 -36 0 -60`} stroke="url(#ht)" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(Math.PI * p)} />; })}
        {/* lubang tikus tidur */}
        <path d={`M${HX + 120} ${HY - 20}C${HX + 220} ${HY - 60} ${HX + 250} ${HY - 130} ${HX + 330} ${HY - 180}`} stroke="#22120c" strokeWidth={46} fill="none" strokeLinecap="round" /><ellipse cx={HX} cy={HY} rx={176} ry={88} fill="url(#ho)" />
        {Array.from({length: 24}, (_, i) => <path key={i} d={`M${HX - 140 + i * 11.6} ${HY + 62 - 8 * Math.sin(i * 1.7)}q${20 - (i % 5) * 9} -20 ${34 - (i % 4) * 14} -10`} stroke={i % 2 ? '#d9b36a' : '#b98a48'} strokeWidth={5} fill="none" strokeLinecap="round" />)}
        <g transform={`translate(${HX - 6} ${HY + 48}) scale(${br} ${2 - br})`}><path d="M96 0C120 -10 130 -40 100 -52" stroke="#d99a92" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-100 4C-110 -30 -70 -52 -40 -50C-10 -88 80 -84 100 -30C110 0 90 12 60 12H-70C-90 12 -98 10 -100 4Z" fill="#a9805f" /><path d="M-70 12C-40 -14 30 -14 60 12Z" fill="#dcbf9e" /><circle cx={-42} cy={-48} r={18} fill="#a9805f" /><circle cx={-42} cy={-48} r={11} fill="#e6a99a" /><path d="M-78 -18q9 8 18 0" stroke="#3a2118" strokeWidth={4.4} fill="none" strokeLinecap="round" /><circle cx={-101} cy={-1} r={6} fill="#d9776c" /></g>
        {flakes.map((f, i) => i % 2 === 0 ? null : (() => { const p = (t * f.k + f.p) % 1; return <circle key={i} cx={f.x + 40 * Math.sin(TAU * (p + f.w))} cy={-20 + p * (snowY(f.x) + 24)} r={f.s} fill="#fff" opacity={0.95 * Math.min(1, (1 - p) * 12)} />; })())}
      </svg>
    </AbsoluteFill>
  );
};
