import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumah burung walit waktu senja: ratusan walit berpusar turun masuk ke lubang bangunan konkrit, pekan kecil siluet. */
const r = mulberry32(75), BX = 1380, HY = 398;
type B = {ph: number; k: number; R: number; h: number; s: number; w: number; off: number};
const BIRD: B[] = Array.from({length: 150}, () => ({ph: r(), k: 1, R: 260 + r() * 520, h: 60 + r() * 300, s: 0.55 + r() * 0.75, w: 2 + Math.floor(r() * 2), off: r()}));
const FREE = Array.from({length: 36}, () => ({x: 120 + r() * 900, y: 160 + r() * 420, a: 60 + r() * 170, b: 24 + r() * 80, ph: r(), k: 1 + Math.floor(r() * 2), s: 0.35 + r() * 0.5}));
const TOWN = Array.from({length: 17}, (_, i) => ({x: i * 118 - 30 + r() * 30, w: 90 + r() * 90, h: 60 + r() * 130, k: i % 4, win: Array.from({length: 6}, () => r())}));
const VENT = Array.from({length: 7}, (_, y) => Array.from({length: 8}, (_, x) => ({x, y})).flat()).flat();
const STR = Array.from({length: 14}, (_, i) => ({y: 90 + i * 46 + r() * 20, x: r() * 1500, w: 400 + r() * 900, h: 6 + r() * 20, c: ['#ffb089', '#f2727b', '#ffd2a0', '#b9527f'][i % 4], ph: r()}));

const Swift: React.FC<{f: number}> = ({f}) => { const w = Math.sin(TAU * f) * 13; return <path d={`M0 0C-10 ${-6 - w * 0.4} -26 ${-10 - w} -48 ${2 - w * 1.4}C-28 ${-2 - w * 0.6} -14 ${4} -5 7L-7 24L0 18L7 24L5 7C14 4 28 ${-2 - w * 0.6} 48 ${2 - w * 1.4}C26 ${-10 - w} 10 ${-6 - w * 0.4} 0 0Z`} />; };

export const F075SwiftletHouse: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#5a2f6e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2566" /><stop offset="0.35" stopColor="#a04580" /><stop offset="0.65" stopColor="#f2766c" /><stop offset="0.88" stopColor="#ffc58a" /></linearGradient>
          <radialGradient id="gl" cx="0.3" cy="0.84" r="0.7"><stop offset="0" stopColor="#ffe6b0" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb27a" stopOpacity="0" /></radialGradient>
          <linearGradient id="bl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d4a72" /><stop offset="0.6" stopColor="#4d2a5a" /><stop offset="1" stopColor="#33204a" /></linearGradient>
          <linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9f7e" stopOpacity="0" /><stop offset="1" stopColor="#ff9f7e" stopOpacity="0.5" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><rect width={W} height={H} fill="url(#gl)" />
        {STR.map((s, i) => <path key={i} transform={`translate(${wave(t, 1, s.ph) * 50} 0)`} d={`M${s.x - 200} ${s.y}q${s.w * 0.5} ${-s.h * 2} ${s.w} 0q${-s.w * 0.5} ${s.h} ${-s.w} 0Z`} fill={s.c} opacity={0.3} />)}
        <path d="M0 860C260 760 480 800 700 770C980 730 1200 800 1480 760C1700 730 1820 760 1920 740V1080H0Z" fill="#a34a6d" opacity={0.75} />
        <path d="M0 900C360 850 700 880 1060 850C1400 830 1700 860 1920 830V1080H0Z" fill="#7a3866" />
        {/* burung di belakang bangunan */}
        {BIRD.map((b, i) => { const p = (t * b.k + b.ph) % 1, a = TAU * (p * b.w + b.off), q = 1 - p, R = b.R * Math.pow(q, 0.75) + 6, z = Math.sin(a); if (z > 0 && q > 0.12) return null; const x = BX + Math.cos(a) * R, y = HY - b.h * Math.pow(q, 1.1) * 0.9 + z * R * 0.2; const s = b.s * (0.75 + 0.3 * z) * Math.min(1, p * 9) * Math.min(1, q * 9); return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(a) * -34}) scale(${s})`} fill="#4a2456" opacity={0.85}><Swift f={t * 40 + b.ph * 9} /></g>; })}
        {/* rumah walit */}
        <path d={`M${BX + 190} 330L${BX + 300} 372V1000H${BX + 190}Z`} fill="#241638" /><rect x={BX - 230} y={330} width={420} height={680} fill="url(#bl)" />
        <path d={`M${BX - 246} 318H${BX + 206}L${BX + 316} 362V378L${BX + 206} 338H${BX - 246}Z`} fill="#c9708a" />
        <rect x={BX - 110} y={210} width={190} height={120} fill="#5f3264" /><path d={`M${BX + 80} 210L${BX + 140} 236V346L${BX + 80} 330Z`} fill="#2b1a40" /><path d={`M${BX - 124} 198H${BX + 90}L${BX + 152} 226V240L${BX + 90} 214H${BX - 124}Z`} fill="#c9708a" />
        {/* lubang masuk */}
        <rect x={BX - 70} y={HY - 24} width={140} height={56} fill="#1a0f2a" /><rect x={BX - 80} y={HY - 34} width={160} height={10} fill="#d98a92" /><rect x={BX - 80} y={HY + 32} width={160} height={8} fill="#d98a92" />
        {VENT.map((v, i) => { const x = BX - 196 + v.x * 48, y = 480 + v.y * 66; return <g key={i}><circle cx={x} cy={y} r={9} fill="#1a0f2a" /><path d={`M${x - 9} ${y}a9 9 0 0 1 18 0`} stroke="#d98a92" strokeWidth={2.4} fill="none" opacity={0.6} /></g>; })}
        {[448, 514, 580, 646, 712, 778, 844, 910].map((y) => <path key={y} d={`M${BX - 230} ${y}H${BX + 190}L${BX + 300} ${y + 24}`} stroke="#2b1a40" strokeWidth={3} opacity={0.5} fill="none" />)}
        {/* pembesar suara kecil */}
        {[-150, 130].map((x, i) => <g key={x} transform={`translate(${BX + x} 372)`}><path d="M-16 -12L16 -20V20L-16 12Z" fill="#e8a59a" />{[0, 1].map((k) => { const p = (t * 5 + k / 2) % 1; return <path key={k} d={`M${22 + p * 30} ${-14 - p * 16}Q${34 + p * 40} 0 ${22 + p * 30} ${14 + p * 16}`} stroke="#ffd9b0" strokeWidth={3} fill="none" opacity={Math.sin(p * Math.PI) * 0.8} transform={i ? '' : 'scale(-1 1)'} />; })}</g>)}
        {/* pekan */}
        {TOWN.map((h, i) => (h.x < BX - 330 || h.x > BX + 290) && <g key={i} transform={`translate(${h.x} 1000)`}><rect y={-h.h} width={h.w} height={h.h + 90} fill={i % 2 ? '#371f4c' : '#432656'} /><path d={h.k === 0 ? `M-10 ${-h.h}L${h.w / 2} ${-h.h - 44}L${h.w + 10} ${-h.h}Z` : h.k === 1 ? `M-6 ${-h.h}h${h.w + 12}v-12h${-h.w - 12}Z` : `M-8 ${-h.h}L10 ${-h.h - 30}H${h.w - 10}L${h.w + 8} ${-h.h}Z`} fill="#5f3264" />{h.win.map((v, k) => v > 0.35 && <rect key={k} x={14 + (k % 3) * (h.w / 3 - 4)} y={-h.h + 18 + Math.floor(k / 3) * 40} width={16} height={20} fill="#ffc979" opacity={0.65 + 0.3 * wave(t, 1 + (k % 3), v)} />)}</g>)}
        {[60, 640, 920, 1760].map((x, i) => { const s = wave(t, 1, i * 0.2) * 8; return <g key={x} transform={`translate(${x} 1010)`}><path d={`M-6 0Q6 -120 ${20 + s} -250L${28 + s} -250Q18 -120 8 0Z`} fill="#24143a" />{[-168, -140, -104, -70, -36, -6, 186].map((a, k) => <path key={k} transform={`translate(${24 + s} -250) rotate(${a + wave(t, 2, i * 0.2 + k * 0.07) * 4})`} d="M0 0C40 -28 90 -22 132 18C92 4 46 8 0 12Z" fill="#24143a" />)}</g>; })}
        <rect y={990} width={W} height={100} fill="#24143a" /><rect y={760} width={W} height={240} fill="url(#hz)" opacity={0.5} />
        {/* burung di hadapan */}
        {BIRD.map((b, i) => { const p = (t * b.k + b.ph) % 1, a = TAU * (p * b.w + b.off), q = 1 - p, R = b.R * Math.pow(q, 0.75) + 6, z = Math.sin(a); if (!(z > 0 && q > 0.12)) return null; const x = BX + Math.cos(a) * R, y = HY - b.h * Math.pow(q, 1.1) * 0.9 + z * R * 0.2; const s = b.s * (0.75 + 0.3 * z) * Math.min(1, p * 9) * Math.min(1, q * 9); return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(a) * -34}) scale(${s})`} fill="#1c0f2e"><Swift f={t * 40 + b.ph * 9} /></g>; })}
        {FREE.map((f, i) => { const a = TAU * (t * f.k + f.ph); return <g key={i} transform={`translate(${f.x + Math.cos(a) * f.a} ${f.y + Math.sin(2 * a) * f.b}) rotate(${Math.cos(2 * a) * 24}) scale(${f.s})`} fill="#331b4c"><Swift f={t * 36 + f.ph * 7} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
