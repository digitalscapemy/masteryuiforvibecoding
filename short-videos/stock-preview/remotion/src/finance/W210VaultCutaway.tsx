import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas bank: syiling di bilik kebal bawah tanah bocor melalui paip ke dalam bumi. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const GR = many(3, 170, (r) => ({x: r() * W, y: 470 + r() * 610, s: 3 + r() * 12, o: 0.1 + r() * 0.3, k: r()}));
const PILE = many(9, 210, (r) => { const x = (r() + r() + r()) / 3 * 2 - 1; return {x: 1290 + x * 380, h: Math.pow(1 - Math.abs(x), 0.8) * r(), a: (r() - 0.5) * 30}; }).sort((a, b) => b.h - a.h);
const PIPE: [number, number][] = [[1290, 800], [1290, 900], [1000, 900], [1000, 985], [560, 985], [560, 1130]];
const LEN = PIPE.slice(1).map((p, i) => Math.hypot(p[0] - PIPE[i][0], p[1] - PIPE[i][1])), TOT = LEN.reduce((a, b) => a + b, 0);
const at = (u: number) => { let d = u * TOT; for (let i = 0; i < LEN.length; i++) { if (d <= LEN[i]) { const k = d / LEN[i]; return [PIPE[i][0] + (PIPE[i + 1][0] - PIPE[i][0]) * k, PIPE[i][1] + (PIPE[i + 1][1] - PIPE[i][1]) * k]; } d -= LEN[i]; } return PIPE[PIPE.length - 1]; };
const Coin: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><ellipse cy={5} rx={19} ry={9} fill="#9a6414" /><ellipse rx={19} ry={9} fill="#f5c546" /><ellipse rx={12} ry={5} fill="none" stroke="#c98a1e" strokeWidth={2.4} /></g>;

export const W210VaultCutaway: React.FC = () => {
  const t = useT();
  const lvl = 0.72 + 0.22 * Math.cos(TAU * t);
  return (
    <AbsoluteFill style={{background: '#8fc3da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#7fb4d2', '#f4dfc0')}{L('so', 1, '#8a5a3a', '#5a3524 .5', '#2f1b16')}{L('rm', 1, '#4a5a74', '#28344a')}{L('up', 1, '#fff0d8', '#e8c79c')}{L('pp', 0, '#6d7f94', '#c5d3de .4', '#4a5a6c')}{G('gl', '#ffd76a 0 .6', '#ffd76a 1 0')}
        </defs>
        <rect width={W} height={480} fill="url(#sk)" />
        {[[300, 150, 1], [820, 90, 0.7], [1780, 170, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 30} ${y}) scale(${s})`} d="M-120 30C-160 30 -156 -20 -110 -18C-96 -66 -20 -70 0 -34C36 -58 96 -36 88 -4C130 -6 130 30 92 30Z" fill="#fff" opacity={0.8} />)}
        <path d="M0 470L160 400L340 440L520 380L700 450V480H0Z" fill="#7ea7a4" opacity={0.6} />
        <rect y={466} width={W} height={620} fill="url(#so)" /><path d="M0 620Q400 580 900 640T1920 600V680Q1300 700 900 700T0 690Z" fill="#a06a42" opacity={0.35} /><path d="M0 840Q500 800 1000 860T1920 820V900Q1300 930 900 910T0 910Z" fill="#7a4a30" opacity={0.4} />
        {GR.map((g, i) => <ellipse key={i} cx={g.x} cy={g.y} rx={g.s} ry={g.s * 0.7} fill={g.k > 0.5 ? '#c99a6a' : '#1f110d'} opacity={g.o} />)}
        <path d="M0 466H1920V484Q1700 494 1500 482T1000 486T500 480T0 488Z" fill="#6d9a4a" />{seq(96).map((i) => <path key={i} d={`M${i * 20} 470q${wave(t, 2, i * 0.07) * 5} -10 ${wave(t, 2, i * 0.07) * 8} ${-14 - (i * 7) % 12}`} stroke="#83b257" strokeWidth={4} fill="none" />)}
        <g>
          <path d="M960 466V250H1620V466Z" fill="url(#up)" /><path d="M930 252L1290 90L1650 252Z" fill="#c9583f" /><path d="M1020 236L1290 116L1560 236Z" fill="#a8432f" /><rect x={930} y={246} width={720} height={26} fill="#fff6e6" />
          <rect x={984} y={286} width={612} height={180} fill="#5a4252" /><rect x={984} y={286} width={612} height={180} fill="#f7d8a0" opacity={0.28 + 0.06 * wave(t, 3)} />
          {[1010, 1110, 1430, 1530].map((x) => <rect key={x} x={x} y={286} width={30} height={180} fill="#fff6e6" />)}
          {[1180, 1290, 1400].map((x) => <g key={x}><path d={`M${x} 286v28`} stroke="#3a2a36" strokeWidth={4} /><path d={`M${x - 22} 332L${x - 8} 312H${x + 8}L${x + 22} 332Z`} fill="#ffd76a" /></g>)}
          <rect x={1160} y={404} width={250} height={62} fill="#7a4a30" /><rect x={1150} y={394} width={270} height={14} fill="#c99a6a" />{seq(5).map((i) => <path key={i} d={`M${1176 + i * 54} 394V350`} stroke="#d9b56a" strokeWidth={5} />)}<path d="M1172 350H1396" stroke="#d9b56a" strokeWidth={6} />
        </g>
        <path d="M1500 466H1590V640H1500Z" fill="#28344a" />{seq(7).map((i) => <path key={i} d={`M1504 ${486 + i * 24}h82`} stroke="#8fa0b8" strokeWidth={6} />)}
        <rect x={850} y={560} width={880} height={280} rx={18} fill="#8695a8" /><rect x={870} y={580} width={840} height={240} rx={8} fill="url(#rm)" />
        {seq(14).map((i) => <circle key={i} cx={880 + i * 65} cy={570} r={5} fill="#4a5a6c" />)}
        <g transform="translate(1672 700)"><rect x={-8} y={-92} width={44} height={184} fill="#a9b7c6" /><circle cx={-10} r={34} fill="#5a6a80" stroke="#c5d3de" strokeWidth={7} />{[0, 60, 120].map((a) => <path key={a} d="M-46 0H26" transform={`rotate(${a + t * 360} -10 0)`} stroke="#d9b56a" strokeWidth={7} />)}</g>
        <ellipse cx={1290} cy={760} rx={420} ry={150} fill="url(#gl)" opacity={0.7} />
        {PILE.map((c, i) => <Coin key={i} x={c.x} y={808 - c.h * 200 * lvl} a={c.a} />)}
        {(() => { const u = [0, 1, 2, 3]; return u.map((i) => { const k = fr(t * 4 + i / 4); return <Coin key={i} x={1290 + (i - 1.5) * 14 * (1 - k)} y={730 + k * 78} a={k * 90} s={0.9} />; }); })()}
        <path d={pth(PIPE, false)} stroke="#2a3440" strokeWidth={66} fill="none" strokeLinejoin="round" /><path d={pth(PIPE, false)} stroke="#93a5b6" strokeWidth={56} fill="none" strokeLinejoin="round" /><path d={pth(PIPE, false)} stroke="#33261c" strokeWidth={42} fill="none" strokeLinejoin="round" />
        {seq(26).map((i) => { const u = fr((i + t * 6) / 26), [x, y] = at(u); return <Coin key={i} x={x} y={y} a={Math.sin(u * TAU * 7) * 24} />; })}
        <path d={pth(PIPE, false)} stroke="#fff" strokeWidth={7} fill="none" opacity={0.25} transform="translate(-14 -14)" />
        {[[1290, 860], [1130, 900], [1000, 945], [760, 985], [560, 1040]].map(([x, y], i) => <rect key={i} x={x - (i % 2 ? 9 : 38)} y={y - (i % 2 ? 38 : 9)} width={i % 2 ? 18 : 76} height={i % 2 ? 76 : 18} rx={5} fill="#5a6a80" />)}
        {seq(3).map((i) => { const k = fr(t * 2 + i / 3); return <g key={i} opacity={1 - ss(0.75, 1, k)}><Coin x={1000 - 30 - k * 36} y={940 + k * k * 120} a={k * 260} s={ss(0, 0.12, k) * 0.8} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
