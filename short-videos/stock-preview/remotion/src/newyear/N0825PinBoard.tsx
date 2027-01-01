import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** papan gabus dengan kad gambar impian: kad berayun pada pin, benang bergetar. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const CK = rnd(91, 620, 5), CRD: [number, number, number, number, string, number][] = [[330, 260, -6, 300, '#2fa39a', 0], [780, 230, 4, 270, '#e8603f', 1], [1250, 270, -3, 310, '#f2c14e', 2], [1640, 330, 7, 250, '#7a5ab8', 3], [300, 720, 5, 280, '#3f7fc4', 4], [1180, 770, -5, 280, '#e85a86', 5], [1620, 780, -8, 300, '#4f9a5a', 6]];

export const N0825PinBoard: React.FC = () => {
  const t = useT();
const pic = (k: number): React.ReactNode => [
  <g key={0}><rect x={-110} y={-90} width={220} height={180} fill="#bfe6f2" /><path d="M-110 50L-40 -40L10 20L50 -20L110 50V90H-110Z" fill="#4f8fa8" /><path d="M-40 -40L-16 -10L-44 -4L-62 -14ZM50 -20L72 4L46 6L34 -2Z" fill="#fff" /><circle cx={66} cy={-56} r={17} fill="#ffd24a" /></g>,
  <g key={1}><rect x={-110} y={-90} width={220} height={180} fill="#ffe3c9" /><path d="M-70 40C-70 -20 -30 -50 0 -50S70 -20 70 40Z" fill="#e8603f" /><path d="M-90 40H90V58H-90Z" fill="#8a4a2c" />{[-34, 0, 34].map((x) => <path key={x} d={`M${x} -60q10 -12 0 -24`} stroke="#c9a38a" strokeWidth={6} fill="none" />)}</g>,
  <g key={2}><rect x={-110} y={-90} width={220} height={180} fill="#fff3c0" /><path d="M-60 60V-20L0 -66L60 -20V60Z" fill="#e8884a" /><path d="M-78 -12L0 -76L78 -12" stroke="#8a3f22" strokeWidth={13} fill="none" /><rect x={-15} y={10} width={30} height={50} fill="#5b2f1c" /><path d="M-110 60H110V90H-110Z" fill="#8fbf6a" /></g>,
  <g key={3}><rect x={-110} y={-90} width={220} height={180} fill="#e6dcf6" /><path d="M-64 50V-40C-30 -56 -14 -50 0 -36C14 -50 30 -56 64 -40V50C30 36 14 42 0 54C-14 42 -30 36 -64 50Z" fill="#fff" stroke="#7a5ab8" strokeWidth={6} /><path d="M0 -36V54" stroke="#7a5ab8" strokeWidth={5} /></g>,
  <g key={4}><rect x={-110} y={-90} width={220} height={180} fill="#cfe3f7" /><path d="M-66 30A26 26 0 1 0 -14 30A26 26 0 1 0 -66 30M14 30A26 26 0 1 0 66 30A26 26 0 1 0 14 30M-40 30L-16 -20H26L40 30M-16 -20L6 30L26 -20M-24 -36H-6M26 -20L20 -40H38" stroke="#1f4a86" strokeWidth={7} fill="none" /></g>,
  <g key={5}><rect x={-110} y={-90} width={220} height={180} fill="#ffe0ea" /><path d="M0 62C-50 20 -80 -14 -56 -44C-34 -66 -8 -50 0 -28C8 -50 34 -66 56 -44C80 -14 50 20 0 62Z" fill="#e85a86" /></g>,
  <g key={6}><rect x={-110} y={-90} width={220} height={180} fill="#dff2dc" /><path d="M0 70V-10" stroke="#6b4a2c" strokeWidth={13} /><circle cy={-30} r={44} fill="#4f9a5a" /><circle cx={-30} r={28} fill="#5fae68" /><circle cx={32} cy={-4} r={28} fill="#3f8a4c" /></g>][k];
  return (
    <AbsoluteFill style={{background: '#c99a63'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="l" s="#fff@0.3 #fff@0:0.5 #000@0.16" a={35} /></defs><rect {...R(W, H)} fill="#cb9c66" />{CK.map((s, i) => <ellipse key={i} cx={s[0] * W} cy={s[1] * H} rx={3 + s[2] * 15} ry={2 + s[3] * 8} fill={['#b5824c', '#dcb480', '#a8733f', '#e6c292'][i % 4]} opacity={0.65} transform={`rotate(${s[4] * 180} ${s[0] * W} ${s[1] * H})`} />)}<path d="M0 0H1920V1080H0ZM34 34V1046H1886V34Z" fillRule="evenodd" fill="#7a4f2a" /><path d="M34 34H1886V1046H34Z" fill="none" stroke="#4f3016" strokeWidth={8} opacity={0.6} />
{CRD.map(([x, y, r, w, , k], i) => { const a = r + 3.4 * wave(t, 2, i * 0.19) + 1.4 * wave(t, 3, i * 0.31); return <g key={i} transform={`translate(${x} ${y - 130}) rotate(${a})`}><rect x={-w / 2} y={-26} width={w} height={w * 1.06} fill="#3a2410" opacity={0.3} transform={`translate(${10 + a * 0.6} 16)`} /><rect x={-w / 2} y={-26} width={w} height={w * 1.06} fill="#fffdf6" /><g transform={`translate(0 ${w * 0.4}) scale(${w / 262})`}>{pic(k)}</g><path d={`M${-w * 0.32} ${w * 0.89}h${w * 0.4}`} stroke="#c9bfae" strokeWidth={8} strokeLinecap="round" /></g>; })}
<path d={'M' + CRD.slice(0, 4).map(([x, y], i) => i ? `Q${(CRD[i - 1][0] + x) / 2} ${(CRD[i - 1][1] + y) / 2 - 130 + 66 + 9 * wave(t, 2, i * 0.2)} ${x} ${y - 130}` : `${x} ${y - 130}`).join('')} stroke="#d2382c" strokeWidth={5} fill="none" /><path d={`M330 130Q${200 + 10 * wave(t, 2)} 380 300 590M1640 200Q${1780 + 10 * wave(t, 2, 0.3)} 440 1620 650M1180 640Q1400 ${740 + 10 * wave(t, 2, 0.5)} 1620 650`} stroke="#d2382c" strokeWidth={5} fill="none" />
{CRD.map(([x, y, , , c], i) => <g key={i} transform={`translate(${x} ${y - 130})`}><ellipse cx={13} cy={17} rx={17} ry={10} fill="#3a2410" opacity={0.4} /><circle r={18} fill={lit(c, -0.3)} cy={4} /><circle r={18} fill={c} /><circle cx={-5} cy={-6} r={6} fill="#fff" opacity={0.7} /></g>)}
<g transform={`translate(740 640) rotate(${2 * wave(t, 1)})`}><path d="M-170 -40H170V230L120 280H-170Z" fill="#3a2410" opacity={0.28} transform="translate(12 16)" /><path d="M-170 -40H170V230L120 280H-170Z" fill="#ffe27a" /><path d="M170 230L120 280L112 222Z" fill="#e0bc4a" /><circle cy={-26} r={17} fill="#d2382c" />{[0, 1, 2, 3].map((i) => { const on = env(t + 0.5, 0.06 + i * 0.1, 0.05, 0.86, 0.06); return <g key={i} transform={`translate(-120 ${40 + i * 56})`}><rect x={-17} y={-17} width={34} height={34} rx={7} fill="#fff8d6" stroke="#8a6a1c" strokeWidth={4} /><path d="M-10 0L-2 10L16 -16" stroke="#2f8a4f" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${on} 2`} opacity={on > 0.01 ? 1 : 0} /><path d={`M44 0h${[170, 130, 190, 110][i]}`} stroke="#8a6a1c" strokeWidth={9} strokeLinecap="round" opacity={0.7} /></g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
