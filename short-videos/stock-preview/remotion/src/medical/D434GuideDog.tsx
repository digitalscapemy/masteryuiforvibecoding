import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Linocut hijau-emas: anjing pemandu berabah-abah berjalan setempat, bandar dan garisan lintasan berlalu. Ruang teks kiri atas. */
const G = '#12382c', C = '#f3e6c2', O = '#e0a130', M = '#2f6f55';
const gou = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a), p = (u: number, v: number) => `${(x + u * c - v * s).toFixed(1)} ${(y + u * s + v * c).toFixed(1)}`; return `M${p(-l / 2, 0)}Q${p(0, -w)} ${p(l / 2, 0)}Q${p(0, w)} ${p(-l / 2, 0)}Z`; };
const SKY = (() => { const r = mulberry32(2); let d = ''; for (let i = 0; i < 330; i++) { const y = 60 + r() * 640; d += gou(r() * W, y, (r() - 0.5) * 0.12, 40 + r() * 130, 1.6 + r() * 3.4); } return d; })();
const FUR = (() => { const r = mulberry32(7); let d = ''; for (let i = 0; i < 90; i++) { const x = -230 + r() * 440, y = -70 + r() * 120; d += gou(x, y + Math.sin(x / 130) * -10, 0.12 + (y + 70) * 0.004, 26 + r() * 26, 4); } return d; })();
const BLD = (() => { const r = mulberry32(19); let x = 0; const o: {x: number; w: number; h: number; k: number}[] = []; while (x < W - 60) { const w = 110 + r() * 130; o.push({x, w: Math.min(w, W - x), h: 180 + r() * 300, k: Math.floor(r() * 3)}); x += w; } return o; })();
type Pt = [number, number];
const leg = (ph: number, front: boolean): {k: Pt; a: Pt; f: Pt} => { const u = ((ph % 1) + 1) % 1, st = u < 0.6, s = st ? 1 - (u / 0.6) * 2 : -1 + ((u - 0.6) / 0.4) * 2, lift = st ? 0 : Math.sin(((u - 0.6) / 0.4) * Math.PI), fx = s * 74, fy = 262 - lift * 56, kx = fx * 0.5 + (front ? 20 + lift * 26 : 34 + lift * 12), ky = 118 - lift * 18; return front ? {k: [kx, ky], a: [fx - 4, fy - 40], f: [fx, fy]} : {k: [kx, ky - 6], a: [fx - 34, fy - 62], f: [fx, fy]}; };
const Leg: React.FC<{x: number; y: number; ph: number; front: boolean; c: string}> = ({x, y, ph, front, c}) => { const q = leg(ph, front), d = `M0 0L${q.k.join(' ')}L${q.a.join(' ')}L${q.f.join(' ')}`; return <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={d} stroke={C} strokeWidth={front ? 58 : 60} /><path d={d} stroke={c} strokeWidth={front ? 44 : 46} /><path d={`M${q.f[0] - 6} ${q.f[1] + 4}h34`} stroke={C} strokeWidth={38} /><path d={`M${q.f[0] - 6} ${q.f[1] + 4}h32`} stroke={c} strokeWidth={26} />{!front && <path d={`M-10 -20Q30 40 ${q.k.join(' ')}`} stroke={c} strokeWidth={84} />}<path d={`M${q.k[0] - 6} ${q.k[1] - 20}L${q.a[0] - 4} ${q.a[1]}`} stroke={C} strokeWidth={5} opacity={0.9} /></g>; };
export const D434GuideDog: React.FC = () => {
  const t = useT(), S = 9, b = wave(t, S * 2) * 5, tail = wave(t, S) * 9, nod = wave(t, S * 2, 0.2) * 2.4, ph = t * S;
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect x={36} y={36} width={W - 72} height={H - 72} fill={M} /><path d={SKY} fill={C} opacity={0.75} />
      <circle cx={1290} cy={420} r={290} fill={O} />{Array.from({length: 72}, (_, i) => { const a = (i / 72) * TAU + (t * TAU) / 36; return <path key={i} d={gou(1290 + Math.cos(a) * (330 + (i % 2) * 14), 420 + Math.sin(a) * (330 + (i % 2) * 14), a, 44, 5)} fill={C} />; })}
      <defs><clipPath id="fr"><rect x={36} y={36} width={W - 72} height={H - 72} /></clipPath><clipPath id="bd"><path d="M-262 -40C-250 -130 -120 -112 0 -116C120 -124 230 -130 250 -40C262 40 190 76 80 70C-60 66 -170 96 -240 50C-268 30 -270 -10 -262 -40Z" /></clipPath></defs>
      <g clipPath="url(#fr)">
        <g transform={`translate(${-t * W} 0)`}>{[0, W].map((o) => BLD.map((q, i) => <g key={`${o}${i}`} transform={`translate(${q.x + o} ${790 - q.h})`}><path d={q.k === 1 ? `M0 0L${q.w / 2} -60L${q.w} 0V${q.h}H0Z` : `M0 0H${q.w}V${q.h}H0Z`} fill={G} stroke={C} strokeWidth={5} />{Array.from({length: Math.floor(q.h / 54)}, (_, j) => Array.from({length: Math.floor(q.w / 44)}, (_, k) => <rect key={`${j}${k}`} x={16 + k * 44} y={20 + j * 54} width={20} height={28} fill={(i + j * 3 + k * 5) % 4 ? C : O} />))}</g>))}</g>
        <rect y={786} width={W} height={300} fill={G} /><rect y={786} width={W} height={13} fill={C} />
        <g transform={`translate(${-((t * 3 * W) % W)} 0)`}>{Array.from({length: 16}, (_, i) => <path key={i} d={`M${i * 240 + 60} 836H${i * 240 + 190}L${i * 240 + 130} 1050H${i * 240 - 40}Z`} fill={C} />)}{Array.from({length: 120}, (_, i) => { const r = mulberry32(i % 60), x = r() * W + (i >= 60 ? W : 0); return <path key={i} d={gou(x, 820 + r() * 220, 0.03, 50 + r() * 60, 3)} fill={M} />; })}</g>
        <ellipse cx={1220} cy={966} rx={330} ry={18} fill={G} stroke={C} strokeWidth={4} />
        <g transform={`translate(1210 ${690 + b}) scale(1.06)`}>
          <Leg x={-168} y={20} ph={ph + 0.5} front={false} c={M} /><Leg x={172} y={10} ph={ph + 0.25} front c={M} />
          <g transform={`rotate(${tail} -250 -50)`}><path d="M-236 -70C-330 -90 -380 -170 -372 -240C-350 -180 -310 -130 -226 -20Z" fill={G} stroke={C} strokeWidth={8} strokeLinejoin="round" /><path d={gou(-316, -120, 0.9, 80, 6)} fill={C} /></g>
          <path d="M-262 -40C-250 -130 -120 -112 0 -116C120 -124 230 -130 250 -40C262 40 190 76 80 70C-60 66 -170 96 -240 50C-268 30 -270 -10 -262 -40Z" fill={G} stroke={C} strokeWidth={9} /><g clipPath="url(#bd)"><path d={FUR} fill={C} /></g>
          <Leg x={-190} y={10} ph={ph} front={false} c={G} /><Leg x={190} y={0} ph={ph + 0.75} front c={G} />
          {/* abah-abah */}
          <path d="M96 -124C120 -60 122 10 100 74" stroke={C} strokeWidth={44} fill="none" /><path d="M96 -124C120 -60 122 10 100 74" stroke={O} strokeWidth={32} fill="none" /><path d="M110 -30C170 -10 220 -20 250 -46" stroke={C} strokeWidth={38} fill="none" /><path d="M110 -30C170 -10 220 -20 250 -46" stroke={O} strokeWidth={26} fill="none" /><rect x={40} y={-100} width={64} height={66} rx={8} fill={O} stroke={C} strokeWidth={7} transform="rotate(4 70 -70)" /><path transform="translate(72 -66)" d="M0 18C-24 -4 -12 -22 0 -8C12 -22 24 -4 0 18Z" fill={G} />
          <path d={`M112 -70L-90 ${-330 - b}M96 -110L-120 ${-316 - b}`} stroke={C} strokeWidth={22} strokeLinecap="round" /><path d={`M112 -70L-90 ${-330 - b}M96 -110L-120 ${-316 - b}`} stroke={G} strokeWidth={11} strokeLinecap="round" /><path d={`M-134 ${-312 - b}L-78 ${-340 - b}`} stroke={C} strokeWidth={40} strokeLinecap="round" /><path d={`M-134 ${-312 - b}L-78 ${-340 - b}`} stroke={O} strokeWidth={27} strokeLinecap="round" />
          {/* kepala */}
          <g transform={`rotate(${nod} 210 -90)`}><path d="M160 -60C150 -140 190 -210 262 -226C330 -240 360 -206 372 -172C410 -168 452 -158 462 -136C470 -108 440 -92 396 -92C350 -80 320 -60 300 -20C250 20 180 10 160 -60Z" fill={G} stroke={C} strokeWidth={9} strokeLinejoin="round" /><path d="M250 -216C210 -210 176 -150 196 -90C206 -66 240 -70 252 -100C266 -140 280 -190 250 -216Z" fill={M} stroke={C} strokeWidth={8} /><path d={gou(224, -146, 1.5, 70, 6) + gou(300, -110, 0.1, 50, 5) + gou(290, -82, 0.3, 44, 5) + gou(270, -40, 0.9, 50, 5) + gou(230, -30, 0.9, 50, 5) + gou(350, -120, 0.1, 40, 4)} fill={C} /><circle cx={330} cy={-178} r={13} fill={C} /><circle cx={333} cy={-178} r={7} fill={G} /><path d="M440 -160C466 -160 474 -140 458 -130C440 -128 432 -150 440 -160Z" fill={C} /><path d="M448 -112C420 -104 396 -106 376 -112" stroke={C} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        </g>
      </g>
      <rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke={G} strokeWidth={9} />
    </svg></AbsoluteFill>
  );
};
