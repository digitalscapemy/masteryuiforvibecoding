import React from 'react';
import {mulberry32, useT, wave} from '../lib';
import {along, dig, ez, fr, LG, Svg} from './N0401Kit';

/** Pita biru menutup laluan digit; dikopek digit demi digit, hujung pita bergulung ikut titik kopek. */
const D = [0, 1, 2, 3].map((i) => { const d = dig('O', '2028'[i], 300 + i * 360, 300, 240, 400); return {d, p: along(d, 200)}; });
const SP = (() => { const r = mulberry32(3); return Array.from({length: 90}, () => [r() * 1920, r() * 900, 1 + r() * 4, r()]); })();
export const N0406TapePullReveal: React.FC = () => {
  const t = fr(useT() + 0.68);
  return (
    <Svg bg="#b8e62e">
      <defs><LG i="w" s={['#c9f23c', '#aadb22']} v={[0, 0, 1, 1]} /><LG i="f" s={['#e9e4f2', '#bfb6d2']} /><LG i="tp" s={['#3f8cff', '#8fc0ff@0.45', '#2e6fe0']} v={[0, 0, 1, 1]} /></defs>
      <rect width={1920} height={1080} fill="url(#w)" />
      {Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 84} 0V900`} stroke={i % 2 ? '#ffffff' : '#7fae10'} strokeOpacity={0.13} strokeWidth={42} />)}
      {SP.map(([x, y, s, o], i) => <circle key={i} cx={x} cy={y} r={s} fill={o > 0.5 ? '#8fbf17' : '#dcff66'} opacity={0.5} />)}
      {D.map(({d}, i) => <g key={i} fill="none" strokeLinejoin="miter"><path d={d} stroke="#3c1170" strokeWidth={80} /><path d={d} stroke="#6a2bd9" strokeWidth={74} transform="translate(2 3)" /><path d={d} stroke="#8a55f0" strokeWidth={6} transform="translate(-26 -26)" opacity={0.5} /></g>)}
      {D.map(({d, p}, i) => { const a = 0.03 + i * 0.12, u = ez(t, a, a + 0.17), v = ez(t, 0.84 + i * 0.025, 0.91 + i * 0.025), q = t > 0.8 ? 1 - v : u; if (q > 0.998) return null; const k = Math.min(199, Math.floor(q * 200)), [x, y] = p[k], [x2, y2] = p[Math.min(199, k + 4)], an = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI; return <g key={i}>
        <path d={d} pathLength={1} fill="none" stroke="#1a3c80" strokeOpacity={0.35} strokeWidth={86} strokeDasharray={`0 ${q} 2`} transform="translate(5 8)" /><path d={d} pathLength={1} fill="none" stroke="#2f7df2" strokeWidth={86} strokeDasharray={`0 ${q} 2`} /><path d={d} pathLength={1} fill="none" stroke="#7db4ff" strokeWidth={10} strokeDasharray={`0 ${q} 2`} transform="translate(-24 -24)" opacity={0.7} /><path d={d} pathLength={500} fill="none" stroke="#1f5fcc" strokeOpacity={0.35} strokeWidth={86} strokeDasharray="1.2 5" strokeDashoffset={0} clipPath={`url(#k${i})`} />
        {q > 0.002 && <g transform={`translate(${x} ${y}) rotate(${an})`}><path d={`M0 -43C-60 -60 -150 ${-120 - 30 * wave(t, 6)} -210 ${-250 - 40 * wave(t, 4)}L-130 ${-280 - 40 * wave(t, 4)}C-90 -170 -30 -20 0 43Z`} fill="#0e2a63" opacity={0.25} transform="translate(20 24)" /><path d={`M0 -43C-60 -60 -150 ${-120 - 30 * wave(t, 6)} -210 ${-250 - 40 * wave(t, 4)}L-130 ${-280 - 40 * wave(t, 4)}C-90 -170 -30 -20 0 43Z`} fill="url(#tp)" stroke="#d6e7ff" strokeWidth={3} /></g>}
      </g>; })}
      <path d="M0 0H300L-100 900H-400ZM380 0H520L120 900H-20Z" fill="#fff" opacity={0.16} transform={`translate(${900 + 800 * wave(t, 1)} 0)`} />
      <rect y={880} width={1920} height={200} fill="url(#f)" /><rect y={856} width={1920} height={34} fill="#fff" /><rect y={888} width={1920} height={7} fill="#8f84a8" />
      <g transform="translate(1580 960)"><ellipse cx={0} cy={66} rx={190} ry={22} fill="#2b1f48" opacity={0.3} />{[0, 1].map((i) => <g key={i} transform={`translate(${i * 110 - 60} ${-i * 4})`}><ellipse rx={62} ry={66} fill="#1f5fcc" /><ellipse rx={62} ry={66} fill="#3f8cff" transform="translate(-16 0)" /><ellipse rx={36} ry={40} fill="#e0c79a" transform="translate(-16 0)" /><ellipse rx={28} ry={32} fill="#4c3a6e" transform="translate(-16 0)" /></g>)}</g>
      <g transform="translate(330 970)"><ellipse cx={0} cy={60} rx={150} ry={18} fill="#2b1f48" opacity={0.3} /><path d="M-96 -60H96L84 56H-84Z" fill="#dfe4ee" /><path d="M-96 -60H96L93 -30H-93Z" fill="#6a2bd9" /><path d="M-40 -32Q-30 30 -20 -32ZM20 -32Q34 54 46 -32Z" fill="#6a2bd9" /><ellipse cy={-60} rx={96} ry={17} fill="#8a55f0" /><path d="M-92 -56Q0 -190 92 -56" fill="none" stroke="#7a7f90" strokeWidth={6} /></g>
    </Svg>
  );
};
