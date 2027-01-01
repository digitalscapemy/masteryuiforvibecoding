import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** dinding pintu kecil berisi kejutan | pintu terbuka bergilir dedah ikon | kabinet | hadapan | grid ilustrasi | 12 warna mid-century | corak penuh */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const heart = (s: number) => `M0 ${s * 0.9}C${-s * 1.5} ${-s * 0.1} ${-s * 0.9} ${-s * 1.1} 0 ${-s * 0.4}C${s * 0.9} ${-s * 1.1} ${s * 1.5} ${-s * 0.1} 0 ${s * 0.9}Z`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Laluan nyalaan: tapak di (0,0), tinggi h. */
const flame = (t: number, ph: number, h: number, k = 1) => { const a = (wave(t, 7, ph) * 0.1 + wave(t, 11, ph * 1.7) * 0.07) * h * k, q = h * (1 + 0.06 * wave(t, 13, ph)); return `M0 0C${-h * 0.34} ${-h * 0.06} ${-h * 0.3 + a * 0.3} ${-q * 0.45} ${a} ${-q}C${h * 0.34 + a * 0.3} ${-q * 0.45} ${h * 0.32} ${-h * 0.06} 0 0Z`; };
const C = ['#e4572e', '#17bebb', '#ffc914', '#2e4057', '#76b041', '#f26b8a', '#8d6cab', '#f79d5c'];
const Ic: React.FC<{k: number; t: number}> = ({k, t}) => <g>{k === 0 && <><path d="M-50 10H50V54H-50Z" fill="#f26b8a" /><path d="M-36 -24H36V10H-36Z" fill="#fff" /><rect x={-5} y={-54} width={10} height={30} fill="#17bebb" /><path d={flame(t, 0, 24)} transform="translate(0 -54)" fill="#ffc914" /></>}{k === 1 && <><path d="M0 -58C40 -58 54 -28 52 -4C50 26 20 42 0 48C-20 42 -50 26 -52 -4C-54 -28 -40 -58 0 -58Z" fill="#e4572e" /><path d="M0 48Q14 60 0 78" stroke="#2e4057" strokeWidth={4} fill="none" /></>}{k === 2 && <path d={star(60, 26)} fill="#ffc914" transform={`rotate(${wave(t, 3) * 16})`} />}{k === 3 && <><circle cy={-10} r={36} fill="#8d6cab" /><path d="M0 -10A12 12 0 0 1 16 -18A22 22 0 0 1 -8 12" stroke="#fff" strokeWidth={6} fill="none" /><rect x={-4} y={26} width={8} height={42} fill="#2e4057" /></>}{k === 4 && <path d={heart(50)} fill="#f26b8a" transform={`scale(${1 + 0.08 * wave(t, 4)})`} />}{k === 5 && <><path d="M-34 -6H34L0 66Z" fill="#f79d5c" /><path d="M-22 18L10 46M0 -6L20 24" stroke="#c9743a" strokeWidth={4} /><circle cy={-24} r={34} fill="#17bebb" /><circle cx={4} cy={-56} r={9} fill="#e4572e" /></>}{k === 6 && <><circle r={50} fill="#76b041" /><path d="M-50 0A50 50 0 0 1 50 0Z" fill="#ffc914" /><path d="M-50 0H50" stroke="#fff" strokeWidth={9} /></>}{k === 7 && <><path d="M-46 52L0 -60L46 52Z" fill="#17bebb" /><path d="M-28 10H28M-38 34H38M-16 -20H16" stroke="#fff" strokeWidth={8} /><circle cy={-62} r={12} fill="#e4572e" /></>}</g>;

export const C0298SurpriseDoors: React.FC = () => {
  const t = useT();
const X = 8, Y = 5, cw = 232, ch = 212;
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#f3ead9" />
    {Array.from({length: X * Y}, (_, i) => { const x = 32 + (i % X) * cw, y = 14 + Math.floor(i / X) * ch, p = ((i * 13) % 40) / 40, u = md(t + p), o = hold(u, 0.1, 0.17, 0.36, 0.43), a = o * 115 * (Math.PI / 180), c = C[(i * 3 + Math.floor(i / X)) % 8], k = (i * 5 + Math.floor(i / X) * 2) % 8, w = cw - 26, h = ch - 26, cs = Math.cos(a), sn = Math.sin(a) * 26; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-6} y={-6} width={w + 12} height={h + 12} fill="#c9ab82" />{o > 0.01 && <><rect width={w} height={h} fill="#fffaf0" /><path d={`M0 0H${w}V16H16V${h}H0Z`} fill="#3a2a20" opacity={0.16} /><g transform={`translate(${w / 2 + 4} ${h / 2 + 2}) scale(${0.5 + o * 0.65})`}><Ic k={k} t={t} /></g></>}
      <path d={pl([[0, 0], [w * cs, -sn], [w * cs, h + sn], [0, h]])} fill={cs > 0 ? c : mix(c, '#3a2a20', 0.25)} />{cs > 0.12 && <g transform={`matrix(${cs} ${(-sn / w) * 0} 0 1 0 0)`}>{i % 4 === 0 && <circle cx={w / 2} cy={h / 2} r={54} fill="#fff" opacity={0.22} />}{i % 4 === 1 && <path d={`M${w / 2} 30L${w - 50} ${h / 2}L${w / 2} ${h - 30}L50 ${h / 2}Z`} fill="#fff" opacity={0.22} />}{i % 4 === 2 && [0, 1, 2].map((j) => <rect key={j} x={30 + j * 52} y={28} width={26} height={h - 56} fill="#fff" opacity={0.22} />)}{i % 4 === 3 && <path d={`M30 ${h - 30}A${w / 2 - 30} ${w / 2 - 30} 0 0 1 ${w - 30} ${h - 30}Z`} fill="#fff" opacity={0.22} />}<circle cx={w - 22} cy={h / 2} r={10} fill="#fff3d0" stroke="#3a2a20" strokeOpacity={0.3} strokeWidth={3} /></g>}</g>; })}
  </Svg></AbsoluteFill>;
};
