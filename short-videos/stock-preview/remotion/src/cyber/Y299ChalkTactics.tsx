import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kapur papan hitam: pelan taktik; anak panah merah menyerang, bulatan putih bergerak memintas dan menutup laluan ke gol. */
const R = mulberry32(299), ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const SM = Array.from({length: 34}, () => ({x: R() * W, y: R() * H, w: 200 + R() * 520, h: 26 + R() * 90, a: -24 + R() * 48, o: 0.012 + R() * 0.03}));
const DU = Array.from({length: 420}, () => ({x: R() * W, y: R() * H, r: 0.6 + R() * 1.7, o: 0.08 + R() * 0.3}));
// titik kapur: garis tebal + bintik gelap di atasnya memberi tekstur
const Ch: React.FC<{d: string; c?: string; w?: number; dash?: string; k?: number}> = ({d, c = '#f3f1ea', w = 9, dash, k = 1}) => k <= 0.002 ? null : <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} pathLength={dash ? undefined : 1} stroke={c} strokeWidth={w} opacity={0.88} strokeDasharray={dash ?? `${k} 2`} /><path d={d} pathLength={dash ? undefined : 1} stroke={c} strokeWidth={w * 1.7} opacity={0.13} strokeDasharray={dash ?? `${k} 2`} /></g>;
type D = {x0: number; y0: number; x1: number; y1: number}; const DEF: D[] = [{x0: 560, y0: 330, x1: 700, y1: 300}, {x0: 600, y0: 545, x1: 760, y1: 520}, {x0: 560, y0: 760, x1: 690, y1: 800}, {x0: 390, y0: 440, x1: 520, y1: 420}, {x0: 390, y0: 650, x1: 510, y1: 670}];
const ATT = [{x: 1120, y: 230, d: 'M1076 236C960 246 900 268 768 292', e: [768, 292, 172], s: 0.06}, {x: 1190, y: 540, d: 'M1144 540C1090 500 1040 580 980 540S880 500 832 520', e: [832, 520, 160], s: 0.13}, {x: 1110, y: 850, d: 'M1066 846C960 836 880 824 758 806', e: [758, 806, 190], s: 0.2}];

export const Y299ChalkTactics: React.FC = () => {
  const t = (useT() + 0.62) % 1, wipe = ss((t - 0.88) / 0.09), al = 1 - wipe;
  return (
    <AbsoluteFill style={{background: '#22302c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="b" cx="0.45" cy="0.45" r="0.8"><stop offset="0" stopColor="#33463f" /><stop offset="1" stopColor="#1a2622" /></radialGradient><radialGradient id="sm"><stop offset="0" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><linearGradient id="wd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b9834c" /><stop offset="1" stopColor="#7d5228" /></linearGradient><pattern id="gn" width="90" height="70" patternUnits="userSpaceOnUse">{Array.from({length: 46}, (_, i) => <circle key={i} cx={2 + ((i * 37.7) % 86)} cy={2 + ((i * 23.3) % 66)} r={0.7 + (i % 3) * 0.55} fill="#26352f" />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#b)" />{SM.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.w} ry={s.h} transform={`rotate(${s.a} ${s.x} ${s.y})`} fill="url(#sm)" opacity={s.o} />)}
        {/* padang */}
        <g opacity={0.8}><Ch d="M120 130C600 124 1100 134 1260 128M120 950C600 956 1000 946 1260 952M122 128C116 400 126 700 120 952" w={7} /><Ch d="M120 300C240 296 330 302 420 298C424 460 418 640 422 782C330 786 230 780 122 784" w={6} /><Ch d="M1260 330A220 220 0 0 0 1258 750" w={6} /><Ch d="M1260 128V950" w={5} dash="26 22" /></g>
        {/* gol data */}
        <g transform={`translate(212 540) scale(${1 + 0.02 * wave(t, 2)})`}>{[-1, 0, 1].map((i) => <Ch key={i} d={`M-58 ${i * 52 - 16}C-58 ${i * 52 - 38} 58 ${i * 52 - 38} 58 ${i * 52 - 16}S-58 ${i * 52 + 6} -58 ${i * 52 - 16}V${i * 52 + 16}C-58 ${i * 52 + 40} 58 ${i * 52 + 40} 58 ${i * 52 + 16}V${i * 52 - 16}`} w={7} />)}</g>
        {/* anak panah serangan */}
        <g opacity={al}>{ATT.map((a, i) => { const k = ss((t - a.s) / 0.16), h = ss((t - a.s - 0.15) / 0.03), bx = ss((t - a.s - 0.3) / 0.05), [ex, ey, r] = a.e as number[]; return <g key={i}><Ch d={a.d} c="#ff6f61" w={11} k={k} /><g transform={`translate(${ex} ${ey}) rotate(${r})`} opacity={h}><Ch d="M-34 -24L2 0L-32 26" c="#ff6f61" w={11} /></g>{bx > 0.01 ? <g transform={`translate(${ex + 6} ${ey})`}><Ch d="M-2 -46C-14 -20 -16 20 -4 48" w={13} k={bx} /></g> : null}</g>; })}</g>
        {ATT.map((a, i) => { const j = 2.4 * wave(t, 6, i * 0.3); return <g key={i} transform={`translate(${a.x} ${a.y + j})`}><Ch d="M-30 -30C-10 -8 12 12 32 31M31 -31C10 -8 -10 12 -31 30" c="#ff6f61" w={13} /></g>; })}
        {/* pertahanan */}
        {DEF.map((d, i) => { const k = ss((t - 0.28 - (i % 3) * 0.07) / 0.14) * al, x = d.x0 + (d.x1 - d.x0) * k, y = d.y0 + (d.y1 - d.y0) * k; return <g key={i}><g opacity={k * 0.7}><Ch d={`M${d.x0} ${d.y0}L${x - 46 * k} ${y}`} w={5} dash="4 17" /></g><g transform={`translate(${x} ${y})`}><Ch d="M2 -37C-52 -36 -50 38 2 37S50 -34 -6 -38" w={11} /><path d="M0 -17C8 -12 14 -11 18 -11C18 6 12 14 0 20C-12 14 -18 6 -18 -11C-14 -11 -8 -12 0 -17Z" fill="#f3f1ea" opacity={0.85} /></g></g>; })}
        {/* garisan pertahanan disambung */}
        <g opacity={al}><Ch d="M704 350C730 400 744 440 752 474M756 568C742 640 716 700 700 754" c="#8fe3c0" w={8} k={ss((t - 0.56) / 0.1)} /><g transform="translate(560 545)"><Ch d="M-40 4C-28 14 -18 26 -10 38C8 2 26 -22 50 -44" c="#8fe3c0" w={16} k={ss((t - 0.66) / 0.07)} /></g></g>
        <rect width={W} height={H} fill="url(#gn)" opacity={0.9} />
        {DU.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#f3f1ea" opacity={d.o * 0.6} />)}
        {/* pemadam menyapu */}
        {t > 0.85 ? (() => { const u = (t - 0.85) / 0.15, x = -260 + 2500 * u, y = 540 + 260 * Math.sin(u * 14); return <g><ellipse cx={x - 170} cy={y} rx={300} ry={150} fill="url(#sm)" opacity={0.14 * Math.sin(Math.PI * u)} /><g transform={`translate(${x} ${y}) rotate(${10 * Math.cos(u * 14)})`}><rect x={-66} y={-134} width={140} height={276} rx={14} fill="#0e1714" opacity={0.45} transform="translate(12 16)" /><rect x={-66} y={-134} width={132} height={268} rx={14} fill="#d9d2c0" /><rect x={-54} y={-122} width={108} height={244} rx={10} fill="#4b6fa8" /><rect x={-54} y={-122} width={30} height={244} rx={10} fill="#6c8fc6" /></g></g>; })() : null}
        {/* bingkai kayu dan kapur */}
        <path d={`M0 0H${W}V${H}H0ZM34 34V1012H${W - 34}V34Z`} fill="url(#wd)" fillRule="evenodd" /><path d={`M34 34H${W - 34}V44H34Z`} fill="#0e1714" opacity={0.5} /><rect y={1012} width={W} height={18} fill="#c99560" />{[[1430, '#f3f1ea', 92], [1545, '#ff6f61', 66], [1632, '#8fe3c0', 78]].map(([x, c, w], i) => <g key={i}><rect x={x as number} y={996} width={w as number} height={20} rx={8} fill={c as string} /><rect x={x as number} y={1009} width={w as number} height={7} rx={3} fill="#000" opacity={0.16} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
