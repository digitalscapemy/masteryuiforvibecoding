import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Batik lilin: klinik terapung rumah bot di sungai besar, ombak motif berulang, retak lilin. Ruang teks langit. */
const IN = '#14265a', SO = '#b5652a', CR = '#f6e7c4', LT = '#3f66a8', GO = '#e2a44a';
const CRK = (() => { const r = mulberry32(44); let d = ''; for (let i = 0; i < 70; i++) { let x = r() * W, y = r() * H, a = r() * TAU; d += `M${x.toFixed(0)} ${y.toFixed(0)}`; for (let k = 0; k < 7; k++) { a += (r() - 0.5) * 1.1; x += Math.cos(a) * 46; y += Math.sin(a) * 46; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } } return d; })();
const SCALE = 160;
const Row: React.FC<{y: number; k: number; t: number; a: string; b: string; s: number; n: number}> = ({y, k, t, a, b, s, n}) => { const w = SCALE * s, off = (((k * t * w) % w) + w) % w; return <g transform={`translate(${off - w * 2} ${y + wave(t, 2, n * 0.2) * 5})`}>{Array.from({length: Math.ceil(W / w) + 4}, (_, i) => <g key={i} transform={`translate(${i * w} 0) scale(${s})`}><path d="M-80 0A80 80 0 0 1 80 0V220H-80Z" fill={a} stroke={CR} strokeWidth={5} /><path d="M-56 0A56 56 0 0 1 56 0M-32 0A32 32 0 0 1 32 0" fill="none" stroke={b} strokeWidth={8} /><circle r={11} fill={CR} />{[-1, -0.5, 0, 0.5, 1].map((q) => <circle key={q} cx={Math.sin(q) * 68} cy={-Math.cos(q) * 68} r={3.6} fill={CR} />)}</g>)}</g>; };
const Bird: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => { const f = wave(t, 6, p) * 22; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 0C-24 ${-26 - f} -60 ${-30 - f} -86 ${-10 - f}C-56 ${-12 - f * 0.6} -28 ${2 - f * 0.2} -8 14ZM0 0C24 ${-26 - f} 60 ${-30 - f} 86 ${-10 - f}C56 ${-12 - f * 0.6} 28 ${2 - f * 0.2} 8 14Z`} fill={CR} stroke={IN} strokeWidth={3} /><path d="M-10 6C-6 26 -4 40 0 56C4 40 6 26 10 6Z" fill={CR} /></g>; };
const Cl: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={CR} strokeWidth={7} strokeLinecap="round"><path d="M-120 20H120M-100 20C-140 -10 -100 -50 -66 -30C-60 -80 10 -80 20 -36C50 -66 110 -40 90 0C86 14 60 14 60 -2C60 -14 76 -14 74 -4M-66 -30C-40 -24 -40 6 -62 2C-74 -2 -66 -16 -58 -10M20 -36C34 -14 12 6 0 -6" /></g>;
export const D420RiverClinicBoat: React.FC = () => {
  const t = useT(), roll = wave(t, 2) * 1.5, bob = wave(t, 2, 0.2) * 9;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#101f4e" /><stop offset="0.45" stopColor="#24407f" /><stop offset="0.68" stopColor="#a85a30" /><stop offset="1" stopColor="#d98a3e" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <g transform="translate(1400 560)"><circle r={250} fill={GO} /><circle r={250} fill="none" stroke={CR} strokeWidth={7} /><circle r={206} fill={SO} opacity={0.55} />{Array.from({length: 36}, (_, i) => <g key={i} transform={`rotate(${i * 10 + t * 20})`}><path d="M0 -218L9 -240H-9Z" fill={CR} />{i % 2 === 0 && <path d="M0 -270C-14 -290 -10 -314 0 -330C10 -314 14 -290 0 -270Z" fill={GO} stroke={CR} strokeWidth={3} />}</g>)}</g>
      {[[0.05, 170, 1.1], [0.4, 110, 0.8], [0.72, 230, 1]].map(([p, y, s], i) => <Cl key={i} x={((p + t) % 1) * (W + 400) - 200} y={y} s={s} />)}
      <Bird x={520} y={360} s={0.8} t={t} p={0} /><Bird x={680} y={300} s={0.6} t={t} p={0.3} /><Bird x={400} y={290} s={0.5} t={t} p={0.6} />
      <path d={`M0 770C140 690 260 720 400 700C560 640 640 700 800 710C1000 690 1100 730 1300 716C1500 690 1700 720 1920 690V840H0Z`} fill={IN} stroke={CR} strokeWidth={5} />{Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 2), x = i * 76 + r() * 20, h = 50 + r() * 60; return <g key={i} transform={`translate(${x} ${745 - r() * 16}) rotate(${wave(t, 1, r()) * 2})`}><path d={`M0 0V${-h}`} stroke={CR} strokeWidth={5} />{[-150, -120, -90, -60, -30].map((a) => <path key={a} transform={`translate(0 ${-h}) rotate(${a + 90})`} d="M0 0C-9 -14 -8 -34 0 -46C8 -34 9 -14 0 0Z" fill={i % 3 ? LT : SO} stroke={CR} strokeWidth={2.5} />)}</g>; })}
      <Row y={810} k={1} t={t} a={LT} b={CR} s={0.5} n={0} /><Row y={850} k={-1} t={t} a={IN} b={LT} s={0.7} n={1} />
      {/* bot */}
      <g transform={`translate(860 ${870 + bob}) rotate(${roll})`}>
        <path d="M-330 -110H330V-300H-330Z" fill={CR} stroke={IN} strokeWidth={8} /><path d="M-330 -160H330V-110H-330Z" fill={SO} />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${-320 + i * 40} -135L${-300 + i * 40} -154L${-280 + i * 40} -135L${-300 + i * 40} -116Z`} fill={CR} stroke={IN} strokeWidth={2.5} />)}
        <path d="M-380 -300H380L320 -400H-320Z" fill={SO} stroke={CR} strokeWidth={8} strokeLinejoin="round" />{[0, 1, 2].map((j) => <path key={j} d={Array.from({length: 18 - j}, (_, i) => `M${-352 + j * 20 + i * 40} ${-308 - j * 30}a20 20 0 0 1 40 0`).join('')} stroke={GO} strokeWidth={5} fill="none" />)}
        <path d="M-90 -400V-470H90V-400Z" fill={CR} stroke={IN} strokeWidth={7} /><path d="M-120 -470H120L80 -520H-80Z" fill={LT} stroke={CR} strokeWidth={7} strokeLinejoin="round" /><path d="M-13 -462H13V-446H29V-420H13V-406H-13V-420H-29V-446H-13Z" fill="#1f8a62" />
        {[-260, -150, 110, 220].map((x, i) => <g key={x}><path d={`M${x - 38} -180V-250A38 38 0 0 1 ${x + 38} -250V-180Z`} fill={GO} stroke={IN} strokeWidth={7} opacity={1} /><path d={`M${x} -286V-180M${x - 38} -226H${x + 38}`} stroke={IN} strokeWidth={5} /><path d={`M${x - 38} -180V-250A38 38 0 0 1 ${x + 38} -250V-180Z`} fill="#fff3c8" opacity={0.3 + 0.3 * wave(t, 1, i * 0.25)} /></g>)}
        <path d="M-62 -110V-270H50V-110Z" fill={LT} stroke={IN} strokeWidth={7} /><path d="M-6 -270V-110" stroke={IN} strokeWidth={5} /><circle cx={-20} cy={-184} r={6} fill={CR} /><circle cx={8} cy={-184} r={6} fill={CR} />
        <path d="M-470 -118C-430 -104 430 -104 500 -134C480 -40 420 30 330 36H-310C-400 30 -450 -40 -470 -118Z" fill={IN} stroke={CR} strokeWidth={9} /><path d="M-446 -80C-300 -62 320 -62 478 -92L462 -56C320 -30 -300 -30 -428 -48Z" fill={SO} stroke={CR} strokeWidth={5} />{Array.from({length: 19}, (_, i) => <path key={i} transform={`translate(${-390 + i * 44} 4)`} d="M0 -22C-14 -8 -14 8 0 22C14 8 14 -8 0 -22Z" fill={i % 2 ? GO : LT} stroke={CR} strokeWidth={3} />)}
        {[-420, 420].map((x, i) => <g key={x}><path d={`M${x} -116V-250Q${x} -276 ${x + (i ? -24 : 24)} -276`} stroke={CR} strokeWidth={8} fill="none" /><g transform={`translate(${x + (i ? -24 : 24)} -276) rotate(${-roll * 4})`}><path d="M0 0V16M-16 16H16L22 54H-22Z" fill={GO} stroke={CR} strokeWidth={4} /></g></g>)}
      </g>
      <Row y={930} k={1} t={t} a="#1d3778" b={GO} s={0.9} n={2} /><Row y={1000} k={-1} t={t} a={IN} b={SO} s={1.15} n={3} /><Row y={1080} k={1} t={t} a="#2a4a8e" b={CR} s={1.35} n={4} />
      <path d={CRK} stroke={CR} strokeWidth={1.6} fill="none" opacity={0.3} /><path d={CRK} stroke={IN} strokeWidth={2} fill="none" opacity={0.35} transform="translate(700 400) rotate(180 260 140)" />
    </svg></AbsoluteFill>
  );
};
