import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

export const X0193BlueprintChalet: React.FC = () => {
  const t = useT();

  const P = mod(t + 0.45), rv = (a: number, l = 0.1) => ss(a, a + l, P) * (1 - ss(0.86 + a * 0.06, 0.95 + a * 0.06, P));
  const D = (d: string, a: number, w = 4, l = 0.1, o = 1, k?: string) => { const v = rv(a, l); return v > 0.002 && <path key={k || d.slice(0, 24) + a} d={d} pathLength={1} stroke="#eaf4ff" strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${v} 1`} opacity={o} />; };
  const F = (d: string, a: number, c: string, o: number) => <path d={d} fill={c} opacity={o * rv(a, 0.08)} />;
  const dim = (x0: number, y0: number, x1: number, y1: number, a: number) => { const h = y0 === y1, v = rv(a, 0.07), m = 0.5 * (1 - v), X0 = x0 + (x1 - x0) * m, X1 = x1 - (x1 - x0) * m, Y0 = y0 + (y1 - y0) * m, Y1 = y1 - (y1 - y0) * m; return v > 0.01 && <g key={`${x0}${y0}`} stroke="#9fd0ff" strokeWidth={2.6} fill="#9fd0ff" opacity={0.9}><path d={`M${X0} ${Y0}L${X1} ${Y1}`} />{h ? <path d={`M${X0} ${Y0}l17 -6v12ZM${X1} ${Y1}l-17 -6v12Z`} /> : <path d={`M${X0} ${Y0}l-6 17h12ZM${X1} ${Y1}l-6 -17h12Z`} />}</g>; };
  const pen = (() => { const k = cl((P - 0.04) / 0.72), a = k * TAU * 5; return {x: 620 + 380 * Math.cos(a) * (0.5 + 0.5 * k), y: 470 + 300 * Math.sin(a * 1.3), o: hold(P, 0.02, 0.05, 0.74, 0.8)}; })();
  return (
    <Svg bg="#164a94">
      <defs><RG id="b" c={['#2464b8', '#164a94 .7', '#0f3874']} /></defs><rect width={W} height={H} fill="url(#b)" />{seq(49).map((i) => <path key={i} d={`M${i * 40} 0V1080`} stroke="#8fc4ff" strokeWidth={i % 5 ? 1 : 2.2} opacity={i % 5 ? 0.14 : 0.26} />)}{seq(28).map((i) => <path key={i} d={`M0 ${i * 40}H1920`} stroke="#8fc4ff" strokeWidth={i % 5 ? 1 : 2.2} opacity={i % 5 ? 0.14 : 0.26} />)}<path d="M40 40H1880V1040H40Z" stroke="#cfe6ff" strokeWidth={4} fill="none" opacity={0.6} />
      {D('M120 760H1180', 0.02, 6, 0.1)}{D('M620 120V800', 0.03, 2, 0.1, 0.5)}{F('M250 760V500H990V760Z', 0.1, '#8fc4ff', 0.12)}{D('M250 760V500H990V760', 0.07, 6)}{D('M250 690H990M250 705H990', 0.12, 3)}{seq(20).map((i) => D(`M${262 + i * 38} 705l-10 55`, 0.14 + i * 0.003, 2, 0.04, 0.6, `st${i}`))}
      {F('M170 530L620 190L1070 530L1030 560L620 250L210 560Z', 0.24, '#ffffff', 0.2)}{D('M170 530L620 190L1070 530L1030 560L620 250L210 560Z', 0.18, 6, 0.12)}{D('M250 528V500M990 528V500M330 470H910M420 402H820M510 334H730', 0.24, 3, 0.1)}{[0.2, 0.3, 0.4, 0.6, 0.7, 0.8].map((u, i) => D(`M${250 + 740 * u} 500V${250 + Math.abs(u - 0.5) * 2 * 290}`, 0.27 + i * 0.006, 2.4, 0.06, 0.7, `v${i}`))}{D('M170 530q40 -30 80 -44q20 -34 66 -52q24 -34 70 -52q30 -38 76 -58q30 -36 76 -60q30 -34 82 -54q52 20 82 54q46 24 76 60q46 20 76 58q46 18 70 52q46 18 66 52q40 14 80 44', 0.3, 3, 0.12, 0.8)}
      {F('M800 330V210H850V370Z', 0.36, '#8fc4ff', 0.3)}{D('M800 326V200H856V368M792 200H864V184H792Z', 0.33, 4)}{[300, 440, 700, 840].map((x, i) => <g key={x}>{F(`M${x} 540h100v84h-100Z`, 0.44, '#ffe7a0', 0.55 + 0.12 * wave(t, 3, i * 0.25))}{D(`M${x} 540h100v84h-100ZM${x + 50} 540v84M${x} 580h100`, 0.38 + i * 0.012, 4)}{D(`M${x - 24} 540h20v84h-20ZM${x + 104} 540h20v84h-20Z`, 0.4 + i * 0.012, 2.6)}</g>)}{F('M570 760V580H670V760Z', 0.46, '#8fc4ff', 0.25)}{D('M570 760V580H670V760M584 760V594H656V760M646 680a4 4 0 1 0 .1 0', 0.43, 4)}
      {D('M220 470H1020M220 484H1020', 0.46, 4)}{seq(33).map((i) => D(`M${232 + i * 24.2} 470V420`, 0.47 + i * 0.002, 2.4, 0.03, 0.9, `r${i}`))}{D('M220 420H1020M220 412H1020', 0.52, 4)}{F('M560 410V320H680V410Z', 0.56, '#ffe7a0', 0.6 + 0.12 * wave(t, 3))}{D('M560 412V318Q620 282 680 318V412M620 300V412', 0.53, 4)}{D('M620 364m-34 0a34 34 0 1 0 68 0a34 34 0 1 0 -68 0M620 364m-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0', 0.58, 3)}
      {[[150, 1], [1110, 0.9]].map(([x, s], i) => <g key={x}>{D(`M${x} 760V${760 - 40 * s}M${x} ${760 - 240 * s}l${-34 * s} ${76 * s}h${22 * s}l${-36 * s} ${68 * s}h${24 * s}l${-34 * s} ${60 * s}h${116 * s}l${-34 * s} ${-60 * s}h${24 * s}l${-36 * s} ${-68 * s}h${22 * s}Z`, 0.56 + i * 0.03, 3.4)}</g>)}
      {dim(250, 820, 990, 820, 0.6)}{dim(1150, 190, 1150, 760, 0.62)}{D('M250 790V835M990 790V835M1090 190H1165M1090 760H1165', 0.6, 2, 0.05, 0.7)}
      <g transform="translate(160 860)">{D('M0 0H420V150H0ZM12 12H408V138H12ZM170 12V90M170 110V138M170 70H290M290 12V70M290 92V138', 0.64, 4, 0.1)}{D('M170 90a20 20 0 0 0 20 20M290 92a22 22 0 0 1 -22 -22M40 30h80v50h-80ZM320 30h60v34h-60ZM210 26h46v26h-46Z', 0.68, 2.6, 0.08, 0.8)}</g><g transform="translate(700 935)">{D('M-66 0a66 66 0 1 0 132 0a66 66 0 1 0 -132 0M0 -84V84M-84 0H84', 0.66, 2.6)}{D('M0 -50L16 0L0 50L-16 0Z', 0.7, 4)}<g opacity={rv(0.7)} transform={`rotate(${20 * wave(t, 2)})`}><path d="M0 -50L16 0H-16Z" fill="#ff8a7a" /></g></g><g transform="translate(960 870)">{D('M0 120V40L70 -10L140 40V120ZM-16 50L70 -14L156 50M30 120V76H64V120M88 62h30v26h-30Z', 0.7, 3.4)}</g>
      <g opacity={pen.o} transform={`translate(${pen.x} ${pen.y}) rotate(38)`}><path d="M0 0L-12 -34H12Z" fill="#ffe0b0" /><path d="M-4 -11L0 0L4 -11Z" fill="#1a2a4a" /><path d="M-12 -34H12V-190H-12Z" fill="#ffb03a" /><path d="M-4 -34H4V-190H-4Z" fill="#ffd07a" /><path d="M-12 -190H12V-206H-12Z" fill="#cfd9e6" /><path d="M-12 -206H12V-226Q0 -236 -12 -226Z" fill="#ff8a7a" /></g>{rg(7, 50, (r, i) => { const s = 5 + r() * 9; return <path key={i} transform={`translate(${r() * W + 26 * wave(t, 1, r())} ${mod(r() + t * (1 + (i % 2))) * 1120 - 20}) rotate(${60 * t * (i % 2 ? 1 : -1)})`} d={`M0 ${-s}V${s}M${-s * 0.87} ${-s * 0.5}L${s * 0.87} ${s * 0.5}M${s * 0.87} ${-s * 0.5}L${-s * 0.87} ${s * 0.5}`} stroke="#cfe6ff" strokeWidth={2} strokeLinecap="round" opacity={0.6} />; })}
    </Svg>
  );
};
