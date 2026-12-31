import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pop art komik: aiskrim batang berisi hirisan buah mencair, titisan jatuh ke lopak. Ruang teks kanan. */
const K = '#15132b';
const sm = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const Kiwi: React.FC<{r: number}> = ({r}) => <g><circle r={r} fill="#7a5a2c" stroke={K} strokeWidth={5} /><circle r={r * 0.9} fill="#8fd13f" /><circle r={r * 0.34} fill="#f4f7c0" />{Array.from({length: 14}, (_, i) => <ellipse key={i} cx={0} cy={-r * 0.5} rx={r * 0.045} ry={r * 0.09} fill={K} transform={`rotate(${i * 25.7})`} />)}</g>;
const Orange: React.FC<{r: number}> = ({r}) => <g><circle r={r} fill="#ff8a1e" stroke={K} strokeWidth={5} /><circle r={r * 0.86} fill="#fff1cf" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M0 ${-r * 0.1}L${r * 0.27} ${-r * 0.68}Q0 ${-r * 0.88} ${-r * 0.27} ${-r * 0.68}Z`} fill="#ffb02e" transform={`rotate(${i * 45})`} />)}</g>;
const Berry: React.FC<{r: number}> = ({r}) => <g transform={`scale(${r / 60})`}><path d="M0 -44C36 -60 66 -30 54 6C44 40 18 66 0 70C-18 66 -44 40 -54 6C-66 -30 -36 -60 0 -44Z" fill="#ff2f4c" stroke={K} strokeWidth={5} /><path d="M0 -30C24 -40 42 -20 36 4C28 30 12 46 0 50C-12 46 -28 30 -36 4C-42 -20 -24 -40 0 -30Z" fill="#ff8f96" /><path d="M0 -14C10 -18 18 -8 14 6C10 20 4 28 0 30C-4 28 -10 20 -14 6C-18 -8 -10 -18 0 -14Z" fill="#fff" /></g>;
const BODY = 'M-190 -250C-190 -370 -110 -440 0 -440C110 -440 190 -370 190 -250V170C190 200 176 214 150 214H-150C-176 214 -190 200 -190 170Z';
const DR = [{x: -138, p: 0.1, s: 1}, {x: -52, p: 0.55, s: 1.25}, {x: 62, p: 0.82, s: 0.95}, {x: 142, p: 0.33, s: 1.15}];

export const F132PopsicleDrip: React.FC = () => {
  const t = useT(), tilt = 8 + wave(t, 1) * 2.4, PX = 620, PY = 520;
  // tepi bawah mencair
  const edge = () => { let d = 'M-194 120'; const xs = [-194, ...DR.map((q) => q.x), 194]; d += 'L-194 196'; DR.forEach((q) => { const u = (t + q.p) % 1, g = u < 0.62 ? sm(0.05, 0.6, u) : 1 - sm(0.62, 0.72, u), L = 30 + 62 * g * q.s, w = 25 * q.s; d += `Q${q.x - w * 1.5} 200 ${q.x - w} 214C${q.x - w} ${214 + L * 0.5} ${q.x - w * 0.8} ${214 + L} ${q.x} ${214 + L}C${q.x + w * 0.8} ${214 + L} ${q.x + w} ${214 + L * 0.5} ${q.x + w} 214Q${q.x + w * 1.5} 200 ${q.x + w * 1.7} 200`; }); return `${d}L194 196V120Z${xs.length ? '' : ''}`; };
  const rad = (tilt * Math.PI) / 180;
  return (
    <AbsoluteFill style={{background: '#ffd91f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="h1" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="15" cy="15" r="8.4" fill="#ff9f1a" /></pattern><pattern id="h2" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="11" cy="11" r="6" fill="#e01f73" /></pattern><pattern id="h3" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="10" cy="10" r="4.6" fill="#1581d6" /></pattern>
          <radialGradient id="mg" cx="0.32" cy="0.48" r="0.75"><stop offset="0.3" stopColor="#000" /><stop offset="1" stopColor="#fff" /></radialGradient><mask id="mk"><rect width={W} height={H} fill="url(#mg)" /></mask>
          <linearGradient id="hf" x1="0" y1="0" x2="1" y2="0"><stop offset="0.45" stopColor="#000" /><stop offset="0.85" stopColor="#fff" /></linearGradient><mask id="mh" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#hf)" /></mask><clipPath id="bc"><path d={BODY} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#ffd91f" />
        <g transform={`translate(${PX} ${PY}) rotate(${(360 / 18) * t})`}>{Array.from({length: 18}, (_, i) => <path key={i} d="M0 0L-150 -2000H150Z" fill="#ffee7a" transform={`rotate(${i * 20}) scale(.95 1)`} opacity={0.9} />)}</g>
        <g mask="url(#mk)"><rect width={W} height={H} fill="url(#h1)" /></g>
        {/* awan letupan */}
        <g transform={`translate(${PX + 10} ${PY - 20}) rotate(${wave(t, 1, 0.2) * 3}) scale(${1 + 0.018 * wave(t, 2)})`}><path d={'M' + Array.from({length: 32}, (_, i) => { const a = (i / 32) * TAU, r = i % 2 ? 372 + (i % 3) * 14 : 500 + ((i * 7) % 5) * 15; return `${Math.cos(a) * r * 1.08} ${Math.sin(a) * r}`; }).join('L') + 'Z'} fill="#27c4f2" stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d={'M' + Array.from({length: 32}, (_, i) => { const a = (i / 32) * TAU, r = i % 2 ? 330 + (i % 3) * 12 : 432 + ((i * 7) % 5) * 13; return `${Math.cos(a) * r * 1.08} ${Math.sin(a) * r}`; }).join('L') + 'Z'} fill="#fff" stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d={'M' + Array.from({length: 32}, (_, i) => { const a = (i / 32) * TAU, r = i % 2 ? 330 + (i % 3) * 12 : 432 + ((i * 7) % 5) * 13; return `${Math.cos(a) * r * 1.08} ${Math.sin(a) * r}`; }).join('L') + 'Z'} fill="url(#h3)" opacity={0.42} /></g>
        {/* lopak */}
        <path d={`M300 1010C${290 + wave(t, 1) * 6} 960 420 962 470 968C520 940 700 944 760 964C860 950 ${960 + wave(t, 1, 0.3) * 8} 976 930 1012C900 1048 720 1040 640 1036C540 1056 320 1056 300 1010Z`} fill="#ff4f96" stroke={K} strokeWidth={10} /><path d="M380 1000C420 984 480 984 520 988M700 984C740 978 790 980 830 990" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" />
        {/* aiskrim */}
        <g transform={`translate(${PX} ${PY + 20}) rotate(${tilt})`}>
          <path d="M-44 190H44V390C44 420 22 434 0 434C-22 434 -44 420 -44 390Z" fill="#f2bf6e" stroke={K} strokeWidth={11} /><path d="M12 200H38V388C38 406 28 418 12 424Z" fill="#c98a3a" /><path d="M-24 250V380M-6 300V400" stroke="#c98a3a" strokeWidth={5} strokeLinecap="round" />
          <path d={edge()} fill="#ff4f96" stroke={K} strokeWidth={11} strokeLinejoin="round" />
          <path d={BODY} fill="#ff4f96" stroke={K} strokeWidth={12} />
          <g clipPath="url(#bc)">
            <path d="M-200 -80C-100 -120 100 -40 200 -90V-460H-200Z" fill="#ffc62e" /><path d="M-200 -260C-80 -300 60 -230 200 -280V-460H-200Z" fill="#ff7a3c" />
            <g transform={`translate(-78 -300) rotate(${wave(t, 1) * 9})`}><Orange r={84} /></g><g transform={`translate(92 -214) rotate(${wave(t, 1, 0.3) * 9})`}><Kiwi r={86} /></g><g transform={`translate(-88 -84) rotate(${-14 + wave(t, 1, 0.6) * 7})`}><Berry r={76} /></g><g transform={`translate(84 24) rotate(${wave(t, 1, 0.8) * 9})`}><Orange r={82} /></g><g transform={`translate(-94 116) rotate(${wave(t, 1, 0.4) * 9})`}><Kiwi r={68} /></g><g transform={`translate(66 168) rotate(${20 + wave(t, 1, 0.1) * 7})`}><Berry r={50} /></g>
            <g mask="url(#mh)"><rect x={-200} y={-450} width={400} height={680} fill="url(#h2)" opacity={0.75} /></g>
          </g>
          <path d={BODY} fill="none" stroke={K} strokeWidth={12} strokeDasharray="1190 2000" /><path d="M-190 170V120M190 170V120" stroke={K} strokeWidth={12} />
          <path d="M-190 160V205M190 160V205" stroke="#ff4f96" strokeWidth={0} /><path d="M-150 -240C-150 -330 -100 -390 -36 -402" stroke="#fff" strokeWidth={24} strokeLinecap="round" fill="none" /><path d="M-150 -190V-160" stroke="#fff" strokeWidth={24} strokeLinecap="round" />
        </g>
        {/* titisan jatuh */}
        {DR.map((q, i) => { const u = (t + q.p) % 1, f = (u - 0.63) / 0.15, lx = q.x, ly = 214 + 30 + 62 * q.s, x0 = PX + lx * Math.cos(rad) - ly * Math.sin(rad), y0 = PY + 20 + lx * Math.sin(rad) + ly * Math.cos(rad), yy = y0 + 10 + (985 - y0) * Math.max(0, f) ** 2; const sp = (u - 0.78) / 0.12; return <g key={i}>{f > 0 && f < 1 && <path d="M0 -40C16 -14 24 0 24 14A24 24 0 0 1 -24 14C-24 0 -16 -14 0 -40Z" transform={`translate(${x0} ${yy}) scale(${q.s * 0.95})`} fill="#ff4f96" stroke={K} strokeWidth={9} />}{sp > 0 && sp < 1 && <g>{[-1, 0, 1].map((k) => <circle key={k} cx={x0 + k * 74 * sp} cy={980 - Math.sin(sp * Math.PI) * (70 - Math.abs(k) * 22)} r={15 * (1 - sp * 0.6)} fill="#ff4f96" stroke={K} strokeWidth={7} />)}<ellipse cx={x0} cy={996} rx={34 + sp * 86} ry={9 + sp * 14} fill="none" stroke="#fff" strokeWidth={8 * (1 - sp)} /></g>}</g>; })}
        {/* garis gerak komik */}
        {[[1080, 220, 24], [1130, 300, 12], [150, 260, 156], [120, 350, 172]].map(([x, y, a], i) => <path key={i} d="M0 0H86" transform={`translate(${x} ${y}) rotate(${a}) scale(${1 + 0.22 * wave(t, 2, i * 0.25)} 1)`} stroke={K} strokeWidth={13} strokeLinecap="round" />)}
        <rect x={9} y={9} width={W - 18} height={H - 18} fill="none" stroke={K} strokeWidth={18} />
      </svg>
    </AbsoluteFill>
  );
};
