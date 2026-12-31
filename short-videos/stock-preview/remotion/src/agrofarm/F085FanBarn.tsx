import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumah ayam moden dilihat ke dinding kipas ekzos: enam kipas besar berputar, bidai terbuka bergetar, udara mengalir lalu lampu. */
const VX = 760, VY = 470;
/** Projeksi mudah: z 0 (dinding kipas) → 1 (kamera). */
const pr = (x: number, y: number, z: number): [number, number] => { const s = 1 + z * z * 0.6 + z * 1.5; return [VX + (x - VX) * s, VY + (y - VY) * s]; };
const P = (...q: [number, number, number][]) => 'M' + q.map((v) => pr(...v).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const r = mulberry32(85);
const LX = 250, RX = 1270, TY = 170, BY = 740;
const FAN = [0, 1, 2].flatMap((i) => [0, 1].map((j) => ({x: 420 + i * 340, y: 330 + j * 262, d: (i + j) % 2 ? 1 : -1, ph: i * 0.13 + j * 0.31, k: 9 + ((i * 2 + j) % 3)})));
const LIT = Array.from({length: 420}, () => ({x: LX + r() * (RX - LX), z: Math.pow(r(), 0.7), l: 10 + r() * 24, a: r() * 180, c: ['#e2bd86', '#c79a5e', '#f3d9a8', '#a97c46'][Math.floor(r() * 4)]}));
const AIR = Array.from({length: 40}, () => ({x: LX + 60 + r() * (RX - LX - 120), y: TY + 60 + r() * 480, ph: r(), k: 2 + Math.floor(r() * 2), w: 2 + r() * 4}));
const DST = Array.from({length: 80}, () => ({x: LX + r() * (RX - LX), y: TY + r() * 540, ph: r(), k: 1 + Math.floor(r() * 3), s: 1.5 + r() * 3}));

export const F085FanBarn: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#20303a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fa6b0" /><stop offset="1" stopColor="#c9d6da" /></linearGradient>
          <linearGradient id="sl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1c2a33" /><stop offset="1" stopColor="#6c8590" /></linearGradient>
          <linearGradient id="sr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#24353f" /><stop offset="1" stopColor="#7f98a2" /></linearGradient>
          <linearGradient id="ce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#121d24" /><stop offset="1" stopColor="#5c757f" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9b27a" /><stop offset="1" stopColor="#7d5630" /></linearGradient>
          <radialGradient id="dy"><stop offset="0" stopColor="#fffbe6" /><stop offset="0.7" stopColor="#d6efff" /><stop offset="1" stopColor="#9cc8dd" /></radialGradient>
          <linearGradient id="bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd75e" /><stop offset="0.55" stopColor="#e9a51d" /><stop offset="1" stopColor="#9a6508" /></linearGradient>
          <linearGradient id="fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6fafb" /><stop offset="0.5" stopColor="#a9bbc3" /><stop offset="1" stopColor="#5c727c" /></linearGradient>
          <radialGradient id="lm"><stop offset="0" stopColor="#fff6d2" stopOpacity="0.95" /><stop offset="0.25" stopColor="#ffe6a0" stopOpacity="0.4" /><stop offset="1" stopColor="#ffe6a0" stopOpacity="0" /></radialGradient>
          <radialGradient id="hub" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#8b9ca4" /><stop offset="1" stopColor="#39474e" /></radialGradient>
        </defs>
        {/* siling, lantai, dinding */}
        <path d={P([LX, TY, 0], [RX, TY, 0], [RX, TY - 40, 1.2], [LX, TY - 40, 1.2])} fill="url(#ce)" /><path d={P([LX, BY, 0], [RX, BY, 0], [RX, BY, 1.2], [LX, BY, 1.2])} fill="url(#fl)" />
        <path d={P([LX, TY, 0], [LX, BY, 0], [LX, BY, 1.2], [LX, TY - 40, 1.2])} fill="url(#sl)" /><path d={P([RX, TY, 0], [RX, BY, 0], [RX, BY, 1.2], [RX, TY - 40, 1.2])} fill="url(#sr)" />
        {[0.12, 0.27, 0.45, 0.66, 0.9].map((z) => <g key={z}><path d={`M${pr(LX, BY, z)}L${pr(LX, TY, z)}L${pr(RX, TY, z)}L${pr(RX, BY, z)}`} stroke="#0f191f" strokeWidth={8 + z * 22} fill="none" opacity={0.75} /><path d={`M${pr(LX, BY, z)}L${pr(LX, TY, z)}L${pr(RX, TY, z)}L${pr(RX, BY, z)}`} stroke="#93aab4" strokeWidth={2 + z * 5} fill="none" opacity={0.5} transform="translate(-2 -3)" /></g>)}
        {[0.25, 0.5, 0.75].map((u) => { const y = TY + (BY - TY) * u; return <path key={u} d={`M${pr(LX, y, 0)}L${pr(LX, y, 1.2)}M${pr(RX, y, 0)}L${pr(RX, y, 1.2)}`} stroke="#0f191f" strokeWidth={3} opacity={0.5} />; })}
        {LIT.map((s, i) => { const p = pr(s.x, BY, s.z), q = 0.5 + s.z * 1.7; return <path key={i} transform={`translate(${p}) rotate(${s.a * 0.2 - 18}) scale(${q} ${q * 0.5})`} d={`M${-s.l} 0Q0 -7 ${s.l} 0`} stroke={s.c} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
        {/* dinding kipas */}
        <rect x={LX} y={TY} width={RX - LX} height={BY - TY} fill="url(#wl)" />{Array.from({length: 26}, (_, i) => <rect key={i} x={LX + i * 39.6} y={TY} width={3} height={BY - TY} fill="#6c8590" opacity={0.5} />)}
        {FAN.map((f, i) => { const a = f.d * t * 360 * f.k; return (
          <g key={i} transform={`translate(${f.x} ${f.y})`}>
            <rect x={-137} y={-121} width={274} height={246} rx={6} fill="#4a5f69" opacity={0.6} transform="translate(6 9)" /><rect x={-137} y={-121} width={274} height={246} rx={6} fill="url(#fr)" stroke="#4a5f69" strokeWidth={3} />
            <circle r={113} fill="#2d3d46" /><circle r={106} fill="url(#dy)" />
            {/* bidai luar bergetar */}
            {Array.from({length: 9}, (_, k) => { const y = -92 + k * 23, w = Math.sqrt(Math.max(0, 106 * 106 - y * y)), th = 6 + 2.6 * wave(t, 12, f.ph + k * 0.11); return <path key={k} d={`M${-w} ${y}H${w}V${y + th}H${-w}Z`} fill="#7fa6b8" opacity={0.75} />; })}
            <circle r={106} fill="none" stroke="#16242b" strokeWidth={11} opacity={0.3} />
            <g transform={`rotate(${a})`}>{Array.from({length: 5}, (_, k) => <g key={k} transform={`rotate(${k * 72}) scale(${f.d} 1)`}><path d="M-9 -16C-38 -44 -44 -84 -22 -101C8 -108 34 -92 36 -66C30 -46 16 -30 11 -14Z" fill="url(#bl)" stroke="#7d5206" strokeWidth={2} /><path d="M-18 -92C6 -98 26 -86 30 -66" stroke="#fff3b8" strokeWidth={4} fill="none" opacity={0.75} /></g>)}</g>
            {/* jaring pelindung */}
            {[28, 52, 76, 100].map((q) => <circle key={q} r={q} fill="none" stroke="#e9f0f2" strokeWidth={2} opacity={0.75} />)}{Array.from({length: 12}, (_, k) => <path key={k} transform={`rotate(${k * 30})`} d="M20 0H112" stroke="#e9f0f2" strokeWidth={2} opacity={0.65} />)}
            <circle r={22} fill="url(#hub)" />{[[-122, -106], [122, -106], [-122, 110], [122, 110]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#4a5f69" />)}
          </g>); })}
        {/* cahaya siang jatuh di lantai */}
        {[420, 760, 1100].map((x, i) => <path key={x} d={P([x - 90, BY, 0], [x + 90, BY, 0], [x + 130, BY, 0.8], [x - 130, BY, 0.8])} fill="#fff6d6" opacity={0.2 + 0.05 * wave(t, 3, i * 0.3)} />)}
        {/* talian makan/minum + lampu siling */}
        {[470, 1050].map((x, i) => <g key={x}><path d={`M${pr(x, 620, 0)}L${pr(x, 620, 1.2)}`} stroke="#23323a" strokeWidth={9} /><path d={`M${pr(x, 620, 0)}L${pr(x, 620, 1.2)}`} stroke="#dfe8ea" strokeWidth={3} />{[0.04, 0.13, 0.24, 0.37, 0.53, 0.72, 0.95].map((z) => { const p = pr(x, 620, z), s = 0.42 + z * 1.5; return <g key={z} transform={`translate(${p}) scale(${s}) rotate(${wave(t, 2, z + i * 0.3) * 3})`}><path d="M-6 0H6V34H-6Z" fill="#dfe8ea" /><path d="M-34 38H34L24 70H-24Z" fill={i ? '#d8452f' : '#e9a51d'} /><ellipse cy={38} rx={34} ry={10} fill={i ? '#f2775e' : '#ffd75e'} /><ellipse cy={38} rx={24} ry={6} fill="#c79a5e" /></g>; })}</g>)}
        {[0.06, 0.2, 0.38, 0.6, 0.86].map((z, i) => { const p = pr(VX, TY - 8, z), s = 0.5 + z * 1.6, sw = wave(t, 2, i * 0.17) * 5; return <g key={z} transform={`translate(${p}) scale(${s}) rotate(${sw})`}><path d="M0 0V26" stroke="#0f191f" strokeWidth={4} /><circle cy={44} r={110} fill="url(#lm)" /><path d="M-26 40C-22 22 22 22 26 40Z" fill="#33464f" /><ellipse cy={44} rx={14} ry={11} fill="#fffbe6" /></g>; })}
        {/* aliran udara menuju kipas */}
        {AIR.map((a, i) => { const p = (t * a.k + a.ph) % 1, z = 1.1 * (1 - p), z2 = Math.max(0, z - 0.12), q = pr(a.x, a.y, z), w = pr(a.x + wave(t, 2, a.ph) * 6, a.y, z2); return <path key={i} d={`M${q}L${w}`} stroke="#fff" strokeWidth={a.w * (0.5 + z)} strokeLinecap="round" opacity={Math.sin(p * Math.PI) * 0.24} />; })}
        {DST.map((d, i) => { const p = (t * d.k + d.ph) % 1, z = 1.1 * (1 - p), q = pr(d.x + Math.sin(TAU * (p + d.ph)) * 14, d.y, z); return <circle key={i} cx={q[0]} cy={q[1]} r={d.s * (0.4 + z)} fill="#fff3cf" opacity={Math.sin(p * Math.PI) * 0.65} />; })}
      </svg>
    </AbsoluteFill>
  );
};
