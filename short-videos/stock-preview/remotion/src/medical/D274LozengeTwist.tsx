import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Pop art: lozeng madu enam segi dalam pembalut; hujung pembalut berpusing buka, plastik terlerai, lozeng berkilat, kemudian dibungkus semula. */
const INK = '#2a0f45';
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const SM = Array.from({length: 22}, (_, i) => ({x: 130 + (i % 6) * 332, y: 130 + Math.floor(i / 6) * 272, i})).filter((s) => !(s.x > 420 && s.x < 1500 && s.y > 250 && s.y < 830));
export const D274LozengeTwist: React.FC = () => {
  const t = useT(), c = (t + 0.4) % 1, op = sm(0.08, 0.36, c) * (1 - sm(0.68, 0.94, c)), tw = 1 - op;
  const hex = (R: number) => Array.from({length: 6}, (_, i) => `${(Math.cos((i / 6) * 6.2832 + 0.5236) * R).toFixed(1)},${(Math.sin((i / 6) * 6.2832 + 0.5236) * R).toFixed(1)}`).join(' ');
  const wing = (s: number) => {
    // kipas hujung: lipatan bertukar lebar mengikut pusingan
    const x0 = s * (235 + op * 40), n = 7, spread = 150 + op * 80, L = 230 + op * 30, an = tw * 3.4 * Math.PI;
    return (
      <g>
        <path d={`M${s * 190} ${-(60 + op * 116)}C${s * 215} ${-(40 + op * 120)} ${x0 - s * 8} ${-(20 + op * 130)} ${x0} ${-(16 + op * 132)}L${x0} ${16 + op * 132}C${x0 - s * 8} ${20 + op * 130} ${s * 215} ${40 + op * 120} ${s * 190} ${60 + op * 116}Z`} fill="#ffcf2e" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        {[-0.5, 0, 0.5].map((q) => <path key={q} d={`M${s * 194} ${q * (90 + op * 170)}Q${s * 220} ${q * (30 + op * 200) + Math.sin(an + q * 4) * 12 * tw} ${x0} ${q * (22 + op * 220)}`} stroke={INK} strokeWidth={6} fill="none" />)}
        {Array.from({length: n}, (_, i) => {const a = (i / n - 0.5) * 2, b = ((i + 1) / n - 0.5) * 2, w0 = 16 + op * 132, f = Math.sin(an + i * 1.1) * 13 * tw; return <path key={i} d={`M${x0} ${a * w0}L${x0 + s * (L + (i % 2) * 22)} ${a * spread + f}L${x0 + s * (L + ((i + 1) % 2) * 22)} ${b * spread + f}L${x0} ${b * w0}Z`} fill={i % 2 ? '#ff4fa0' : '#ffcf2e'} stroke={INK} strokeWidth={8} strokeLinejoin="round" />;})}
        <rect x={x0 - 11} y={-(24 + op * 128)} width={22} height={48 + op * 256} rx={11} fill="#ff4fa0" stroke={INK} strokeWidth={8} opacity={1 - op} />
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#8b5cf6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ht" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="18" cy="18" r="8" fill="#6d3ae0" /></pattern><pattern id="h2" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="6.5" cy="6.5" r="3.4" fill="#b3540a" opacity="0.55" /></pattern>
          <linearGradient id="ho" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe27a" /><stop offset="0.5" stopColor="#ffb020" /><stop offset="1" stopColor="#e07a00" /></linearGradient>
          <clipPath id="hx"><polygon points={hex(208)} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#9a6bff" /><rect width={W} height={H} fill="url(#ht)" />
        <g transform={`translate(960 540) rotate(${t * 36})`}>{Array.from({length: 20}, (_, i) => (i % 2 ? <path key={i} d="M0 0L1300 -200V200Z" transform={`rotate(${i * 18})`} fill="#b794ff" opacity={0.75} /> : null))}</g>
        <path d={Array.from({length: 32}, (_, i) => {const a = (i / 32) * 6.2832 + t * 0.19635 * 2, q = (i % 2 ? 440 : 545) + wave(t, 4) * 10; return `${i ? 'L' : 'M'}${960 + Math.cos(a) * q * 1.32} ${540 + Math.sin(a) * q * 0.84}`;}).join('') + 'Z'} fill="#fff" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
        {/* lozeng kecil */}
        {SM.map((s) => {const j = wave(t, 2, s.i * 0.17); return <g key={s.i} transform={`translate(${s.x} ${s.y + j * 12}) rotate(${s.i * 40 + j * 14}) scale(0.34)`}><path d="M-150 0L-270 -90V90ZM150 0L270 -90V90Z" fill={s.i % 2 ? '#ff4fa0' : '#22c7e8'} stroke={INK} strokeWidth={20} strokeLinejoin="round" /><polygon points={hex(160)} fill={s.i % 2 ? '#ffcf2e' : '#ff7a45'} stroke={INK} strokeWidth={22} strokeLinejoin="round" /><path d="M-60 -70L30 -110" stroke="#fff" strokeWidth={22} strokeLinecap="round" /></g>;})}
        {/* lozeng utama */}
        <g transform={`translate(960 540) rotate(${-8 + wave(t, 1) * 4}) scale(${1 + 0.03 * wave(t, 4) * op})`}>
          {wing(-1)}{wing(1)}
          <polygon points={hex(228 + op * 34)} fill="#ff4fa0" stroke={INK} strokeWidth={12} strokeLinejoin="round" />{Array.from({length: 6}, (_, i) => <path key={i} d={`M${Math.cos(i * 1.0472 + 0.5236) * 200} ${Math.sin(i * 1.0472 + 0.5236) * 200}L${Math.cos(i * 1.0472 + 0.5236) * (226 + op * 34)} ${Math.sin(i * 1.0472 + 0.5236) * (226 + op * 34)}`} stroke={INK} strokeWidth={7} />)}
          <polygon points={hex(208)} fill="url(#ho)" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
          <g clipPath="url(#hx)"><path d="M-220 60L220 -40V240H-220Z" fill="url(#h2)" /><polygon points={hex(150)} fill="none" stroke="#fff0b0" strokeWidth={9} /><path d="M0 -92C36 -40 62 -8 62 30A62 62 0 0 1 -62 30C-62 -8 -36 -40 0 -92Z" fill="#fff0b0" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M-34 34A36 36 0 0 0 0 66" stroke="#e07a00" strokeWidth={10} fill="none" strokeLinecap="round" />
            <path d="M-60 -320H60L-60 320H-180Z" fill="#fff" opacity={0.6 * op} transform={`translate(${-420 + sm(0.36, 0.66, c) * 900} 0)`} /><g opacity={1 - op}><path d="M-220 -120L220 60M-220 20L200 200M-60 -230L230 -110" stroke="#fff" strokeWidth={16} opacity={0.45} /></g></g>
          <path d="M-128 -102L-10 -168" stroke="#fff" strokeWidth={20} strokeLinecap="round" />
          {[0, 1, 2, 3].map((i) => {const a = i * 1.57 + 0.8, k = op * Math.max(0, wave(t, 6, i * 0.25)); return <path key={i} d="M0 -46C5 -12 12 -5 46 0C12 5 5 12 0 46C-5 12 -12 5 -46 0C-12 -5 -5 -12 0 -46Z" transform={`translate(${Math.cos(a) * 250} ${Math.sin(a) * 210}) scale(${k * 1.4})`} fill="#fff" stroke={INK} strokeWidth={6} />;})}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
