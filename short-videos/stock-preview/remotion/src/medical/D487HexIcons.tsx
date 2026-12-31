import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Corak timbul lembut: sel heksagon putih-teal dengan ikon perubatan naik turun mengikut gelombang. Ruang teks kiri. */
const R = 116, HX = Array.from({length: 6}, (_, i) => `${(Math.cos((i / 6) * TAU + TAU / 12) * R * 0.95).toFixed(1)} ${(Math.sin((i / 6) * TAU + TAU / 12) * R * 0.95).toFixed(1)}`).join('L');
const IC = [
  <path key="a" d="M-17 -48H17V-17H48V17H17V48H-17V17H-48V-17H-17Z" />,
  <path key="b" d="M0 46C-66 2 -52 -46 -22 -44C-8 -43 0 -32 0 -24C0 -32 8 -43 22 -44C52 -46 66 2 0 46Z" />,
  <g key="c" transform="rotate(-40)"><path d="M-52 0A24 24 0 0 1 -28 -24H-3V24H-28A24 24 0 0 1 -52 0ZM5 -24H28A24 24 0 0 1 28 24H5Z" /></g>,
  <path key="d" d="M0 -52C34 -8 40 4 40 18A40 36 0 0 1 -40 18C-40 4 -34 -8 0 -52Z" />,
  <path key="e" d="M0 -52L46 -34V2C46 32 22 46 0 54C-22 46 -46 32 -46 2V-34ZM-22 0L-6 18L26 -16L18 -24L-6 2L-14 -8Z" fillRule="evenodd" />,
  <path key="f" d="M-56 6H-30L-18 -34L2 40L18 -14L26 6H56V-6H34L16 -48L0 6L-16 -58L-38 -6H-56Z" transform="scale(.95)" />,
  <g key="g" transform="rotate(35)"><path d="M-9 -54H9V-46H15V30H4V54H-4V30H-15V-46H-9ZM-8 -30H8V22H-8Z" fillRule="evenodd" /></g>,
  <path key="h" d="M-44 40C-50 -14 -10 -46 46 -46C48 8 20 42 -22 34L-36 50ZM-20 20C-6 -4 8 -16 26 -26" />,
];
const Tile: React.FC<{x: number; y: number; k: number; i: number; f: number}> = ({x, y, k, i, f}) => {
  const T = i % 3 === 0, z = 26 * k, s = 1 + 0.07 * k; return (
    <g transform={`translate(${x} ${y})`} opacity={f}><path d={`M${HX}Z`} transform={`translate(${10 + z * 0.9} ${15 + z * 1.4}) scale(${1.01 + k * 0.05})`} fill="#4d8f96" opacity={0.2 + 0.07 * k} /><path d={`M${HX}Z`} transform={`translate(${5 + z * 0.45} ${8 + z * 0.7}) scale(${1 + k * 0.06})`} fill="#3d8089" opacity={0.2} /><g transform={`translate(${-z * 0.2} ${-z * 0.5}) scale(${s})`}><path d={`M${HX}Z`} transform="translate(3 8)" fill={T ? '#12828a' : '#b9d6d9'} /><path d={`M${HX}Z`} fill={T ? 'url(#tl)' : 'url(#wh)'} stroke={T ? '#63dcdc' : '#ffffff'} strokeWidth={4} strokeLinejoin="round" /><g transform="translate(3 4)" fill={T ? '#0b6b73' : '#a9cdd1'} stroke="none">{IC[i % 8]}</g><g fill={T ? '#ffffff' : '#17a3ab'}>{IC[i % 8]}</g></g></g>);
};
export const D487HexIcons: React.FC = () => {
  const t = useT(), dx = R * Math.sqrt(3), dy = R * 1.5, cs: {x: number; y: number; k: number; i: number; f: number}[] = [];
  for (let r = -1; r < 8; r++) for (let c = -1; c < 12; c++) { const x = c * dx + (r & 1 ? dx / 2 : 0) + 20, y = r * dy + 40, g = Math.max(0, Math.min(1, (x - 480 + (y - 540) * 0.34) / 520)); if (g < 0.02) continue; const w = 0.5 + 0.5 * Math.sin(TAU * (x / 1150 + y / 1500 - t * 2)); cs.push({x, y, k: w ** 1.5 * g, i: (c * 7 + r * 5 + 80), f: g}); }
  cs.sort((a, b) => a.k - b.k);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(115deg,#f8fdfd,#dff1f2 55%,#c3e3e6)'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="wh" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dcedef" /></linearGradient><linearGradient id="tl" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#3cc9cb" /><stop offset="1" stopColor="#128f98" /></linearGradient></defs>
      {cs.map((c) => <Tile key={`${c.x}${c.y}`} {...c} />)}<path d={`M0 ${0 * wave(t, 1)}`} />
    </svg></AbsoluteFill>
  );
};
