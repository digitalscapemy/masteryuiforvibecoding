import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neraca zakat fitrah gaya risograph dua tinta (biru + oren): lengan berayun, beras mencurah dari cedok, titik halftone + lari cetak. */
const B = '#2450c8', O = '#ff7a4d', PAPER = '#f7efdd';
const rice = (seed: number, n: number, w: number, h: number) => { const r = mulberry32(seed); return Array.from({length: n}, () => { const x = (r() - 0.5) * 2, y = r() ** 0.8 * (1 - x * x); return {x: x * w, y: -y * h, a: r() * 180, c: r()}; }).sort((a, b) => a.y - b.y).reverse(); };
const PILE1 = rice(3, 230, 178, 88), PILE2 = rice(8, 250, 180, 104);
const FLOW = (() => { const r = mulberry32(6); return Array.from({length: 84}, () => ({p: r(), x: (r() - 0.5) * 34, a: r() * 360, k: 5 + Math.floor(r() * 3)})); })();
const GR = (() => { const r = mulberry32(61); return Array.from({length: 1100}, () => [r() * W, r() * H, 0.8 + r() * 2]); })();

const Pan: React.FC<{x: number; y: number; pile: typeof PILE1; sw: number}> = ({x, y, pile, sw}) => (
  <g transform={`translate(${x} ${y}) rotate(${sw})`}>
    <path d="M0 0L-198 330M0 0L198 330M0 0L-60 338M0 0L60 338" stroke={B} strokeWidth={6} />
    <circle r={18} fill={PAPER} stroke={B} strokeWidth={9} />
    <path d="M-190 334C-120 262 -60 238 0 236C60 238 120 262 190 334Z" fill={O} opacity={0.28} />
    {pile.map((p, i) => <ellipse key={i} cx={p.x} cy={330 + p.y} rx={13} ry={5} transform={`rotate(${p.a} ${p.x} ${330 + p.y})`} fill={p.c > 0.62 ? '#ffc7a6' : PAPER} stroke={B} strokeWidth={2.4} />)}
    <g style={{mixBlendMode: 'multiply'}}><path d="M-222 330H222C206 430 110 470 0 470C-110 470 -206 430 -222 330Z" fill={O} transform="translate(9 6)" /><path d="M-222 330H222C206 430 110 470 0 470C-110 470 -206 430 -222 330Z" fill="url(#hb)" /></g>
    <path d="M-222 330H222C206 430 110 470 0 470C-110 470 -206 430 -222 330Z" fill="none" stroke={B} strokeWidth={8} strokeLinejoin="round" /><path d="M-196 356C-172 420 -100 446 -20 450" stroke={PAPER} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-160 330l0 0" stroke={B} />
  </g>
);

export const M014ZakatGrain: React.FC = () => {
  const t = useT();
  const a = 7.5 * wave(t, 1) + 1.6 * wave(t, 3, 0.2), rad = (a * Math.PI) / 180, CX = 960, PY = 330, ARM = 500;
  const lx = CX - ARM * Math.cos(rad), ly = PY - ARM * Math.sin(rad), rx = CX + ARM * Math.cos(rad), ry = PY + ARM * Math.sin(rad), sw = 2.4 * wave(t, 2, 0.1);
  const px = lx, py = ly + 262, sx = 330, sy = 118; // muncung cedok
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="hb" width={15} height={15} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={7.5} cy={7.5} r={4.3} fill={B} /></pattern>
          <pattern id="ho" width={17} height={17} patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx={8.5} cy={8.5} r={4.6} fill={O} /></pattern>
          <pattern id="hs" width={17} height={17} patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx={8.5} cy={8.5} r={2.4} fill={O} /></pattern>
        </defs>
        <rect width={W} height={H} fill={PAPER} />
        {/* matahari halftone bulat + bingkai gerbang */}
        <circle cx={CX} cy={600} r={440} fill="url(#hs)" /><circle cx={CX} cy={600} r={330 + 10 * wave(t, 1, 0.25)} fill="url(#ho)" opacity={0.85} />
        <g style={{mixBlendMode: 'multiply'}} fill="none" stroke={O} strokeWidth={10}><path d="M70 1080V420C70 200 250 150 380 40M1850 1080V420C1850 200 1670 150 1540 40" /><path d="M110 1080V436C110 236 280 176 410 70M1810 1080V436C1810 236 1640 176 1510 70" strokeWidth={4} /></g>
        <path d="M0 996H1920V1080H0Z" fill={B} /><path d="M0 1016H1920V1080H0Z" fill="url(#ho)" opacity={0.55} />
        {/* guni belakang */}
        {[[1660, 1], [230, 0.86]].map(([x, s], i) => <g key={i} transform={`translate(${x} 1002) scale(${s})`} style={{mixBlendMode: 'multiply'}}><path d="M-120 0C-150 -90 -136 -170 -90 -214C-60 -196 60 -196 90 -214C136 -170 150 -90 120 0Z" fill={O} opacity={0.75} transform="translate(8 5)" /><path d="M-120 0C-150 -90 -136 -170 -90 -214C-60 -196 60 -196 90 -214C136 -170 150 -90 120 0Z" fill="url(#hb)" opacity={0.7} stroke={B} strokeWidth={7} /><path d="M-90 -214C-110 -240 -70 -262 0 -254C70 -262 110 -240 90 -214C60 -196 -60 -196 -90 -214Z" fill={PAPER} stroke={B} strokeWidth={7} /><path d="M-60 -224q12 -14 26 0q14 -14 28 0q14 -14 28 0q14 -14 28 0" stroke={B} strokeWidth={5} fill="none" /></g>)}
        {/* tiang */}
        <g style={{mixBlendMode: 'multiply'}}><path d="M-22 -40H22L30 560H-30Z" transform={`translate(${CX + 9} ${PY + 46})`} fill={O} /><path d="M-190 90C-170 30 -60 20 -30 -10H30C60 20 170 30 190 90Z" transform={`translate(${CX + 9} 912)`} fill={O} /></g>
        <g transform={`translate(${CX} ${PY + 40})`}><path d="M-22 -40H22L30 560H-30Z" fill="url(#hb)" stroke={B} strokeWidth={8} /><circle cy={210} r={34} fill={PAPER} stroke={B} strokeWidth={8} /><circle cy={210} r={13} fill={O} /></g>
        <path d="M-190 90C-170 30 -60 20 -30 -10H30C60 20 170 30 190 90Z" transform={`translate(${CX} 908)`} fill="none" stroke={B} strokeWidth={8} /><path d="M-150 72C-110 48 110 48 150 72" transform={`translate(${CX} 908)`} fill="none" stroke={B} strokeWidth={6} />
        {/* lengan */}
        <g transform={`translate(${CX} ${PY}) rotate(${a})`}>
          <path d={`M${-ARM} -8C-300 -46 -130 -52 0 -26C130 -52 300 -46 ${ARM} -8L${ARM} 10C300 -10 130 -8 0 24C-130 -8 -300 -10 ${-ARM} 10Z`} fill={O} transform="translate(9 7)" style={{mixBlendMode: 'multiply'}} /><path d={`M${-ARM} -8C-300 -46 -130 -52 0 -26C130 -52 300 -46 ${ARM} -8L${ARM} 10C300 -10 130 -8 0 24C-130 -8 -300 -10 ${-ARM} 10Z`} fill="url(#hb)" stroke={B} strokeWidth={8} strokeLinejoin="round" />
          <path d="M-9 -30L0 -150L9 -30Z" fill={O} stroke={B} strokeWidth={6} strokeLinejoin="round" /><circle r={40} fill={PAPER} stroke={B} strokeWidth={9} /><path d="M0 -26L7 -7L26 0L7 7L0 26L-7 7L-26 0L-7 -7Z" fill={B} />
        </g>
        <path d={`M${CX - 90} ${PY - 116}A147 147 0 0 1 ${CX + 90} ${PY - 116}`} stroke={B} strokeWidth={6} fill="none" strokeDasharray="4 15" />
        <Pan x={rx} y={ry} pile={PILE2} sw={sw} />
        {/* aliran beras */}
        <Pan x={lx} y={ly} pile={PILE1} sw={-sw * 0.6} />
        {FLOW.map((f, i) => { const u = (t * f.k + f.p) % 1, x = sx + f.x * (0.5 + u * 1.3) + (px - sx) * Math.sqrt(u), y = sy + (py - sy) * (0.18 * u + 0.82 * u * u); return <ellipse key={i} cx={x} cy={y} rx={13} ry={5} transform={`rotate(${70 + (f.a % 50) + u * 60} ${x} ${y})`} fill={i % 3 ? PAPER : '#ffc7a6'} stroke={B} strokeWidth={2.6} opacity={Math.min(1, u * 12, (1 - u) * 14)} />; })}
        {/* cedok */}
        <g transform={`translate(${sx - 10} ${sy - 12}) rotate(${22 + 3 * wave(t, 4)})`}><path d="M-250 -60C-250 -86 -120 -96 0 -40C20 -26 24 4 6 18C-90 66 -230 50 -250 24Z" fill={O} style={{mixBlendMode: 'multiply'}} transform="translate(8 6)" /><path d="M-250 -60C-250 -86 -120 -96 0 -40C20 -26 24 4 6 18C-90 66 -230 50 -250 24Z" fill="url(#hb)" stroke={B} strokeWidth={8} /><path d="M-206 -58C-150 -76 -70 -60 4 -20C-60 -22 -150 -22 -206 -58Z" fill={PAPER} stroke={B} strokeWidth={5} /><path d="M-250 -40H-420V-4H-250Z" fill={O} stroke={B} strokeWidth={8} /></g>
        {GR.map((g, i) => <circle key={i} cx={g[0]} cy={g[1]} r={g[2]} fill={PAPER} opacity={0.5} />)}
      </svg>
    </AbsoluteFill>
  );
};
