import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const IN = '#16141f';
/** Ular kabel bercorak kuning hitam: badan beralun, kepala palam menyerang soket dinding, percikan biru. */
export const Y065CableSnake: React.FC = () => {
  const t = useT(), st = pulse(t, 0.32, 0.05) + pulse(t, 0.82, 0.05), hit = pulse(t, 0.33, 0.02) + pulse(t, 0.83, 0.02), hx = 1090 + 240 * st + 24 * wave(t, 2, 0.1), hy = 430 + 26 * wave(t, 4) * (1 - st) - 0 * st;
  const N = 150, pts = Array.from({length: N + 1}, (_, i) => { const u = i / N, k = u * u * (3 - 2 * u); const bx = -80 + 1180 * u + 0, by = 800 - 60 * u + Math.sin(TAU * (u * 2.3 - t * 2)) * 110 * (1 - u) ** 0.5 * Math.min(1, u * 4 + 0.4); const v = Math.max(0, (u - 0.62) / 0.38), e = v * v * (3 - 2 * v); return [bx + (hx - bx) * e * 0.96 - Math.sin(Math.PI * v) * 150, by + (hy - by) * e + k * 0]; });
  const d = 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L'), a = pts[N - 6], b = pts[N], an = ((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI) * (1 - st) * 0.6;
  return (
    <AbsoluteFill style={{background: '#7fd0f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="wp" width="160" height="160" patternUnits="userSpaceOnUse"><path d="M80 14L146 80L80 146L14 80Z" fill="none" stroke="#5cb9e2" strokeWidth="8" /><circle cx="80" cy="80" r="12" fill="#5cb9e2" /></pattern><radialGradient id="z"><stop offset="0" stopColor="#fff" /><stop offset="0.4" stopColor="#ffe14a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffe14a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="#7fd0f2" /><rect width={W} height={H} fill="url(#wp)" />
        <rect y={884} width={W} height={34} fill="#fff" /><rect y={884} width={W} height={34} fill="none" stroke={IN} strokeWidth={8} /><rect y={918} width={W} height={170} fill="#e58a4e" /><path d="M0 1000H1920M320 918V1000M900 918V1000M1500 918V1000M600 1000V1080M1240 1000V1080" stroke={IN} strokeWidth={7} opacity={0.55} />
        {/* soket */}
        <g transform={`translate(1600 430) translate(${hit * 8 * wave(t, 40)} 0)`}><rect x={-150} y={-190} width={320} height={400} rx={46} fill={IN} opacity={0.25} transform="translate(16 20)" /><rect x={-150} y={-190} width={320} height={400} rx={46} fill="#fff" stroke={IN} strokeWidth={13} /><path d="M96 -184H124Q164 -184 164 -144V164Q164 204 124 204H96Z" fill="#cfd9e6" />{[-150, 170].map((y) => <circle key={y} cx={6} cy={y} r={9} fill="#9fb0c4" stroke={IN} strokeWidth={5} />)}<circle cx={-6} r={96} fill="#e6edf5" stroke={IN} strokeWidth={11} />{[-1, 1].map((s) => <rect key={s} x={-52} y={s * 40 - 15} width={30} height={30} rx={8} fill={IN} />)}<circle cx={40} r={9} fill={IN} />{[-1, 1].map((s) => <g key={s}><circle cx={-20} cy={s * 40} r={50} fill="url(#z)" opacity={hit} /></g>)}</g>
        {/* bayang + badan */}
        <path d={d} stroke={IN} strokeWidth={84} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.2} transform="translate(14 40)" />
        <path d={d} stroke={IN} strokeWidth={94} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#ffd02e" strokeWidth={68} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={IN} strokeWidth={68} fill="none" strokeDasharray="46 74" strokeLinejoin="round" /><path d={d} stroke="#fff" strokeWidth={11} fill="none" strokeDasharray="60 24" strokeLinecap="round" opacity={0.65} transform="translate(-4 -18)" />
        <path d={d} stroke="#ff4a5a" strokeWidth={16} fill="none" strokeDasharray="30 330" strokeDashoffset={-t * 360 * 6} strokeLinecap="round" />
        {/* kepala palam */}
        <g transform={`translate(${hx} ${hy}) rotate(${an}) scale(${1 + 0.12 * st})`} strokeLinejoin="round">
          <path d={`M170 6Q${230 + 40 * (1 - st)} ${8 + 14 * wave(t, 8)} ${252 + 40 * (1 - st)} -10M${210 + 20 * (1 - st)} 8L${250 + 40 * (1 - st)} 30`} stroke="#ff4a5a" strokeWidth={11} fill="none" strokeLinecap="round" opacity={1 - Math.min(1, st * 2)} />
          <rect x={130} y={-54} width={96} height={27} rx={9} fill="#dfe8f0" stroke={IN} strokeWidth={10} /><rect x={130} y={27} width={96} height={27} rx={9} fill="#dfe8f0" stroke={IN} strokeWidth={10} /><path d="M142 -48H214M142 33H214" stroke="#fff" strokeWidth={6} />
          <path d="M-60 -46C0 -100 90 -108 150 -84V84C90 108 0 100 -60 46Z" fill="#ffd02e" stroke={IN} strokeWidth={13} /><path d="M-40 34C10 80 90 88 144 70V84C90 104 0 98 -52 46Z" fill="#e8a010" /><path d="M96 -96V96" stroke={IN} strokeWidth={9} />
          {[-1, 1].map((s) => <g key={s} transform={`translate(44 ${s * 46})`}><ellipse rx={30} ry={24} fill="#fff" stroke={IN} strokeWidth={9} /><ellipse cx={10} rx={8} ry={17} fill="#e0243a" /><ellipse cx={11} rx={3} ry={14} fill={IN} /><path d={`M-30 ${-s * 26}L36 ${-s * 12}`} stroke={IN} strokeWidth={14} strokeLinecap="round" /></g>)}
        </g>
        {hit > 0.05 && Array.from({length: 9}, (_, i) => { const g = Math.PI * (0.6 + (i / 8) * 0.8), q = 130 + 150 * (1 - hit); return <path key={i} d={`M${1520 + Math.cos(g) * q} ${430 + Math.sin(g) * q}l${Math.cos(g) * 40 - 14} ${Math.sin(g) * 40 + 12}l22 -6l${Math.cos(g) * 40} ${Math.sin(g) * 40}`} stroke={i % 2 ? '#fff' : '#ffe14a'} strokeWidth={13 * hit} fill="none" strokeLinejoin="round" strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
