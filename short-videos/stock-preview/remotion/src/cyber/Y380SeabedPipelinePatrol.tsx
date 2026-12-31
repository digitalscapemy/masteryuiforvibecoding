import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dasar laut: dron bawah air menyusur saluran gas, lampu menyapu, kebocoran buih dikesan dengan cincin amber. */
const SNOW = (() => { const r = mulberry32(6); return Array.from({length: 120}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 1.2 + r() * 3, o: 0.15 + r() * 0.4})); })();
const KELP = (() => { const r = mulberry32(19); return Array.from({length: 26}, (_, i) => ({x: i * 78 - 20 + r() * 40, h: 130 + r() * 250, p: r(), c: r()})); })();
const LEAK = 1380;
const fish = 'M34 0C20 -16 -8 -16 -22 -2L-42 -16V16L-22 2C-8 16 20 16 34 0Z';

export const Y380SeabedPipelinePatrol: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(TAU * t), X = 420 + u * 640, Y = 470 + 22 * wave(t, 2) - 30 * Math.sin(Math.PI * u), dir = Math.sin(TAU * t), tilt = 7 * dir, near = Math.max(0, (u - 0.62) / 0.38);
  return (
    <AbsoluteFill style={{background: '#063152'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a93b8" /><stop offset="0.35" stopColor="#11608c" /><stop offset="1" stopColor="#04223f" /></linearGradient><linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8f6ff" stopOpacity="0.36" /><stop offset="1" stopColor="#c8f6ff" stopOpacity="0" /></linearGradient><linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f7f86" /><stop offset="1" stopColor="#0b3247" /></linearGradient>
          <linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe6df" /><stop offset="0.3" stopColor="#6f9f98" /><stop offset="1" stopColor="#173f48" /></linearGradient><linearGradient id="yl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe07a" /><stop offset="0.5" stopColor="#ffb62e" /><stop offset="1" stopColor="#b8700e" /></linearGradient><linearGradient id="lb" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="620" y2="0"><stop offset="0" stopColor="#f6ffd8" stopOpacity="0.75" /><stop offset="1" stopColor="#f6ffd8" stopOpacity="0" /></linearGradient><radialGradient id="am"><stop offset="0" stopColor="#ffb62e" stopOpacity="0.7" /><stop offset="1" stopColor="#ffb62e" stopOpacity="0" /></radialGradient><radialGradient id="dm" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#e9fbff" /><stop offset="0.5" stopColor="#4fa9d0" /><stop offset="1" stopColor="#0f3f60" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w)" />{Array.from({length: 9}, (_, i) => { const x = i * 250 - 100 + 60 * wave(t, 1, i * 0.17); return <path key={i} d={`M${x} -20H${x + 90}L${x - 180} 900H${x - 470}Z`} fill="url(#ry)" opacity={0.45 + 0.35 * wave(t, 1 + (i % 2), i * 0.29)} />; })}
        <path d="M-20 760C180 640 320 700 480 650S820 720 1000 660S1380 600 1560 670S1800 640 1940 690V1100H-20Z" fill="#0f5474" opacity={0.75} /><path d="M-20 820C240 740 460 800 700 770S1200 800 1420 750S1780 770 1940 790V1100H-20Z" fill="#0c4560" />
        {/* kawanan ikan */}
        {Array.from({length: 17}, (_, i) => { const k = (t + (i % 5) * 0.012) % 1, x = -200 + k * 2320 - (i % 6) * 56, y = 250 + ((i * 47) % 150) + 26 * Math.sin(k * 9 + i), s = 0.55 + (i % 4) * 0.12; return <g key={i} transform={`translate(${x} ${y}) scale(${s} ${s * (0.9 + 0.12 * wave(t, 9, i * 0.2))})`}><path d={fish} fill={i % 3 ? '#8fd0de' : '#c9f0f2'} opacity={0.75} /></g>; })}
        {/* dasar */}
        <path d="M-20 900C260 860 560 900 860 880S1500 900 1940 870V1100H-20Z" fill="url(#sd)" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M${-20 + i * 30} ${930 + i * 20}C400 ${914 + i * 21} 900 ${948 + i * 18} 1940 ${922 + i * 21}`} stroke="#7fc0bd" strokeWidth={4} fill="none" opacity={0.2} />)}
        {KELP.filter((k) => Math.abs(k.x - LEAK) > 110).map((k, i) => { const n = 7, pts = Array.from({length: n + 1}, (_, j) => { const v = j / n; return [k.x + Math.sin(v * 3.4 - TAU * (2 * t) + k.p * 6) * 24 * v, 910 - v * k.h]; }), c = k.c > 0.5 ? '#1f7a62' : '#2f9a6a'; return <g key={i} opacity={0.9}><path d={`M${pts.map((p) => p.map((q) => q.toFixed(1)).join(' ')).join('L')}`} stroke={c} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />{pts.slice(1).map((p, j) => <path key={j} d={`M${p[0]} ${p[1]}q${j % 2 ? 34 : -34} ${-14 + 6 * wave(t, 2, j * 0.1)} ${j % 2 ? 44 : -44} ${-38}q${j % 2 ? -34 : 34} 2 ${j % 2 ? -44 : 44} 38Z`} fill={c} />)}</g>; })}
        {/* saluran paip */}
        {[120, 620, 1080, 1620].map((x) => <path key={x} d={`M${x - 74} 960L${x - 46} 790H${x + 46}L${x + 74} 960Z`} fill="#123a4a" />)}<rect x={-20} y={748} width={1960} height={118} fill="url(#pp)" /><path d="M-20 772H1940" stroke="#fff" strokeWidth={8} opacity={0.4} /><path d="M-20 806H1940" stroke="#ffb62e" strokeWidth={17} opacity={0.85} />{[60, 380, 700, 1020, 1340, 1660].map((x) => <g key={x}><rect x={x} y={732} width={54} height={150} rx={9} fill="#2d6470" /><rect x={x} y={732} width={16} height={150} rx={8} fill="#7fb8b4" />{[752, 806, 860].map((y) => <circle key={y} cx={x + 32} cy={y} r={8} fill="#cfe6df" />)}</g>)}
        {/* kebocoran */}
        <circle cx={LEAK} cy={744} r={210} fill="url(#am)" opacity={0.25 + 0.6 * near * (0.7 + 0.3 * wave(t, 8))} /><path d={`M${LEAK + 28} 748l14 14 -12 12 16 16`} stroke="#0b2430" strokeWidth={8} fill="none" />
        {Array.from({length: 46}, (_, i) => { const k = (t * (2 + (i % 3)) + i * 0.618) % 1, s = 6 + ((i * 7) % 17), x = LEAK + 34 + Math.sin(k * 7 + i) * (12 + k * 60) + (i % 5 - 2) * 14 * k, y = 748 - k * 780; return <g key={i} transform={`translate(${x} ${y}) scale(${Math.min(1, k * 8) * (0.7 + k * 0.7)})`}><circle r={s} fill="#c8f6ff" opacity={0.24} /><circle r={s} fill="none" stroke="#e6fcff" strokeWidth={2.6} opacity={0.85} /><circle cx={-s * 0.35} cy={-s * 0.35} r={s * 0.22} fill="#fff" /></g>; })}
        {near > 0 && [0, 1].map((k) => { const q = (t * 6 + k / 2) % 1; return <circle key={k} cx={LEAK + 34} cy={752} r={50 + q * 130} fill="none" stroke="#ffb62e" strokeWidth={9 * (1 - q) + 1} opacity={near * (1 - q)} />; })}
        {/* dron */}
        <g transform={`translate(${X} ${Y}) rotate(${tilt}) scale(1.1)`}>
          <path d="M118 14L620 210L420 420L96 34Z" fill="url(#lb)" opacity={0.75 + 0.1 * wave(t, 5)} />
          <path d="M-90 -58L-120 60M80 -58L108 60M-150 66H140" stroke="#0a2436" strokeWidth={13} strokeLinecap="round" /><path d="M-150 62H140" stroke="#5b8fa3" strokeWidth={5} strokeLinecap="round" />
          <rect x={-134} y={-100} width={250} height={86} rx={40} fill="url(#yl)" /><path d="M-104 -84H70" stroke="#fff6d0" strokeWidth={10} strokeLinecap="round" opacity={0.9} /><path d="M-60 -100V-14M20 -100V-14" stroke="#a5620a" strokeWidth={6} /><path d="M-20 -100L-34 -134H-8L10 -100Z" fill="#e8982a" />
          <rect x={-116} y={-20} width={210} height={66} rx={14} fill="#17394c" /><circle cx={106} cy={12} r={42} fill="#0a2436" /><circle cx={106} cy={12} r={34} fill="url(#dm)" /><circle cx={112} cy={14} r={12} fill="#04141f" /><circle cx={96} cy={0} r={7} fill="#fff" />
          {[-84, -26].map((x, i) => <g key={x} transform={`translate(${x} 14)`}><circle r={24} fill="#0a2436" stroke="#5b8fa3" strokeWidth={5} /><g transform={`rotate(${t * 360 * (i ? 14 : -14)})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 0C10 -6 12 -16 5 -20C-5 -17 -6 -6 0 0Z" fill="#cfe6df" transform={`rotate(${a})`} />)}</g></g>)}
          <g transform="translate(-146 -56)"><ellipse rx={12} ry={34} fill="#0a2436" /><ellipse rx={5} ry={30 * Math.abs(wave(t, 24))} fill="#cfe6df" /></g><circle cx={36} cy={14} r={9} fill={near > 0.2 ? '#ffb62e' : '#59f0a0'} />
          <path d={`M46 46L90 ${84 + 8 * wave(t, 3)}L124 ${78 + 8 * wave(t, 3)}`} stroke="#0a2436" strokeWidth={11} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M124 ${78 + 8 * wave(t, 3)}l24 -12M124 ${78 + 8 * wave(t, 3)}l24 12`} stroke="#e8982a" strokeWidth={8} strokeLinecap="round" />
        </g>
        <path d={`M${X - 40} ${Y - 144}C${X - 90} ${Y - 260} ${X - 160 + 30 * wave(t, 1)} 160 ${640 + 40 * wave(t, 1, 0.2)} -20`} stroke="#ffb62e" strokeWidth={6} fill="none" opacity={0.75} />
        {SNOW.map((s, i) => { const k = (t * s.k + s.p) % 1; return <circle key={i} cx={s.x + 22 * Math.sin(k * 6 + i)} cy={k * (H + 40) - 20} r={s.s} fill="#dff8ff" opacity={s.o * Math.min(1, k * 8) * Math.min(1, (1 - k) * 8)} />; })}
        <path d="M-20 1100V1010C120 960 240 1000 330 1100ZM1940 1100V960C1800 940 1680 1010 1640 1100Z" fill="#031a2e" />
      </svg>
    </AbsoluteFill>
  );
};
