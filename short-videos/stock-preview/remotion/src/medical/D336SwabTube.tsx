import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Close-up: putik kapas mengacau cecair merah jambu dalam tiub besar; pusaran dan buih mengikut putaran. */
const r = mulberry32(336), CX = 1240;
const B = Array.from({length: 42}, () => ({a: r(), d: 0.25 + r() * 0.75, p: r(), s: 3 + r() * 9, k: 1 + Math.floor(r() * 3)}));
const BK = Array.from({length: 18}, () => [r() * W, r() * H, 50 + r() * 150, r()]);

export const D336SwabTube: React.FC = () => {
  const t = useT(), a = TAU * t * 3, R = 168, top = 455, sx = 62 * Math.cos(a), sz = Math.sin(a), tilt = -3.6 * Math.cos(a) + 4;
  const surf = (x: number, front: number) => top + front * 20 * Math.sqrt(Math.max(0, 1 - (x / R) ** 2)) + 13 * Math.cos(a - (x / R) * 1.4) * (front > 0 ? 1 : -1) * 0.7 + 26 * (x / R) ** 2 - 14;
  const line = (f: number, rev = false) => { const p = Array.from({length: 25}, (_, i) => { const x = -R + (i / 24) * 2 * R; return `${x.toFixed(1)} ${surf(x, f).toFixed(1)}`; }); return (rev ? p.reverse() : p).join('L'); };
  const swab = (<g transform={`translate(${sx} ${760 + 14 * sz}) rotate(${tilt})`}><rect x={-11} y={-900} width={22} height={820} fill="url(#st)" /><path d="M-40 -88C-44 -130 -20 -160 0 -160C20 -160 44 -130 40 -88C46 -20 46 40 34 66C22 92 -22 92 -34 66C-46 40 -46 -20 -40 -88Z" fill="url(#ct)" />{Array.from({length: 13}, (_, i) => { const y = -140 + i * 17 + ((t * 3 * 17 * 2) % 17), w = 40 * Math.sqrt(Math.max(0, 1 - ((y + 34) / 125) ** 4)); return <path key={i} d={`M${-w} ${y - 9}Q0 ${y + 13} ${w} ${y - 9}`} stroke="#e8b9cb" strokeWidth={4} fill="none" opacity={0.75} />; })}</g>);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff5f6" /><stop offset="0.55" stopColor="#ffd3de" /><stop offset="1" stopColor="#d489a8" /></linearGradient><radialGradient id="k"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.85" stopColor="#fff" stopOpacity="0.28" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id="lq"><stop offset="0" stopColor="#c22f6d" stopOpacity="0.92" /><stop offset="0.2" stopColor="#ff7fae" stopOpacity="0.72" /><stop offset="0.65" stopColor="#ff9ec1" stopOpacity="0.62" /><stop offset="1" stopColor="#a81f5b" stopOpacity="0.94" /></linearGradient>
        <linearGradient id="gl"><stop offset="0" stopColor="#8a4a68" stopOpacity="0.6" /><stop offset="0.06" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.18" stopColor="#fff" stopOpacity="0.18" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.95" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#8a4a68" stopOpacity="0.65" /></linearGradient>
        <linearGradient id="ct"><stop offset="0" stopColor="#d9a5b9" /><stop offset="0.35" stopColor="#fff" /><stop offset="1" stopColor="#c98aa4" /></linearGradient><linearGradient id="st"><stop offset="0" stopColor="#c9b2bb" /><stop offset="0.35" stopColor="#fff" /><stop offset="1" stopColor="#b094a0" /></linearGradient>
        <linearGradient id="rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#e3b2c5" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />{BK.map(([x, y, s, p], i) => <circle key={i} cx={x + 14 * wave(t, 1, p)} cy={y} r={s} fill="url(#k)" opacity={0.3} />)}
      {/* tiub kabur di belakang */}
      {[[820, 0.62, '#7fc7d9'], [1600, 0.62, '#f2c26b'], [1790, 0.62, '#9f8fdb']].map(([x, s, c], i) => <g key={i} transform={`translate(${x} 330) scale(${s})`} opacity={0.55}><path d="M-130 -60V700A130 130 0 0 0 130 700V-60Z" fill="#fff" opacity={0.6} /><path d="M-122 230V700A122 122 0 0 0 122 700V230Z" fill={c as string} opacity={0.75} /><rect x={-150} y={-190} width={300} height={150} rx={26} fill={c as string} /></g>)}
      <rect x={640} y={900} width={1280} height={180} fill="url(#rk)" opacity={0.75} />
      <g transform={`translate(${CX} 0)`}>
        <path d={`M${-R - 14} 150V870A${R + 14} ${R + 14} 0 0 0 ${R + 14} 870V150Z`} fill="#fff" opacity={0.28} />
        <path d={`M${line(-1)}L${line(1, true)}Z`} fill="#ffd3e2" />
        <g><clipPath id="up"><rect x={-400} y={-300} width={800} height={top + 312} /></clipPath><g clipPath="url(#up)">{swab}</g></g>
        <path d={`M${line(1)}V870A${R} ${R} 0 0 1 ${-R} 870Z`} fill="url(#lq)" />
        {/* pusaran */}
        {Array.from({length: 9}, (_, i) => { const y = 520 + i * 54, w = (R - 16) * (1 - i * 0.05), q = (t * 3 + i * 0.11) % 1; return <path key={i} d={`M${-w} ${y}A${w} 26 0 0 0 ${w} ${y}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={`90 ${w * 2.2 + 90}`} strokeDashoffset={-q * (w * 2.2 + 180) + 90} opacity={0.5} />; })}
        
        <g opacity={0.62 + 0.22 * sz}><clipPath id="dn"><rect x={-400} y={top} width={800} height={700} /></clipPath><g clipPath="url(#dn)">{swab}</g></g>
        <path d={`M${line(1)}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.9} />
        {B.map((b, i) => { const q = (t * b.k + b.p) % 1, an = a + b.a * TAU, x = Math.cos(an) * b.d * (R - 26), y = 940 - q * (930 - top); return <circle key={i} cx={x} cy={Math.max(top + 26, y)} r={b.s * Math.sin(Math.PI * q) * (0.8 + 0.3 * Math.sin(an))} fill="#fff" fillOpacity={0.5} stroke="#fff" strokeWidth={2} />; })}
        <path d={`M${-R - 14} 150V870A${R + 14} ${R + 14} 0 0 0 ${R + 14} 870V150Z`} fill="url(#gl)" stroke="#a8607f" strokeOpacity={0.45} strokeWidth={3} /><rect x={-R - 32} y={128} width={2 * R + 64} height={40} rx={18} fill="#fff" fillOpacity={0.85} stroke="#c98aa4" strokeWidth={3} />
        <path d={`M${-R + 26} 220V820`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.75} /><path d={`M${R - 22} 260V560`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${R + 6} ${500 + i * 56}h${i % 2 ? -26 : -46}`} stroke="#8a2350" strokeWidth={5} opacity={0.7} />)}
      </g>
      <path d={`M${CX - 330} 990H${CX + 330}V1080H${CX - 330}Z`} fill="#fff" opacity={0.55} /><path d={`M640 940H${CX - 196}Q${CX} 1120 ${CX + 196} 940H${W}V1080H640Z`} fill="url(#rk)" />
    </svg>
  );
};
