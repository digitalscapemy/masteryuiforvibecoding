import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran botani lama: buah pala terbelah, fuli merah dan biji muncul; bentuk dibina dari garisan arsir. */
const INK = '#3d2413';
/** Arsir bola/elips: lengkung melintang, tebal di sisi gelap. */
const Hatch: React.FC<{rx: number; ry: number; n: number; w?: number; c?: string; half?: number}> = ({rx, ry, n, w = 5, c = INK, half = 0}) => (
  <g fill="none" stroke={c} strokeLinecap="round">{Array.from({length: n}, (_, i) => { const v = -1 + (2 * (i + 0.5)) / n, X = rx * Math.sqrt(1 - v * v), y = v * ry, sag = ry * 0.16 * Math.sqrt(1 - v * v), a = half > 0 ? 0 : -X, b = half < 0 ? 0 : X; return <g key={i}><path d={`M${a + (b - a) * 0.52} ${y + sag * 0.95}Q${a + (b - a) * 0.8} ${y + sag * 0.8} ${b * 0.995} ${y}`} strokeWidth={w * (0.45 + 0.4 * (v + 1) * 0.6)} /><path d={`M${a + (b - a) * 0.2} ${y + sag * 0.72}Q${a + (b - a) * 0.4} ${y + sag} ${a + (b - a) * 0.54} ${y + sag * 0.95}`} strokeWidth={w * 0.26 * (1 + (v + 1) * 0.6)} />{i % 2 === 0 && v < 0.8 && <path d={`M${b * 0.74} ${y + sag * 0.8}L${rx * 0.95 * Math.sqrt(Math.max(0, 1 - Math.min(1, v + 0.13) ** 2))} ${y + ry * 0.13}`} strokeWidth={w * 0.28} />}</g>; })}</g>
);
const ARIL = (() => { const r = mulberry32(19); return Array.from({length: 13}, (_, i) => { const x = -0.92 + (i / 12) * 1.84; return {x, d: r() * 16 - 8, w: 15 + r() * 10, b: r() > 0.5 ? 1 : -1, e: 0.78 + r() * 0.24}; }); })();
const Seed: React.FC<{g: number}> = ({g}) => (
  <g>
    <ellipse rx={104} ry={142} fill="#8a5a34" stroke={INK} strokeWidth={5} /><Hatch rx={104} ry={142} n={26} w={5} />
    {ARIL.map((a, i) => { const X = a.x * 108, k = Math.sqrt(1 - a.x * a.x * 0.8), y0 = 146 * k, y1 = y0 - 250 * a.e * k * (0.72 + 0.28 * g); const d = `M${X * 0.5 - 6} 150C${X - a.w} ${y0 * 0.5} ${X * 1.12 - a.w * 0.6 + a.d} ${-20} ${X * 0.8 + a.d} ${y1}C${X * 1.12 + a.w * 0.8 + a.d} ${-10} ${X + a.w} ${y0 * 0.5} ${X * 0.5 + 6} 150Z`; return <g key={i}><path d={d} fill={i % 2 ? '#c5281c' : '#e0432c'} stroke="#5d0f0b" strokeWidth={3.4} strokeLinejoin="round" /><path d={`M${X * 0.66} 118C${X + 3} 60 ${X * 1.1 + a.d} 0 ${X * 0.84 + a.d} ${y1 + 26}M${X * 0.7 + 5} 100C${X + 9} 50 ${X * 1.1 + 7 + a.d} 10 ${X * 0.86 + 5 + a.d} ${y1 + 60}`} stroke="#5d0f0b" strokeWidth={1.8} fill="none" opacity={0.75} />{i % 3 === 1 && <path d={`M${X * 1.04 + a.d * 0.4} 30C${X + a.b * 26} 0 ${X + a.b * 34} -30 ${X + a.b * 22} -62`} stroke="#d4371f" strokeWidth={11} fill="none" strokeLinecap="round" />}</g>; })}
  </g>
);
const Half: React.FC<{d: number}> = ({d}) => ( // separuh buah: kulit luar + rongga
  <g transform={`scale(${d} 1)`}>
    <path d="M0 -262C120 -250 226 -140 226 10C226 160 120 262 0 268Z" fill="#e6c98a" stroke={INK} strokeWidth={7} /><g transform="translate(0 4)"><Hatch rx={222} ry={258} n={44} w={6} half={1} /></g>
    <path d="M0 -262C40 -258 70 -200 78 -130C98 -20 96 70 74 150C60 220 34 262 0 268Z" fill="#fbf0cf" stroke={INK} strokeWidth={5} />
    <path d="M0 -170C44 -150 62 -70 62 6C62 90 42 150 0 172Z" fill="#a9764a" stroke={INK} strokeWidth={4} />{Array.from({length: 17}, (_, i) => <path key={i} d={`M2 ${-140 + i * 18}Q26 ${-132 + i * 18} ${50 - Math.abs(i - 8) * 2.6} ${-142 + i * 18}`} stroke={INK} strokeWidth={2.2} fill="none" />)}
    {Array.from({length: 26}, (_, i) => <path key={i} d={`M${8 + (i % 2) * 5} ${-244 + i * 19.4}l${10 + (i % 3) * 5} 2`} stroke={INK} strokeWidth={1.8} opacity={0.6} />)}
  </g>
);
const Leaf: React.FC<{x: number; y: number; a: number; s: number; t: number; p: number}> = ({x, y, a, s, t, p}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, p) * 4}) scale(${s})`} strokeLinecap="round"><path d="M0 0C70 -96 230 -118 380 -10C240 80 80 74 0 0Z" fill="#cdbb82" stroke={INK} strokeWidth={5} /><path d="M0 0C120 -14 260 -22 380 -10" stroke={INK} strokeWidth={5} fill="none" />{Array.from({length: 34}, (_, i) => { const u = 0.06 + i * 0.027, X = 380 * u, h = 78 * Math.sin(Math.PI * Math.pow(u, 0.85)); return <path key={i} d={`M${X} ${-6 - u * 6}Q${X + 16} ${-h * 0.5} ${X + 34} ${-h * 0.82 - 4}M${X} ${-4 - u * 6}Q${X + 14} ${h * 0.4} ${X + 28} ${h * 0.62}`} stroke={INK} strokeWidth={i % 4 ? 1.8 : 3.4} fill="none" />; })}{Array.from({length: 26}, (_, i) => { const u = 0.1 + i * 0.032, X = 380 * u, h = 78 * Math.sin(Math.PI * Math.pow(u, 0.85)); return <path key={i} d={`M${X + 6} ${h * 0.16}L${X + 30} ${h * 0.52}`} stroke={INK} strokeWidth={2.4} />; })}</g>
);
const foxing = (() => { const r = mulberry32(70); return Array.from({length: 130}, () => ({x: r() * W, y: r() * H, r: 1 + r() ** 3 * 15, o: 0.05 + r() * 0.13})); })();

export const F182NutmegEngrave: React.FC = () => {
  const t = useT(), c = 0.5 + 0.5 * Math.cos(TAU * t), e = c * c * (3 - 2 * c);
  return (
    <AbsoluteFill style={{background: '#efe0bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="pg" cx="0.55" cy="0.48" r="0.8"><stop offset="0" stopColor="#f8efd6" /><stop offset="0.65" stopColor="#eedcb4" /><stop offset="1" stopColor="#c9a76b" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#pg)" />{foxing.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={f.r} fill="#8a5a22" opacity={f.o} />)}
        <g fill="none" stroke={INK} opacity={0.75}><rect x={40} y={40} width={W - 80} height={H - 80} strokeWidth={5} /><rect x={56} y={56} width={W - 112} height={H - 112} strokeWidth={1.8} /></g>
        <g transform={`rotate(${wave(t, 1) * 0.8} 1240 0)`}>
          <Leaf x={1290} y={170} a={14} s={1.25} t={t} p={0.1} /><Leaf x={1180} y={180} a={164} s={1.2} t={t} p={0.4} /><Leaf x={1340} y={110} a={-14} s={1.05} t={t} p={0.7} /><Leaf x={1120} y={120} a={192} s={1.0} t={t} p={0.9} />
          <path d="M880 66C1020 140 1140 120 1240 150C1360 180 1480 120 1660 66" stroke={INK} strokeWidth={24} fill="none" /><path d="M880 62C1020 136 1140 116 1240 146C1360 176 1480 116 1660 62" stroke="#b89258" strokeWidth={13} fill="none" />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${900 + i * 19} ${84 + 62 * Math.sin((i / 40) * Math.PI)}l7 13`} stroke={INK} strokeWidth={2.4} />)}
          <path d="M1240 150C1246 200 1240 230 1240 292" stroke={INK} strokeWidth={22} fill="none" /><path d="M1238 150C1244 200 1238 230 1238 292" stroke="#b89258" strokeWidth={11} fill="none" />
          <g transform="translate(1240 560)">
            <g transform={`translate(${6 + 50 * e} 0) rotate(${-24 * e} 0 -262)`}><Half d={1} /></g><g transform={`translate(${-6 - 50 * e} 0) rotate(${24 * e} 0 -262)`}><Half d={-1} /></g>
            <g transform={`translate(0 ${10 + 6 * e}) scale(${0.62 + 0.42 * e}) rotate(${wave(t, 1, 0.25) * 5})`} opacity={Math.min(1, e * 5)}><Seed g={e} /></g>
            {e < 0.2 && <g opacity={1 - e * 5}><ellipse rx={226} ry={264} fill="#e6c98a" stroke={INK} strokeWidth={7} /><Hatch rx={222} ry={258} n={44} w={6} /><path d="M0 -262C26 -120 26 120 0 266" stroke={INK} strokeWidth={5} fill="none" /></g>}
            <path d="M-34 -262C-20 -286 20 -286 34 -262C20 -250 -20 -250 -34 -262Z" fill="#b89258" stroke={INK} strokeWidth={5} />
          </g>
        </g>
        <g transform="translate(800 900)"><g transform={`rotate(${-18 + wave(t, 1, 0.3) * 6}) scale(0.62)`}><path d="M-80 146C-20 172 90 168 150 136" stroke={INK} strokeWidth={8} opacity={0.4} fill="none" transform="rotate(18)" /><Seed g={0.5 + 0.5 * wave(t, 1)} /></g></g>
        <g transform="translate(1660 916)"><g transform={`rotate(${wave(t, 1, 0.6) * 9}) scale(0.62)`}><ellipse rx={104} ry={136} fill="#a8713f" stroke={INK} strokeWidth={7} transform="rotate(64)" /><g transform="rotate(64)"><Hatch rx={102} ry={134} n={26} w={6.4} /></g></g></g>
        <path d="M660 1000H980M1520 1004H1810" stroke={INK} strokeWidth={3} /><path d="M690 1012H930M1550 1016H1770" stroke={INK} strokeWidth={1.8} />
      </svg>
    </AbsoluteFill>
  );
};
