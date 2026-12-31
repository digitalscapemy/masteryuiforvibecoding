import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro: anggur ungu pada dulang keluli, luka kecil dijahit oleh pemegang jarum robot; jarum melengkung mengikut busur, benang ditarik. */
const r = mulberry32(358), GX = 1240, GY = 640;
const BRU = Array.from({length: 90}, () => [r() * H * 1.1, 60 + r() * 700, r() * W, r()]);
const BLM = Array.from({length: 160}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 300; return [Math.cos(a) * d * 1.18, Math.sin(a) * d * 0.96, 3 + r() * 12]; });
const SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };

export const D358GrapeSuture: React.FC = () => {
  const t = useT(), n = 5, k = Math.floor(t * n), f = t * n - k, back = 1 - SM((t - 0.9) / 0.1); // jahitan pudar sebelum ulang
  const arc = SM(f / 0.55), pull = SM((f - 0.5) / 0.35), sx = (i: number) => -150 + i * 72, sy = (x: number) => -86 + 0.0009 * x * x;
  const lift = -150 * Math.sin(Math.PI * pull), cx = sx(k) + (sx(k + 1) - sx(k)) * SM((f - 0.85) / 0.15), wrapX = k === n - 1 ? SM((f - 0.85) / 0.15) * (sx(0) - sx(n)) : 0, cy = sy(cx + wrapX);
  const nx = cx + wrapX + 20, ny = cy + lift, ang = -150 + arc * 210 * (1 - SM((f - 0.85) / 0.15));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe6ea" /><stop offset="0.5" stopColor="#a9b7c0" /><stop offset="1" stopColor="#6b7c87" /></linearGradient><radialGradient id="gp" cx="0.36" cy="0.26" r="0.85"><stop offset="0" stopColor="#c58ae0" /><stop offset="0.3" stopColor="#7d3aa0" /><stop offset="0.7" stopColor="#43185f" /><stop offset="0.92" stopColor="#22092f" /><stop offset="1" stopColor="#6a3a8c" /></radialGradient>
        <radialGradient id="g2" cx="0.36" cy="0.26" r="0.85"><stop offset="0" stopColor="#d9f0a0" /><stop offset="0.45" stopColor="#8cb84a" /><stop offset="1" stopColor="#3f6420" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#1f2a33" stopOpacity="0.75" /><stop offset="1" stopColor="#1f2a33" stopOpacity="0" /></radialGradient><radialGradient id="hl"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id="tl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b6a74" /><stop offset="0.25" stopColor="#f7fbfd" /><stop offset="0.6" stopColor="#9babb5" /><stop offset="1" stopColor="#4a5862" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#st)" />{BRU.map(([y, l, x, o], i) => <path key={i} d={`M${x - l / 2} ${y}h${l}`} stroke={o < 0.5 ? '#fff' : '#4a5862'} strokeWidth={1.6} opacity={0.22} />)}
      <ellipse cx={640} cy={260} rx={700} ry={210} fill="url(#hl)" opacity={0.45 + 0.08 * wave(t, 1)} />
      <path d={`M40 60H${W - 40}V${H - 60}H40Z`} fill="none" stroke="#fff" strokeWidth={8} opacity={0.6} /><path d={`M52 74H${W - 52}V${H - 74}H52Z`} fill="none" stroke="#4a5862" strokeWidth={5} opacity={0.5} />
      {/* anggur lain */}
      {[[1650, 260, 150, 'g2'], [1790, 900, 130, 'gp'], [560, 930, 120, 'g2']].map(([x, y, s, g], i) => <g key={i}><ellipse cx={(x as number) + 40} cy={(y as number) + (s as number) * 0.7} rx={(s as number) * 1.2} ry={(s as number) * 0.6} fill="url(#sh)" /><ellipse cx={x as number} cy={y as number} rx={(s as number) * 1.12} ry={s as number} fill={`url(#${g})`} /><ellipse cx={(x as number) - (s as number) * 0.4} cy={(y as number) - (s as number) * 0.45} rx={(s as number) * 0.24} ry={(s as number) * 0.14} fill="#fff" opacity={0.8} /></g>)}
      <ellipse cx={GX + 60} cy={GY + 230} rx={450} ry={160} fill="url(#sh)" />
      <g transform={`translate(${GX} ${GY}) scale(${1 + 0.006 * wave(t, 5)} ${1 - 0.006 * wave(t, 5)})`}>
        <ellipse rx={372} ry={304} fill="url(#gp)" />{BLM.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} fill="#d9c2ea" opacity={0.09} />)}
        <path d="M352 -40Q400 -60 420 -110" stroke="#7a8a3a" strokeWidth={20} fill="none" strokeLinecap="round" /><circle cx={352} cy={-34} r={24} fill="#5f7a2c" />
        <ellipse cx={-150} cy={-190} rx={96} ry={40} fill="#fff" opacity={0.55} transform="rotate(-26 -150 -190)" /><ellipse cx={-168} cy={-200} rx={44} ry={16} fill="#fff" opacity={0.9} transform="rotate(-26 -168 -200)" />
        {/* luka: terbuka di depan, tertutup setelah dijahit */}
        {(() => { const cl = -190 + (sx(k) + 40 + 72 * SM(f) + 190) * back * Math.min(1, t / 0.1); const P = (g: number) => Array.from({length: 21}, (_, i) => { const x = -190 + i * 19, o = x < cl ? 3 : 3 + 20 * Math.min(1, (x - cl) / 60) * Math.sin(Math.PI * Math.min(1, Math.max(0, (190 - x) / 380 + 0.12))); return `${x} ${(sy(x) + g * o).toFixed(1)}`; }); return <><path d={`M${P(-1).join('L')}L${P(1).reverse().join('L')}Z`} fill="#c7e28a" stroke="#2a0c3a" strokeWidth={6} strokeLinejoin="round" /><path d={`M${P(0.25).join('L')}`} stroke="#eefac0" strokeWidth={4} fill="none" opacity={0.7} /></>; })()}
        {Array.from({length: n}, (_, i) => { const v = i < k ? 1 : i === k ? arc : 0; return v > 0 ? <g key={i} opacity={back}><path d={`M${sx(i) - 6} ${sy(sx(i)) - 34}Q${sx(i) + 4} ${sy(sx(i)) - 44} ${sx(i) + 10} ${sy(sx(i))}T${sx(i) + 22} ${sy(sx(i)) + 36}`} stroke="#101a4a" strokeWidth={11} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - v} /><path d={`M${sx(i) - 6} ${sy(sx(i)) - 34}Q${sx(i) + 4} ${sy(sx(i)) - 44} ${sx(i) + 10} ${sy(sx(i))}T${sx(i) + 22} ${sy(sx(i)) + 36}`} stroke="#5f8fff" strokeWidth={6} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - v} />{i > 0 && <path d={`M${sx(i - 1) + 22} ${sy(sx(i - 1)) + 36}L${sx(i) - 6} ${sy(sx(i)) - 34}`} stroke="#5f8fff" strokeWidth={5} opacity={0.85} strokeLinecap="round" />}</g> : null; })}
        {/* benang ke jarum */}
        <path d={`M${sx(k) + 22} ${sy(sx(k)) + 36}Q${nx + 80} ${ny - 40 + 60 * (1 - pull)} ${nx + 40} ${ny - 20}`} stroke="#5f8fff" strokeWidth={5} fill="none" opacity={arc * back} />
        <g transform={`translate(${nx} ${ny}) rotate(${ang})`}><path d="M-52 0A52 52 0 0 1 52 0" stroke="#33414b" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-52 0A52 52 0 0 1 52 0" stroke="#eef5f8" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        {/* rahang robot */}
        <g transform={`translate(${nx + Math.cos(((ang - 60) * Math.PI) / 180) * 52} ${ny + Math.sin(((ang - 60) * Math.PI) / 180) * 52}) rotate(${-42 + 14 * arc * (1 - SM((f - 0.85) / 0.15))})`}><path d="M-12 -4L70 -20H120V-2H66Z" fill="url(#tl)" stroke="#33414b" strokeWidth={3} /><path d="M-12 4L70 20H120V2H66Z" fill="url(#tl)" stroke="#33414b" strokeWidth={3} /><circle cx={124} r={24} fill="url(#tl)" stroke="#33414b" strokeWidth={4} /><circle cx={124} r={8} fill="#33414b" /><rect x={136} y={-19} width={980} height={38} fill="url(#tl)" stroke="#33414b" strokeWidth={3} /><rect x={210} y={-23} width={30} height={46} fill="#2fb8b0" /></g>
      </g>
    </svg>
  );
};
