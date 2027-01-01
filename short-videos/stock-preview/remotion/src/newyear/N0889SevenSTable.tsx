import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** meja tujuh hidangan Nowruz dengan ikan emas: ikan berenang, lilin berkelip. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0889SevenSTable: React.FC = () => {
  const t = useT();
const fish = (x: number, y: number, s: number, p: number) => { const k = TAU * (t * (s > 0 ? 1 : -1) + p), X = x + Math.cos(k) * 66, Y2 = y + Math.sin(k * 2) * 16, d = -Math.sin(k) * (s > 0 ? 1 : -1); return <g transform={`translate(${X} ${Y2}) scale(${(d >= 0 ? 1 : -1) * (0.3 + 0.7 * Math.min(1, Math.abs(d) * 2))} 1)`}><path d={`M-26 0C-10 -19 20 -17 36 0C20 17 -10 19 -26 0ZM-22 0L-56 ${-19 + 7 * wave(t, 10, p)}L-46 0L-56 ${19 + 7 * wave(t, 10, p)}Z`} fill="#ff7a2e" stroke="#8a2f0a" strokeWidth={3} /><circle cx={22} cy={-4} r={4} fill="#1b1010" /></g>; };
const bowl = (x: number, c: string, top: React.ReactNode, k: number) => <g key={k} transform={`translate(${x} 800)`}><Sh x={6} y={72} rx={112} ry={15} o={0.45} />{top}<path d="M-96 -6H96C92 46 52 70 0 70S-92 46 -96 -6Z" fill={c} stroke="#e9c56a" strokeWidth={5} /><path d="M-80 20Q0 44 80 20" stroke="#e9c56a" strokeWidth={4} fill="none" />{rep(5, (i) => <circle key={i} cx={-50 + i * 25} cy={38 + (i === 2 ? 8 : i % 2 ? 6 : 0)} r={6} fill="#e9c56a" />)}<path d="M-40 70H40L48 84H-48Z" fill={lit(c, -0.3)} stroke="#e9c56a" strokeWidth={4} /></g>;
  return (
    <AbsoluteFill style={{background: '#0f3f8a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="n" s="#e6f7fa@0.75 #8fd0e0@0.65" /><pattern id="t" width={120} height={120} patternUnits="userSpaceOnUse"><rect width={120} height={120} fill="#a8203a" /><path d="M60 8C84 30 84 90 60 112C36 90 36 30 60 8Z" fill="#7a1228" /><path d="M0 60C14 46 30 46 40 60C30 74 14 74 0 60ZM80 60C90 46 106 46 120 60C106 74 90 74 80 60Z" fill="#e9c56a" /><circle cx={60} cy={60} r={13} fill="#e9c56a" /></pattern></defs>
<rect {...R(W, H)} fill="#0f4a9c" />{rep(13 * 7, (i) => { const x = (i % 13) * 160 + (Math.floor(i / 13) % 2) * 80, y = Math.floor(i / 13) * 100; return <g key={i} transform={`translate(${x} ${y})`} opacity={0.55}>{rep(8, (q) => <path key={q} d="M0 -8C-12 -20 -11 -36 0 -42C11 -36 12 -20 0 -8Z" transform={`rotate(${q * 45})`} fill={q % 2 ? '#2f9fd0' : '#1f6fc0'} />)}<circle r={9} fill="#e9c56a" /></g>; })}
<path d="M420 880V330C420 190 640 120 960 50C1280 120 1500 190 1500 330V880Z" fill="#f7efdc" stroke="#e9c56a" strokeWidth={14} /><path d="M452 880V342C452 220 660 152 960 88C1260 152 1468 220 1468 342V880Z" fill="none" stroke="#2f9fa0" strokeWidth={6} /><path d="M452 700C620 620 760 690 960 640S1320 620 1468 690V880H452Z" fill="#b9d98f" /><path d="M560 660L640 560L720 650ZM1180 650L1290 530L1400 660Z" fill="#9cc7c0" />
{[[620, 560, 1], [1310, 570, -1]].map(([x, y, d], i) => <g key={i} transform={`translate(${x} ${y}) scale(${d} 1)`}><path d="M0 130C-10 60 10 0 -4 -60" stroke="#7a5230" strokeWidth={13} fill="none" /><path d="M-4 -20C40 -40 70 -80 90 -120M-4 10C-50 -10 -70 -50 -90 -90M-4 -50C0 -100 20 -130 30 -160" stroke="#7a5230" strokeWidth={7} fill="none" />{rep(34, (q) => { const a = q * 2.4, r = 20 * Math.sqrt(q); return <circle key={q} cx={Math.cos(a) * r + 4} cy={-90 + Math.sin(a) * r * 0.9} r={11 + 2 * wave(t, 2, q * 0.1)} fill={q % 3 ? '#f7a8c0' : '#fff'} stroke="#e0789a" strokeWidth={1.5} />; })}</g>)}
{rep(14, (i) => { const k = md(t + i / 14); return <ellipse key={i} cx={600 + (i * 131) % 760 + 40 * wave(t, 1, i * 0.2)} cy={430 + k * 400} rx={8} ry={5} fill="#f7a8c0" opacity={Math.sin(Math.PI * k)} transform={`rotate(${k * 360} ${600 + (i * 131) % 760} ${430 + k * 400})`} />; })}
<path d="M0 840H1920V1080H0Z" fill="url(#t)" /><path d="M0 836H1920V862H0Z" fill="#e9c56a" />{rep(60, (i) => <path key={i} d={`M${i * 33} 862q16 24 33 0`} stroke="#e9c56a" strokeWidth={5} fill="none" />)}
{[300, 1620].map((x, i) => <g key={i} transform={`translate(${x} 860)`}><path d="M-50 20H50L34 -6H-34ZM-12 -6L-9 -190H9L12 -6Z" fill="#e9c56a" stroke="#8a5f18" strokeWidth={4} /><path d="M-13 -190V-320H13V-190Z" fill="#fffaf0" /><Gw x={0} y={-356} r={190} c="#ffe2a0" o={0.5} /><path d="M0 -320C-19 -340 -10 -364 0 -396C10 -364 19 -340 0 -320Z" fill="#ffb52e" transform={`translate(${2 * wave(t, 6, i * 0.3)} 0)`} /></g>)}
{bowl(470, '#1f8a8a', <g>{rep(23, (i) => <path key={i} d={`M${-76 + i * 7} -4C${-84 + i * 7.6} -50 ${-90 + i * 8.2 + 5 * wave(t, 2, i * 0.06)} -96 ${-96 + i * 8.8 + 8 * wave(t, 2, i * 0.06)} ${-130 - (i % 3) * 14}`} stroke={i % 2 ? '#5faa3f' : '#3f8a34'} strokeWidth={6} fill="none" strokeLinecap="round" />)}<path d="M-90 -40H90V-24H-90Z" fill="#d2283c" /></g>, 0)}
{bowl(690, '#c2402a', <g>{[[-46, -22, 42], [44, -22, 42], [0, -64, 46]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill={i === 2 ? '#e2333a' : '#c9242e'} stroke="#7a1018" strokeWidth={3} /><ellipse cx={x - 13} cy={y - 15} rx={10} ry={6} fill="#fff" opacity={0.6} /></g>)}<path d="M0 -108q4 -20 16 -26" stroke="#5b3a22" strokeWidth={7} fill="none" /></g>, 1)}
<g transform="translate(960 770)"><Sh x={4} y={106} rx={170} ry={19} o={0.5} /><path d="M-96 -120C-180 -70 -180 90 -60 100H60C180 90 180 -70 96 -120Z" fill="url(#n)" stroke="#fff" strokeWidth={6} /><path d={`M-142 -40Q-70 ${-50 + 6 * wave(t, 2)} 0 -40T142 -40C160 40 130 92 56 94H-56C-130 92 -160 40 -142 -40Z`} fill="#6fc4e0" opacity={0.7} />{fish(-14, 6, 1, 0)}{fish(20, 46, -1, 0.3)}<ellipse cy={-120} rx={96} ry={13} fill="none" stroke="#fff" strokeWidth={6} /><path d="M-116 -50C-128 -10 -124 30 -104 58" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} /></g>
{bowl(1230, '#6b3aa0', <g>{rep(18, (i) => { const r = Math.floor(i / 6), x = -62 + (i % 6) * 25 + r * 8, y = -14 - r * 20; return <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={17} ry={13} fill={i % 2 ? '#fff6e6' : '#f2e2c8'} stroke="#b99a6a" strokeWidth={2.5} /><path d="M0 -12V12M-9 -9Q0 -2 9 -9" stroke="#b99a6a" strokeWidth={2} fill="none" /></g>; })}</g>, 2)}
{bowl(1450, '#d98f1f', <g>{rep(9, (i) => <g key={i} transform={`translate(${-64 + i * 16} -4) rotate(${(i - 4) * 9 + 2 * wave(t, 1, i * 0.1)})`}><path d="M0 0V-96" stroke="#3f8a34" strokeWidth={6} />{rep(3, (q) => <g key={q} transform={`translate(0 ${-96 - q * 15})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-8} rx={5} ry={9} transform={`rotate(${r})`} fill={i % 2 ? '#8a5ad0' : '#e0559a'} />)}</g>)}</g>)}</g>, 3)}
      </svg>
    </AbsoluteFill>
  );
};
