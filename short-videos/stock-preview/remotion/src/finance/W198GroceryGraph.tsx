import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Neon grid synth: garis graf menaik bernod ikon barang dapur; denyut berlari, lantai grid bergerak ke arah penonton. */
const N = [[170, 690], [430, 600], [690, 640], [950, 470], [1210, 510], [1470, 310], [1740, 150]], C = ['#ff3f9a', '#ffd23f', '#3fe0ff', '#ff7a3f', '#b06bff', '#3fff9a', '#ff3f5f'];
const IC = ['M-34 22C-44 -2 -34 -26 -12 -27H12C34 -26 44 -2 34 22ZM-14 -22l9 18M4 -22l9 18', 'M0 -34C18 -34 27 -8 27 8S14 30 0 30S-27 24 -27 8S-18 -34 0 -34Z', 'M-18 32V-14L-9 -30V-40H9V-30L18 -14V32ZM-18 4H18', 'M0 -36C16 -14 24 -2 24 10A24 24 0 0 1 -24 10C-24 -2 -16 -14 0 -36Z', 'M-28 -8C-28 -24 -10 -24 0 -16C10 -24 28 -24 28 -8C28 14 10 30 0 30S-28 14 -28 -8ZM0 -16C0 -28 6 -36 14 -38', 'M7 -38L-22 6H-3L-8 36L22 -8H4Z', 'M-40 -26H-28L-18 14H24L34 -14H-24M-12 30a5 5 0 1 0 .1 0M18 30a5 5 0 1 0 .1 0'];
const Tube: React.FC<{d: string; c: string; w?: number; k?: number}> = ({d, c, w = 7, k = 1}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={w * 4.4} opacity={0.1 * k} /><path d={d} stroke={c} strokeWidth={w * 2.4} opacity={0.24 * k} /><path d={d} stroke={c} strokeWidth={w} opacity={0.35 + 0.65 * k} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} opacity={0.2 + 0.75 * k} /></g>;

export const W198GroceryGraph: React.FC = () => {
  const t = useT(), HZ = 770, PL = 'M' + N.map((p) => p.join(' ')).join('L'), seg = N.slice(1).map((p, i) => Math.hypot(p[0] - N[i][0], p[1] - N[i][1])), tot = seg.reduce((a, b) => a + b, 0), cum = N.map((_, i) => seg.slice(0, i).reduce((a, b) => a + b, 0) / tot);
  const hit = (i: number) => { let m = 0; for (const o of [0, 1 / 2]) { const u = (t * 2 + o) % 1, d = ((u - cum[i] + 1.5) % 1) - 0.5; if (d < 0.35) m = Math.max(m, d < 0 ? Math.exp(-((d / 0.02) ** 2)) : Math.exp(-d * 13)); } return m; };
  return (
    <AbsoluteFill style={{background: '#07091a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#080a20" /><stop offset=".68" stopColor="#1c1140" /><stop offset=".715" stopColor="#4a1a5e" /><stop offset=".72" stopColor="#0a0a1e" /><stop offset="1" stopColor="#0d0b26" /></linearGradient><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3fff9a" stopOpacity=".34" /><stop offset="1" stopColor="#3fff9a" stopOpacity="0" /></linearGradient><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0a1e" stopOpacity="1" /><stop offset=".3" stopColor="#0a0a1e" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 70}, (_, i) => <circle key={i} cx={(i * 379) % W} cy={(i * 173) % 640} r={1 + (i % 3) * 0.8} fill="#cfd6ff" opacity={0.3 + 0.35 * wave(t, 2 + (i % 2), i * 0.13)} />)}
        {/* lantai perspektif */}
        <g stroke="#ff3fb4" fill="none">{Array.from({length: 33}, (_, i) => { const x = (i - 16) * 60; return <path key={i} d={`M${960 + x} ${HZ}L${960 + x * 7.4} 1090`} strokeWidth={3} opacity={0.5} />; })}{Array.from({length: 13}, (_, i) => { const z = (i + ((t * 10) % 1)) / 13, y = HZ + z ** 2.4 * 320; return <path key={i} d={`M0 ${y}H${W}`} strokeWidth={1.5 + z * 4} opacity={0.2 + z * 0.55} />; })}</g><rect y={HZ} width={W} height={310} fill="url(#fd)" /><path d={`M0 ${HZ}H${W}`} stroke="#ff8fd0" strokeWidth={5} /><path d={`M0 ${HZ}H${W}`} stroke="#ff3fb4" strokeWidth={24} opacity={0.22} />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M90 ${HZ - 90 - i * 96}H1830`} stroke="#4f5fd0" strokeWidth={2.5} strokeDasharray="5 17" opacity={0.6} strokeLinecap="round" />)}
        <path d={`${PL}V${HZ}H170Z`} fill="url(#ar)" />{N.map((p, i) => <path key={i} d={`M${p[0]} ${p[1] + 74}V${HZ}`} stroke={C[i]} strokeWidth={4} strokeDasharray="13 13" strokeDashoffset={t * 26 * 6} opacity={0.35 + 0.65 * hit(i)} />)}
        <Tube d={PL} c="#3fff9a" w={12} k={0.92} /><Tube d="M1790 70L1836 74L1832 120" c="#3fff9a" w={12} /><Tube d="M1740 150L1834 76" c="#3fff9a" w={12} />
        {[0, 0.5].map((o) => <path key={o} d={PL} stroke="#fff" strokeWidth={11} fill="none" pathLength={1000} strokeDasharray="56 2000" strokeDashoffset={-(((t * 2 + o) % 1) * 1056 - 56)} strokeLinecap="round" strokeLinejoin="round" />)}
        {N.map((p, i) => { const h = hit(i), s = 1.12 + h * 0.2; return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${s})`}><circle r={66} fill="#0a0c22" /><circle r={64 + h * 30} fill="none" stroke={C[i]} strokeWidth={5} opacity={h * 0.6} /><Tube d="M0 -60A60 60 0 1 1 -.1 -60" c={C[i]} w={7} k={0.6 + 0.4 * h} /><Tube d={IC[i]} c={C[i]} w={6} k={0.7 + 0.3 * h} /></g>; })}
        {/* pantulan samar */}
        <g transform={`translate(0 ${HZ * 1.42}) scale(1 -.42)`} opacity={0.17}><path d={PL} stroke="#3fff9a" strokeWidth={16} fill="none" strokeLinejoin="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
