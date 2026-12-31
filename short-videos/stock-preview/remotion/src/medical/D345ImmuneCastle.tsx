import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sulaman permaidani: istana imun atas bukit, meriam menembak antibodi, barisan kuman berarak; semua isi = jahitan benang. */
const r = mulberry32(345);
const TH = (id: string, a: string, b: string, ang: number) => <pattern key={id} id={id} width="14" height="10" patternUnits="userSpaceOnUse" patternTransform={`rotate(${ang})`}><rect width="14" height="10" fill={a} /><path d="M1 3H11M8 8H18M-6 8H4" stroke={b} strokeWidth="3.2" strokeLinecap="round" /></pattern>;
const HL = [[0, 640, 90, 2.1], [0, 760, 70, 0.4], [0, 900, 50, 3.4]];
const FL = Array.from({length: 40}, () => ({x: r() * W, y: 830 + r() * 220, c: Math.floor(r() * 3), s: 0.7 + r() * 0.7, p: r()}));
const X0 = 470;
const St: React.FC<{d: string; f: string; s?: string; w?: number}> = ({d, f, s = '#5b2a24', w = 7}) => <g><path d={d} fill={f} /><path d={d} fill="none" stroke={s} strokeWidth={w} strokeDasharray="15 5" strokeLinejoin="round" strokeLinecap="round" /></g>;
const cren = (x: number, y: number, w: number, h: number, n: number) => { let d = `M${x} ${y + h}V${y}`; const k = w / (2 * n - 1); for (let i = 0; i < n; i++) d += `V${y - 26}H${(x + k * (2 * i + 1)).toFixed(1)}V${y}${i < n - 1 ? `H${(x + k * (2 * i + 2)).toFixed(1)}` : ''}`; return d + `V${y + h}Z`; };

export const D345ImmuneCastle: React.FC = () => {
  const t = useT();
  const hill = (y: number, a: number, s: number) => { let d = `M-20 ${H + 20}`; for (let x = -20; x <= W + 20; x += 40) d += `L${x} ${(y - a * Math.exp(-(((x - X0) / 560) ** 2)) * 1.6 - 18 * Math.sin(x / 190 + s)).toFixed(1)}`; return d + `L${W + 20} ${H + 20}Z`; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>{TH('sky', '#f1e3c4', '#e3cfa3', 0)}{TH('g1', '#8fae7a', '#74955f', 14)}{TH('g2', '#5f8a5a', '#4b7348', -12)}{TH('g3', '#3f6a48', '#2f5439', 10)}{TH('st', '#fff6e6', '#dccbb0', 90)}{TH('rd', '#c8433a', '#a42f2b', 60)}{TH('bl', '#3f6f9e', '#2d5680', 60)}{TH('gd', '#e6ab3c', '#c98a20', 30)}{TH('pu', '#7a4a86', '#5f3569', 45)}
        <pattern id="cv" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0H8M0 0V8" stroke="#7a5a36" strokeWidth="1.2" opacity="0.28" /></pattern><radialGradient id="v" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#5b3a1c" stopOpacity="0" /><stop offset="1" stopColor="#5b3a1c" stopOpacity="0.4" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#sky)" />
      {[[980, 170, 1], [1500, 120, 1.2], [180, 150, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`}><St d="M-100 24Q-130 -20 -76 -30Q-60 -80 -4 -62Q40 -96 76 -44Q134 -42 108 24Z" f="#fffaf0" s="#8fb0c4" w={5} /><path d="M-70 4q24 -22 48 0t48 0t48 0" stroke="#8fb0c4" strokeWidth={5} fill="none" strokeDasharray="10 6" /></g>)}
      <path d={hill(HL[0][1] + 60, 60, 2.1)} fill="url(#g1)" /><path d={hill(HL[0][1] + 60, 60, 2.1)} fill="none" stroke="#5f8a5a" strokeWidth={8} strokeDasharray="22 8" />
      <path d={hill(800, 120, 0.4)} fill="url(#g2)" />
      {/* istana */}
      <g transform={`translate(${X0} 640)`}>
        <St d={cren(-80, -330, 160, 330, 4)} f="url(#st)" /><St d={cren(-250, -230, 110, 260, 3)} f="url(#st)" /><St d={cren(140, -230, 110, 260, 3)} f="url(#st)" /><St d={cren(-200, -130, 400, 170, 8)} f="url(#st)" />
        <St d="M-262 -262L-195 -372L-128 -262Z" f="url(#bl)" /><St d="M128 -262L195 -372L262 -262Z" f="url(#bl)" /><St d="M-96 -362L0 -500L96 -362Z" f="url(#rd)" />
        {[[-195, -372, '#c8433a'], [195, -372, '#c8433a'], [0, -500, '#e6ab3c']].map(([x, y, c], i) => { const f = (k: number) => 9 * wave(t, 3, -k * 0.3 + i * 0.2); return <g key={i} transform={`translate(${x} ${y})`}><path d="M0 0V-66" stroke="#5b2a24" strokeWidth={6} /><path d={`M0 -66Q26 ${-74 + f(0.5)} 40 ${-62 + f(0.8)}T78 ${-54 + f(1.2)}L78 ${-30 + f(1.2)}Q60 ${-42 + f(1)} 40 ${-34 + f(0.8)}T0 -34Z`} fill={c as string} stroke="#5b2a24" strokeWidth={4} strokeDasharray="9 4" /></g>; })}
        <St d="M-46 40V-34A46 46 0 0 1 46 -34V40Z" f="url(#gd)" /><path d="M0 -78V40M-46 -20H46M-46 10H46" stroke="#5b2a24" strokeWidth={5} strokeDasharray="10 5" />
        <g transform={`translate(0 -240) scale(${1 + 0.07 * wave(t, 4)})`}><St d="M0 52C-92 -8 -58 -80 0 -38C58 -80 92 -8 0 52Z" f="url(#rd)" /></g>
        {[-195, 195].map((x) => <g key={x}><St d={`M${x - 15} -120V-160A15 15 0 0 1 ${x + 15} -160V-120Z`} f="#ffd873" w={5} /></g>)}
        {/* sel putih penjaga di atas tembok */}
        {[-140, -70, 70, 140].map((x, i) => <g key={i} transform={`translate(${x} ${-172 - 9 * Math.abs(wave(t, 3, i * 0.2))})`}><St d="M-26 4Q-34 -30 -8 -34Q12 -46 24 -26Q40 -8 20 10Q-6 24 -26 4Z" f="#fffaf0" s="#3f6f9e" w={5} /><circle cx={-4} cy={-10} r={9} fill="#7a4a86" /></g>)}
      </g>
      {/* meriam + peluru Y */}
      <g transform="translate(700 690)"><g transform={`rotate(${-24 + 4 * Math.max(0, Math.sin(TAU * t * 4)) ** 6}) translate(${-14 * Math.max(0, Math.sin(TAU * t * 4)) ** 6} 0)`}><St d="M-50 -30L86 -22V22L-50 30Q-74 0 -50 -30Z" f="url(#bl)" /></g><St d="M-46 32a34 34 0 1 0 68 0a34 34 0 1 0 -68 0Z" f="url(#gd)" w={6} /></g>
      {Array.from({length: 8}, (_, i) => { const q = (t * 2 + i / 8) % 1, x = 780 + q * 900, y = 650 - 900 * q * (1 - q) * 0.95 + 180 * q * q; return <g key={i} transform={`translate(${x} ${y}) rotate(${q * 540})`} opacity={Math.min(1, q * 12) * Math.min(1, (1 - q) * 9)}><path d="M0 34V4L-24 -22M0 4L24 -22" stroke="#5b2a24" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M0 34V4L-24 -22M0 4L24 -22" stroke="#7fc4d6" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="8 3" /></g>; })}
      <path d={hill(925, 60, 3.4)} fill="url(#g3)" /><path d={hill(925, 60, 3.4)} fill="none" stroke="#8fae7a" strokeWidth={7} strokeDasharray="18 9" />
      {/* kuman berarak: satu jarak setiap loop */}
      {Array.from({length: 9}, (_, i) => { const x = 1010 + (i + 1 - t * 1) * 118, y = 872 + 14 * Math.sin(x / 120) - 22 * Math.abs(Math.sin(Math.PI * 3 * (i - t))), k = i % 1, o = Math.min(1, Math.max(0, (x - 1010) / 100)); return <g key={i} transform={`translate(${x} ${y}) rotate(${10 * Math.sin(TAU * 2 * (i - t))}) scale(${o})`}>{Array.from({length: 9}, (_, j) => <g key={j} transform={`rotate(${j * 40})`}><path d="M0 -34V-54" stroke="#5b2a24" strokeWidth={9} /><circle cy={-58} r={8} fill="#e6ab3c" stroke="#5b2a24" strokeWidth={3} /></g>)}<St d="M-40 0A40 40 0 1 0 40 0A40 40 0 1 0 -40 0Z" f={k ? 'url(#rd)' : 'url(#pu)'} w={6} /><path d="M-18 -12h12M8 6h12M-10 14h10" stroke="#e8c9ee" strokeWidth={6} strokeLinecap="round" /></g>; })}
      {FL.map((f, i) => <g key={i} transform={`translate(${f.x} ${f.y + 30}) scale(${f.s}) rotate(${6 * wave(t, 1, f.p)})`}><path d="M0 30V4" stroke="#8fae7a" strokeWidth={5} />{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0V-14" transform={`rotate(${a})`} stroke={['#f1e3c4', '#e6ab3c', '#e8857a'][f.c]} strokeWidth={9} strokeLinecap="round" />)}<circle r={4} fill="#5b2a24" /></g>)}
      <rect width={W} height={H} fill="url(#cv)" /><rect width={W} height={H} fill="url(#v)" />
      <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke="url(#rd)" strokeWidth={34} /><path d={`M46 46H${W - 46}V${H - 46}H46Z`} fill="none" stroke="#e6ab3c" strokeWidth={7} strokeDasharray="20 10" strokeDashoffset={-t * 60} />
    </svg>
  );
};
