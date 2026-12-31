import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: balang madu umpan ("honeypot") menarik pepijat digital merah; yang tiba melekat dan tenggelam perlahan. */
const R = mulberry32(259), X = 1290;
const wash = (seed: number, cx: number, cy: number, rx: number, ry: number, j: number) => { const r = mulberry32(seed), n = 24, p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = 1 + (r() - 0.5) * j * 2; return [cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q]; }); let d = `M${(p[0][0] + p[n - 1][0]) / 2} ${(p[0][1] + p[n - 1][1]) / 2}`; p.forEach((q, i) => { const m = p[(i + 1) % n]; d += `Q${q[0].toFixed(0)} ${q[1].toFixed(0)} ${((q[0] + m[0]) / 2).toFixed(0)} ${((q[1] + m[1]) / 2).toFixed(0)}`; }); return d + 'Z'; };
const BG = Array.from({length: 20}, (_, i) => ({d: wash(600 + i, R() * W, R() * 800, 180 + R() * 280, 120 + R() * 170, 0.2), c: ['#cfe3b8', '#fbe6b0', '#b8d6a8', '#f6d9b8'][i % 4]}));
const LEAF = Array.from({length: 16}, (_, i) => ({x: i < 9 ? 1560 + R() * 380 : 940 + R() * 120, y: 700 + R() * 130, a: -70 + R() * 140, s: 0.8 + R() * 0.9, c: i % 3, p: R()}));
const Bug: React.FC<{l: number; w?: number}> = ({l, w = 0}) => (
  <g>{w ? [-1, 1].map((s) => <path key={s} d={`M-4 ${s * 6}C-34 ${s * (40 + w * 26)} -60 ${s * (34 + w * 30)} -56 ${s * 14}C-44 ${s * 4} -20 ${s * 2} -4 ${s * 6}Z`} fill="#c9dfe6" opacity={0.7} stroke="#6b8a94" strokeWidth={2} />) : null}
    {[-1, 1].map((s) => [-18, 0, 18].map((x, i) => <path key={`${s}${i}`} d={`M${x} ${s * 16}q${-6 + 5 * Math.sin(l + i * 2 + s)} ${s * 14} ${-13 + 8 * Math.sin(l + i * 2 + s)} ${s * 24}`} stroke="#4a2026" strokeWidth={4.5} fill="none" strokeLinecap="round" />))}
    <ellipse rx={36} ry={24} fill="#d9433f" opacity={0.88} /><ellipse cx={-4} cy={-5} rx={26} ry={13} fill="#ef7a66" opacity={0.6} /><path d="M-34 0H34" stroke="#6b1a22" strokeWidth={3.5} />{[[-14, -10], [8, -11], [-14, 10], [8, 11]].map(([x, y], i) => <rect key={i} x={x - 5} y={y - 5} width={10} height={10} fill="#4a1520" opacity={0.85} />)}<path d="M34 -13C52 -14 52 14 34 13Z" fill="#4a2026" /><path d="M46 -8q12 -10 20 -10M46 8q12 10 20 10" stroke="#4a2026" strokeWidth={3.5} fill="none" strokeLinecap="round" /></g>
);
const WALK = [0, 0.2, 0.4, 0.6, 0.8];

export const Y259Honeypot: React.FC = () => {
  const t = useT(), drip = (p: number, k = 2) => (t * k + p) % 1;
  return (
    <AbsoluteFill style={{background: '#fdf8e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="hn" x1="0" x2="1"><stop offset="0" stopColor="#b86a10" /><stop offset="0.3" stopColor="#f7b733" /><stop offset="0.6" stopColor="#ffd566" /><stop offset="1" stopColor="#c77a16" /></linearGradient>
          <linearGradient id="pt" x1="0" x2="1"><stop offset="0" stopColor="#9c5a34" /><stop offset="0.3" stopColor="#dd9a63" /><stop offset="0.55" stopColor="#efb985" /><stop offset="1" stopColor="#8f4c2a" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffd766" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd766" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#fdf8e8" />{BG.map((b, i) => <path key={i} d={b.d} fill={b.c} opacity={0.3} />)}
        <circle cx={X} cy={480} r={520} fill="url(#gl)" opacity={0.6 + 0.12 * wave(t, 2)} />
        <path d="M0 836C500 818 1300 846 1920 826V1080H0Z" fill="#c99a68" opacity={0.85} /><path d="M0 870C600 850 1200 890 1920 862V920C1300 940 600 890 0 930Z" fill="#e6bf8e" opacity={0.6} />{[900, 970, 1040].map((y, i) => <path key={y} d={`M0 ${y}C600 ${y - 16} 1300 ${y + 14} 1920 ${y - 10}`} stroke="#8a5a34" strokeWidth={4} fill="none" opacity={0.35} />)}
        {LEAF.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y + 120}) rotate(${l.a + 4 * wave(t, 1, l.p)}) scale(${l.s})`}><path d="M0 0C-50 -50 -46 -140 0 -210C46 -140 50 -50 0 0Z" fill={['#6fa35a', '#8dbb6c', '#4f8a56'][l.c]} opacity={0.7} /><path d="M0 -6V-190M0 -60L-26 -90M0 -60L26 -90M0 -110L-22 -138M0 -110L22 -138" stroke="#e4f0c8" strokeWidth={3.4} opacity={0.6} fill="none" /></g>)}
        <path d={wash(3, X + 30, 930, 330, 34, 0.07)} fill="#6b4024" opacity={0.42} />
        {/* bekas tanah liat */}
        <path d={`M${X - 170} 380C${X - 300} 440 ${X - 330} 640 ${X - 270} 790C${X - 236} 880 ${X - 180} 920 ${X} 924C${X + 180} 920 ${X + 236} 880 ${X + 270} 790C${X + 330} 640 ${X + 300} 440 ${X + 170} 380Z`} fill="url(#pt)" /><path d={`M${X - 246} 500C${X - 280} 600 ${X - 268} 720 ${X - 220} 800`} stroke="#ffe0bd" strokeWidth={26} opacity={0.4} fill="none" strokeLinecap="round" />
        <path d={`M${X - 292} 640C${X - 120} 700 ${X + 120} 700 ${X + 292} 640L${X + 288} 690C${X + 120} 750 ${X - 120} 750 ${X - 288} 690Z`} fill="#8f4c2a" opacity={0.3} />
        {/* ikon: silinder data sebagai umpan */}
        <g transform={`translate(${X} 780)`} fill="none" stroke="#fff3d6" strokeWidth={9} opacity={0.85}><ellipse cy={-40} rx={48} ry={15} /><path d="M-48 -40V34C-48 54 48 54 48 34V-40M-48 -4C-48 16 48 16 48 -4" /></g>
        <ellipse cx={X} cy={376} rx={196} ry={42} fill="#7a3f22" /><ellipse cx={X} cy={368} rx={186} ry={36} fill="url(#hn)" /><ellipse cx={X - 40} cy={360} rx={90} ry={11} fill="#fff3c4" opacity={0.7} />
        {[0, 0.5].map((p) => { const u = (t * 2 + p) % 1; return <ellipse key={p} cx={X + 30} cy={368} rx={20 + 140 * u} ry={4 + 27 * u} fill="none" stroke="#fff3c4" strokeWidth={5 * (1 - u)} opacity={1 - u} />; })}
        {/* madu melimpah di bibir */}
        <path d={`M${X - 192} 372C${X - 200} 430 ${X - 178} ${470 + 8 * wave(t, 1)} ${X - 160} ${470 + 8 * wave(t, 1)}C${X - 136} 470 ${X - 142} 424 ${X - 116} 424C${X - 86} 424 ${X - 96} ${590 + 14 * wave(t, 1, 0.3)} ${X - 66} ${590 + 14 * wave(t, 1, 0.3)}C${X - 36} 590 ${X - 46} 450 ${X - 14} 446C${X + 14} 444 ${X + 6} ${520 + 9 * wave(t, 1, 0.6)} ${X + 34} ${520 + 9 * wave(t, 1, 0.6)}C${X + 62} 520 ${X + 48} 436 ${X + 82} 434C${X + 112} 432 ${X + 100} ${640 + 14 * wave(t, 1, 0.15)} ${X + 128} ${640 + 14 * wave(t, 1, 0.15)}C${X + 158} 640 ${X + 146} 450 ${X + 192} 372C${X + 120} 420 ${X - 120} 420 ${X - 192} 372Z`} fill="url(#hn)" /><path d={`M${X - 72} 440C${X - 66} 500 ${X - 70} 540 ${X - 66} 566M${X + 122} 450C${X + 130} 520 ${X + 124} 580 ${X + 128} 612`} stroke="#fff3c4" strokeWidth={9} opacity={0.75} fill="none" strokeLinecap="round" />
        {[[-66, 604, 0], [128, 654, 0.45], [34, 532, 0.75]].map(([dx, y, p], i) => { const u = drip(p as number); return u > 0.45 ? <path key={i} transform={`translate(${X + (dx as number)} ${(y as number) + (900 - (y as number)) * ((u - 0.45) / 0.55) ** 2}) scale(${Math.min(1, (u - 0.45) * 8)})`} d="M0 -24C14 -4 15 10 0 16C-15 10 -14 -4 0 -24Z" fill="#f7b733" /> : null; })}
        <path d={wash(12, X - 20, 926, 300 + 6 * wave(t, 1), 30, 0.12)} fill="#f2aa2c" opacity={0.85} /><path d={`M${X - 240} 916C${X - 160} 902 ${X - 60} 904 ${X} 906`} stroke="#fff3c4" strokeWidth={9} fill="none" opacity={0.75} strokeLinecap="round" />
        {/* pemutar madu */}
        <g transform={`translate(${X + 70} 340) rotate(${26 + 2.5 * wave(t, 1)})`}><path d="M-9 0V-280Q0 -300 9 -280V0Z" fill="#a8683a" /><path d="M-3 -10V-270" stroke="#e0a873" strokeWidth={5} /></g>
        {/* pepijat yang terperangkap dalam lopak dan balang */}
        {[[X - 190, 916, 20, 0.8], [X + 40, 934, 170, 0.75], [X + 170, 918, -30, 0.7]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 5 * wave(t, 6, i * 0.3)}) scale(${s} ${s * 0.72})`}><Bug l={TAU * t * 8 + i} /></g>)}
        {[[X - 70, 366, 200, 0.7, 0], [X + 60, 372, -20, 0.62, 0.5]].map(([x, y, a, s, p], i) => <g key={i} transform={`translate(${x} ${y + 5 * wave(t, 2, p)}) rotate(${a}) scale(${s} ${s * 0.66})`}><Bug l={TAU * t * 6 + i} /></g>)}<path d={`M${X - 122} 380Q${X - 70} 394 ${X - 18} 382M${X + 10} 386Q${X + 60} 398 ${X + 112} 384`} stroke="#f7b733" strokeWidth={13} fill="none" strokeLinecap="round" />
        {/* barisan merangkak dari kiri, tenggelam di lopak */}
        {WALK.map((p, i) => { const u = (p + t) % 1, x = -80 + u * (X - 190), y = 962 + 16 * Math.sin(u * 9 + i), s = 0.85 * Math.min(1, (1 - u) * 12); return <g key={i}><ellipse cx={x} cy={y + 22} rx={38 * s} ry={8 * s} fill="#6b4024" opacity={0.35} /><g transform={`translate(${x} ${y}) rotate(${6 * Math.cos(u * 9 + i)}) scale(${s} ${s * 0.8})`}><Bug l={TAU * t * 20 + i} /></g></g>; })}
        {/* terbang */}
        {[0, 0.5].map((p, i) => { const u = (t + p) % 1, x = 200 + u * (X - 260), y = 300 + 110 * Math.sin(u * TAU * 1.5 + i) - 60 * u * (i ? -0.4 : 1) + 40 * u, o = Math.min(1, u * 9, (1 - u) * 9); return <g key={i} transform={`translate(${x} ${y}) rotate(${20 * Math.cos(u * TAU * 1.5 + i)}) scale(${0.78 * o})`}><Bug l={0} w={0.5 + 0.5 * Math.abs(Math.sin(TAU * t * 30))} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
