// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const SQN = ['r', 'r', 'd', 'r', 'd', 'l', 'l', 'l', 'u', 'u'], DV = {r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1]};

/** papan kekunci kosong menggerakkan fokus | kekunci tertekan, petak bergerak atas skrin | meja | tiga suku | render licin | krim, jingga | atas */
export const U0483ArrowKeycaps: React.FC = () => {
  const t = useT();
  const q = t * SQN.length, n = Math.min(SQN.length - 1, Math.floor(q + 1e-6)), f = q - n; let gx = 0, gy = 0; for (let i = 0; i < n; i++) { gx += DV[SQN[i]][0]; gy += DV[SQN[i]][1]; } const e = ss(0.3, 0.62, f); gx += DV[SQN[n]][0] * e; gy += DV[SQN[n]][1] * e;
  const pr = (k) => SQN[n] === k ? hump(f, 0.12, 0.3, 0.55, 0.75) : 0;
  const key = (k, x, y, r, acc) => { const d = 26 * pr(k), s = 150; return <g key={k} transform={`translate(${x} ${y})`}><rect x={-s / 2 - 8} y={-s / 2 + 22} width={s + 16} height={s + 4} rx={30} fill="#3b2c1a" opacity={0.35} /><path d={`M${-s / 2} ${-s / 2 + 26}Q${-s / 2} ${-s / 2 + 10} ${-s / 2 + 16} ${-s / 2 + d * 0.4}H${s / 2 - 16}Q${s / 2} ${-s / 2 + 10} ${s / 2} ${-s / 2 + 26}V${s / 2 - 4}Q${s / 2} ${s / 2 + 20} ${s / 2 - 24} ${s / 2 + 20}H${-s / 2 + 24}Q${-s / 2} ${s / 2 + 20} ${-s / 2} ${s / 2 - 4}Z`} fill={acc ? '#c2541c' : '#c8b798'} /><g transform={`translate(0 ${d - 26})`}><rect x={-s / 2 + 12} y={-s / 2 + 14} width={s - 24} height={s - 26} rx={24} fill={acc ? 'url(#ko)' : 'url(#kc)'} /><rect x={-s / 2 + 16} y={-s / 2 + 17} width={s - 32} height={s - 33} rx={21} fill="none" stroke="#fff" strokeWidth={4} opacity={0.55} /><path d="M0 -24L28 14L16 24L0 4L-16 24L-28 14Z" fill={acc ? '#fff' : '#7a6748'} transform={`translate(0 1) rotate(${r})`} /></g></g>; };
  return (
    <AbsoluteFill style={{background: '#f0e6d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.5" cy="0.35" r="0.9" c="#fbf5ea,#f0e6d6,#d8c8ac" /><LG id="kc" c="#fffaf0,#efe3cb" /><LG id="ko" c="#ff9a58,#f0702a" /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <rect x={130} y={300} width={860} height={620} rx={46} fill="#3b2c1a" opacity={0.28} transform="translate(20 28)" /><rect x={130} y={300} width={860} height={620} rx={46} fill="#2c2a33" /><rect x={156} y={326} width={808} height={568} rx={28} fill="#f8f3e8" />
        {A(12, (i) => { const x = i % 4, y = Math.floor(i / 4), X = 184 + x * 190, Y = 352 + y * 176; return <g key={i}><rect x={X} y={Y} width={170} height={156} rx={24} fill="#e9dfcb" /><circle cx={X + 42} cy={Y + 46} r={20} fill={['#e0702a', '#4f9d8f', '#d9a72e', '#7a6fb5'][(i * 3) % 4]} opacity={0.75} /><rect x={X + 24} y={Y + 92} width={110} height={13} rx={6} fill="#b9a988" /><rect x={X + 24} y={Y + 116} width={70} height={11} rx={5} fill="#cfc1a3" /></g>; })}
        <rect x={184 + gx * 190 - 11} y={352 + gy * 176 - 11} width={192} height={178} rx={33} fill="#f0702a" fillOpacity={0.14} stroke="#f0702a" strokeWidth={12} />
        <path d="M1160 560H1800Q1850 560 1850 610V960Q1850 1010 1800 1010H1160Q1110 1010 1110 960V610Q1110 560 1160 560Z" fill="#8b7a5c" transform="translate(0 22)" /><path d="M1160 560H1800Q1850 560 1850 610V960Q1850 1010 1800 1010H1160Q1110 1010 1110 960V610Q1110 560 1160 560Z" fill="#b5a382" />
        {key('u', 1480, 690, 0, false)}{key('l', 1300, 870, -90, false)}{key('d', 1480, 870, 180, false)}{key('r', 1660, 870, 90, true)}
      </svg>
    </AbsoluteFill>
  );
};
