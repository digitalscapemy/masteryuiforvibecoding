import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Reban anak ayam dari atas tepat: gerombolan kuning bersesak di bawah lampu pemanas, enam ekor berlari satu pusingan. */
const r = mulberry32(63), CX = 1230, CY = 560;
const SHAV = Array.from({length: 900}, () => ({x: r() * W, y: r() * H, l: 8 + r() * 26, a: r() * 180, w: 3 + r() * 7, c: ['#e9c48e', '#cf9f66', '#f4dcae', '#b98551', '#dcb27a'][Math.floor(r() * 5)]}));
const FUZZ = Array.from({length: 46}, (_, i) => ({a: (i / 46) * TAU, l: 0.94 + r() * 0.2}));
const FZ = (s: number) => FUZZ.map((f, i) => `${i ? 'L' : 'M'}${(Math.cos(f.a) * s * f.l).toFixed(1)} ${(Math.sin(f.a) * s * f.l).toFixed(1)}`).join('') + 'Z';
const [BODY, HEAD] = [FZ(50), FZ(31)];
type C = {x: number; y: number; a: number; ph: number; s: number; c: number};
const HUD: C[] = (() => { const o: C[] = []; for (let k = 0; k < 4000 && o.length < 27; k++) { const a = r() * TAU, R = 150 + Math.sqrt(r()) * 176, x = Math.cos(a) * R, y = Math.sin(a) * R * 0.98; if (o.every((p) => Math.hypot(p.x - x, p.y - y) > 74)) o.push({x, y, a: (a * 360) / TAU + 180 + (r() - 0.5) * 100, ph: r(), s: 0.92 + r() * 0.2, c: Math.floor(r() * 3)}); } return o; })();
const COL = [['#ffe48a', '#f7c440', '#d9962a'], ['#ffeaa4', '#fbd05a', '#dca038'], ['#ffd873', '#efb436', '#c98524']];

/** Anak ayam pandang atas, menghadap +x. */
const Chick: React.FC<{t: number; ph: number; c: number; run?: number}> = ({t, ph, c, run = 0}) => {
  const k = run ? 34 : 0, st = run ? Math.sin(TAU * (t * k + ph)) : 0, peck = run ? 0 : Math.max(0, wave(t, 3, ph)) ** 4 * 10, look = run ? 0 : wave(t, 2, ph * 3) * 14, fl = run ? 10 + 14 * Math.abs(st) : Math.max(0, wave(t, 4, ph) * wave(t, 1, ph * 2)) * 26;
  return (
    <g>
      <ellipse cx={-4 + 9} cy={12} rx={58} ry={52} fill="#4b230f" opacity={0.3} />
      {[-1, 1].map((s) => <path key={s} d={`M${2 + st * s * 22} ${s * 24}l24 ${s * 3}M${10 + st * s * 22} ${s * 25}l12 ${s * 11}M${10 + st * s * 22} ${s * 25}l13 ${-s * 7}`} stroke="#e07f2c" strokeWidth={6} strokeLinecap="round" />)}
      <g transform={`rotate(${st * 5})`}>
        <path d="M-40 -12L-66 0L-40 12Z" fill={COL[c][2]} /><path d={BODY} fill={`url(#cb${c})`} />
        {[-1, 1].map((s) => <path key={s} transform={`rotate(${-s * fl * -1} 14 ${s * 34})`} d={`M18 ${s * 32}C-4 ${s * 58} -38 ${s * 50} -42 ${s * 30}C-24 ${s * 26} 0 ${s * 24} 18 ${s * 32}Z`} fill={COL[c][1]} stroke={COL[c][2]} strokeWidth={3} />)}
        <g transform={`translate(${36 + peck} 0) rotate(${look})`}><path d="M24 -8L46 0L24 8Z" fill="#ee7e2d" stroke="#b9551a" strokeWidth={2} /><path d={HEAD} fill={`url(#cb${c})`} /><path d="M-22 -4Q-4 -10 12 -3M-20 5Q-4 10 10 4" stroke={COL[c][2]} strokeWidth={3} fill="none" opacity={0.6} /><circle cx={11} cy={-21} r={4.6} fill="#1e0f08" /><circle cx={11} cy={21} r={4.6} fill="#1e0f08" /><circle cx={12.5} cy={-22.5} r={1.5} fill="#fff" /><circle cx={12.5} cy={19.5} r={1.5} fill="#fff" /></g>
      </g>
    </g>
  );
};

export const F063ChickBrooder: React.FC = () => {
  const t = useT(), gl = 1 + 0.035 * wave(t, 2) + 0.02 * wave(t, 5), lx = wave(t, 1) * 10, ly = wave(t, 1, 0.25) * 7;
  return (
    <AbsoluteFill style={{background: '#7a4220'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {COL.map((c, i) => <radialGradient key={i} id={`cb${i}`} cx="0.45" cy="0.42" r="0.62"><stop offset="0" stopColor={c[0]} /><stop offset="0.7" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}
          <radialGradient id="dark" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="1150"><stop offset="0.24" stopColor="#3d0f04" stopOpacity="0" /><stop offset="0.52" stopColor="#3d0f06" stopOpacity="0.52" /><stop offset="1" stopColor="#1a0605" stopOpacity="0.93" /></radialGradient>
          <radialGradient id="warm"><stop offset="0" stopColor="#ff9a3c" stopOpacity="0.85" /><stop offset="0.45" stopColor="#ff5a1f" stopOpacity="0.4" /><stop offset="1" stopColor="#ff3a10" stopOpacity="0" /></radialGradient>
          <radialGradient id="dish" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#c7ccd1" /><stop offset="0.75" stopColor="#6d747d" /><stop offset="1" stopColor="#33373e" /></radialGradient>
          <radialGradient id="red" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#ff8a6b" /><stop offset="0.5" stopColor="#d13a28" /><stop offset="1" stopColor="#7a150f" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#c8935a" />
        {SHAV.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} d={`M${-s.l} 0Q0 ${-s.w * 1.4} ${s.l} 0Q0 ${s.w * 0.4} ${-s.l} 0Z`} fill={s.c} stroke="#8a5a30" strokeWidth={0.8} />)}
        <circle cx={CX} cy={CY} r={660 * gl} fill="url(#warm)" />
        {/* bekas makan: gelang merah berpetak */}
        <g transform="translate(610 800)"><ellipse cx={14} cy={18} rx={142} ry={138} fill="#3d1a0c" opacity={0.4} /><circle r={134} fill="url(#red)" /><circle r={118} fill="#7a150f" />{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><ellipse cx={86} rx={22} ry={17} fill="#e3b45e" />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={74 + ((k * 13) % 26)} cy={((k * 7 + i * 3) % 18) - 9} r={4} fill={k % 2 ? '#c98f3a' : '#f6d58e'} />)}<path d="M56 0H118" transform="rotate(15)" stroke="#d13a28" strokeWidth={9} /></g>)}<circle r={56} fill="url(#red)" /><circle r={16} fill="#f8b7a0" opacity={0.7} cx={-14} cy={-16} /></g>
        {/* bekas air */}
        <g transform="translate(1790 190)"><ellipse cx={12} cy={16} rx={106} ry={102} fill="#3d1a0c" opacity={0.4} /><circle r={98} fill="#dfe9ea" /><circle r={86} fill="#79b4c4" />{[0, 1].map((k) => { const p = (t * 3 + k / 2) % 1; return <circle key={k} r={52 + p * 32} fill="none" stroke="#fff" strokeWidth={4} opacity={(1 - p) * p * 3} />; })}<circle r={54} fill="#eef6f6" /><circle r={36} fill="#cfe0e2" /><circle cx={-12} cy={-14} r={12} fill="#fff" /></g>
        {HUD.map((c, i) => <g key={i} transform={`translate(${CX + c.x + wave(t, 2, c.ph) * 7} ${CY + c.y + wave(t, 1, c.ph * 2) * 7}) rotate(${c.a + wave(t, 1, c.ph) * 11}) scale(${c.s})`}><Chick t={t} ph={c.ph} c={c.c} /></g>)}
        {Array.from({length: 6}, (_, i) => { const a = TAU * (t + i / 6 + (i % 2) * 0.05), rx = 474 + (i % 3) * 16, ry = 428, x = Math.cos(a) * rx, y = Math.sin(a) * ry; return <g key={i} transform={`translate(${CX + x} ${CY + y}) rotate(${(Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) * 180) / Math.PI + wave(t, 6, i * 0.2) * 7}) scale(0.98)`}><Chick t={t} ph={i * 0.17} c={i % 3} run={1} /></g>; })}
        <g style={{mixBlendMode: 'soft-light'}}><circle cx={CX} cy={CY} r={560 * gl} fill="url(#warm)" /></g>
        <rect width={W} height={H} fill="url(#dark)" />
        {/* lampu pemanas dari atas */}
        <g transform={`translate(${CX + lx} ${CY + ly})`}>
          <circle r={196 * gl} fill="url(#warm)" /><circle r={128} fill="#ffb25a" /><circle r={121} fill="url(#dish)" />
          {[104, 84, 62].map((q) => <circle key={q} r={q} fill="none" stroke="#fff" strokeOpacity={0.28} strokeWidth={2.4} />)}
          {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M70 0H98" stroke="#ff9c4a" strokeWidth={8} strokeLinecap="round" opacity={0.75 + 0.25 * wave(t, 2)} />)}
          <circle r={44} fill="#2c2f36" /><circle r={33} fill="#474c56" /><circle cx={-9} cy={-10} r={10} fill="#8b929d" />
          <path d={`M0 0C120 ${-120 - ly * 3} ${230 - lx * 2} -210 ${330 - lx} ${-640 - ly}`} stroke="#120a08" strokeWidth={15} fill="none" /><path d={`M-3 -2C117 ${-122 - ly * 3} ${227 - lx * 2} -212 ${327 - lx} ${-642 - ly}`} stroke="#6d5a52" strokeWidth={4} fill="none" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
