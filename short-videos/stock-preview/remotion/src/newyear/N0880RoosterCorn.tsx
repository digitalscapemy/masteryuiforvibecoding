import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** ayam jantan memilih timbunan jagung Belarus: ayam mematuk, bulu ekor beralun. */
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };

export const N0880RoosterCorn: React.FC = () => {
  const t = useT();
const u = md(t * 2), pk = pulse(u, 0.2, 0.05) + pulse(u, 0.36, 0.05) + pulse(u, 0.52, 0.05), hd = 74 * ss(0.05, 0.16, u) * (1 - ss(0.62, 0.8, u)) + 15 * pk, K = '#1b1a1f', RD = '#d32f2a';
const pile = (x: number, s: number, on: number) => <g transform={`translate(${x} 952) scale(${s})`}><path d="M-120 6C-100 -50 -50 -84 0 -86C50 -84 100 -50 120 6Z" fill="#f2b632" stroke={K} strokeWidth={7} />{rep(26, (i) => { const r = Math.floor(Math.sqrt(i)), px = (i - r * r - r) * 22, py = -70 + r * 17; return <path key={i} d="M0 -11C9 -6 9 8 0 12C-9 8 -9 -6 0 -11Z" transform={`translate(${px} ${py}) rotate(${i * 50})`} fill={i % 3 ? '#ffd55a' : '#e0922a'} stroke={K} strokeWidth={2.5} />; })}{on > 0 && rep(7, (i) => { const k = md(t * 6 + i / 7); return <ellipse key={i} cx={(i - 3) * 40 * k} cy={-80 - Math.sin(Math.PI * k) * (60 + (i % 3) * 30)} rx={8} ry={11} fill="#ffd55a" stroke={K} strokeWidth={2.5} opacity={on * (k < 0.9 ? 1 : 0)} />; })}</g>;
const orn = (x: number, y: number, s: number) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`} fill={RD}>{[0, 90, 180, 270].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M0 -12L16 -36L0 -60L-16 -36Z" /><path d="M0 -66L10 -80L0 -94L-10 -80Z" /></g>)}<path d="M0 -10L10 0L0 10L-10 0Z" /></g>;
  return (
    <AbsoluteFill style={{background: '#f5efe2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#f5efe2" />{rep(14, (i) => <g key={i}>{orn(i * 148, 70, 0.62)}</g>)}<path d="M0 138H1920M0 2H1920" stroke="#d32f2a" strokeWidth={9} /><path d={rep(49, (i) => `M${i * 40} 152L${i * 40 + 20} 172L${i * 40 + 40} 152`).join('')} stroke={K} strokeWidth={6} fill="none" />
<path d="M0 940C400 900 900 960 1400 930S1800 920 1920 940V1080H0Z" fill="#dfe6e6" /><path d="M0 940C400 900 900 960 1400 930S1800 920 1920 940" stroke={K} strokeWidth={7} fill="none" />
<g transform="translate(1660 930)"><path d="M-170 0V-250H170V0Z" fill="#d9a05a" stroke={K} strokeWidth={8} />{rep(5, (i) => <path key={i} d={`M-170 ${-50 - i * 50}H170`} stroke={K} strokeWidth={5} />)}<path d="M-220 -240L0 -430L220 -240Z" fill={RD} stroke={K} strokeWidth={8} /><path d="M-220 -240L0 -430L220 -240L190 -240L0 -400L-190 -240Z" fill="#fff" stroke={K} strokeWidth={5} /><rect x={-54} y={-190} width={108} height={104} fill="#ffe08a" stroke={K} strokeWidth={8} /><path d="M0 -190V-86M-54 -138H54" stroke={K} strokeWidth={6} /><path d="M-100 -190H-58V-86H-100ZM58 -190H100V-86H58Z" fill="#fff" stroke={RD} strokeWidth={6} /></g>
{[90, 320].map((x, i) => <g key={i} transform={`translate(${x} 944)`}><path d="M0 0V-240" stroke={K} strokeWidth={11} /><path d="M0 -60L-60 -130M0 -60L60 -130M0 -120L-54 -190M0 -120L54 -190M0 -180L-30 -236M0 -180L30 -236" stroke={K} strokeWidth={8} /><path d="M-74 -128q16 -18 34 -6M40 -134q18 -12 34 6M-66 -190q14 -16 30 -6" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>)}
{pile(930, 1, pk > 0.3 ? 1 : 0)}{pile(1230, 0.82, 0)}{pile(1440, 0.66, 0)}
<g transform="translate(640 700)" stroke={K} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round"><g stroke="none"><Sh x={0} y={244} rx={220} ry={22} o={0.35} /></g>
<path d="M-30 130L-44 236M-44 236l-36 10M-44 236l34 12M-44 236l-4 14M50 130L64 236M64 236l-34 12M64 236l38 10M64 236l6 14" stroke="#e08a1f" strokeWidth={15} fill="none" />
{rep(6, (i) => { const s = 7 * wave(t, 2, i * 0.08); return <path key={i} d={`M-120 30C${-220 - i * 16} ${-30 - i * 44} ${-300 + i * 26} ${-190 - i * 26 + s} ${-250 + i * 50 + s} ${-300 + i * 8 + s}C${-210 + i * 34} ${-210 - i * 8} ${-170 + i * 10} ${-90 - i * 10} -70 -20Z`} fill={[K, RD, K, '#f2b632', K, RD][i]} stroke="#f5efe2" strokeWidth={4} />; })}
<path d="M-150 20C-150 120 -60 166 30 156C130 146 176 60 150 -30C100 -60 20 -40 -40 -50C-110 -60 -150 -40 -150 20Z" fill={RD} /><path d="M-84 20C-60 90 30 100 84 40C60 10 -20 -20 -84 20Z" fill={K} />{[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 36} ${24 + i * 4}q16 30 40 ${30 - i * 6}`} stroke="#f2b632" strokeWidth={7} fill="none" />)}{rep(5, (i) => <circle key={i} cx={-100 + i * 44} cy={124 + Math.sin(i * 1.2) * 8} r={6} fill="#f5efe2" stroke="none" />)}
<g transform={`rotate(${hd} 90 -20)`}><path d="M40 -10C60 -90 90 -130 110 -190C130 -230 190 -226 196 -176C200 -120 190 -60 156 10C120 30 70 20 40 -10Z" fill="#f2b632" />{rep(6, (i) => <path key={i} d={`M${66 + i * 12} ${-20 - i * 20}l20 14l16 -12`} stroke={RD} strokeWidth={6} fill="none" />)}<path d="M104 -206C84 -250 104 -270 124 -250C124 -290 154 -296 160 -258C180 -290 206 -270 194 -226C170 -220 130 -214 104 -206Z" fill={RD} /><path d="M194 -192L250 -176L196 -156Z" fill="#e08a1f" /><path d="M180 -152C196 -140 200 -110 184 -98C168 -110 166 -136 180 -152Z" fill={RD} /><circle cx={160} cy={-186} r={12} fill="#fff" strokeWidth={5} /><circle cx={163} cy={-185} r={4} fill={K} strokeWidth={3} /></g></g>
{rnd(4, 80, 4).map((s, i) => { const q = md(s[1] + t * (1 + Math.floor(s[2] * 2))); return <circle key={i} cx={s[0] * W + 24 * wave(t, 1, s[3])} cy={180 + q * 900} r={4 + s[2] * 5} fill="#fff" stroke="#9fb0b4" strokeWidth={2} opacity={Math.min(1, q * 10)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
