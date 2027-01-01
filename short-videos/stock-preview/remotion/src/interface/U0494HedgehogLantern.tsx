// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const NL = 2400, TRS = A(3, (l) => A(8, (i) => { const r = mulberry32(l * 40 + i + 7); return [(i + 0.15 + r() * 0.7) / 8 * NL, 40 + r() * 50 + l * 26, r()]; }));
const PL = A(16, (i) => { const r = mulberry32(i + 300); return [(i + r() * 0.8) / 16 * NL, Math.floor(r() * 3), 0.7 + r() * 0.7]; });

/** landak membawa tanglung dalam gelap | landak berjalan, bulatan cahaya ikut | hutan malam | sisi | storybook | hijau tua, kuning | atas */
export const U0494HedgehogLantern: React.FC = () => {
  const t = useT();
  const C = ['#1c3b35', '#142d29', '#0b1c1a'], wrap = (x, sp) => ((x - t * NL * sp + 300) % NL + NL) % NL - 300, X = 860, st = t * 20, bob = 5 * Math.abs(Math.sin(Math.PI * st)), sw = 7 * wave(t, 5), LX = 1085, LY = 690, lg = (x, y, r) => Math.exp(-Math.pow(Math.hypot(x - LX, (y - LY) * 1.2) / r, 2));
  const leg = (x, p, c) => <path d={`M${x} ${-14}L${x + 20 * Math.sin(TAU * (st / 2 + p))} ${26 - 9 * Math.max(0, Math.cos(TAU * (st / 2 + p)))}`} stroke={c} strokeWidth={19} strokeLinecap="round" />;
  return (
    <AbsoluteFill style={{background: '#0d1f1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#12302d,#1b423b,#0f2623" /><RG id="lt" c="#ffe08acc,#ffc85a66,#ffb84022,#ffb84000" /><RG id="mn" c="#eaf4e2,#cfe2d0" /><RG id="sp" cx="0.6" cy="0.4" r="0.7" c="#8a6a4a,#5c4330,#3b2a1e" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={330} cy={210} r={78} fill="url(#mn)" opacity={0.8} />
        {[0, 1, 2].map((l) => <g key={l}>{TRS[l].map(([x, w, r], i) => { const px = wrap(x, [1, 1, 2][l] === 1 ? 1 : 1) + (l - 1) * 0; return <g key={i} fill={col(C[l], '#8a7a3a', 0.5 * lg(px, 640, 420))}><path d={`M${px - w / 2} -10L${px - w * 0.62} ${820 + l * 20}H${px + w * 0.62}L${px + w / 2} -10Z`} /><path d={`M${px} ${150 + r * 120}Q${px + 110} ${90 + r * 120} ${px + 190} ${10 + r * 120}L${px + 200} ${24 + r * 120}Q${px + 120} ${130 + r * 120} ${px} ${190 + r * 120}ZM${px} ${260 + r * 90}Q${px - 90} ${210 + r * 90} ${px - 150} ${120 + r * 90}L${px - 164} ${130 + r * 90}Q${px - 100} ${250 + r * 90} ${px} ${300 + r * 90}Z`} /></g>; })}</g>)}
        <path d={'M-20 1090V' + A(41, (i) => `${i ? `L${i * 50 - 20} ` : ''}${(838 + 12 * Math.sin(TAU * ((i * 50 + t * NL) / 800))).toFixed(1)}`).join('') + 'V1090Z'} fill="#16322c" /><ellipse cx={LX} cy={868} rx={470} ry={92} fill="url(#lt)" opacity={0.75} />
        {PL.map(([x, k, s], i) => { const px = wrap(x, 1), g = lg(px, 800, 330), y = 862 + (i % 3) * 30; return <g key={i} transform={`translate(${px} ${y}) scale(${s})`}>{k === 0 ? <><path d="M-10 0Q-6 -40 -8 -60H8Q6 -40 10 0Z" fill={col('#4a5a50', '#fff0cf', g)} /><path d="M-44 -54Q-40 -104 0 -106Q40 -104 44 -54Z" fill={col('#4a2a28', '#e8573a', g)} /><circle cx={-16} cy={-80} r={7} fill={col('#5a6a60', '#fff3dc', g)} /><circle cx={14} cy={-74} r={6} fill={col('#5a6a60', '#fff3dc', g)} /></> : A(5, (j) => <path key={j} d={`M${j * 9 - 18} 0Q${j * 14 - 28} -40 ${j * 20 - 40 + 5 * wave(t, 2, i / 5)} ${-66 - (j % 2) * 24}`} stroke={col('#24503f', '#9ec95a', g)} strokeWidth={k === 1 ? 7 : 5} fill="none" strokeLinecap="round" />)}</g>; })}
        <circle cx={LX} cy={LY} r={430} fill="url(#lt)" opacity={0.9 + 0.1 * wave(t, 6)} />
        <g transform={`translate(${X} ${836 - bob})`}>{leg(-70, 0, '#4a3526')}{leg(60, 0.5, '#4a3526')}{A(3, (k) => A(15, (i) => { const a = Math.PI * (1.02 + i * 0.056) + k * 0.03, r = 128 - k * 26; return <path key={`${k}${i}`} d={`M${-20 + r * 1.06 * Math.cos(a) - 9 * Math.sin(a)} ${-40 + r * Math.sin(a) + 9 * Math.cos(a)}L${-26 + (r + 42) * 1.06 * Math.cos(a - 0.06)} ${-40 + (r + 40) * Math.sin(a - 0.06)}L${-20 + r * 1.06 * Math.cos(a) + 9 * Math.sin(a)} ${-40 + r * Math.sin(a) - 9 * Math.cos(a)}Z`} fill={['#5c4330', '#7a5a3e', '#97724f'][k]} />; }))}<path d="M-156 -36Q-150 -160 -16 -164Q110 -160 116 -40Q112 2 60 4H-110Q-150 2 -156 -36Z" fill="url(#sp)" />{A(20, (i) => <path key={i} d={`M${-118 + (i % 7) * 30} ${-110 + Math.floor(i / 7) * 34}l-14 -22`} stroke="#b08a62" strokeWidth={6} strokeLinecap="round" />)}<path d="M60 -96Q120 -112 152 -62Q186 -44 196 -30Q190 -12 150 -12Q100 6 62 -6Z" fill="#f0cf9d" /><circle cx={84} cy={-98} r={21} fill="#d9ad76" /><circle cx={84} cy={-98} r={11} fill="#b98656" /><circle cx={130} cy={-60} r={9} fill="#20150d" /><circle cx={133} cy={-63} r={3} fill="#fff" /><circle cx={197} cy={-30} r={13} fill="#20150d" /><circle cx={118} cy={-34} r={13} fill="#e8987a" opacity={0.7} />{leg(-44, 0.5, '#d9ad76')}{leg(84, 0, '#d9ad76')}
          <path d="M96 -30Q150 -60 176 -150" stroke="#d9ad76" strokeWidth={17} strokeLinecap="round" fill="none" /><path d="M160 -40L218 -214" stroke="#6b4a2a" strokeWidth={10} strokeLinecap="round" /><g transform={`translate(218 -214) rotate(${sw})`}><path d="M0 0V34" stroke="#caa35a" strokeWidth={5} /><path d="M-26 34H26L34 52H-34Z" fill="#8a6428" /><path d="M-30 52H30V112H-30Z" fill="#fff0b0" /><path d="M0 62Q17 86 0 106Q-17 86 0 62Z" fill="#ff9d2e" transform={`translate(0 ${2 * wave(t, 8)})`} /><path d="M-30 52V112M30 52V112M0 52V58" stroke="#8a6428" strokeWidth={7} /><path d="M-36 112H36V126H-36Z" fill="#8a6428" /></g></g>
        {A(14, (i) => { const r = mulberry32(i + 90); return <circle key={i} cx={r() * W + 50 * wave(t, 1, r())} cy={330 + r() * 420 + 34 * wave(t, 2, r())} r={5} fill="#e9ff9a" opacity={Math.max(0, 0.15 + 0.8 * wave(t, 2 + (i % 2), r()))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
