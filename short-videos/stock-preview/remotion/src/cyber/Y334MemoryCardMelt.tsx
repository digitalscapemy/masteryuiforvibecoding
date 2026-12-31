import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pop art halftone: kad memori mencair, titisan jatuh ke lopak dan pecah jadi petak data. */
const INK = '#111', Y = '#ffde17', M = '#ff2f92', CY = '#19b5ea';
const DR = [{x: 520, w: 58, p: 0, l: 120}, {x: 640, w: 44, p: 0.37, l: 70}, {x: 760, w: 66, p: 0.68, l: 160}, {x: 880, w: 42, p: 0.2, l: 60}, {x: 985, w: 54, p: 0.52, l: 110}];
const SQ = (() => { const r = mulberry32(9); return Array.from({length: 44}, (_, i) => ({a: -0.15 - r() * 2.84, v: 220 + r() * 430, p: DR[i % 5].p + 0.62, x: DR[i % 5].x, s: 14 + r() * 26, c: [M, CY, '#fff', Y][i % 4], q: r()})); })();
const DROP = 'M0 -62C10 -30 34 -8 34 20A34 34 0 0 1 -34 20C-34 -8 -10 -30 0 -62Z';

export const Y334MemoryCardMelt: React.FC = () => {
  const t = useT(), base = 610;
  // tepi bawah mencair
  const edge = () => { let d = `M440 180Q440 150 470 150H890L1070 300V${base}`; const R = [...DR].reverse(); let x = 1070; R.forEach((q) => { const g = ((t * 2 + q.p) % 1), l = q.l + 60 * g ** 2 - (g > 0.55 ? (g - 0.55) * 150 : 0), h = q.w / 2; d += `Q${x} ${base + 40} ${(x + q.x + h) / 2} ${base + 34}Q${q.x + h} ${base + 30} ${q.x + h} ${base + 70}V${base + l}A${h} ${h} 0 0 1 ${q.x - h} ${base + l}V${base + 70}`; x = q.x - h; }); return `${d}Q${x} ${base + 34} ${(x + 440) / 2} ${base + 34}Q440 ${base + 34} 440 ${base - 20}Z`; };
  const D = edge();
  return (
    <AbsoluteFill style={{background: Y}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {[[9, 'h1'], [6.6, 'h2'], [4.2, 'h3']].map(([r, id]) => <pattern key={id} id={id as string} width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="13" cy="13" r={r} fill="#ff9a00" /></pattern>)}
          <pattern id="hm" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="9" cy="9" r="5.4" fill="#0a6fb8" /></pattern><pattern id="hp" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="9" cy="9" r="5" fill="#c00b66" /></pattern><clipPath id="c"><path d={D} /></clipPath>
        </defs>
        <rect width={W} height={H} fill={Y} />
        {Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2, b = a + Math.PI / 18, o = t * Math.PI * 2 / 18; return <path key={i} d={`M750 470L${750 + Math.cos(a + o) * 1800} ${470 + Math.sin(a + o) * 1800}L${750 + Math.cos(b + o) * 1800} ${470 + Math.sin(b + o) * 1800}Z`} fill="#ffec6e" />; })}
        <rect width={W} height={170} fill="url(#h1)" /><rect y={170} width={W} height={150} fill="url(#h2)" /><rect y={320} width={W} height={150} fill="url(#h3)" />
        <path d="M0 900H1920V1080H0Z" fill={M} /><path d="M0 900H1920V1080H0Z" fill="url(#hp)" opacity={0.7} /><path d="M0 900H1920" stroke={INK} strokeWidth={12} />
        {/* lopak */}
        <path d={`M260 985C240 930 400 ${914 + 5 * wave(t, 4)} 560 926S820 ${900 + 6 * wave(t, 4, 0.3)} 980 924S1290 940 1270 990S1050 1046 780 1040S290 1040 260 985Z`} fill={CY} stroke={INK} strokeWidth={12} /><path d="M330 984C420 1020 700 1030 940 1018C780 1050 420 1040 330 984Z" fill="url(#hm)" />
        {DR.map((q, i) => { const k = ((t * 2 + q.p + 0.38) % 1), o = 1 - k; return <ellipse key={i} cx={q.x} cy={968} rx={20 + k * 120} ry={6 + k * 28} fill="none" stroke="#fff" strokeWidth={9 * o} opacity={o} />; })}
        {/* kad */}
        <path d={D} fill={INK} transform="translate(22 22)" /><path d={D} fill={CY} stroke={INK} strokeWidth={14} strokeLinejoin="round" />
        <g clipPath="url(#c)"><path d="M860 150H1100V900H860Z" fill="url(#hm)" /><path d="M462 172H520V560H462Z" fill="#fff" opacity={0.55} />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={536 + i * 62} y={184 + (i > 4 ? 26 : 0)} width={40} height={104} rx={8} fill={Y} stroke={INK} strokeWidth={8} />)}
          <rect x={520} y={336} width={470} height={210} rx={14} fill="#fff" stroke={INK} strokeWidth={10} />
          {[0, 1, 2].map((j) => <g key={j}>{Array.from({length: 9}, (_, i) => { const on = Math.sin(i * 2.1 + j * 4 + ((i * 7 + j) % 3 + 1) * 6.28319 * t) > 0; return <rect key={i} x={544 + i * 48} y={358 + j * 58} width={34} height={42} fill={on ? M : INK} transform={`translate(0 ${j === 2 ? 5 * wave(t, 3, i * 0.12) : 0})`} />; })}</g>)}</g>
        <path d={D} fill="none" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
        {/* titisan */}
        {DR.map((q, i) => { const k = ((t * 2 + q.p + 0.5) % 1), f = k / 0.88; if (f > 1) return null; const y = base + q.l + 40 + f * f * (930 - base - q.l - 20), s = (q.w / 62) * Math.min(1, k * 8); return <g key={i} transform={`translate(${q.x} ${y}) scale(${s} ${s * (1 + f * 0.25)})`}><path d={DROP} fill={CY} stroke={INK} strokeWidth={11} strokeLinejoin="round" /><path d="M-16 14A17 17 0 0 0 -4 34" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>; })}
        {/* petak data memercik */}
        {SQ.map((q, i) => { const k = (((t * 2 + q.p - 0.24) % 1) + 1) % 1, f = k * 1.1, x = q.x + Math.cos(q.a) * q.v * f * 1.25, y = 950 + Math.sin(q.a) * q.v * f * 1.7 + 900 * f * f, s = q.s * Math.min(1, k * 14) * Math.min(1, (1 - k) * 5); return y < 1000 ? <rect key={i} x={-s / 2} y={-s / 2} width={s} height={s} fill={q.c} stroke={INK} strokeWidth={6} transform={`translate(${x} ${y}) rotate(${q.q * 90 + k * 400})`} /> : null; })}
        {/* bintang letupan */}
        <g transform={`translate(1500 330) rotate(${6 * wave(t, 2)}) scale(${1 + 0.06 * wave(t, 4)})`}><path d={'M' + Array.from({length: 28}, (_, i) => { const a = (i / 28) * Math.PI * 2, r = i % 2 ? 128 : 206 + (i % 3) * 16; return `${Math.cos(a) * r} ${Math.sin(a) * r * 0.86}`; }).join('L') + 'Z'} fill={INK} transform="translate(14 14)" /><path d={'M' + Array.from({length: 28}, (_, i) => { const a = (i / 28) * Math.PI * 2, r = i % 2 ? 128 : 206 + (i % 3) * 16; return `${Math.cos(a) * r} ${Math.sin(a) * r * 0.86}`; }).join('L') + 'Z'} fill="#fff" stroke={INK} strokeWidth={12} strokeLinejoin="round" /><path d="M0 -84L84 62H-84Z" fill={M} stroke={INK} strokeWidth={12} strokeLinejoin="round" /><path d="M0 -36V14M0 36v2" stroke="#fff" strokeWidth={17} strokeLinecap="round" /></g>
        <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={INK} strokeWidth={14} />
      </svg>
    </AbsoluteFill>
  );
};
