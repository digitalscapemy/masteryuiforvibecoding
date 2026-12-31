import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster angkasa retro: planet terakota bergelang syiling; asteroid melintas dan memecah barisan, kemudian pulih. */
const CX = 1240, CY = 560, R = 270, TL = -0.3;
const CO = (() => { const r = mulberry32(15), o: {a: number; r: number; k: number; h: number; p: number; q: number}[] = []; [410, 478, 548, 620].forEach((q, j) => { const n = 34 + j * 6; for (let i = 0; i < n; i++) o.push({a: (i / n) * TAU + j * 0.4, r: q + (r() - 0.5) * 12, k: j, h: r(), p: r(), q: r()}); }); return o; })();
const ST = (() => { const r = mulberry32(2); return Array.from({length: 150}, () => [r() * W, r() * H, r(), r()]); })();
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
export const W498CoinRingPlanet: React.FC = () => {
  const t = useT(), ct = Math.cos(TL), st = Math.sin(TL), hit = ez((t - 0.36) / 0.05) * (1 - ez((t - 0.5) / 0.4)), av = (t - 0.12) / 0.62;
  const HA = 0.62; // sudut skrin tempat asteroid melintas
  const cs = CO.map((c, i) => { const a = c.a + TAU * t, d = Math.atan2(Math.sin(a - TAU * (t - 0.4) * 1 - HA), Math.cos(a - TAU * (t - 0.4) - HA)), f = hit * Math.exp(-((d / 0.42) ** 2)), r = c.r + f * (c.p - 0.35) * 330, X = Math.cos(a) * r, Z = Math.sin(a) * r, Y = Z * 0.27 - f * (c.q - 0.3) * 300; return {x: CX + X * ct - Y * st, y: CY + X * st + Y * ct, z: Z, s: (0.72 + 0.28 * (Z / 620)) * (1 + 0.1 * c.h), f, i, sp: f * 900 * (c.p - 0.5), k: c.k, q: 0.42 + 0.5 * Math.abs(Math.cos(TAU * (t * (f > 0.02 ? 1 : 1) + c.h))) }; }).sort((a, b) => a.z - b.z);
  const coin = (c: (typeof cs)[0]) => <g key={c.i} transform={`translate(${c.x.toFixed(1)} ${c.y.toFixed(1)}) rotate(${(-17 + c.sp).toFixed(1)}) scale(${c.s.toFixed(3)})`}><ellipse cy={6} rx={25} ry={25 * c.q} fill="#8a4a16" /><ellipse rx={25} ry={25 * c.q} fill={c.k % 2 ? '#f3b64a' : '#f8ce7a'} /><ellipse rx={16} ry={16 * c.q} fill="none" stroke="#b06a1e" strokeWidth={3} /></g>;
  const AX = 1980 - av * 1500, AY = 1130 - av * 560 - 90 * Math.sin(Math.max(0, Math.min(1, av)) * Math.PI);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#0c1838" /><stop offset="0.6" stopColor="#152a55" /><stop offset="1" stopColor="#264679" /></linearGradient><pattern id="g" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx={2} cy={2} r={0.9} fill="#fff" opacity={0.1} /><circle cx={6} cy={6} r={0.9} fill="#000" opacity={0.16} /></pattern><clipPath id="c"><circle cx={CX} cy={CY} r={R} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" />{[760, 610, 470].map((r, i) => <circle key={r} cx={CX} cy={CY} r={r + 8 * wave(t, 1, i * 0.2)} fill={['#1a3263', '#203c72', '#2a4a86'][i]} opacity={0.55} />)}
      {ST.map(([x, y, a, b], i) => <circle key={i} cx={x} cy={y} r={1.4 + a * 2.6} fill={b > 0.7 ? '#f8ce7a' : '#f6ead0'} opacity={0.35 + 0.55 * Math.abs(wave(t, 1, b))} />)}
      <g transform="translate(300 850)"><circle r={74} fill="#c9b48e" /><path d="M-34 -66A74 74 0 0 0 -20 71A92 92 0 0 1 -34 -66Z" fill="#8f7c5e" /><circle cx={18} cy={-22} r={14} fill="#a8946f" /><circle cx={34} cy={24} r={9} fill="#a8946f" /></g>
      {cs.filter((c) => c.z < 0).map(coin)}
      <circle cx={CX} cy={CY} r={R} fill="#cf5f38" /><g clipPath="url(#c)"><g transform={`rotate(-17 ${CX} ${CY})`}>{[[-190, 46, '#e58a55'], [-112, 34, '#b44a2a'], [-52, 60, '#e9a066'], [40, 36, '#a83f24'], [92, 62, '#dd7a48'], [184, 50, '#93351f']].map(([y, h, c], i) => <path key={i} d={'M' + Array.from({length: 41}, (_, k) => `${CX - 320 + k * 16} ${(CY + (y as number) + 9 * Math.sin(TAU * (k / 20 + (i % 2 ? 1 : 2) * t) + i)).toFixed(1)}`).join('L') + 'L' + Array.from({length: 41}, (_, k) => `${CX + 320 - k * 16} ${(CY + (y as number) + (h as number) + 9 * Math.sin(TAU * ((40 - k) / 20 + (i % 2 ? 1 : 2) * t) + i + 1)).toFixed(1)}`).join('L') + 'Z'} fill={c as string} />)}<ellipse cx={CX + 330 - ((t + 0.4) % 1) * 660} cy={CY + 68} rx={56} ry={26} fill="#f6cf9a" stroke="#a83f24" strokeWidth={7} /></g><path d={`M${CX - R - 20} ${CY - R - 20}H${CX + R + 20}V${CY + R + 20}H${CX - R - 20}ZM${CX - 70} ${CY - 76}m-${R + 14} 0a${R + 14} ${R + 14} 0 1 0 ${2 * (R + 14)} 0a${R + 14} ${R + 14} 0 1 0 -${2 * (R + 14)} 0Z`} fillRule="evenodd" fill="#4e1626" opacity={0.55} /></g>
      {cs.filter((c) => c.z >= 0).map(coin)}
      {av > 0 && av < 1 && <g transform={`translate(${AX} ${AY})`}><path d="M10 -40L560 150L70 52Z" fill="#f8ce7a" opacity={0.6} /><path d="M20 -22L400 118L52 34Z" fill="#fff3d6" opacity={0.75} /><g transform={`rotate(${-av * 400})`}><path d="M-54 -12L-34 -46L6 -56L44 -34L56 6L34 44L-8 54L-44 32Z" fill="#6d5a6e" /><path d="M-54 -12L-34 -46L6 -56L44 -34L10 -18L-20 6Z" fill="#9a869a" /><circle cx={10} cy={18} r={12} fill="#4d3d50" /><circle cx={-22} cy={20} r={7} fill="#4d3d50" /><circle cx={26} cy={-10} r={6} fill="#4d3d50" /></g></g>}
      <rect width={W} height={H} fill="url(#g)" />
    </svg></AbsoluteFill>
  );
};
