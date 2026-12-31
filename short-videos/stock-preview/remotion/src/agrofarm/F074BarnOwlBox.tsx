import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Burung hantu jelapang dalam kotak sarang di ladang sawit waktu malam: kepala berpusing, kelip mata, kelip-kelip melayang. */
const r = mulberry32(74);
const ST = Array.from({length: 150}, () => ({x: r() * W, y: r() * 700, s: 0.8 + r() * 2.2, ph: r(), k: 1 + Math.floor(r() * 3)}));
const FF = Array.from({length: 30}, () => ({x: r() * W, y: 620 + r() * 420, ph: r(), k: 1 + Math.floor(r() * 2), a: 40 + r() * 90, b: 20 + r() * 50}));
const PALM = [[90, 900, 0.8, 0], [330, 860, 0.56, 1], [560, 850, 0.48, 1], [790, 846, 0.42, 1], [1690, 862, 0.6, 1], [1880, 920, 0.95, 0]] as const;
const SPK = Array.from({length: 120}, () => ({x: (r() - 0.5) * 200, y: r() * 250, s: 1.6 + r() * 3}));
const ease = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };

const Palm: React.FC<{x: number; y: number; s: number; far: number; t: number; i: number}> = ({x, y, s, far, t, i}) => {
  const c = far ? ['#173250', '#1f4264'] : ['#0a1a30', '#102846'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 240C-26 60 -24 -80 -30 -190H30C26 -80 28 60 36 240Z" fill={c[0]} />{Array.from({length: 9}, (_, k) => <path key={k} d={`M-34 ${-160 + k * 42}l68 18M34 ${-160 + k * 42}l-68 18`} stroke={c[1]} strokeWidth={7} />)}
      {[-196, -172, -150, -124, -100, -78, -54, -30, -8, 16].map((a, k) => { const q = a + wave(t, 1, i * 0.2 + k * 0.07) * 2.4; return <g key={k} transform={`translate(0 -200) rotate(${q})`}><path d="M0 0Q170 -70 340 60" stroke={c[k % 2]} strokeWidth={10} fill="none" />{Array.from({length: 13}, (_, j) => { const u = (j + 1) / 14, px = 340 * u, py = -140 * u * (1 - u) + 60 * u * u, l = 96 * Math.sin(u * 2.6 + 0.4); return <path key={j} d={`M${px} ${py}l${l * 0.6} ${l * 0.9}M${px} ${py}l${l * 0.7} ${-l * 0.6}`} stroke={c[(k + 1) % 2]} strokeWidth={9} strokeLinecap="round" />; })}</g>; })}
      {!far && Array.from({length: 9}, (_, k) => <circle key={k} cx={-34 + (k % 3) * 32} cy={-190 + Math.floor(k / 3) * 26} r={19} fill={k % 2 ? '#7a2f2a' : '#a8482f'} opacity={0.7} />)}</g>
  );
};

export const F074BarnOwlBox: React.FC = () => {
  const t = useT();
  // kepala: kiri 0.1–0.35, kanan 0.55–0.8
  const turn = ease((t - 0.06) / 0.07) * (1 - ease((t - 0.36) / 0.08)) * -1 + ease((t - 0.52) / 0.07) * (1 - ease((t - 0.84) / 0.08));
  const bl = (c: number) => Math.max(0, 1 - Math.abs(t - c) / 0.016), lid = Math.min(1, bl(0.03) + bl(0.24) + bl(0.47) + bl(0.68) + bl(0.95)), br = 1 + wave(t, 3) * 0.012;
  const tilt = turn * 11 + wave(t, 2) * 1.2, sh = turn * 34;
  return (
    <AbsoluteFill style={{background: '#0d1f3c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1530" /><stop offset="0.55" stopColor="#1d3f6e" /><stop offset="1" stopColor="#3f6f8f" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d99b57" /><stop offset="0.5" stopColor="#9a6436" /><stop offset="1" stopColor="#4c2d20" /></linearGradient>
          <radialGradient id="hole" cx="0.5" cy="0.7" r="0.7"><stop offset="0" stopColor="#6b3f1e" /><stop offset="1" stopColor="#1a0e0c" /></radialGradient>
          <radialGradient id="fd" cx="0.5" cy="0.4" r="0.65"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#f6e7d2" /><stop offset="1" stopColor="#dcb98c" /></radialGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff8ea" /><stop offset="1" stopColor="#d9b98f" /></linearGradient>
          <radialGradient id="ff"><stop offset="0" stopColor="#fffbc0" /><stop offset="0.25" stopColor="#e9f27a" stopOpacity="0.7" /><stop offset="1" stopColor="#c8e85a" stopOpacity="0" /></radialGradient>
          <linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9cfe0" stopOpacity="0" /><stop offset="0.5" stopColor="#a9cfe0" stopOpacity="0.4" /><stop offset="1" stopColor="#a9cfe0" stopOpacity="0" /></linearGradient>
          <clipPath id="hc"><path d="M-128 170V-20C-128 -100 -70 -150 0 -150C70 -150 128 -100 128 -20V170Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff4d8" opacity={0.45 + 0.4 * wave(t, s.k, s.ph)} />)}
        {PALM.filter((p) => p[3]).map(([x, y, s, f], i) => <Palm key={i} x={x} y={y} s={s} far={f} t={t} i={i} />)}
        <rect x={0} y={790} width={W} height={170} fill="url(#ms)" transform={`translate(0 ${wave(t, 1) * 8})`} /><path d="M0 930C400 890 900 910 1300 900C1600 892 1800 910 1920 900V1080H0Z" fill="#12294a" />
        {PALM.filter((p) => !p[3]).map(([x, y, s, f], i) => <Palm key={i} x={x} y={y} s={s} far={f} t={t} i={i + 4} />)}
        <path d="M0 1010C500 960 1100 1000 1920 970V1080H0Z" fill="#0a1a30" />
        {/* tiang + kotak */}
        <rect x={1268} y={760} width={54} height={340} fill="#3b2620" /><rect x={1268} y={760} width={14} height={340} fill="#8a5a38" />
        <g transform="translate(1295 520)">
          <path d="M230 -210L330 -170V230L230 270Z" fill="#38221c" /><rect x={-230} y={-210} width={460} height={480} fill="url(#wd)" />
          {[-130, -50, 30, 110, 190].map((y, k) => <g key={y}><path d={`M-230 ${y}H230`} stroke="#4c2d20" strokeWidth={5} />{[0, 1, 2].map((q) => <path key={q} d={`M${-210 + q * 150 + k * 13} ${y - 40}q60 ${-9 + q * 6} 120 0`} stroke="#5f3a26" strokeWidth={3} opacity={0.6} fill="none" />)}</g>)}
          <path d="M-280 -196L-10 -330L370 -204L350 -160L250 -196L-270 -160Z" fill="#6d2f2a" /><path d="M-280 -196L-10 -330L250 -206L-10 -300L-270 -164Z" fill="#c9694a" />
          <g transform="translate(0 40)">
            <path d="M-140 176V-20C-140 -108 -76 -162 0 -162C76 -162 140 -108 140 -20V176Z" fill="#e8b877" /><path d="M-128 170V-20C-128 -100 -70 -150 0 -150C70 -150 128 -100 128 -20V170Z" fill="url(#hole)" />
            <g clipPath="url(#hc)">
              {/* badan */}
              <g transform={`translate(0 170) scale(${2 - br} ${br}) translate(0 -170)`}><path d="M-104 230C-112 120 -92 50 0 40C92 50 112 120 104 230Z" fill="url(#bd)" /><path d="M-104 230C-116 130 -104 76 -70 54C-84 110 -84 170 -76 230ZM104 230C116 130 104 76 70 54C84 110 84 170 76 230Z" fill="#c98f4f" />
                {SPK.map((s, i) => <path key={i} d={`M${s.x} ${s.y + 50}l${s.s} ${s.s * 1.6}l${-s.s * 2} 0Z`} fill={Math.abs(s.x) > 74 ? '#6b4526' : '#b9875a'} opacity={0.8} />)}</g>
              {/* kepala */}
              <g transform={`translate(${sh * 0.35} 4) rotate(${tilt})`}>
                <path d="M-104 -10C-104 -84 -56 -124 0 -124C56 -124 104 -84 104 -10C104 50 56 92 0 98C-56 92 -104 50 -104 -10Z" fill="#c98f4f" />{Array.from({length: 24}, (_, k) => <circle key={k} cx={Math.cos(k * 0.29 + 3.0) * 96} cy={-14 + Math.sin(k * 0.29 + 3.0) * 98} r={3} fill="#fff1d6" />)}
                <g transform={`translate(${sh} 0) scale(${1 - Math.abs(turn) * 0.16} 1)`}>
                  <path d="M0 -84C-34 -116 -92 -88 -90 -28C-88 34 -42 74 0 90C42 74 88 34 90 -28C92 -88 34 -116 0 -84Z" fill="url(#fd)" stroke="#a8703c" strokeWidth={6} />
                  {Array.from({length: 22}, (_, k) => { const a = (k / 22) * 6.283, s = k % 2 ? 1 : -1; return <path key={k} d={`M${s * 40 + Math.cos(a) * 26} ${-20 + Math.sin(a) * 28}L${s * 40 + Math.cos(a) * 42} ${-20 + Math.sin(a) * 46}`} stroke="#d9b78c" strokeWidth={3} opacity={0.6} />; })}
                  <path d="M0 -76C-10 -30 -14 6 0 44C14 6 10 -30 0 -76Z" fill="#fff" /><path d="M-28 -12C-14 0 -8 14 -4 30M28 -12C14 0 8 14 4 30" stroke="#c08a5a" strokeWidth={7} opacity={0.5} fill="none" />
                  {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 40} -20)`}><ellipse rx={24} ry={25} fill="#8a5a34" opacity={0.35} /><circle r={20} fill="#0d0a0c" /><circle cx={-7} cy={-7} r={6} fill="#fff" /><circle cx={6} cy={8} r={3} fill="#7fb0d0" /><path d={`M-23 ${-24}H23V${-24 + 48 * lid}Q0 ${-16 + 52 * lid} -23 ${-24 + 48 * lid}Z`} fill="#efd9bb" opacity={lid > 0.02 ? 1 : 0} /></g>)}
                  <path d="M-9 22C-6 14 6 14 9 22C8 38 4 48 0 54C-4 48 -8 38 -9 22Z" fill="#e8b0a0" stroke="#a8703c" strokeWidth={2.5} />
                </g>
              </g>
            </g>
            <rect x={-168} y={168} width={336} height={24} rx={6} fill="#d99b57" /><rect x={-168} y={186} width={336} height={10} fill="#4c2d20" opacity={0.6} />
            {[-62, 40].map((x) => <path key={x} d={`M${x} 160v20M${x + 14} 158v24M${x + 28} 160v20`} stroke="#c8b08a" strokeWidth={9} strokeLinecap="round" />)}
          </g>
        </g>
        {FF.map((f, i) => { const o = Math.pow(Math.max(0, wave(t, 2 + (i % 3), f.ph)), 2); return <circle key={i} cx={f.x + wave(t, f.k, f.ph) * f.a} cy={f.y + wave(t, f.k * 2, f.ph) * f.b} r={26} fill="url(#ff)" opacity={o} />; })}
      </svg>
    </AbsoluteFill>
  );
};
