import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** reaksi berantai bola, engsel dan tuil membunyikan loceng. */
export const U0782ChainReactionBell: React.FC = () => { const t = useT(); const K = '#1c1c20', R = '#e23a2e'; const ks: N[][] = [[0, 250, 150], [0.07, 560, 226], [0.13, 640, 392], [0.24, 330, 470], [0.3, 236, 640], [0.38, 470, 700], [0.43, 560, 842], [0.5, 560, 866], [0.72, 560, 866], [0.9, 130, 866], [0.96, 130, 200], [1, 250, 150]]; const pos = (q: N) => { for (let i = 0; i < ks.length - 1; i++) if (q <= ks[i + 1][0]) { const k = cl((q - ks[i][0]) / (ks[i + 1][0] - ks[i][0])), fall = [1, 3, 5].includes(i), ek = i === 8 || i === 9 ? es(k) : k; return [lp(ks[i][1], ks[i + 1][1], ek), lp(ks[i][2], ks[i + 1][2], fall ? k * k : ek)]; } return ks[0].slice(1); }; const [bx, by] = pos(t); const lv = hold(t, 0.43, 0.46, 0.7, 0.8), hm = hold(t, 0.45, 0.49, 0.56, 0.72), rg = t > 0.49 ? Math.exp(-(t - 0.49) * 7) * Math.sin(TAU * (t - 0.49) * 22) : 0, rd = (x: N) => x;
  const h1 = pulse(t, 0.135, 0.05) * 9, h2 = pulse(t, 0.305, 0.05) * 9;
  return <Sv bg="#ffffff"><g fill="none" stroke={K} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"><path d="M180 176L580 270" /><path d="M260 200V250M500 256V306" strokeWidth={6} /><g transform={`rotate(${h1} 470 480)`}><path d="M700 434L290 522" /></g><path d="M470 480L440 560H500Z" fill="#fff" /><g transform={`rotate(${-h2} 330 720)`}><path d="M196 682L490 752" /></g><path d="M330 716L300 796H360Z" fill="#fff" />
    <path d="M90 918H170M90 918V190Q90 110 170 110H196" strokeWidth={6} strokeDasharray="2 20" /><path d="M70 910H1180" />{ra(28, (i) => <path key={i} d={`M${90 + i * 40} 910l-20 26`} strokeWidth={4} />)}
    <g transform={`rotate(${lp(-9, 9, 1 - lv) * -1 * -1} 800 850)`}><path d="M520 892H1060" transform="translate(0 -42)" /><path d="M510 826v24M610 826v24" /><g transform={`translate(1040 ${850})`}><path d="M0 0V-60" /><circle cy={-72} r={13} fill={K} /></g></g><path d="M800 850L760 910H840Z" fill="#fff" />
    <path d={`M1040 ${lp(740, 800, lv)}V360`} strokeWidth={4} strokeDasharray="10 12" opacity={0} /><path d={`M1040 ${790 - lv * 85}C1050 640 1070 560 1100 470`} strokeWidth={5} /><path d="M1100 300V910" /><path d="M1060 910H1140" /><g transform={`rotate(${lp(-34, 4, hm)} 1100 470)`}><path d="M1100 470L1150 270" /><circle cx={1156} cy={246} r={24} fill={K} /></g><circle cx={1100} cy={470} r={13} fill="#fff" /><path d="M1100 300Q1100 120 1260 120" />
    <g transform={`rotate(${rg * 15} 1260 120)`}><path d="M1260 120V156" /><path d="M1260 156C1196 158 1200 250 1190 290Q1184 320 1160 342H1360Q1336 320 1330 290C1320 250 1324 158 1260 156Z" fill="#fff" /><circle cx={1260} cy={362} r={17} fill={R} stroke={K} /></g><circle cx={1260} cy={120} r={12} fill="#fff" />
    {ra(3, (i) => { const q = cl((t - 0.49 - i * 0.05) / 0.22); return q > 0 && q < 1 ? <path key={i} d={`M${1400 + q * 120} ${190 - q * 30}Q${1450 + q * 150} 250 ${1400 + q * 120} ${310 + q * 30}`} stroke={R} strokeWidth={11 * (1 - q) + 2} opacity={1 - q} /> : null; })}</g>
    {ra(7, (i) => { const [x, y] = pos(md(t - (i + 1) * 0.006)); return Math.hypot(x - bx, y - by) > 6 && t < 0.44 ? <circle key={i} cx={x} cy={y - 8} r={26 - i * 3} fill={R} opacity={0.13} /> : null; })}<g transform={`translate(${bx} ${by - 8 - (t > 0.5 && t < 0.72 ? 0 : 0)}) rotate(${(bx - 250) * 1.6})`}><circle r={33} fill={R} stroke={K} strokeWidth={9} /><path d="M-14 -12A19 19 0 0 1 4 -19" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /></g></Sv>; };
