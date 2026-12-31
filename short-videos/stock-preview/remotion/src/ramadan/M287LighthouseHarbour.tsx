import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumah api pelabuhan: dua sinar bertentangan berputar mengelilingi menara, menyapu kabus, dhow dan bandar berlapis siluet. */
const LX = 1390, LY = 268;
const rn = mulberry32(66);
const ST = Array.from({length: 120}, () => ({x: rn() * W, y: rn() * 480, s: 1 + rn() * 2.2, p: rn(), k: 1 + Math.floor(rn() * 3)}));
const TOWN = Array.from({length: 26}, (_, i) => ({x: i * 58 - 20, h: 40 + rn() * 90, w: 52 + rn() * 14, k: Math.floor(rn() * 4), p: rn()}));
const wv = (y: number, a: number, l: number, d: number, p: number, t: number) => { let s = `M0 ${H}V${y}`; for (let x = 0; x <= W; x += 24) s += `L${x} ${(y + a * Math.sin(TAU * (x / l + d * t + p)) + a * 0.4 * Math.sin(TAU * (x / (l * 0.4) - d * t))).toFixed(1)}`; return s + `V${H}Z`; };
const Dhow: React.FC<{x: number; y: number; s: number; t: number; p: number; c: string; f?: number}> = ({x, y, s, t, p, c, f = 1}) => <g transform={`translate(${x} ${y + wave(t, 2, p) * 6 * s}) rotate(${wave(t, 2, p + 0.2) * 2.4}) scale(${s * f} ${s})`}><path d="M-170 -50C-100 0 120 0 240 -96C220 -20 180 40 130 56H-90C-130 30 -160 -10 -170 -50Z" fill={c} /><path d="M-20 -20L40 -400M150 -40L172 -230" stroke={c} strokeWidth={10} /><path d={`M-140 -80C-30 -170 40 -290 86 -430C120 -290 116 -160 ${78 + wave(t, 2, p) * 8} -64C10 -90 -70 -96 -140 -80Z`} fill={c} opacity={0.9} /><circle cx={214} cy={-112} r={7} fill="#ffe08a" /></g>;

export const M287LighthouseHarbour: React.FC = () => {
  const t = useT();
  const beams = [0, 0.5].map((o) => { const a = TAU * (t + o + 0.1); return {c: Math.cos(a), s: Math.sin(a)}; });
  const facing = Math.max(...beams.map((b) => Math.max(0, b.s) ** 8));
  const Beam = ({b}: {b: {c: number; s: number}}) => { const L = 3400 * b.c, dy = 240 * b.s, w = 180 + 160 * Math.abs(b.s) + 120 * Math.abs(b.c), o = 0.75 - 0.2 * Math.max(0, -b.s); const nx = 0; return <g opacity={o * Math.min(1, Math.abs(b.c) * 2.4)}><path d={`M${LX + nx} ${LY - 11}L${LX + L} ${LY + dy - w}L${LX + L} ${LY + dy + w}L${LX} ${LY + 11}Z`} fill="url(#bm)" /><path d={`M${LX} ${LY - 5}L${LX + L} ${LY + dy - w * 0.42}L${LX + L} ${LY + dy + w * 0.42}L${LX} ${LY + 5}Z`} fill="url(#bm)" /></g>; };
  const lit = (x: number) => Math.max(...beams.map((b) => { const want = (x - LX) / 1300; return Math.exp(-(((b.c - want * 0.9) / 0.35) ** 2)) * (b.s > -0.3 ? 1 : 0.35); }));
  return (
    <AbsoluteFill style={{background: '#0a3346'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#072334" /><stop offset="0.6" stopColor="#0f4c5e" /><stop offset="1" stopColor="#3b8a8a" /></linearGradient>
          <radialGradient id="bm" gradientUnits="userSpaceOnUse" cx={LX} cy={LY} r={1500}><stop offset="0" stopColor="#fff6c8" stopOpacity="0.85" /><stop offset="0.3" stopColor="#ffe58f" stopOpacity="0.4" /><stop offset="1" stopColor="#ffe58f" stopOpacity="0" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.2" stopColor="#ffe88f" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd65a" stopOpacity="0" /></radialGradient>
          <linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8d8cf" stopOpacity="0" /><stop offset="0.5" stopColor="#a8d8cf" stopOpacity="0.4" /><stop offset="1" stopColor="#a8d8cf" stopOpacity="0" /></linearGradient>
          <linearGradient id="tw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f3e6c8" /><stop offset="0.5" stopColor="#c9b894" /><stop offset="1" stopColor="#5f6b66" /></linearGradient>
        </defs>
        <rect width={W} height={760} fill="url(#sk)" />{ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#e6fff6" opacity={0.5 + 0.35 * wave(t, s.k, s.p)} />)}
        <path d="M0 690C160 600 300 640 460 590C640 540 760 640 940 620C1100 600 1200 560 1400 600C1600 640 1760 580 1920 620V780H0Z" fill="#1f6470" /><rect y={560} width={W} height={200} fill="url(#ms)" />
        {beams.filter((b) => b.s < 0).map((b, i) => <Beam key={i} b={b} />)}
        {/* bandar jauh */}
        {TOWN.map((h, i) => { const l = lit(h.x); return <g key={i} transform={`translate(${h.x} 740)`}><path d={h.k === 1 ? `M0 0V${-h.h}C0 ${-h.h - 30} ${h.w * 0.42} ${-h.h - 34} ${h.w / 2} ${-h.h - 58}C${h.w * 0.58} ${-h.h - 34} ${h.w} ${-h.h - 30} ${h.w} ${-h.h}V0Z` : h.k === 2 ? `M${h.w * 0.34} 0V${-h.h - 90}L${h.w / 2} ${-h.h - 122}L${h.w * 0.66} ${-h.h - 90}V0Z` : `M0 0V${-h.h}H${h.w}V0Z`} fill={`rgb(${14 + 150 * l},${70 + 110 * l},${84 + 50 * l})`} />{h.k !== 2 && [0.28, 0.7].map((u) => <rect key={u} x={h.w * u - 4} y={-h.h + 18} width={8} height={13} fill="#ffd873" opacity={0.7 + 0.3 * wave(t, 2, h.p + u)} />)}</g>; })}
        <path d={wv(738, 3, 480, 1, 0, t)} fill="#17606c" />
        <Dhow x={330} y={770} s={0.62} t={t} p={0.1} c="#0f4654" /><Dhow x={860} y={764} s={0.42} t={t} p={0.5} c="#1a5866" f={-1} />
        {/* kilau di air ikut sinar */}
        <path d={wv(790, 7, 640, -1, 0.2, t)} fill="#0f4a58" />{Array.from({length: 40}, (_, i) => { const x = (i * 271) % 1920, y = 776 + (i % 10) * 24, l = lit(x); return <path key={i} d={`M${x + wave(t, 2, i * 0.13) * 16} ${y}h${34 + (i % 4) * 22}`} stroke="#ffe9a0" strokeWidth={4} strokeLinecap="round" opacity={0.08 + 0.75 * l} />; })}
        {/* batu pemecah ombak dan rumah api */}
        <path d="M1040 900C1100 850 1180 840 1240 800C1300 770 1480 770 1560 806C1640 836 1760 830 1920 850V1080H980Z" fill="#0a2f3b" /><path d="M1240 800C1300 770 1480 770 1560 806C1500 800 1330 796 1240 800Z" fill="#2f7078" />
        {[[1090, 880, 60], [1190, 850, 50], [1620, 840, 66], [1760, 852, 54], [1870, 862, 60]].map(([x, y, r], i) => <path key={i} d={`M${x - r} ${y + 22}L${x - r * 0.5} ${y - r * 0.4}L${x + r * 0.4} ${y - r * 0.5}L${x + r} ${y + 22}Z`} fill={i % 2 ? '#123f4c' : '#0e3845'} />)}
        <path d={`M${LX - 88} 800L${LX - 54} 380H${LX + 54}L${LX + 88} 800Z`} fill="url(#tw)" />{[0, 1, 2].map((i) => { const y = 470 + i * 116, w = 60 + i * 10; return <path key={i} d={`M${LX - w - 1} ${y}H${LX + w + 1}L${LX + w + 5} ${y + 46}H${LX - w - 5}Z`} fill="#c94f38" />; })}<path d={`M${LX + 10} 380H${LX + 54}L${LX + 88} 800H${LX + 20}Z`} fill="#0a2f3b" opacity={0.35} />
        {[440, 556, 672].map((y) => <path key={y} d={`M${LX - 9} ${y}v-20a9 11 0 0 1 18 0v20Z`} fill="#ffd873" />)}<path d={`M${LX - 20} 800V752C${LX - 20} 730 ${LX - 5} 728 ${LX} 714C${LX + 5} 728 ${LX + 20} 730 ${LX + 20} 752V800Z`} fill="#123f4c" />
        <path d={`M${LX - 78} 380H${LX + 78}L${LX + 60} 352H${LX - 60}Z`} fill="#d9caa6" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${LX - 72 + i * 18} 352V318`} stroke="#123f4c" strokeWidth={4} />)}<path d={`M${LX - 76} 318H${LX + 76}`} stroke="#123f4c" strokeWidth={6} />
        <rect x={LX - 40} y={218} width={80} height={134} fill="#fff0b0" /><path d={`M${LX - 40} 352V218M${LX - 14} 352V218M${LX + 14} 352V218M${LX + 40} 352V218`} stroke="#123f4c" strokeWidth={5} />
        <path d={`M${LX - 54} 218H${LX + 54}C${LX + 52} 172 ${LX + 16} 160 ${LX} 122C${LX - 16} 160 ${LX - 52} 172 ${LX - 54} 218Z`} fill="#c94f38" /><path d={`M${LX} 122V98`} stroke="#ffd873" strokeWidth={5} /><path d={`M${LX + 7} 58A19 19 0 1 0 ${LX + 7} 92A15 15 0 1 1 ${LX + 7} 58Z`} fill="#ffd873" />
        <circle cx={LX} cy={LY} r={120 + 260 * facing} fill="url(#gl)" opacity={0.65 + 0.35 * facing} />
        {beams.filter((b) => b.s >= 0).map((b, i) => <Beam key={i} b={b} />)}
        {/* latar depan: dhow besar dan jeti */}
        <path d={wv(912, 12, 960, 1, 0.4, t)} fill="#08303d" /><Dhow x={250} y={960} s={1.05} t={t} p={0.7} c="#041d27" /><path d={wv(1000, 14, 960, -1, 0.1, t)} fill="#041f2a" />
        {[620, 720, 820, 920].map((x, i) => <g key={x}><rect x={x} y={968 + i * 2} width={16} height={120} fill="#020f16" /><rect x={x - 5} y={962 + i * 2} width={26} height={10} fill="#0d4150" /></g>)}<path d="M560 1000H980V1018H560Z" fill="#020f16" />
      </svg>
    </AbsoluteFill>
  );
};
