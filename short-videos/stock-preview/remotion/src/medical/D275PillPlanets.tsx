import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Surreal angkasa: tablet gergasi sebagai planet bergelang butiran, kapsul mengorbit seperti satelit. */
const r = mulberry32(275);
const ST = Array.from({length: 230}, () => ({x: r() * W, y: r() * H, s: 0.7 + r() ** 3 * 3.4, p: r(), c: ['#fff', '#ffe3b8', '#c9d8ff'][Math.floor(r() * 3)]}));
const RG = Array.from({length: 230}, () => ({a: r() * TAU, q: 1 + r() * 0.42, s: 2.4 + r() * 6.5, c: ['#ffd98a', '#ff9ec4', '#fff3d6', '#e0a24a'][Math.floor(r() * 4)]}));
const CR = Array.from({length: 13}, () => ({x: (r() - 0.5) * 400, y: (r() - 0.5) * 330, s: 9 + r() * 26}));
export const D275PillPlanets: React.FC = () => {
  const t = useT(), CX = 1230, CY = 600, tilt = -0.3;
  const orb = (a: number, R: number, sq: number): [number, number, number] => {const x = Math.cos(a) * R, y = Math.sin(a) * R * sq; return [CX + x * Math.cos(tilt) - y * Math.sin(tilt), CY + x * Math.sin(tilt) + y * Math.cos(tilt), Math.sin(a)];};
  const ring = (front: boolean) => RG.map((g, i) => {const [x, y, z] = orb(g.a + TAU * t, 430 * g.q, 0.24); return z > 0 === front ? <circle key={i} cx={x} cy={y} r={g.s * (1 + z * 0.3)} fill={g.c} opacity={0.7 + z * 0.3} /> : null;});
  const SAT = [{R: 720, sq: 0.3, p: 0.05, c: ['#ff5c8a', '#fff'], k: 1, s: 1}, {R: 850, sq: 0.36, p: 0.5, c: ['#4cc9f0', '#ffd166'], k: 1, s: 0.8}, {R: 640, sq: 0.34, p: 0.72, c: ['#8ce99a', '#fff'], k: 2, s: 0.66}];
  const sats = (front: boolean) => SAT.map((s, i) => {const a = TAU * (t * s.k + s.p), [x, y, z] = orb(a, s.R, s.sq), k = s.s * (1 + z * 0.28); return z > 0 === front ? <g key={i} transform={`translate(${x} ${y}) rotate(${360 * t * (i % 2 ? -1 : 1) + i * 50}) scale(${k})`}><path d="M0 -34H46A34 34 0 0 1 46 34H0Z" fill={s.c[1]} /><path d="M0 -34H-46A34 34 0 0 0 -46 34H0Z" fill={s.c[0]} /><path d="M-80 0A34 34 0 0 0 -46 34H46A34 34 0 0 0 80 0C70 20 50 22 0 22S-70 20 -80 0Z" fill="#1a0b3a" opacity={0.3} /><path d="M-48 -18H40" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.75} /></g> : null;});
  const tail = SAT.map((s, i) => <path key={i} d={'M' + Array.from({length: 61}, (_, k) => orb((k / 60) * TAU, s.R, s.sq).slice(0, 2).map((v) => v.toFixed(1)).join(' ')).join('L')} fill="none" stroke="#b8a4ff" strokeWidth={2} strokeDasharray="3 14" strokeLinecap="round" opacity={0.45} />);
  return (
    <AbsoluteFill style={{background: '#120a35'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.64" cy="0.55" r="0.9"><stop offset="0" stopColor="#4a2391" /><stop offset="0.4" stopColor="#28156a" /><stop offset="1" stopColor="#0b0626" /></radialGradient>
          <radialGradient id="n1"><stop offset="0" stopColor="#ff5fa8" stopOpacity="0.4" /><stop offset="1" stopColor="#ff5fa8" stopOpacity="0" /></radialGradient><radialGradient id="n2"><stop offset="0" stopColor="#3fb4ff" stopOpacity="0.3" /><stop offset="1" stopColor="#3fb4ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="si" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffdcb0" /><stop offset="0.35" stopColor="#ffb0a0" /><stop offset="1" stopColor="#7a2a78" /></linearGradient>
          <radialGradient id="fa" cx="0.32" cy="0.26" r="0.95"><stop offset="0" stopColor="#fff6e4" /><stop offset="0.45" stopColor="#ffd0b0" /><stop offset="0.8" stopColor="#e88aa8" /><stop offset="1" stopColor="#9a3f92" /></radialGradient>
          <radialGradient id="mo" cx="0.32" cy="0.28" r="0.9"><stop offset="0" stopColor="#e4fbff" /><stop offset="0.5" stopColor="#7ad0ee" /><stop offset="1" stopColor="#2b4fa0" /></radialGradient>
          <radialGradient id="gl"><stop offset="0.6" stopColor="#ff9ec4" stopOpacity="0.45" /><stop offset="1" stopColor="#ff9ec4" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={420 + wave(t, 1) * 30} cy={820} rx={700} ry={380} fill="url(#n1)" opacity={0.6} /><ellipse cx={1700} cy={180 + wave(t, 1) * 20} rx={620} ry={360} fill="url(#n2)" />
        {ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c} opacity={0.45 + 0.4 * wave(t, 1 + (i % 3), s.p)} />)}
        {[[0.2, 340, 160], [0.68, 900, 90]].map(([p, x, y], i) => {const u = ((t * 2 + p) % 1) * 3; return u < 1 ? <path key={i} d={`M${x + u * 520} ${y + u * 190}l-150 -55`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={Math.sin(u * Math.PI) * 0.9} /> : null;})}
        {/* bulan tablet jauh */}
        <g transform={`translate(330 ${810 + wave(t, 1, 0.3) * 14}) rotate(${-16 + wave(t, 1) * 3})`}><path d="M-120 -14V22A120 50 0 0 0 120 22V-14Z" fill="#3b63b0" /><ellipse cy={-14} rx={120} ry={50} fill="url(#mo)" /><path d="M-70 -22L74 -4" stroke="#3b63b0" strokeWidth={11} strokeLinecap="round" /><ellipse cx={-44} cy={-34} rx={30} ry={9} fill="#fff" opacity={0.7} /></g>
        {tail}{sats(false)}{ring(false)}
        <ellipse cx={CX} cy={CY} rx={470} ry={440} fill="url(#gl)" />
        {/* planet = tablet tebal condong */}
        <g transform={`translate(${CX} ${CY}) rotate(${-20 + wave(t, 1) * 3})`}>
          <path d="M-318 -40V70C-318 230 318 230 318 70V-40Z" fill="url(#si)" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${-306 + i * 24.5} ${86 + Math.sqrt(Math.max(0, 1 - ((-306 + i * 24.5) / 318) ** 2)) * 62}v26`} stroke="#5a1c66" strokeWidth={5} opacity={0.3} strokeLinecap="round" />)}
          <ellipse cy={-40} rx={318} ry={210} fill="url(#fa)" /><ellipse cy={-40} rx={276} ry={178} fill="none" stroke="#fff" strokeWidth={6} opacity={0.4} />
          {CR.map((c, i) => (Math.hypot(c.x / 262, c.y / 166) < 0.9 ? <g key={i} transform={`translate(${c.x} ${c.y - 40})`}><ellipse rx={c.s} ry={c.s * 0.64} fill="#c96a92" opacity={0.42} /><ellipse cx={2} cy={3} rx={c.s * 0.84} ry={c.s * 0.5} fill="#ffd9c0" opacity={0.7} /></g> : null))}
          <path d="M-196 -40C-120 -62 120 -62 196 -40" stroke="#b04f86" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.75} /><path d="M-196 -30C-120 -52 120 -52 196 -30" stroke="#fff3e0" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />
          <path d="M-262 -110C-230 -180 -150 -222 -60 -232" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.8} />
        </g>
        {ring(true)}{sats(true)}
      </svg>
    </AbsoluteFill>
  );
};
