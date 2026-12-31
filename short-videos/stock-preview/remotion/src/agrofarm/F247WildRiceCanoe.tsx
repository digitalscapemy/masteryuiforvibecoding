import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kanu kulit birch meluncur di tasik subuh antara padi liar; bijirin gugur ke dalam kanu. Lapisan paralaks bergerak satu jubin setiap loop. */
const WL = 700;
type Reed = {x: number; h: number; k: number; ph: number; art: React.ReactNode};
const reedArt = (sd: number, h: number, stem: string, leaf: string, seed: string, awn: string) => {
  const r = mulberry32(sd); let lv = '', br = '', sd1 = '', aw = '';
  for (let i = 0; i < 4; i++) { const s = i % 2 ? 1 : -1, y = -h * (0.06 + r() * 0.3), l = h * (0.3 + r() * 0.22), dx = s * (26 + r() * 46); lv += `M0 ${y}C${dx * 0.2} ${y - l * 0.6} ${dx * 0.6} ${y - l} ${dx} ${y - l * 0.82}C${dx * 0.7} ${y - l * 0.86} ${dx * 0.45} ${y - l * 0.5} 6 ${y}Z`; }
  // cabang bawah merebak dengan bunga berjuntai, cabang atas tegak seperti berus
  for (let i = 0; i < 7; i++) { const s = i % 2 ? 1 : -1, y = -h * 0.66 - i * h * 0.016, l = 34 - i * 2; br += `M0 ${y}Q${s * l * 0.5} ${y - 14} ${s * l} ${y - 8}`; for (let j = 1; j < 4; j++) { const x = s * l * j / 3.2, yy = y - 12 + j; br += `M${x} ${yy}v9`; sd1 += `M${x - 2.4} ${yy + 9}q2.4 -4 4.8 0q0 8 -2.4 13q-2.4 -5 -2.4 -13Z`; } }
  for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, y = -h * 0.75 - i * h * 0.021, a = (13 - i) * 1.15 + 3 + r() * 3; br += `M0 ${y}Q${s * a * 0.8} ${y - 8} ${s * a} ${y - 26}`; for (let j = 0; j < 3; j++) { const f = 0.35 + j * 0.33, x = s * a * f, yy = y - 26 * f * f - 4; sd1 += `M${x} ${yy}q${s * 5 - 2} -7 ${s * 3} -17q${-s * 5 - 1} 7 ${-s * 3} 17Z`; } aw += `M${s * (a + 2)} ${y - 40}l${s * 5} -22`; }
  return <><path d={`M-2.6 0Q-1.6 ${-h * 0.5} -0.8 ${-h}H0.8Q1.6 ${-h * 0.5} 2.6 0Z`} fill={stem} /><path d={lv} fill={leaf} /><path d={br} stroke={stem} strokeWidth={1.6} fill="none" /><path d={sd1} fill={seed} /><path d={aw} stroke={awn} strokeWidth={1.1} /></>;
};
const bed = (sd: number, n: number, w: number, h0: number, h1: number, c: [string, string, string, string]): Reed[] => { const r = mulberry32(sd); return Array.from({length: n}, (_, i) => { const h = h0 + r() * (h1 - h0); return {x: ((i + r() * 0.8) / n) * w, h, k: r() < 0.5 ? 1 : 2, ph: r(), art: reedArt(sd * 100 + i, h, ...c)}; }); };
const BACK = bed(3, 34, 960, 150, 230, ['#7f9a93', '#8db3a6', '#b7a58c', '#d8c6b0']);
const MID = bed(5, 24, 960, 230, 330, ['#5c7f58', '#3f8a78', '#c08b45', '#f3cf8a']);
const FRONT = bed(8, 12, 1920, 215, 300, ['#2c5a4c', '#1c5c5c', '#dba14c', '#ffe0a0']);
const tile = (off: number, w: number) => { const o: number[] = []; for (let x = -off - w; x < W + 200; x += w) if (x + w > -200) o.push(x); return o; };
const Bed: React.FC<{t: number; b: Reed[]; w: number; y: number; amp: number; flip?: boolean}> = ({t, b, w, y, amp, flip}) => <>{tile(t * w, w).map((x0) => b.map((q, i) => { const x = x0 + q.x; return x > -120 && x < W + 120 && <g key={x0 + '-' + i} transform={`translate(${x.toFixed(2)} ${y}) scale(1 ${flip ? -0.8 : 1}) skewX(${(wave(t, q.k, q.ph) * amp).toFixed(3)})`}>{q.art}</g>; }))}</>;
const PINES = (() => { const r = mulberry32(21); let d = 'M0 0'; let x = 0; while (x < 940) { const w = 16 + r() * 20, h = 46 + r() * 92; d += `L${x} -14l${w * 0.3} ${-h * 0.36}h${-w * 0.12}l${w * 0.2} ${-h * 0.34}h${-w * 0.08}L${x + w * 0.5} ${-h - 14}L${x + w * 0.7} ${-h * 0.7 - 14}h${-w * 0.08}L${x + w * 0.82} ${-h * 0.36 - 14}h${-w * 0.12}L${x + w} -14`; x += w; } return d + 'L960 -14V0Z'; })();
const HULL = 'M-462 -112C-486 -50 -440 34 -318 50H318C440 34 486 -50 462 -112C420 -56 350 -28 250 -20H-250C-350 -28 -420 -56 -462 -112Z';
const BARK = (() => { const r = mulberry32(31); return Array.from({length: 74}, () => { const x = -400 + r() * 800, y = -10 + r() * 50; return {x, y, l: 7 + r() * 26, w: 1.4 + r() * 2}; }); })();
const HEAP = (() => { const r = mulberry32(41); return Array.from({length: 330}, () => { const x = (r() + r() - 1) * 235, top = -78 * (1 - (x / 262) ** 2); return {x, y: top - 6 + r() * (28 - top), a: r() * 180, c: ['#3a2130', '#5b3340', '#7d4b48', '#2a2030', '#8f7050'][Math.floor(r() * 5)]}; }).sort((a, b) => a.y - b.y); })();
const FALL = (() => { const r = mulberry32(51); return Array.from({length: 30}, () => ({x: (r() - 0.5) * 380, d: 120 + r() * 210, k: 2 + Math.floor(r() * 2), ph: r(), a: r() * 360, s: r() < 0.5 ? 1 : -1})); })();
const LACE = Array.from({length: 45}, (_, i) => { const x = -440 + i * 20, u = Math.abs(x) / 462, y = u < 0.54 ? -20 : -20 - 92 * ((u - 0.54) / 0.46) ** 1.9; return `M${x - 4} ${y - 5}l7 15`; }).join('');
const Canoe: React.FC = () => <>
  <path d="M-462 -112C-400 -76 -320 -62 -230 -58H230C320 -62 400 -76 462 -112C420 -56 350 -28 250 -20H-250C-350 -28 -420 -56 -462 -112Z" fill="#5a2f2a" />
  <path d="M-462 -112C-400 -76 -320 -62 -230 -58H230C320 -62 400 -76 462 -112" stroke="#c9805a" strokeWidth={7} fill="none" />
  {[-330, 330].map((x) => <path key={x} d={`M${x - 8} -66H${x + 8}L${x + 14} -30H${x - 14}Z`} fill="#d99a68" />)}
  <path d="M-262 -18C-180 -84 -90 -92 0 -92C90 -92 180 -84 262 -18Z" fill="#33202c" />
  {HEAP.map((g, i) => <ellipse key={i} rx={11} ry={2.7} fill={g.c} transform={`translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) rotate(${g.a.toFixed(0)})`} />)}
  {/* kayu pengetuk + dayung */}
  <path d="M-150 -30L-318 -142" stroke="#f0c08a" strokeWidth={9} strokeLinecap="round" /><path d="M-116 -30L-250 -158" stroke="#dba46e" strokeWidth={9} strokeLinecap="round" />
  <path d="M212 -24L352 -150" stroke="#b9683f" strokeWidth={10} strokeLinecap="round" /><path d="M340 -152C346 -186 388 -222 414 -218C420 -192 392 -148 362 -138Z" fill="#e0704f" /><path d="M352 -150L404 -208" stroke="#f3a07c" strokeWidth={4} strokeLinecap="round" />
  <path d={HULL} fill="url(#hull)" />
  {BARK.map((b, i) => <path key={i} d={`M${b.x} ${b.y}h${b.l}`} stroke="#6b4a48" strokeWidth={b.w} strokeLinecap="round" opacity={0.6} />)}
  {[-290, -98, 98, 290].map((x) => <path key={x} d={`M${x} -20Q${x + 7} 14 ${x} 50`} stroke="#4e2f33" strokeWidth={5} fill="none" opacity={0.75} />)}
  <path d="M-438 -66C-452 -20 -410 24 -330 46C-366 6 -384 -20 -392 -46Z" fill="#cf6a4c" /><path d="M438 -66C452 -20 410 24 330 46C366 6 384 -20 392 -46Z" fill="#cf6a4c" />
  <path d="M-462 -112C-420 -56 -350 -28 -250 -20H250C350 -28 420 -56 462 -112" stroke="#b86f48" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M-462 -115C-420 -59 -350 -31 -250 -23H250C350 -31 420 -59 462 -115" stroke="#efb386" strokeWidth={3} fill="none" />
  <path d={LACE} stroke="#4a2a2c" strokeWidth={3} />
</>;

export const F247WildRiceCanoe: React.FC = () => {
  const t = useT(), bob = wave(t, 2) * 5, rol = wave(t, 1, 0.2) * 1.1, CX = 1130;
  return (
    <AbsoluteFill style={{background: '#7fb6b4', overflow: 'hidden'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d6fa8" /><stop offset="0.45" stopColor="#b79cc6" /><stop offset="0.8" stopColor="#f6bfb0" /><stop offset="1" stopColor="#fde0bd" /></linearGradient>
          <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f9d3bb" /><stop offset="0.28" stopColor="#c3a9c4" /><stop offset="0.7" stopColor="#4d7f9a" /><stop offset="1" stopColor="#1d4f68" /></linearGradient>
          <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3df" /><stop offset="0.55" stopColor="#f0d5b8" /><stop offset="1" stopColor="#b98d8a" /></linearGradient>
          <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0e2" stopOpacity="0" /><stop offset="0.5" stopColor="#fff0e2" stopOpacity="0.75" /><stop offset="1" stopColor="#fff0e2" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={600} fill="url(#sky)" />
        <circle cx={470} cy={400} r={150} fill="#fff1d6" opacity={0.28} /><circle cx={470} cy={400} r={112} fill="#fff4de" />
        <path d="M0 560C240 450 420 500 640 470C900 430 1080 520 1300 480C1560 430 1760 480 1920 500V600H0Z" fill="#a795bd" />
        <rect y={575} width={W} height={H - 575} fill="url(#lake)" />
        <path d="M382 590H558L530 760H410Z" fill="#fff1d6" opacity={0.35} />
        {tile(t * 960, 960).map((x) => <g key={x} transform={`translate(${x} 582)`}><path d={PINES} fill="#5b6d92" /><path d={PINES} fill="#5b6d92" opacity={0.28} transform="scale(1 -0.8)" /></g>)}
        <g><rect x={-200} y={535} width={W + 400} height={96} fill="url(#mist)" opacity={0.85 + wave(t, 1, 0.4) * 0.12} /></g>
        <g opacity={0.25}><Bed t={t} b={BACK} w={960} y={628} amp={3} flip /></g><Bed t={t} b={BACK} w={960} y={628} amp={3} />
        <g opacity={0.3}><Bed t={t} b={MID} w={960} y={WL - 10} amp={3.4} flip /></g><Bed t={t} b={MID} w={960} y={WL - 10} amp={3.4} />
        {/* riak air */}
        {Array.from({length: 46}, (_, i) => { const r = mulberry32(i + 90), y = 650 + r() ** 1.3 * 420, x = ((r() + 1 - t) % 1) * (W + 400) - 200, l = 40 + (y - 640) * 0.5 * (0.5 + r()); return <path key={i} d={`M${x.toFixed(1)} ${y}q${l / 2} ${-3 - r() * 4} ${l} 0q${-l / 2} ${5} ${-l} 0Z`} fill={i % 3 ? '#fbe3d2' : '#2d5f7a'} opacity={0.5} />; })}
        {/* kanu + pantulan */}
        <g transform={`translate(${CX} ${WL + 118 - bob * 0.6}) scale(1 -0.62) rotate(${rol})`} opacity={0.32}><Canoe /></g>
        <ellipse cx={CX} cy={WL + 84} rx={400} ry={17} fill="#173f56" opacity={0.5} />
        <g transform={`translate(${CX} ${WL + 38 + bob}) rotate(${rol})`}>
          {FALL.map((g, i) => { const u = (t * g.k + g.ph) % 1, y = -82 - g.d * (1 - u * u) + 62 * (g.x / 262) ** 2; return <g key={i} transform={`translate(${(g.x + Math.sin(u * 5) * 9).toFixed(1)} ${y.toFixed(1)}) rotate(${(g.a + g.s * u * 260).toFixed(0)})`} opacity={Math.min(1, u * 7, (1 - u) * 14)}><ellipse rx={12} ry={3} fill="#4a2838" /><path d="M11 0h16" stroke="#8a5a5a" strokeWidth={1.4} /></g>; })}
          <Canoe />
        </g>
        {/* ombak haluan dan ekor */}
        {[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 3 + i / 6) % 1, x = CX - 330 - u * 520; return <path key={i} d={`M${x} ${WL + 92 + u * 46}q${40 + u * 60} -9 ${80 + u * 120} 0`} stroke="#fff0e0" strokeWidth={4 - u * 2.5} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.75} />; })}
        <path d={`M${CX + 372} ${WL + 78 + bob * 0.3}q-40 22 -140 20q80 12 170 -4Z`} fill="#fff0e0" opacity={0.75} />
        <Bed t={t} b={FRONT} w={1920} y={H + 30} amp={3} />
      </svg>
    </AbsoluteFill>
  );
};
