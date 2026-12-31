import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Ukiran antik: lima balang seramik farmasi bercorak kobalt atas rak, penutup terangkat bergilir dan wap herba berpusar keluar. */
const INK = '#2a2119', BL = '#24489a', r = mulberry32(264);
const SPOT = Array.from({length: 44}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 22, o: 0.03 + r() * 0.07}));
const J = [{x: 330, k: 0, s: 1}, {x: 650, k: 1, s: 1.12}, {x: 990, k: 2, s: 1.24}, {x: 1320, k: 1, s: 1.08}, {x: 1610, k: 0, s: 0.98}];
const BODY = [
  'M-74 -300C-84 -280 -120 -262 -126 -190C-130 -110 -96 -90 -92 -40C-90 -20 -100 -8 -96 0H96C100 -8 90 -20 92 -40C96 -90 130 -110 126 -190C120 -262 84 -280 74 -300Z',
  'M-70 -290C-76 -266 -108 -250 -110 -226V-60C-110 -30 -90 -20 -88 0H88C90 -20 110 -30 110 -60V-226C108 -250 76 -266 70 -290Z',
  'M-66 -290C-70 -262 -140 -240 -140 -150C-140 -80 -72 -70 -66 -34C-64 -18 -84 -12 -84 0H84C84 -12 64 -18 66 -34C72 -70 140 -80 140 -150C140 -240 70 -262 66 -290Z',
];
const WD = [126, 110, 140];
export const D264ApothecaryJars: React.FC = () => {
  const t = useT();
  const hatch = (x0: number, y0: number, y1: number, l: number, n: number) => Array.from({length: n}, (_, i) => {const y = y0 + ((y1 - y0) * i) / n; return <path key={i} d={`M${x0} ${y}Q${x0 - l * 0.5} ${y + 7} ${x0 - l * (0.7 + ((i * 7) % 5) / 12)} ${y + 3}`} stroke={INK} strokeWidth={2} fill="none" opacity={0.7} />;});
  const flower = (R: number) => <g>{Array.from({length: 8}, (_, i) => <path key={i} d={`M0 ${-R * 0.3}C${R * 0.3} ${-R * 0.6} ${R * 0.2} ${-R} 0 ${-R}C${-R * 0.2} ${-R} ${-R * 0.3} ${-R * 0.6} 0 ${-R * 0.3}Z`} transform={`rotate(${i * 45})`} fill={BL} stroke={INK} strokeWidth={2} />)}<circle r={R * 0.26} fill="#d8893a" stroke={INK} strokeWidth={3} /></g>;
  const vine = (y: number, w: number) => <g><path d={`M${-w} ${y}` + Array.from({length: 6}, (_, i) => `q${w / 6} ${i % 2 ? 22 : -22} ${w / 3} 0`).join('')} stroke={BL} strokeWidth={5} fill="none" />{Array.from({length: 6}, (_, i) => <path key={i} d="M0 0C10 -14 24 -14 32 0C24 10 10 10 0 0Z" fill={BL} transform={`translate(${-w + 6 + (i * w) / 3} ${y + (i % 2 ? 6 : -6)}) rotate(${i % 2 ? 40 : -40}) scale(0.8)`} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#efe2c2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pg" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#f8eed6" /><stop offset="0.7" stopColor="#ecdcb6" /><stop offset="1" stopColor="#c4a670" /></radialGradient>
          <linearGradient id="ce" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e4e3da" /><stop offset="0.35" stopColor="#ffffff" /><stop offset="0.75" stopColor="#ecebe2" /><stop offset="1" stopColor="#b9b8ae" /></linearGradient>
          <pattern id="hx" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 5H10" stroke={INK} strokeWidth={1.9} /></pattern>
          {BODY.map((d, i) => <clipPath key={i} id={`b${i}`}><path d={d} /></clipPath>)}
        </defs>
        <rect width={W} height={H} fill="url(#pg)" />{SPOT.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#8a6430" opacity={s.o} />)}
        <rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke={INK} strokeWidth={4} /><rect x={58} y={58} width={W - 116} height={H - 116} fill="none" stroke={INK} strokeWidth={1.6} />
        {[[88, 88, 0], [W - 88, 88, 90], [W - 88, H - 88, 180], [88, H - 88, 270]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} fill="none" strokeWidth={3}><path d="M0 70C0 20 20 0 70 0M12 60C30 58 36 40 24 34C14 30 10 42 18 46M60 12C58 30 40 36 34 24C30 14 42 10 46 18" /><circle cx={14} cy={14} r={6} fill={BL} /></g>)}
        {/* rak */}
        <path d="M150 880H1770V912H150Z" fill="#b98a55" stroke={INK} strokeWidth={5} /><path d="M150 912H1770V940H150Z" fill="url(#hx)" opacity={0.6} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${170 + i * 108} 890q40 6 84 0`} stroke={INK} strokeWidth={2} fill="none" opacity={0.6} />)}
        {J.map((j, i) => {
          const w = WD[j.k], u = (((t * 2 - i * 0.2 + 0.3) % 1) + 1) % 1, op = Math.sin(Math.min(1, u / 0.55) * Math.PI) ** 1.4, ly = -op * 66, rat = op * wave(t, 12, i * 0.2) * 5;
          return (
            <g key={i} transform={`translate(${j.x} 880) scale(${j.s})`}>
              <path d={`M${-w} -6H${w + 70}L${w + 20} 0H${-w}Z`} fill="url(#hx)" opacity={0.7} />
              {/* wap */}
              {[0, 1, 2].map((k) => {const v = (t * 2 + k / 3 + i * 0.21) % 1, s = k % 2 ? 1 : -1; return <path key={k} d={`M${s * 10} ${-318 - v * 110}c${s * 40} -30 ${-s * 44} -60 ${-s * 4} -96c${s * 34} -26 ${s * 4} -58 ${-s * 22} -44c-18 12 -4 34 ${s * 12} 26`} stroke={['#4f7a4a', '#a8642f', '#5b6f9c'][(i + k) % 3]} strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(v * Math.PI) * Math.min(1, op * 1.6)} />;})}
              <path d={BODY[j.k]} fill="url(#ce)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <g clipPath={`url(#b${j.k})`}>
                {hatch(w + 4, -286, -4, w * 0.62, 46)}{hatch(-w * 0.72, -210, -90, w * 0.26, 14)}
                {j.k === 0 && <><g transform="translate(-10 -176)">{flower(56)}</g>{vine(-62, 90)}<path d="M-130 -262H130M-130 -106H130" stroke={BL} strokeWidth={8} /></>}
                {j.k === 1 && <><path d="M-120 -224H120M-120 -52H120" stroke={BL} strokeWidth={12} /><path d="M-78 -178H66V-100H-78Z" fill="#f6ecd2" stroke={BL} strokeWidth={6} /><path d="M-52 -128C-40 -164 6 -166 40 -150C22 -114 -20 -110 -52 -128ZM-52 -128C-20 -140 10 -146 40 -150" fill="#5e8a50" stroke={INK} strokeWidth={3} />{vine(-78, 100)}{vine(-200, 100)}</>}
                {j.k === 2 && <><path d="M-150 -212H150M-150 -98H150" stroke={BL} strokeWidth={9} /><g transform="translate(-12 -154)">{flower(48)}</g>{[-104, 84].map((x) => <g key={x} transform={`translate(${x} -154)`}>{flower(30)}</g>)}{vine(-236, 80)}</>}
              </g>
              <path d={`M${-w * 0.6} ${-250}C${-w * 0.86} -230 ${-w * 0.9} -190 ${-w * 0.88} -160`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.95} />
              <ellipse cy={-296} rx={74} ry={13} fill="#3a2b1c" stroke={INK} strokeWidth={5} />
              {/* penutup */}
              <g transform={`translate(0 ${ly}) rotate(${rat + op * 7})`}><path d="M-84 -296C-84 -330 -46 -346 -20 -350H20C46 -346 84 -330 84 -296Q0 -276 -84 -296Z" fill="url(#ce)" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-78 -308Q0 -290 78 -308" stroke={BL} strokeWidth={9} fill="none" />{Array.from({length: 9}, (_, k) => <path key={k} d={`M${26 + k * 6} ${-342 + k * 4}L${32 + k * 5} ${-304 - k}`} stroke={INK} strokeWidth={2} opacity={0.7} />)}<path d="M-14 -350C-26 -372 -14 -392 0 -392S26 -372 14 -350Z" fill="#d8893a" stroke={INK} strokeWidth={5} /></g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
