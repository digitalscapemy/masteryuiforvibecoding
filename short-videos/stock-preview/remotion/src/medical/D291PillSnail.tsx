import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buku cerita: siput bercangkerang kapsul merayap perlahan atas daun besar (ubat lepas perlahan), latar hutan bergerak parallax, embun menitis. */
const r = mulberry32(291);
const LV = (n: number, P: number) => Array.from({length: n}, (_, i) => ({x: ((i + r() * 0.6) / n) * P, h: 180 + r() * 330, a: -16 + r() * 32, s: 0.8 + r() * 0.7, p: r(), k: Math.floor(r() * 3)}));
const L1 = LV(12, 1920), L2 = LV(9, 1920), L3 = LV(6, 2400), FF = Array.from({length: 26}, () => ({x: r() * W, y: 120 + r() * 620, p: r(), s: 3 + r() * 5}));
export const D291PillSnail: React.FC = () => {
  const t = useT(), sq = wave(t, 5), X = 930, Y = 806;
  const gr = (x: number) => Y + 34 + Math.sin(TAU * (x / 1920) * 2) * 8;
  const plant = (l: (typeof L1)[0], y: number, c: string[], key: string, sw: number) => <g key={key} transform={`translate(${0} ${y}) rotate(${l.a + wave(t, 2, l.p) * sw})`}>{l.k === 0 ? <><path d={`M0 0Q${-20} ${-l.h * 0.5} 0 ${-l.h}`} stroke={c[1]} strokeWidth={11} fill="none" strokeLinecap="round" />{Array.from({length: 7}, (_, i) => {const q = (i + 1.2) / 8.4, yy = -l.h * q, w = 118 * (1 - q * 0.62) * l.s; return <g key={i}>{[-1, 1].map((s) => <path key={s} d={`M${-12 * Math.sin(q * 3)} ${yy}q${s * w * 0.5} ${-w * 0.56} ${s * w} ${-w * 0.12}q${-s * w * 0.5} ${w * 0.4} ${-s * w} ${w * 0.12}Z`} fill={c[i % 2]} />)}</g>;})}</> : l.k === 1 ? <><path d={`M0 0V${-l.h * 0.7}`} stroke={c[1]} strokeWidth={13} /><path d={`M0 ${-l.h * 0.5}C${-150 * l.s} ${-l.h * 0.72} ${-120 * l.s} ${-l.h * 1.08} 0 ${-l.h * 1.24}C${120 * l.s} ${-l.h * 1.08} ${150 * l.s} ${-l.h * 0.72} 0 ${-l.h * 0.5}Z`} fill={c[0]} /><path d={`M0 ${-l.h * 0.5}V${-l.h * 1.14}M0 ${-l.h * 0.68}l${50 * l.s} -40M0 ${-l.h * 0.68}l${-50 * l.s} -40M0 ${-l.h * 0.84}l${46 * l.s} -40M0 ${-l.h * 0.84}l${-46 * l.s} -40`} stroke={c[1]} strokeWidth={6} fill="none" strokeLinecap="round" /></> : <>{[-34, -14, 8, 30].map((a, i) => <path key={a} d={`M0 0C${-22} ${-l.h * 0.4} ${-12} ${-l.h * 0.8} 0 ${-l.h * (0.8 + i * 0.07)}C${14} ${-l.h * 0.8} ${24} ${-l.h * 0.4} 0 0Z`} transform={`rotate(${a})`} fill={c[i % 2]} />)}</>}</g>;
  const band = (L: typeof L1, P: number, n: number, y: number, c: string[], k: string, sw: number) => L.flatMap((l, i) => [0, 1].map((q) => {const x = ((l.x - t * P * n) % P + P) % P + q * P - 240; return x < W + 260 ? <g key={`${k}${i}${q}`} transform={`translate(${x} 0)`}>{plant(l, y, c, `${i}`, sw)}</g> : null;}));
  const body = (() => {const h = 1 + sq * 0.04, L = 262 + sq * 20; return `M${-L} 34C${-L - 34} 26 ${-L + 10} 6 ${-L + 60} -4C-120 -26 -60 ${-40 * h} 60 ${-34 * h}C120 ${-40 * h} 150 -90 166 -150C180 -196 262 -200 280 -146C296 -92 270 -30 ${230 + sq * 12} 34Z`;})();
  const tent = (x: number, a: number, L: number) => {const s = wave(t, 3, a) * 9, x2 = x + (a > 0.1 ? 44 : -4) + s, y2 = -196 - L; return <g><path d={`M${x} -186Q${x + 4} ${-190 - L * 0.6} ${x2} ${y2}`} stroke="#c98a4a" strokeWidth={17} strokeLinecap="round" fill="none" /><path d={`M${x} -186Q${x + 4} ${-190 - L * 0.6} ${x2} ${y2}`} stroke="#f0bd7a" strokeWidth={8} strokeLinecap="round" fill="none" /><circle cx={x2} cy={y2 - 6} r={19} fill="#f0bd7a" /><circle cx={x2 + 3} cy={y2 - 8} r={9} fill="#3a2418" /><circle cx={x2} cy={y2 - 12} r={3.6} fill="#fff" /></g>;};
  return (
    <AbsoluteFill style={{background: '#bfe3d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9f0e2" /><stop offset="0.6" stopColor="#a4d6c4" /><stop offset="1" stopColor="#6fb39c" /></linearGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.6" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></linearGradient>
          <linearGradient id="r1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8c80" /><stop offset="0.45" stopColor="#e5484d" /><stop offset="1" stopColor="#9c2035" /></linearGradient><linearGradient id="w1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#fdf4e2" /><stop offset="1" stopColor="#c9b594" /></linearGradient>
          <linearGradient id="sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffdca4" /><stop offset="1" stopColor="#d4924e" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[300, 760, 1180, 1620].map((x, i) => <path key={x} d={`M${x} -20H${x + 130}L${x - 160 + wave(t, 1, i * 0.23) * 40} 900H${x - 460 + wave(t, 1, i * 0.23) * 40}Z`} fill="url(#ry)" opacity={0.55 + 0.2 * wave(t, 1, i * 0.31)} />)}
        <g opacity={0.55}>{band(L1, 1920, 1, 850, ['#7fc0a8', '#6db39b'], 'a', 1.4)}</g>{band(L2, 1920, 1, 880, ['#4f9f80', '#3f8a6e'], 'b', 2)}
        {FF.map((f, i) => <circle key={i} cx={f.x + wave(t, 1, f.p) * 40} cy={f.y + wave(t, 2, f.p) * 26} r={f.s} fill="#fff8c4" opacity={0.35 + 0.35 * wave(t, 2, f.p * 3)} />)}
        {/* daun besar tempat berjalan: urat bergerak */}
        <path d={'M0 1080V' + gr(0) + Array.from({length: 49}, (_, i) => `L${i * 40} ${gr(i * 40).toFixed(1)}`).join('') + 'V1080Z'} fill="#2f7a55" /><path d={'M0 ' + (gr(0) + 10) + Array.from({length: 49}, (_, i) => `L${i * 40} ${(gr(i * 40) + 10).toFixed(1)}`).join('')} stroke="#8fd19a" strokeWidth={20} fill="none" />
        {Array.from({length: 15}, (_, i) => {const x = ((i - ((t * 15) % 1)) * 160) - 80; return <path key={i} d={`M${x} ${gr(x) + 22}Q${x + 120} ${gr(x) + 130} ${x + 330} 1090`} stroke="#58a674" strokeWidth={9} fill="none" opacity={0.8} />;})}
        {/* jejak berkilau */}
        <path d={`M0 ${Y + 38}` + Array.from({length: 18}, (_, i) => `L${i * 40} ${(gr(i * 40) + 2).toFixed(1)}`).join('')} stroke="#e8fff4" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.65} strokeDasharray="70 14 30 10" strokeDashoffset={t * 124 * 19} />
        {/* siput */}
        <g transform={`translate(${X} ${Y}) scale(1.12)`}>
          <ellipse cy={40} rx={300} ry={15} fill="#173f2c" opacity={0.35} /><path d={body} fill="url(#sn)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-226 + i * 36} 30q9 ${-12 - 6 * wave(t, 5, i * 0.1)} 18 0`} stroke="#b9773a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />)}
          {tent(206, 0, 74)}{tent(242, 0.25, 84)}<ellipse cx={232} cy={-96} rx={20} ry={12} fill="#ff9d86" opacity={0.6} /><path d="M252 -128Q266 -118 280 -128" stroke="#8a4f28" strokeWidth={6} fill="none" strokeLinecap="round" />
          {/* cangkerang kapsul */}
          <g transform={`translate(-34 ${-128 + sq * 4}) rotate(${-14 + sq * 1.6})`}>
            <path d="M0 -104H-92A104 104 0 0 0 -92 104H0Z" fill="url(#r1)" /><path d="M0 -104H92A104 104 0 0 1 92 104H0Z" fill="url(#w1)" /><rect x={-9} y={-108} width={18} height={216} rx={8} fill="#7d1830" opacity={0.35} />
            <path d="M-96 0A44 44 0 1 1 -52 44A58 58 0 1 1 -110 -14A72 72 0 0 1 -38 -84" stroke="#7d1830" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.55} transform="translate(-14 0)" />
            <path d="M-128 -62C-104 -84 -70 -84 -30 -84M30 -84H100" stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.75} />
            {[0, 1, 2, 3, 4].map((i) => {const u = (t * 2 + i / 5) % 1; return <circle key={i} cx={104 + u * 26 * ((i % 3) - 1)} cy={-100 - u * 170} r={(9 + (i % 3) * 3) * Math.sin(u * Math.PI)} fill={['#ffd166', '#ff8fa3', '#8fe3d0'][i % 3]} />;})}
          </g>
        </g>
        {/* depan */}
        {band(L3, 2400, 1, 1130, ['#1f5c40', '#184a34'], 'c', 3)}
        {[0, 1].map((i) => {const u = (t * 2 + i * 0.5) % 1, x = 380 + i * 1180; return <path key={i} d="M0 -22C8 -7 15 0 15 9A15 15 0 0 1 -15 9C-15 0 -8 -7 0 -22Z" transform={`translate(${x} ${60 + u * u * 800}) scale(${Math.min(1, u * 8) * (u > 0.94 ? (1 - u) / 0.06 : 1)})`} fill="#e4fbff" opacity={0.9} />;})}
      </svg>
    </AbsoluteFill>
  );
};
