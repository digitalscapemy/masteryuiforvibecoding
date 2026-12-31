import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Makro rantai keluli; satu pautan "emas" sebenarnya cat yang mengelupas di atas logam karat. */
const r0 = mulberry32(113);
const FLK = Array.from({length: 22}, () => ({x: 760 + r0() * 400, p: r0(), k: 1 + Math.floor(r0() * 2), s: 7 + r0() * 13, a: r0() * 360, d: (r0() - 0.5) * 200}));
const PEEL = [[-196, -96, 46], [-90, -126, 38], [40, -120, 52], [168, -104, 34], [214, 10, 44], [150, 112, 50], [10, 124, 36], [-120, 118, 48], [-222, 30, 30]];
const RUST = Array.from({length: 60}, () => ({a: r0(), r: 3 + r0() * 8, o: (r0() - 0.5) * 34}));
const ring = 'M-150 -118H150A118 118 0 0 1 150 118H-150A118 118 0 0 1 -150 -118Z';
const onRing = (a: number, o: number): [number, number] => { const L = 300, C = Math.PI * 118, T = 2 * L + 2 * C; let s = a * T; const R = 118 + o; if (s < L) return [-150 + s, -R]; s -= L; if (s < C) { const q = -Math.PI / 2 + s / 118; return [150 + Math.cos(q) * R, Math.sin(q) * R]; } s -= C; if (s < L) return [150 - s, R]; s -= L; const q = Math.PI / 2 + s / 118; return [-150 + Math.cos(q) * R, Math.sin(q) * R]; };

const Face: React.FC<{g: string; hi: string; dk: string; t: number; p: number}> = ({g, hi, dk, t, p}) => (
  <g fill="none"><path d={ring} stroke={dk} strokeWidth={74} /><path d={ring} stroke={`url(#${g})`} strokeWidth={66} /><path d="M-150 -134H150A134 134 0 0 1 256 -84" stroke={hi} strokeWidth={11} strokeLinecap="round" opacity={0.85} /><path d="M150 104H-150A104 104 0 0 1 -232 66" stroke={hi} strokeWidth={6} strokeLinecap="round" opacity={0.4} />
    <path d={ring} stroke="#fff" strokeWidth={20} pathLength={100} strokeDasharray="5 95" strokeDashoffset={-100 * (t * 2 + p)} strokeLinecap="round" opacity={0.42} /></g>
);
const Edge: React.FC = () => <g><rect x={-222} y={-34} width={444} height={68} rx={34} fill="#20262d" /><rect x={-218} y={-30} width={436} height={60} rx={30} fill="url(#stv)" /><rect x={-190} y={-20} width={380} height={9} rx={4} fill="#fff" opacity={0.8} /></g>;

export const Y113FakeLink: React.FC = () => {
  const t = useT();
  const pull = wave(t, 2) * 9;
  const y = (i: number) => wave(t, 1, i * 0.09) * 12;
  return (
    <AbsoluteFill style={{background: '#3a434d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".5" cy=".3" r=".85"><stop offset="0" stopColor="#8d9aa6" /><stop offset=".55" stopColor="#4d5863" /><stop offset="1" stopColor="#1a2027" /></radialGradient>
          <linearGradient id="st" gradientUnits="userSpaceOnUse" x1="0" y1="-160" x2="0" y2="160"><stop offset="0" stopColor="#e9f0f5" /><stop offset=".18" stopColor="#8a98a5" /><stop offset=".5" stopColor="#5a6773" /><stop offset=".75" stopColor="#c3ced7" /><stop offset="1" stopColor="#3b454f" /></linearGradient>
          <linearGradient id="stv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7b8996" /><stop offset=".3" stopColor="#dfe7ed" /><stop offset=".6" stopColor="#71808d" /><stop offset="1" stopColor="#2c353e" /></linearGradient>
          <linearGradient id="gd" gradientUnits="userSpaceOnUse" x1="0" y1="-160" x2="0" y2="160"><stop offset="0" stopColor="#fff0b0" /><stop offset=".2" stopColor="#eeb63a" /><stop offset=".5" stopColor="#b57a14" /><stop offset=".74" stopColor="#ffe084" /><stop offset="1" stopColor="#8a5a0c" /></linearGradient>
          <linearGradient id="ru" gradientUnits="userSpaceOnUse" x1="0" y1="-160" x2="0" y2="160"><stop offset="0" stopColor="#d0563a" /><stop offset=".5" stopColor="#7e2417" /><stop offset="1" stopColor="#4a130d" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#0a0d11" stopOpacity=".55" /><stop offset="1" stopColor="#0a0d11" stopOpacity="0" /></radialGradient>
          <clipPath id="up"><rect x={-600} y={-300} width={1200} height={300} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 46}, (_, i) => <path key={i} d={`M${(i * 173) % 1700} ${(i * 83) % H}h${160 + (i % 6) * 80}`} stroke={i % 2 ? '#fff' : '#000'} strokeWidth={1.6} opacity={0.07} />)}
        {[[230, 200], [1690, 200], [230, 880], [1690, 880]].map(([x, yy], i) => <g key={i} opacity={0.6}><circle cx={x} cy={yy} r={30} fill="#2b333b" /><circle cx={x - 3} cy={yy - 3} r={25} fill="#7a8794" /><path d={`M${x - 16} ${yy + 4}L${x + 12} ${yy - 10}`} stroke="#2b333b" strokeWidth={6} /></g>)}
        <g transform="translate(960 500) rotate(-9)">
          <ellipse cy={210} rx={1000} ry={90} fill="url(#sh)" />
          {[-2, -1, 1, 2].map((i) => i).map((i) => <g key={i} transform={`translate(${i * 640 + pull * i} ${y(i)})`}><Face g="st" hi="#ffffff" dk="#20262d" t={t} p={i * 0.21} /></g>)}
          <g transform={`rotate(${wave(t, 2, 0.1) * 1.4})`}>
            <Face g="ru" hi="#ff9d7d" dk="#2e0d08" t={t} p={0.4} />
            {RUST.map((r, i) => { const [x, yy] = onRing(r.a, r.o); return <circle key={i} cx={x} cy={yy} r={r.r} fill={i % 2 ? '#e0764a' : '#3b0f09'} opacity={0.6} />; })}
            <path d={ring} fill="none" stroke="#6b430a" strokeWidth={70} pathLength={100} strokeDasharray="13 3.4 8 5 17 4.2 6 7 11 3 14 8.4" /><path d={ring} fill="none" stroke="url(#gd)" strokeWidth={65} pathLength={100} strokeDasharray="13 3.4 8 5 17 4.2 6 7 11 3 14 8.4" />
            <path d="M-150 -134H150A134 134 0 0 1 256 -84" stroke="#fffbe0" strokeWidth={10} fill="none" pathLength={100} strokeDasharray="22 9 14 12 30 13" />
            {PEEL.map(([x, yy, s], i) => { const k = 0.6 + 0.4 * wave(t, 2 + (i % 2), i * 0.23); return <g key={i} transform={`translate(${x} ${yy}) rotate(${i * 41})`}><path d={`M${-s * 0.6} ${-s * 0.3}L${s * 0.3} ${-s * 0.5}L${s * 0.5} ${s * 0.3}L${-s * 0.2} ${s * 0.5}Z`} fill="#2e0d08" opacity={0.55} transform={`translate(${6 * k} ${9 * k})`} /><path d={`M${-s * 0.6} ${-s * 0.3}L${s * 0.3} ${-s * 0.5}L${s * 0.5} ${s * 0.3 - k * 16}Q${s * 0.1} ${s * 0.1 - k * 20} ${-s * 0.2} ${s * 0.5 - k * 10}Z`} fill={i % 2 ? '#ffe28c' : '#e2a62c'} stroke="#8a5a0c" strokeWidth={2.5} /></g>; })}
            <path d="M-20 92L-4 112L-16 126L6 150" stroke="#1a0503" strokeWidth={8} fill="none" />
          </g>
          {[-1.5, -0.5, 0.5, 1.5].map((i) => <g key={i} transform={`translate(${i * 640 + pull * i} ${y(i)})`}><Edge /></g>)}
          {/* bahagian depan supaya bersilang */}
          {[-2, -1, 1, 2].map((i) => <g key={i} transform={`translate(${i * 640 + pull * i} ${y(i)})`}><path d={i > 0 ? 'M-150 118A118 118 0 0 1 -268 0' : 'M150 -118A118 118 0 0 1 268 0'} fill="none" stroke="#20262d" strokeWidth={74} /><path d={i > 0 ? 'M-146 118A118 118 0 0 1 -268 -4' : 'M146 -118A118 118 0 0 1 268 4'} fill="none" stroke="url(#st)" strokeWidth={66} /></g>)}
          <g transform={`rotate(${wave(t, 2, 0.1) * 1.4})`}><path d="M150 -118A118 118 0 0 1 268 0" fill="none" stroke="#6b430a" strokeWidth={73} /><path d="M146 -118A118 118 0 0 1 268 4" fill="none" stroke="url(#gd)" strokeWidth={65} /><path d="M150 -134A134 134 0 0 1 256 -84" fill="none" stroke="#fffbe0" strokeWidth={10} strokeLinecap="round" /><path d="M-150 118A118 118 0 0 1 -268 0" fill="none" stroke="#6b430a" strokeWidth={73} /><path d="M-146 118A118 118 0 0 1 -268 -4" fill="none" stroke="url(#gd)" strokeWidth={65} /></g>
        </g>
        {FLK.map((f, i) => { const u = (t * f.k + f.p) % 1; return <path key={i} transform={`translate(${f.x + f.d * u} ${580 + u * u * 560}) rotate(${f.a + u * 720}) scale(${Math.min(1, u * 6)} ${Math.min(1, u * 6) * (0.4 + 0.6 * Math.abs(Math.cos(u * 14)))})`} d={`M${-f.s} ${-f.s * 0.5}L${f.s * 0.6} ${-f.s}L${f.s} ${f.s * 0.6}L${-f.s * 0.3} ${f.s}Z`} fill={i % 3 ? '#f0bb45' : '#ffe79a'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
