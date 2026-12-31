import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Exploded view: burger terbuka lapis demi lapis dengan lapisan syiling tersembunyi, kemudian terhempas bercantum. */
const r = mulberry32(26), X = 720, IN = '#3a1a12';
const SEED = Array.from({length: 26}, () => { const a = Math.PI + r() * Math.PI, q = Math.sqrt(r()) * 0.86; return {x: Math.cos(a) * q * 330, y: Math.sin(a) * q * 165, a: r() * 180}; });
const ss = (u: number) => u * u * u * (u * (u * 6 - 15) + 10), cl = (v: number) => Math.min(1, Math.max(0, v));
const slab = (w: number, h: number, ry: number) => `M${-w} 0V${h}A${w} ${ry} 0 0 0 ${w} ${h}V0A${w} ${ry} 0 0 1 ${-w} 0Z`;
const lf = 'M-370 6C-380 40 -330 58 -300 34C-280 74 -220 76 -196 44C-176 88 -110 88 -88 50C-66 94 6 94 26 52C52 92 118 90 138 50C160 86 220 80 238 42C268 72 330 62 342 28C380 40 394 8 370 -8C330 -64 -330 -64 -370 6Z';

export const W171BurgerExploded: React.FC = () => {
  const t = (useT() + 0.42) % 1, e = ss(cl((t - 0.06) / 0.26)) * (1 - ss(cl((t - 0.72) / 0.14))), hit = t > 0.84 ? Math.exp(-(t - 0.84) * 34) * Math.cos((t - 0.84) * 150) : 0;
  // z rehat dan z kembang dari bawah
  const L = [{r: 0, x: 0}, {r: 62, x: 104}, {r: 88, x: 196}, {r: 128, x: 306}, {r: 154, x: 408}, {r: 172, x: 502}, {r: 204, x: 610}];
  const y = (i: number) => 812 - (L[i].r + (L[i].x * 0.88 - L[i].r) * ss(cl(e * 1.35 - (6 - i) * 0.05))) + wave(t, 2, i * 0.13) * 7 * e;
  const S: React.FC<{i: number; children: React.ReactNode}> = ({i, children}) => <g transform={`translate(${X} ${y(i)}) scale(${1 + hit * 0.05} ${1 - hit * 0.09}) rotate(${wave(t, 1, i * 0.2) * 1.6 * e})`}>{children}</g>;
  return (
    <AbsoluteFill style={{background: '#ffc629'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".38" cy=".5" r=".8"><stop offset="0" stopColor="#ffe27a" /><stop offset=".6" stopColor="#ffc629" /><stop offset="1" stopColor="#f39a12" /></radialGradient><radialGradient id="bn" cx=".36" cy=".22" r=".9"><stop offset="0" stopColor="#ffd08a" /><stop offset=".5" stopColor="#e28d38" /><stop offset="1" stopColor="#a9571a" /></radialGradient><linearGradient id="pt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a2a18" /><stop offset=".3" stopColor="#9a5230" /><stop offset="1" stopColor="#45190c" /></linearGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2b0" /><stop offset=".5" stopColor="#f5b52c" /><stop offset="1" stopColor="#b06f0c" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><g opacity={0.35}>{Array.from({length: 18}, (_, i) => { const a = (i / 18) * TAU + (t * TAU) / 18, b = a + TAU / 36; return <path key={i} d={`M${X} 520L${X + Math.cos(a) * 1700} ${520 + Math.sin(a) * 1700}L${X + Math.cos(b) * 1700} ${520 + Math.sin(b) * 1700}Z`} fill="#ffe89a" />; })}</g>
        <ellipse cx={X} cy={952} rx={470} ry={54} fill="#a8480c" opacity={0.4} /><ellipse cx={X} cy={926} rx={450} ry={62} fill="#fff6e4" /><ellipse cx={X} cy={918} rx={400} ry={48} fill="#f1dfc0" />
        <path d={`M${X} ${y(6) + 10}V880`} stroke="#e2442f" strokeWidth={5} strokeDasharray="16 14" strokeDashoffset={-t * 120} opacity={e} />
        <S i={0}><path d="M-350 0C-350 84 -290 112 0 112S350 84 350 0Z" fill="#c8752a" /><path d="M-340 40C-320 92 -240 104 0 104S320 92 340 40C320 72 -320 72 -340 40Z" fill="#a9571a" /><ellipse rx={350} ry={52} fill="#fbe1ad" /><ellipse rx={320} ry={42} fill="#f3cd8c" /></S>
        <S i={1}><path d={lf} fill="#4d8f2c" transform="translate(0 9)" /><path d={lf} fill="#7cc142" /><path d="M-330 2C-200 -34 200 -34 330 0M-260 26C-200 6 -160 6 -140 36M-60 40C-20 8 20 8 50 40M170 34C200 6 240 6 270 24" stroke="#b6e27c" strokeWidth={8} fill="none" strokeLinecap="round" /></S>
        <S i={2}><path d={slab(352, 50, 52)} fill="url(#pt)" /><ellipse rx={352} ry={52} fill="#7d3f22" />{Array.from({length: 24}, (_, i) => <ellipse key={i} cx={Math.cos(i * 2.4) * Math.sqrt((i + 0.5) / 24) * 325} cy={Math.sin(i * 2.4) * Math.sqrt((i + 0.5) / 24) * 44} rx={17} ry={6} fill={i % 2 ? '#a5623c' : '#5a2a18'} />)}<path d="M-300 44Q-200 78 -60 90" stroke="#c98258" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} /></S>
        <S i={3}><path d="M-360 -6L-20 -66L360 0L250 26L226 74Q208 84 200 40L30 62L-10 112Q-28 120 -34 66L-210 34L-240 70Q-254 74 -258 26Z" fill="#e08c0c" transform="translate(0 7)" /><path d="M-360 -6L-20 -66L360 0L250 26L226 74Q208 84 200 40L30 62L-10 112Q-28 120 -34 66L-210 34L-240 70Q-254 74 -258 26Z" fill="#ffb524" /><path d="M-300 -8L-20 -54L150 -28" stroke="#ffe08a" strokeWidth={9} fill="none" strokeLinecap="round" /></S>
        {/* lapisan syiling */}
        <S i={4}>{Array.from({length: 9}, (_, i) => ({a: (i / 9) * TAU + 0.35, i})).sort((a, b) => Math.sin(a.a) - Math.sin(b.a)).map(({a, i}) => <g key={i} transform={`translate(${Math.cos(a) * 262} ${Math.sin(a) * 32})`}><ellipse cy={18} rx={96} ry={21} fill="#8a560b" /><rect x={-96} width={192} height={18} fill="#c98a1c" />{Array.from({length: 9}, (_, k) => <path key={k} d={`M${-80 + k * 20} 8v18`} stroke="#8a560b" strokeWidth={3} />)}<ellipse rx={96} ry={21} fill="url(#gd)" stroke="#fff0b0" strokeWidth={2} /><ellipse rx={66} ry={13} fill="none" stroke="#b06f0c" strokeWidth={4} /></g>)}{[0, 1, 2].map((i) => { const k = Math.max(0, wave(t, 3, i / 3)) ** 6 * e; return <path key={i} transform={`translate(${-250 + i * 240} ${i % 2 ? 26 : -14}) scale(${k * 1.7})`} d="M0 -26C3 -5 5 -3 26 0C5 3 3 5 0 26C-3 5 -5 3 -26 0C-5 -3 -3 -5 0 -26Z" fill="#fff" />; })}</S>
        <S i={5}>{[-172, 172, 0].map((x, i) => <g key={i} transform={`translate(${x} ${i === 2 ? 12 : -4})`}><path d={slab(170, 22, 32)} fill="#b9251a" /><ellipse rx={170} ry={32} fill="#e8432f" /><ellipse rx={148} ry={25} fill="#ff7a5e" />{[0, 1, 2, 3, 4, 5].map((k) => { const a = (k / 6) * TAU; return <ellipse key={k} cx={Math.cos(a) * 84} cy={Math.sin(a) * 14} rx={36} ry={7} fill="#d8331f" />; })}</g>)}</S>
        <S i={6}><path d="M-356 0C-360 -150 -220 -238 0 -238S360 -150 356 0C356 34 250 48 0 48S-356 34 -356 0Z" fill="url(#bn)" /><path d="M-350 14C-300 48 300 48 350 14C330 40 240 48 0 48S-330 40 -350 14Z" fill="#fbe1ad" /><path d="M-290 -70C-260 -150 -190 -190 -100 -204" stroke="#ffe6b8" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.75} />{SEED.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y - 34}) rotate(${s.a})`}><ellipse cx={2} cy={4} rx={14} ry={7} fill="#8a4512" opacity={0.6} /><ellipse rx={14} ry={7} fill="#fff1cf" /></g>)}</S>
        {/* petunjuk tanpa teks */}
        {[1, 2, 3, 4, 5].map((i) => { const Y = y(i) + 14, g = cl(e * 2 - 1); return <g key={i} opacity={g}><path d={`M${X + 372} ${Y}H${X + 372 + 110 * g}`} stroke={IN} strokeWidth={6} /><circle cx={X + 372} cy={Y} r={11} fill={i === 4 ? '#e2442f' : IN} /><rect x={X + 500} y={Y - 21} width={(i === 4 ? 190 : 110) * g} height={18} rx={9} fill={i === 4 ? '#e2442f' : IN} /><rect x={X + 500} y={Y + 7} width={70 * g} height={12} rx={6} fill={IN} opacity={0.45} /></g>; })}
        {t > 0.84 && t < 0.93 && [-1, 1].map((d) => [0, 1, 2].map((i) => { const u = (t - 0.84) / 0.09; return <path key={`${d}${i}`} d={`M${X + d * (400 + u * 90)} ${760 + i * 50}l${d * 70 * (1 - u)} ${(i - 1) * 24 * (1 - u)}`} stroke={IN} strokeWidth={13 * (1 - u)} strokeLinecap="round" />; }))}
      </svg>
    </AbsoluteFill>
  );
};
