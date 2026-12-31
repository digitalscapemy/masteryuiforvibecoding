import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Markisa belah condong: isi emas dan biji mengalir turun ke kolam berkilat. Latar gelap, ruang teks kanan. */
const PX = 610, PY = 900; // pusat kolam
const LIP = [560, 470];
const path = (u: number) => { const v = u * u * 0.6 + u * 0.4; return [LIP[0] + (PX - LIP[0]) * (1 - (1 - u) ** 2.4), LIP[1] + (PY - LIP[1]) * v]; };
const wid = (u: number, t: number) => (76 - 44 * Math.min(1, u * 1.5) + 26 * Math.max(0, u - 0.86) * 7) + Math.sin(TAU * (u * 2 - 3 * t)) * 6 + Math.sin(TAU * (u * 3.6 - 5 * t)) * 3;
const Sac: React.FC<{s: number; r: number; o?: number}> = ({s, r, o = 1}) => (
  <g transform={`rotate(${r}) scale(${s})`} opacity={o}><ellipse rx={37} ry={29} fill="url(#sc)" /><path d="M-20 0C-15 -14 12 -15 21 -1C13 13 -13 14 -20 0Z" fill="#17100f" /><path d="M-11 -4C-5 -9 5 -9 11 -5" stroke="#8c7a70" strokeWidth={3} strokeLinecap="round" fill="none" /><ellipse cx={-14} cy={-14} rx={10} ry={5} transform="rotate(-24 -14 -14)" fill="#fffbe0" opacity={0.95} /><path d="M10 21A30 24 0 0 0 31 6" stroke="#fff3a8" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} /></g>
);
const INS = (() => { const r = mulberry32(5), o: {x: number; y: number; s: number; r: number; p: number}[] = []; for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) { const x = -196 + i * 48 + (j % 2) * 24, y = -66 + j * 34; if ((x / 216) ** 2 + (y / 88) ** 2 < 0.95) o.push({x: x + r() * 10, y: y + r() * 8, s: 0.82 + r() * 0.3, r: r() * 360, p: r()}); } return o; })();
const POOL = (() => { const r = mulberry32(14); return Array.from({length: 40}, () => ({a: r() * TAU, p: r(), s: 0.62 + r() * 0.34, r: r() * 360})); })();

export const F121PassionfruitPour: React.FC = () => {
  const t = useT(), N = 40;
  const st = Array.from({length: N + 1}, (_, i) => { const u = i / N, [x, y] = path(u); return [x, y, wid(u, t)]; });
  const body = 'M' + st.map(([x, y, w]) => `${x - w} ${y}`).join('L') + 'L' + [...st].reverse().map(([x, y, w]) => `${x + w} ${y}`).join('L') + 'Z';
  const pool = (k: number, dy = 0) => 'M' + Array.from({length: 73}, (_, i) => { const a = (i / 72) * TAU, r = k * (1 + 0.05 * Math.sin(a * 3 + 1) + 0.035 * Math.sin(a * 5 + TAU * t) + 0.02 * Math.sin(a * 7 - TAU * 2 * t)); return `${(PX + Math.cos(a) * 470 * r).toFixed(1)} ${(PY + dy + Math.sin(a) * 104 * r).toFixed(1)}`; }).join('L') + 'Z';
  return (
    <AbsoluteFill style={{background: '#1d1024'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.32" cy="0.4" r="0.95"><stop offset="0" stopColor="#5a2f63" /><stop offset="0.45" stopColor="#331a3e" /><stop offset="1" stopColor="#130a1a" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c1736" /><stop offset="1" stopColor="#120a18" /></linearGradient>
          <radialGradient id="sc" cx="0.4" cy="0.32" r="0.75"><stop offset="0" stopColor="#ffe672" /><stop offset="0.6" stopColor="#fbb01e" stopOpacity="0.96" /><stop offset="1" stopColor="#d9780a" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c96a08" /><stop offset="0.2" stopColor="#ffb21f" /><stop offset="0.42" stopColor="#ffe15e" /><stop offset="0.7" stopColor="#f79d12" /><stop offset="1" stopColor="#b85a06" /></linearGradient>
          <radialGradient id="pl" cx="0.45" cy="0.35" r="0.65"><stop offset="0" stopColor="#ffd84a" /><stop offset="0.6" stopColor="#f7a015" /><stop offset="1" stopColor="#c76808" /></radialGradient>
          <radialGradient id="rn" cx="0.35" cy="0.25" r="0.95"><stop offset="0" stopColor="#a2569c" /><stop offset="0.45" stopColor="#5f2866" /><stop offset="1" stopColor="#240c2c" /></radialGradient>
          <radialGradient id="ho" cx="0.5" cy="0.6" r="0.6"><stop offset="0" stopColor="#e08a14" /><stop offset="1" stopColor="#8a3a10" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffb52a" stopOpacity="0.42" /><stop offset="1" stopColor="#ffb52a" stopOpacity="0" /></radialGradient>
          <clipPath id="pc"><path d={pool(0.985)} /></clipPath><clipPath id="hc"><ellipse rx={222} ry={96} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={`M0 800H${W}V${H}H0Z`} fill="url(#tb)" /><path d={`M0 800H${W}`} stroke="#7a4b86" strokeWidth={3} opacity={0.5} />
        <ellipse cx={PX} cy={PY + 10} rx={760} ry={210} fill="url(#gl)" opacity={0.85 + 0.15 * wave(t, 1)} />
        {/* buah utuh belakang */}
        {[[1010, 730, 118], [180, 742, 96]].map(([x, y, r], i) => <g key={i}><ellipse cx={x + 10} cy={y + r * 0.94} rx={r * 1.2} ry={r * 0.2} fill="#0a0510" opacity={0.6} /><circle cx={x} cy={y} r={r} fill="url(#rn)" />{Array.from({length: 24}, (_, k) => <circle key={k} cx={x + Math.cos(k * 2.4) * r * 0.82 * Math.sqrt(k / 24)} cy={y + Math.sin(k * 2.4) * r * 0.82 * Math.sqrt(k / 24)} r={2.6} fill="#d8a5d2" opacity={0.4} />)}<path d={`M${x - r * 0.62} ${y - r * 0.3}A${r * 0.7} ${r * 0.7} 0 0 1 ${x - r * 0.1} ${y - r * 0.7}`} stroke="#f0c8ec" strokeWidth={r * 0.1} strokeLinecap="round" fill="none" opacity={0.5} /><path d={`M${x + r * 0.5} ${y + r * 0.76}A${r * 0.92} ${r * 0.92} 0 0 0 ${x + r * 0.9} ${y + r * 0.1}`} stroke="#ffb84a" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" /></g>)}
        {/* kolam */}
        <path d={pool(1.02, 18)} fill="#08040c" opacity={0.55} /><path d={pool(1, 9)} fill="#8a4305" /><path d={pool(1)} fill="url(#pl)" />
        <g clipPath="url(#pc)">
          {[0, 1, 2, 3].map((i) => { const u = (i / 4 + t * 3) % 1; return <ellipse key={i} cx={PX} cy={PY} rx={40 + u * 430} ry={(40 + u * 430) * 0.22} fill="none" stroke="#fff0a0" strokeWidth={9 * (1 - u) + 1.5} opacity={0.55 * Math.sin(Math.PI * u)} />; })}
          {POOL.map((b, i) => { const u = (b.p + t) % 1, r = 0.12 + u * 0.8; return {b, i, u, x: PX + Math.cos(b.a) * 470 * r, y: PY + Math.sin(b.a) * 104 * r}; }).sort((a, b) => a.y - b.y).map(({b, i, u, x, y}) => <g key={i} transform={`translate(${x} ${y + 3}) scale(1 .66)`}><Sac s={b.s * Math.min(1, u * 7) * Math.min(1, (1 - u) * 7) * 1.05} r={b.r + u * 60} /></g>)}
        </g>
        <path d={`M${PX - 330} ${PY - 40}C${PX - 270} ${PY - 74} ${PX - 180} ${PY - 86} ${PX - 100} ${PY - 88}`} stroke="#fff6c8" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.7} />
        {/* belahan condong: kulit belakang */}
        <g transform={`translate(420 330) rotate(${27 + wave(t, 1) * 2.2})`}>
          <path d="M-262 0C-268 -150 -160 -236 0 -238C160 -236 268 -150 262 0Z" fill="url(#rn)" transform="scale(1 -1)" opacity={0} />
          <path d="M-262 0C-262 190 -140 258 0 258C140 258 262 190 262 0Z" fill="url(#rn)" />
          {Array.from({length: 40}, (_, k) => { const a = 0.15 + ((k * 0.618) % 1) * 2.84, d = 0.5 + ((k * 0.37) % 1) * 0.44; return <circle key={k} cx={Math.cos(a) * 252 * d} cy={Math.sin(a) * 246 * d + 6} r={3} fill="#e2b2dc" opacity={0.34} />; })}
          <path d="M-226 74C-204 166 -128 216 -56 228" stroke="#f2c6ea" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.35} />
          <ellipse rx={264} ry={122} fill="#4a1c50" /><ellipse rx={252} ry={113} fill="#fbeedd" /><ellipse rx={234} ry={102} fill="#f3cfc0" /><ellipse rx={222} ry={96} fill="url(#ho)" />
          <g clipPath="url(#hc)">{INS.map((s, i) => <g key={i} transform={`translate(${s.x + wave(t, 1, s.p) * 7} ${s.y + wave(t, 2, s.p) * 4})`}><Sac s={s.s} r={s.r + wave(t, 1, s.p) * 12} /></g>)}</g>
        </g>
        {/* aliran */}
        <path d={body} fill="url(#fl)" /><path d={`M${st.map(([x, y, w]) => `${x - w * 0.38} ${y}`).join('L')}`} stroke="#fff8c8" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75} strokeDasharray="90 26 160 34" strokeDashoffset={-310 * 3 * t} />
        {Array.from({length: 13}, (_, i) => { const u = (i / 13 + (t * 13 * 3) / 13 / 1) % 1, [x, y] = path(u), k = (i * 5) % 13, s = 0.95 * Math.min(1, u * 9) * Math.min(1, (1 - u) * 9); return <g key={i} transform={`translate(${x + (k / 13 - 0.5) * 34} ${y})`}><Sac s={s} r={k * 40 + u * 90} /></g>; })}
        <ellipse cx={LIP[0] + 4} cy={LIP[1] - 4} rx={82} ry={30} transform={`rotate(24 ${LIP[0]} ${LIP[1]})`} fill="#ffc02c" /><path d={`M${LIP[0] - 54} ${LIP[1] - 22}q40 -8 82 22`} stroke="#fff8c8" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />
        {Array.from({length: 10}, (_, i) => { const u = (t * 3 + i / 10) % 1, a = ((i * 7) % 10) / 9 - 0.5; return <circle key={i} cx={PX + a * 260 * u + a * 60} cy={PY - 10 - Math.sin(u * Math.PI) * (40 + ((i * 3) % 5) * 16)} r={(4 + (i % 3) * 3) * Math.sin(u * Math.PI)} fill="#ffcf3f" />; })}
      </svg>
    </AbsoluteFill>
  );
};
