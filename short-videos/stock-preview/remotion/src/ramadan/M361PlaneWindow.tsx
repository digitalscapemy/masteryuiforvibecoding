import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pulang beraya: tingkap kapal terbang waktu malam, lampu kota dan awan lalu, sabit, kurma dan teh atas meja. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(361);
const GX = 1300, GY = 440;
// kota: titik lampu dalam petak jalan, tempoh 1200 px (dekat) atau 600 (jauh)
const CITY = N(520, () => { const d = r(), row = Math.floor(d * 13), z = (row + 0.5) / 13, street = r() < 0.62; return {u: street ? Math.floor(r() * 26) / 26 + (r() - 0.5) * 0.004 : r(), z, y: street ? (r() - 0.5) * 0.7 : (r() - 0.5) * 0.08, c: r() < 0.72 ? '#ffc671' : r() < 0.6 ? '#fff1d0' : '#8fd3ff', s: 0.6 + r() * 0.9, p: r()}; });
const CLD = N(11, (i) => ({u: i / 11 + r() * 0.05, y: r(), s: 0.7 + r() * 0.8, k: i % 2}));
const glass = 'M-250 -190C-250 -330 -170 -372 0 -372C170 -372 250 -330 250 -190V190C250 330 170 372 0 372C-170 372 -250 330 -250 190Z';
const scale = (s: number) => `scale(${s})`;

export const M361PlaneWindow: React.FC = () => {
  const t = useT(), blink = Math.max(0, wave(t, 5)) ** 8, bump = wave(t, 3) * 1.5 + wave(t, 7) * 0.7;
  const Puff = ({s, o}: {s: number; o: number}) => <g transform={`scale(${s})`} opacity={o}>{[[-150, 10, 80, 26], [-70, -14, 90, 46], [30, -26, 100, 54], [120, 0, 90, 34], [0, 18, 210, 24]].map(([x, y, a, b], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b} fill="url(#cl)" />)}</g>;
  return (
    <AbsoluteFill style={{background: '#caa58a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wall" x1="0" x2="1" y1="0" y2="0.4"><stop offset="0" stopColor="#8f6f68" /><stop offset="0.45" stopColor="#d9b79b" /><stop offset="0.75" stopColor="#c9a48b" /><stop offset="1" stopColor="#6d5358" /></linearGradient>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1638" /><stop offset="0.36" stopColor="#1f3a72" /><stop offset="0.52" stopColor="#6a6296" /><stop offset="0.565" stopColor="#d98d7a" /><stop offset="0.58" stopColor="#2a2f5c" /><stop offset="1" stopColor="#0b1230" /></linearGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a98370" /><stop offset="0.5" stopColor="#f6dcc0" /><stop offset="1" stopColor="#fff0da" /></linearGradient>
          <linearGradient id="rim2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5f4a50" /><stop offset="1" stopColor="#c79d83" /></linearGradient>
          <linearGradient id="wing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9d3e6" /><stop offset="0.5" stopColor="#7f8fb0" /><stop offset="1" stopColor="#3a4870" /></linearGradient>
          <radialGradient id="cl"><stop offset="0" stopColor="#c3b8d8" stopOpacity="0.85" /><stop offset="0.6" stopColor="#8f8ab8" stopOpacity="0.45" /><stop offset="1" stopColor="#6a6aa0" stopOpacity="0" /></radialGradient>
          <radialGradient id="mg"><stop offset="0" stopColor="#fff2c8" stopOpacity="0.55" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" /></radialGradient><radialGradient id="red"><stop offset="0" stopColor="#ff6a5a" /><stop offset="1" stopColor="#ff5a4a" stopOpacity="0" /></radialGradient>
          <radialGradient id="warm" cx="0.35" cy="0.1" r="0.9"><stop offset="0" stopColor="#ffd9a0" stopOpacity="0.65" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient>
          <linearGradient id="tray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe0d0" /><stop offset="1" stopColor="#a98a7c" /></linearGradient><linearGradient id="tea" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a3a18" /><stop offset="0.5" stopColor="#d9752c" /><stop offset="1" stopColor="#8f3d1a" /></linearGradient>
          <clipPath id="gc"><path d={glass} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wall)" /><rect width={W} height={H} fill="url(#warm)" opacity={0.85 + 0.1 * wave(t, 1)} />
        {N(90, (i) => <path key={i} d={`M${(i * 173) % W} ${(i * 97) % 900}l${20 + (i % 5) * 9} 0`} stroke="#fff" strokeWidth={2} opacity={0.05} />)}
        <path d="M742 0C730 300 730 700 742 1080" stroke="#7d605a" strokeWidth={5} fill="none" opacity={0.6} /><path d="M748 0C736 300 736 700 748 1080" stroke="#fff0da" strokeWidth={3} fill="none" opacity={0.5} />
        <path d="M0 0H1920V54C1300 86 600 86 0 54Z" fill="#7d605a" opacity={0.45} />{N(3, (i) => <g key={i} transform={`translate(${330 + i * 900} 34)`}><ellipse rx={46} ry={11} fill="#fff3d0" /><path d="M-46 0L-190 500H190L46 0Z" fill="#fff0c8" opacity={0.06 + 0.015 * wave(t, 1, i * 0.3)} /></g>)}
        <g transform={`translate(${GX} ${GY + bump * 0.4})`}>
          <g transform={scale(1.26)}><path d={glass} fill="#5d4649" opacity={0.35} transform="translate(-10 12)" /><path d={glass} fill="url(#rim)" /></g><g transform={scale(1.13)}><path d={glass} fill="url(#rim2)" /></g><g transform={scale(1.04)}><path d={glass} fill="#2c2433" /></g>
          <g clipPath="url(#gc)"><g transform={`translate(0 ${-bump * 1.6}) rotate(${-3 + wave(t, 1) * 1.2})`}>
            <rect x={-420} y={-420} width={840} height={840} fill="url(#sky)" />
            {N(46, (i) => <circle key={i} cx={-280 + ((i * 131) % 560)} cy={-390 + ((i * 71) % 330)} r={1 + (i % 3) * 0.7} fill="#fff" opacity={0.45 + 0.4 * wave(t, 1 + (i % 3), i * 0.17)} />)}
            <circle cx={-86} cy={-130} r={170} fill="url(#mg)" /><path transform="translate(-86 -130) scale(0.5) rotate(-24)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff4d2" />
            {CITY.map((c, i) => { const k = 3 - Math.floor(c.z * 2.99) , sp = 0.35 + c.z * c.z * 1.5, L = 700 * sp, u = (c.u + (k >= 0 ? 1 : 1) * t * (c.z > 0.5 ? 1 : 1)) % 1, n = Math.ceil(900 / L), y = 66 + c.z * c.z * 380 + c.y * (10 + c.z * 52); return N(Math.min(3, n), (q) => { const x = 420 - (u + q) * L; return x > -330 && x < 330 ? <circle key={i + '-' + q} cx={x} cy={y} r={c.s * (0.8 + c.z * 2.8)} fill={c.c} opacity={0.55 + 0.4 * wave(t, 2, c.p)} /> : null; }); })}
            {CLD.map((c, i) => { const u = (c.u + t * (1 + c.k)) % 1; return <g key={i} transform={`translate(${620 - u * 1240} ${c.k ? 170 + c.y * 190 : 60 + c.y * 70})`}><Puff s={c.s * (c.k ? 1.15 : 0.6)} o={c.k ? 0.55 : 0.75} /></g>; })}
            <path d={`M-420 ${212 + bump}L60 ${60 - bump * 3}C96 ${40 - bump * 3} 118 ${-10 - bump * 3} 132 ${-46 - bump * 3}L150 ${-46 - bump * 3}C150 ${0 - bump * 3} 150 ${40 - bump * 3} 134 ${70 - bump * 3}L-420 ${350 + bump}Z`} fill="url(#wing)" /><path d={`M-420 ${272 + bump}L110 ${62 - bump * 3}M-420 ${318 + bump}L126 ${74 - bump * 3}`} stroke="#2c3862" strokeWidth={3} opacity={0.6} /><path d={`M-420 ${214 + bump}L60 ${62 - bump * 3}`} stroke="#fff" strokeWidth={4} opacity={0.65} />
            <circle cx={142} cy={-40 - bump * 3} r={70} fill="url(#red)" opacity={blink * 0.8} /><circle cx={142} cy={-44 - bump * 3} r={6} fill="#ff8a7a" opacity={0.4 + 0.6 * blink} />
          </g><path d="M-250 -372L-60 -372L-250 60Z" fill="#fff" opacity={0.06} /><path d="M40 -372L110 -372L-190 372L-250 372Z" fill="#fff" opacity={0.045} /></g>
          <path d={glass} fill="none" stroke="#171225" strokeWidth={10} /><path d={glass} fill="none" stroke="#ffd9a8" strokeWidth={3} opacity={0.4} transform="scale(1.03)" />
          <path d="M-236 -250C-226 -330 -160 -366 0 -366C160 -366 226 -330 236 -250V-262H-236Z" fill="#efdac4" /><path d="M-240 -262H240V-240H-240Z" fill="#c9a48b" /><rect x={-40} y={-256} width={80} height={9} rx={4} fill="#8a6a62" />
        </g>
        {/* meja lipat: teh + kurma */}
        <path d="M130 906H820L900 1080H40Z" fill="url(#tray)" /><path d="M130 906H820L826 922H124Z" fill="#fff4e4" /><path d="M172 940H782L836 1064H108Z" fill="#b99a8a" opacity={0.35} />
        <g transform={`translate(330 ${bump * 0.5})`}><ellipse cx={6} cy={1016} rx={150} ry={24} fill="#5d4649" opacity={0.4} /><ellipse cy={1004} rx={140} ry={28} fill="#fdf6ea" /><ellipse cy={1000} rx={112} ry={20} fill="#e0cbb8" />{[[-56, 992, -20], [0, 998, 12], [54, 990, 34], [-26, 976, 8], [30, 974, -18]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse rx={36} ry={17} fill="#5a2616" /><ellipse cx={-4} cy={-5} rx={26} ry={8} fill="#a3552e" /><ellipse cx={-12} cy={-8} rx={9} ry={3} fill="#f0b98a" /><circle cx={34} r={5} fill="#c98a4a" /></g>)}</g>
        <g transform={`translate(620 ${1010 + bump * 0.6})`}><ellipse cx={8} cy={8} rx={86} ry={16} fill="#5d4649" opacity={0.4} /><path d="M-54 -150C-50 -90 -34 -80 -40 -44C-46 -20 -40 0 0 2C40 0 46 -20 40 -44C34 -80 50 -90 54 -150Z" fill="#fff" opacity={0.28} /><path d={`M-50 ${-122 + wave(t, 3) * 2}Q0 ${-116} 50 ${-122 - wave(t, 3) * 2}C44 -88 32 -78 36 -44C40 -20 34 -6 0 -5C-34 -6 -40 -20 -36 -44C-32 -78 -44 -88 -50 ${-122 + wave(t, 3) * 2}Z`} fill="url(#tea)" /><ellipse cy={-122} rx={50} ry={7} fill="#e8944a" /><ellipse cy={-150} rx={54} ry={9} fill="none" stroke="#fff" strokeWidth={4} opacity={0.8} /><path d="M-40 -140C-36 -90 -24 -80 -28 -40" stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
          {N(4, (k) => { const u = (t * 2 + k / 4) % 1; return <path key={k} d={N(12, (j) => { const v = j / 11, y = -158 - (u * 0.7 + v * 0.35) * 230, x = Math.sin(v * 4 + u * 5 + k * 1.6) * (8 + 30 * (u + v * 0.4)); return `${j ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join('')} stroke="#fff6e4" strokeWidth={12 + 12 * u} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.2 * Math.sin(u * Math.PI)} />; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
