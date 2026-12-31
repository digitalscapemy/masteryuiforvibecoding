import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);

/** Pelan ventilator: garis dilukis bertahap, aliran udara bergerak dalam litar nafas, dimensi muncul. */
const DR = ['M420 250H860Q900 250 900 290V560Q900 600 860 600H420Q380 600 380 560V290Q380 250 420 250Z', 'M430 290H720V470H430Z', 'M760 330A34 34 0 1 0 828 330A34 34 0 1 0 760 330Z', 'M760 430A34 34 0 1 0 828 430A34 34 0 1 0 760 430Z', 'M430 510H850V560H430Z', 'M450 600V640H830V600', 'M560 640V880M720 640V880', 'M470 900Q470 880 490 880H790Q810 880 810 900V920H470Z', 'M500 920V950M780 920V950M640 920V950', 'M590 700H690V780H590Z', 'M380 340H330V520H380'];
export const D084VentBlueprint: React.FC = () => {
  const t = useT(), HO = 'M900 340H1010Q1080 340 1080 410V470Q1080 540 1150 540H1240', H2 = 'M900 520H960Q1010 520 1010 580V650Q1010 700 1070 700H1140Q1190 700 1190 650V620Q1190 580 1240 580';
  const Ln: React.FC<{d: string; i: number; w?: number}> = ({d, i, w = 3.500}) => { const o = i * 0.02, a = seg(t, 0.01 + o, 0.3 + o), b = seg(t, 0.68 + o * 0.7, 0.95 + o * 0.15); return <g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke="#c9e6ff" strokeOpacity={0.15} strokeWidth={w} />{a > b + 0.001 && <path d={d} pathLength={1} stroke="#f4faff" strokeWidth={w} strokeDasharray={`${a - b} 2`} strokeDashoffset={-b} />}</g>; };
  const vis = win(t, 0.26, 0.4, 0.66, 0.8), br = 0.5 - 0.5 * Math.cos(TAU * mod(t * 4));
  return (
    <Sv bg="#0f4a78">
      <defs><R id="bg" cx={0.42} cy={0.5} r={0.85} s="0 #1c6aa3, 1 #0a3658" /></defs><rect width={W} height={H} fill="url(#bg)" />
      <path d={N(65).map((i) => `M${i * 30} 0V1080`).join('') + N(37).map((i) => `M0 ${i * 30}H1920`).join('')} stroke="#bfe3ff" strokeOpacity={0.075} strokeWidth={1.200} /><path d={N(13).map((i) => `M${i * 150} 0V1080`).join('') + N(8).map((i) => `M0 ${i * 150}H1920`).join('')} stroke="#bfe3ff" strokeOpacity={0.17} strokeWidth={1.800} />
      <g transform="translate(40 30)">
        {DR.map((d, i) => <Ln key={i} d={d} i={i} w={i ? 3.500 : 5} />)}
        <g opacity={vis}>{[0, 1, 2].map((q) => <path key={q} d={N(60).map((i) => { const x = i / 59, s = mod(x * 2 - t * 4 + q * 0), v = q === 0 ? (s < 0.4 ? Math.pow(Math.sin((s / 0.4) * 1.5708), 0.6) : Math.exp(-(s - 0.4) * 8)) : q === 1 ? (s < 0.4 ? 0.7 * (1 - s) : -0.6 * Math.exp(-(s - 0.4) * 6)) + 0.4 : Math.sin(Math.PI * s); return `${i ? 'L' : 'M'}${446 + x * 258} ${344 + q * 56 - v * 38}`; }).join('')} stroke={['#8fffd8', '#ffe08a', '#f4faff'][q]} strokeWidth={3.500} fill="none" />)}{N(10).map((i) => <rect key={i} x={446 + i * 40} y={522} width={26} height={26} rx={5} fill="#f4faff" opacity={0.15 + 0.75 * pulse(mod(t * 4), i / 10, 0.1)} />)}<g transform={`rotate(${-60 + 110 * br} 794 330)`}><path d="M794 330V304" stroke="#ffe08a" strokeWidth={5} strokeLinecap="round" /></g><g transform={`rotate(${40 - 90 * br} 794 430)`}><path d="M794 430V404" stroke="#8fffd8" strokeWidth={5} strokeLinecap="round" /></g><g transform={`rotate(${t * 720} 640 740)`}>{N(5).map((i) => <path key={i} transform={`rotate(${i * 72} 640 740)`} d="M640 740Q664 728 660 708" stroke="#f4faff" strokeWidth={4} fill="none" />)}</g></g>
        {[HO, H2].map((d, i) => <g key={i} fill="none"><Ln d={d} i={8 + i} w={30} /><path d={d} stroke="#12507f" strokeWidth={23} /><path d={d} stroke={i ? '#ffe08a' : '#8fffd8'} strokeWidth={9} strokeLinecap="round" strokeDasharray="1 27" strokeDashoffset={(i ? 1 : -1) * t * 28 * 16} opacity={0.25 + 0.75 * vis} /></g>)}
        <g transform="translate(1400 560)"><Ln i={4} w={5} d={`M-160 -30H-100Q-70 -30 -50 ${-60 - 30 * br}Q0 ${-150 - 40 * br} 90 ${-120 - 40 * br}Q${190 + 26 * br} ${-60} ${190 + 26 * br} 20Q${190 + 26 * br} ${130 + 20 * br} 80 ${140 + 30 * br}Q0 ${150 + 30 * br} -50 ${80 + 20 * br}Q-70 50 -100 50H-160Z`} /><Ln i={6} d={`M-10 -60Q60 ${-100 - 20 * br} 120 -30M-10 80Q60 ${110 + 20 * br} 130 50`} />{N(8).map((i) => { const p = mod(i / 8 + t * 4); return <circle key={i} cx={-90 + p * 220} cy={10 + 50 * Math.sin(i * 2.300) * p} r={7} fill="#8fffd8" opacity={vis * Math.sin(Math.PI * p)} />; })}</g>
        {[[380, 180, 900, 180], [300, 250, 300, 950]].map(([a, b, c, d], i) => { const p = win(t, 0.3 + i * 0.04, 0.42 + i * 0.04, 0.7, 0.8), v = a === c; return <g key={i} opacity={p} stroke="#9fd0f5" strokeWidth={2.500} fill="none"><path d={`M${a} ${b}L${c} ${d}`} strokeDasharray="1400" strokeDashoffset={1400 * (1 - p)} /><path d={v ? `M${a - 16} ${b}h32M${c - 16} ${d}h32` : `M${a} ${b - 16}v32M${c} ${d - 16}v32`} /></g>; })}
        <Ln i={9} d="M1240 900H1780V970H1240ZM1420 900V970M1600 900V970" />
      </g>
      <rect x={34} y={34} width={1852} height={1012} fill="none" stroke="#c9e6ff" strokeOpacity={0.55} strokeWidth={3} />
    </Sv>
  );
};
