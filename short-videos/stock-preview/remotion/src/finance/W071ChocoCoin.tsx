import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Syiling coklat berkerajang emas: kerajang terkupas, coklat meleleh ke pinggan merah jambu dan lopak membesar mengecut. */
const r = mulberry32(171), CX = 700, CY = 470, R = 300;
const DR = [[-210, 120, 60], [-120, 190, 74], [-20, 260, 66], [80, 170, 82], [170, 220, 58], [236, 90, 46]].map(([x, l, w], i) => ({x, l, w, p: r(), k: 2 + (i % 2)}));
const SP = Array.from({length: 40}, () => ({x: r() * W, y: r() * H, a: r() * 180, c: ['#ff8fb0', '#fff3d9', '#8fd6cf', '#ffd166'][Math.floor(r() * 4)]}));
const CR = Array.from({length: 24}, (_, i) => ({a: (i / 24) * 0.9 * Math.PI, l: 0.75 + r() * 0.25}));
export const W071ChocoCoin: React.FC = () => {
  const t = useT(), m = 0.5 - 0.5 * Math.cos(TAU * t), peel = 0.35 + 0.65 * m, pw = 390 + 90 * m;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(140deg, #ffd3dd 0%, #ffb6c8 60%, #f294af 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w71c" cx=".36" cy=".28" r=".85"><stop offset="0" stopColor="#a8663a" /><stop offset=".35" stopColor="#6e3a1c" /><stop offset="1" stopColor="#351608" /></radialGradient>
          <linearGradient id="w71d" x1="0" x2="1"><stop offset="0" stopColor="#4b210e" /><stop offset=".3" stopColor="#a8663a" /><stop offset=".55" stopColor="#6e3a1c" /><stop offset="1" stopColor="#3a180a" /></linearGradient>
          <linearGradient id="w71f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6c4" /><stop offset=".3" stopColor="#f2c04a" /><stop offset=".5" stopColor="#fff0a8" /><stop offset=".72" stopColor="#c98a24" /><stop offset="1" stopColor="#f6d272" /></linearGradient>
          <linearGradient id="w71g" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7e9c0" /><stop offset=".5" stopColor="#c9a65a" /><stop offset="1" stopColor="#8f6a2a" /></linearGradient>
          <radialGradient id="w71p"><stop offset="0" stopColor="#fff8fa" /><stop offset=".78" stopColor="#ffeef2" /><stop offset=".8" stopColor="#f3c3d0" /><stop offset=".86" stopColor="#fffafb" /><stop offset="1" stopColor="#f7d5de" /></radialGradient>
          <radialGradient id="w71s"><stop offset=".7" stopColor="#a83f62" stopOpacity=".5" /><stop offset="1" stopColor="#a83f62" stopOpacity="0" /></radialGradient>
        </defs>
        {SP.map((s, i) => <rect key={i} x={-17} y={-5} width={34} height={10} rx={5} fill={s.c} transform={`translate(${s.x} ${s.y}) rotate(${s.a + 12 * wave(t, 1, i * 0.1)})`} />)}
        <ellipse cx={CX + 14} cy={850} rx={690} ry={210} fill="url(#w71s)" /><ellipse cx={CX} cy={824} rx={640} ry={186} fill="url(#w71p)" />
        <path d={`M${CX - pw} 836C${CX - pw - 20} 776 ${CX - pw * 0.4} 760 ${CX} 764S${CX + pw + 40} 780 ${CX + pw} 844S${CX + pw * 0.3} 926 ${CX - 60} 916S${CX - pw + 30} 902 ${CX - pw} 836Z`} fill="url(#w71c)" /><path d={`M${CX - pw + 50} 836Q${CX - pw * 0.5} 786 ${CX - 160} 784`} stroke="#d9a27a" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.75} />
        {[0, 1, 2].map((i) => { const u = (t * 4 + i / 3) % 1; return <ellipse key={i} cx={CX + 20} cy={844} rx={90 + u * (pw - 150)} ry={14 + u * 46} fill="none" stroke="#b8764a" strokeWidth={6 * (1 - u)} opacity={0.7} />; })}
        <g transform={`translate(${CX} ${CY}) rotate(${-4 + 1.6 * wave(t, 1)})`}>
          <ellipse cx={22} cy={10} rx={R + 6} ry={R} fill="#2a1005" /><circle r={R} fill="url(#w71c)" />
          <circle r={R - 34} fill="none" stroke="#351608" strokeWidth={9} /><circle cx={-3} cy={-4} r={R - 34} fill="none" stroke="#b8764a" strokeWidth={4} opacity={0.75} />
          {Array.from({length: 60}, (_, i) => <path key={i} transform={`rotate(${i * 6})`} d={`M0 ${-R + 4}v20`} stroke="#351608" strokeWidth={7} opacity={0.5} />)}
          <path d="M0 -150L44 -52L150 -42L68 26L92 130L0 74L-92 130L-68 26L-150 -42L-44 -52Z" fill="#7d4522" stroke="#351608" strokeWidth={10} strokeLinejoin="round" /><path d="M-5 -140L-46 -58L-138 -46" stroke="#c98a5c" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M-244 -120A272 272 0 0 1 -110 -248`} stroke="#e8bd98" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.75} />
          <path d={`M60 ${-R + 6}A${R + 5} ${R + 5} 0 0 1 60 ${R - 6}C${130 - 60 * peel} ${R * 0.5} ${190 - 150 * peel} ${R * 0.24} ${160 - 110 * peel} 0S${130 - 60 * peel} ${-R * 0.5} 60 ${-R + 6}Z`} fill="url(#w71f)" transform={`translate(${66 * peel} 0)`} />
          <g transform={`translate(${66 * peel} 0)`}>
            {CR.map((c, i) => { const a = -Math.PI / 2 + 0.16 + c.a * 0.98, x = (R - 8) * Math.cos(a), y = (R - 8) * Math.sin(a), q = 0.62 + 0.12 * (1 - c.l) + 0.12 * peel; return <path key={i} d={`M${x} ${y}L${x * q} ${y * q}`} stroke={i % 2 ? '#fffbe0' : '#a8701a'} strokeWidth={6} opacity={0.6} strokeLinecap="round" />; })}
            <path d={`M60 ${-R + 6}C${130 - 60 * peel} ${-R * 0.5} ${190 - 150 * peel} ${-R * 0.24} ${160 - 110 * peel} 0S${130 - 60 * peel} ${R * 0.5} 60 ${R - 6}C${190 + 40 * peel} ${R * 0.62} ${240 + 60 * peel} ${R * 0.2} ${226 + 66 * peel + 8 * wave(t, 3)} 0S${190 + 40 * peel} ${-R * 0.62} 60 ${-R + 6}Z`} fill="url(#w71g)" /><path d={`M${150 - 90 * peel} -110Q${210 + 20 * peel} -60 ${196 + 30 * peel} 10M${150 - 90 * peel} 60Q${200 + 20 * peel} 90 ${180 + 30 * peel} 150M${170 - 100 * peel} -30L${230 + 40 * peel} -20`} stroke="#fff8dc" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
          </g>
          {DR.map((d, i) => { const l = d.l * (0.7 + 0.55 * m) + 14 * wave(t, 2, d.p), y0 = Math.sqrt(R * R - d.x * d.x) - 26, u = (t * d.k + d.p) % 1, y1 = 368 - Math.abs(d.x) * 0.05, dy = y0 + l + (y1 - y0 - l) * u * u; return <g key={i}><path d={`M${d.x - d.w * 0.9} ${y0 - 16}Q${d.x - d.w / 2} ${y0 + 8} ${d.x - d.w / 2} ${y0 + 40}V${Math.min(y1, y0 + l)}a${d.w / 2} ${d.w * 0.6} 0 0 0 ${d.w} 0V${y0 + 40}Q${d.x + d.w / 2} ${y0 + 8} ${d.x + d.w * 0.9} ${y0 - 16}Z`} fill="url(#w71d)" />{y0 + l < y1 - 30 && <path d={`M${d.x} ${dy - 20}q17 30 0 46q-17 -16 0 -46Z`} fill="#6e3a1c" />}</g>; })}
        </g>
        {[0, 1, 2, 3].map((i) => { const k = Math.max(0, wave(t, 2, i * 0.27)) ** 5, p = [[980, 280], [430, 250], [1060, 620], [860, 180]][i]; return <path key={i} transform={`translate(${p[0]} ${p[1]}) scale(${k * 1.8})`} d="M0 -30L6 -6L30 0L6 6L0 30L-6 6L-30 0L-6 -6Z" fill="#fff" />; })}
      </svg>
    </AbsoluteFill>
  );
};
