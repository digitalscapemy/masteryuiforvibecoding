import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan tanda hartanah kosong di halaman musim luruh: papan berayun pada cangkuk, daun gugur dan rumput bergoyang. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const TX = many(4, 340, (r) => ({x: r() * W, y: r() * H, l: 24 + r() * 120, a: -20 + r() * 40, o: r() * 0.12, k: r()}));
const LF = many(7, 30, (r) => ({x: r() * W, p: r(), s: 0.7 + r() * 0.9, c: ['#e0702a', '#f0a030', '#c2452a', '#e8c050'][Math.floor(r() * 4)], q: r(), k: 1}));
const GS = many(9, 190, (r, i) => ({x: i / 190 * 1960 - 20 + r() * 12, h: 40 + r() * 90, c: ['#5f7a34', '#7d9440', '#4a6530', '#a3a54a'][Math.floor(r() * 4)], p: r()}));
const GL = many(12, 60, (r) => ({x: r() * W, y: 940 + r() * 120, a: r() * 360, s: 0.6 + r() * 0.8, c: ['#e0702a', '#f0a030', '#c2452a', '#e8c050'][Math.floor(r() * 4)]}));
const LP = 'M0 -26C16 -14 20 4 4 22L0 34L-4 22C-20 4 -16 -14 0 -26Z';
const Tree: React.FC<{x: number; y: number; s: number; c: string[]; t: number; p: number}> = ({x, y, s, c, t, p}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-14 0Q-8 -80 -10 -150L-50 -210L-38 -216L2 -170L40 -230L52 -222L14 -140Q12 -70 18 0Z" fill="#6b4530" /><g transform={`translate(${wave(t, 1, p) * 4} 0)`}>{[[-70, -230, 74], [0, -290, 90], [70, -240, 80], [10, -220, 84], [-30, -300, 60]].map(([a, b, r], i) => <ellipse key={i} cx={a} cy={b} rx={r} ry={r * 0.82} fill={c[i % 3]} />)}{[[-80, -250, 30], [-10, -330, 38], [60, -270, 28]].map(([a, b, r], i) => <ellipse key={i} cx={a} cy={b} rx={r} ry={r * 0.6} fill="#fff0b0" opacity={0.3} />)}</g></g>;

export const W253BlankYardSign: React.FC = () => {
  const t = useT();
  const sw = wave(t, 2) * 7 + wave(t, 3, 0.2) * 2.4;
  return (
    <AbsoluteFill style={{background: '#f3d9a8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#a9c4c0', '#f3d9a8 .6', '#f5c88a')}{L('gr', 1, '#a3a54a', '#4f6a30')}{L('pt', 0, '#fffaf0', '#d6c6a8')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />{[[300, 190, 1.2], [860, 120, 0.8], [600, 330, 0.7]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 34} ${y}) scale(${s})`} d="M-190 30Q-210 -10 -140 -8Q-120 -60 -40 -44Q0 -80 60 -40Q130 -50 140 -4Q200 -4 186 30Z" fill="#fff8e8" opacity={0.75} />)}
        <path d="M0 700Q300 620 700 680T1920 640V900H0Z" fill="#b9a452" /><Tree x={120} y={730} s={0.7} c={['#d9863a', '#e8a840', '#c96a30']} t={t} p={0.2} />
        <g transform="translate(560 740)"><path d="M-220 0V-190H220V0Z" fill="#e9dcc4" /><path d="M-260 -180L0 -350L260 -180Z" fill="#8a4a3a" /><path d="M-260 -180L0 -350L260 -180L238 -174L0 -326L-238 -174Z" fill="#b06a50" /><rect x={90} y={-340} width={44} height={90} fill="#8a4a3a" />{[-160, 80].map((x) => <g key={x}><rect x={x} y={-140} width={80} height={76} fill="#5a6f74" stroke="#fffaf0" strokeWidth={8} /><path d={`M${x + 40} -140v76`} stroke="#fffaf0" strokeWidth={6} /></g>)}<rect x={-34} y={-120} width={68} height={120} fill="#6b7a4a" stroke="#fffaf0" strokeWidth={7} /></g>
        <Tree x={930} y={760} s={0.95} c={['#c9562f', '#e07a34', '#f0a03a']} t={t} p={0.6} /><Tree x={1840} y={790} s={1.35} c={['#e8a840', '#d9863a', '#f0c050']} t={t} p={0.9} />
        <path d="M0 760Q500 720 1000 756T1920 740V1080H0Z" fill="url(#gr)" /><path d="M440 760Q520 860 330 1080H560Q640 880 590 758Z" fill="#e3cfa4" opacity={0.7} />
        <ellipse cx={1420} cy={966} rx={220} ry={22} fill="#2f4020" opacity={0.4} />
        <g><rect x={1146} y={250} width={44} height={720} fill="url(#pt)" /><path d="M1140 250L1168 206L1196 250Z" fill="#fffaf0" /><rect x={1120} y={330} width={560} height={34} fill="url(#pt)" /><rect x={1120} y={354} width={560} height={10} fill="#b8a684" /><path d="M1190 480L1300 364" stroke="#d6c6a8" strokeWidth={18} />
          {[1320, 1590].map((x) => <circle key={x} cx={x} cy={368} r={10} fill="none" stroke="#5a5048" strokeWidth={6} />)}
          <g transform={`rotate(${sw} 1455 366)`}><path d="M1320 374V430M1590 374V430" stroke="#5a5048" strokeWidth={6} strokeDasharray="12 5" /><rect x={1258} y={428} width={396} height={270} rx={8} fill="#8a3a2c" transform="translate(8 10)" opacity={0.35} /><rect x={1258} y={428} width={396} height={270} rx={8} fill="#c9452f" /><rect x={1280} y={450} width={352} height={226} fill="#fff8ea" /><path d="M1404 556L1456 508L1508 556V624H1404Z" fill="none" stroke="#c9452f" strokeWidth={15} strokeLinejoin="round" opacity={0.9} /><path d="M1290 460h120l-60 206h-60z" fill="#fff" opacity={0.5} /></g></g>
        {TX.map((b, i) => <path key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`} d={`M0 0q${b.l / 2} -7 ${b.l} 0`} stroke={b.k > 0.5 ? '#fff8e0' : '#5a3a1c'} strokeWidth={5} opacity={b.o} strokeLinecap="round" fill="none" />)}
        {GL.map((g, i) => <path key={i} transform={`translate(${g.x} ${g.y}) rotate(${g.a}) scale(${g.s} ${g.s * 0.6})`} d={LP} fill={g.c} />)}
        {GS.map((g, i) => { const b = wave(t, 2, -g.x / 1600 + g.p * 0.1) * 14; return <path key={i} d={`M${g.x - 6} 1090Q${g.x} ${1090 - g.h * 0.5} ${g.x + b} ${1090 - g.h}Q${g.x + 6} ${1090 - g.h * 0.5} ${g.x + 7} 1090Z`} fill={g.c} />; })}
        {LF.map((l, i) => { const u = fr(l.p + t * l.k); return <g key={i} transform={`translate(${l.x + u * 260 + Math.sin(u * TAU * 2 + l.q * 6) * 60} ${-60 + u * 1180}) rotate(${u * 540 + l.q * 360}) scale(${l.s * Math.cos(u * TAU * 3 + l.q * 6)} ${l.s})`}><path d={LP} fill={l.c} /><path d="M0 -20V38" stroke="#7a3a1c" strokeWidth={2.6} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
