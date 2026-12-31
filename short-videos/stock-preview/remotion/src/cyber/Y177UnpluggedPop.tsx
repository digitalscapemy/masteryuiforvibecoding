import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Pop art: palam dan soket tertarik berpisah dengan letusan bintang, kemudian bercantum semula. */
const K = '#16121d', M = '#ff2e8a', Y = '#ffe100', B = '#27b4f5';
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const burst = (n: number, a: number, b: number, j: number) => Array.from({length: n * 2}, (_, i) => { const q = (i / (n * 2)) * Math.PI * 2, R = i % 2 ? a : b * (0.8 + ((i * j) % 7) / 24); return `${(Math.cos(q) * R).toFixed(1)},${(Math.sin(q) * R).toFixed(1)}`; }).join(' ');

export const Y177UnpluggedPop: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.34) % 1;
  const ten = ss(0.02, 0.17, t) * (1 - ss(0.17, 0.19, t)), out = ss(0.175, 0.23, t) - ss(0.72, 0.9, t), sp = out > 0.02 ? Math.exp(-Math.max(0, t - 0.2) * 9) * Math.cos((t - 0.2) * 95) * (t < 0.7 ? 1 : 0) : 0;
  const gap = out * 250 + sp * 46 + ten * wave(t, 40) * 4, pop = ss(0.17, 0.21, t) * (1 - ss(0.66, 0.74, t)), join = Math.exp(-(((t - 0.905) / 0.022) ** 2));
  const cable = (dir: number) => { const x0 = 960 + dir * (gap + 300), s = ten * 60 - out * 40; return `M${x0} 560C${x0 + dir * 170} ${560 + (90 - s)} ${x0 + dir * 300} ${560 - (120 - s * 1.4) + wave(t0, 1, dir * 0.2) * 16} ${x0 + dir * 480} ${560 + 40}S${x0 + dir * 900} ${620} ${x0 + dir * 1100} 520`; };
  return (
    <AbsoluteFill style={{background: Y}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="p1" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="17" cy="17" r="9" fill={M} /></pattern><pattern id="p2" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="8.5" cy="8.5" r="4.6" fill={K} /></pattern><pattern id="p3" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="11" cy="11" r="5.4" fill="#ff9a00" /></pattern>
          <linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#000" /></linearGradient><mask id="mk"><rect width={W} height={H} fill="url(#m)" /></mask></defs>
        <rect width={W} height={H} fill={Y} /><rect width={W} height={H} fill="url(#p1)" mask="url(#mk)" opacity={0.75} />
        <path d="M0 860L1920 780V1080H0Z" fill={B} /><path d="M0 860L1920 780" stroke={K} strokeWidth={13} />
        {/* letusan */}
        {pop > 0.01 && <g transform={`translate(960 540) scale(${pop * (1 + 0.04 * wave(t0, 6))}) rotate(${wave(t0, 2) * 5})`}><polygon points={burst(16, 250, 470, 5)} fill={K} transform="translate(16 20)" /><polygon points={burst(16, 250, 470, 5)} fill={M} stroke={K} strokeWidth={13} strokeLinejoin="round" /><polygon points={burst(14, 180, 330, 3)} fill="#fff" stroke={K} strokeWidth={10} strokeLinejoin="round" /><polygon points={burst(12, 100, 190, 5)} fill={Y} stroke={K} strokeWidth={9} strokeLinejoin="round" /><polygon points={burst(12, 100, 190, 5)} fill="url(#p3)" /></g>}
        {/* kabel */}
        {[-1, 1].map((d) => <g key={d} fill="none" strokeLinecap="round"><path d={cable(d)} stroke={K} strokeWidth={78} /><path d={cable(d)} stroke={d < 0 ? B : M} strokeWidth={53} /><path d={cable(d)} stroke="#fff" strokeWidth={11} transform="translate(0 -13)" opacity={0.85} /></g>)}
        {/* soket kiri */}
        <g transform={`translate(${960 - gap} 560) rotate(${sp * -5})`}><path d="M-300 -62H-230V62H-300Z" fill={B} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d="M-230 -120H-20V120H-230Q-256 120 -256 94V-94Q-256 -120 -230 -120Z" fill={B} stroke={K} strokeWidth={14} strokeLinejoin="round" /><path d="M-230 40H-20V120H-230Q-256 120 -256 94V40Z" fill="url(#p2)" opacity={0.55} /><path d="M-20 -104H4V104H-20Z" fill="#fff" stroke={K} strokeWidth={12} /><path d="M-214 -88H-60" stroke="#fff" strokeWidth={18} strokeLinecap="round" />{[-46, 46].map((y) => <rect key={y} x={-6} y={y - 17} width={16} height={34} rx={5} fill={K} />)}</g>
        {/* palam kanan */}
        <g transform={`translate(${960 + gap} 560) rotate(${sp * 5})`}>{out > 0.03 && [-46, 46].map((y) => <g key={y}><path d={`M-96 ${y - 14}H20V${y + 14}H-96Q-110 ${y} -96 ${y - 14}Z`} fill="#dfe6ee" stroke={K} strokeWidth={11} strokeLinejoin="round" /><path d={`M-86 ${y - 4}H0`} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>)}<path d="M230 -62H300V62H230Z" fill={M} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d="M10 -112H150L240 -70V70L150 112H10Z" fill={M} stroke={K} strokeWidth={14} strokeLinejoin="round" /><path d="M10 36H240V70L150 112H10Z" fill="url(#p2)" opacity={0.55} /><path d="M34 -84H140" stroke="#fff" strokeWidth={18} strokeLinecap="round" />{[60, 98, 136].map((x) => <path key={x} d={`M${x} -46V50`} stroke={K} strokeWidth={11} strokeLinecap="round" />)}</g>
        {/* kilat */}
        {pop > 0.4 && [0].map((i) => { const j = wave(t0, 30) * 12; return true ? <path key={i} d={`M${878} ${560 + j}l40 ${-34 - j}l22 ${50 + j}l34 ${-62 + j}l24 ${58 - j}l44 -26`} stroke={K} strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" /> : null; })}{pop > 0.4 && [0].map((i) => { const j = wave(t0, 30) * 12; return true ? <path key={i} d={`M${878} ${560 + j}l40 ${-34 - j}l22 ${50 + j}l34 ${-62 + j}l24 ${58 - j}l44 -26`} stroke={B} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" /> : null; })}
        {join > 0.03 && Array.from({length: 10}, (_, i) => <path key={i} transform={`translate(960 560) rotate(${i * 36})`} d={`M${170 + join * 40} 0H${240 + join * 90}`} stroke={K} strokeWidth={15} strokeLinecap="round" opacity={join} />)}
        {ten > 0.1 && [-1, 1].map((s) => <g key={s} opacity={ten}>{[0, 1, 2].map((i) => <path key={i} d={`M${960 + s * (90 + i * 60)} ${390 - i * 10}l${s * 26} -44`} stroke={K} strokeWidth={13} strokeLinecap="round" />)}</g>)}
        {[[180, 170, 0], [1720, 210, 0.4], [1500, 960, 0.7], [330, 980, 0.2]].map(([x, y, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t0, 1, p) * 14}) scale(${1 + 0.16 * wave(t0, 3, p)})`}><path d="M10 -76L-46 12H-6L-22 76L48 -20H8Z" fill="#fff" stroke={K} strokeWidth={11} strokeLinejoin="round" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
