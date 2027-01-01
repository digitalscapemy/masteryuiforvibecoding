import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** gajah robot melangkah hati-hati mengelilingi anak ayam | angkat kaki */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const pc = (d: string, f: string, k: string | number = 0, o = 0.22) => <g key={k}><path d={d} fill="#2a2438" opacity={o} transform="translate(8 11)" /><path d={d} fill={f} /></g>, off = 1280 * t, leg = (x: number, ph: number, c: string, k: string) => { const u = mod(t * 3 + ph), sw = u > 0.7 ? (u - 0.7) / 0.3 : 0, dx = u < 0.7 ? mix(85, -85, u / 0.7) : mix(-85, 85, ss(0, 1, sw)), up = Math.sin(Math.PI * sw) * 110; return <g key={k}>{pc(`M${x - 58} 560C${x - 62} 650 ${x - 56 + dx * 0.5} 720 ${x - 54 + dx} ${868 - up}H${x + 54 + dx}C${x + 56 + dx * 0.5} 720 ${x + 62} 650 ${x + 58} 560Z`, c)}<path d={`M${x - 60 + dx * 0.55} ${735 - up * 0.5}h118`} stroke="#5a6478" strokeWidth={8} /><path d={`M${x - 58 + dx} ${872 - up}h116v-24h-116Z`} fill="#ffc53a" /></g>; };
const chick = (x: number, y: number, s: number, ph: number, k: number) => { const h = Math.abs(wave(t, 8, ph)) * 15; return <g key={k} transform={`translate(${x} ${y - h}) scale(${s})`}><ellipse cy={40 + h} rx={34} ry={6} fill="#2a2438" opacity={0.25} /><path d="M-9 26v14M9 26v14" stroke="#e8803a" strokeWidth={6} strokeLinecap="round" /><circle r={34} fill="#ffd94a" /><circle cx={16} cy={-30} r={22} fill="#ffd94a" /><path d="M36 -32l18 6l-18 8Z" fill="#e8803a" /><circle cx={22} cy={-34} r={4.5} fill="#2a2438" /><path d="M-22 -2Q-4 -12 4 6Q-10 18 -22 -2Z" fill="#f2b92a" /></g>; };
return <>
  <Bg c={['#bfe2ea', '#e3f0e4', '#fdeccb']} /><circle cx={420} cy={250} r={110} fill="#fff4cf" />{N(3).map((i) => <g key={i} transform={`translate(${mod(i * 760 - 2280 * t, 2280) - 180} ${140 + i * 70})`}>{pc('M-120 20C-134 -12 -94 -32 -68 -22C-58 -60 -4 -66 14 -36C40 -54 80 -40 78 -12C106 -16 126 2 116 20Z', '#fff', 0, 0.1)}</g>)}
  {[0, 1].map((L) => <g key={L}>{[0, 1].map((q) => <g key={q} transform={`translate(${q * 1920 - 0 - mod(480 * (L + 1) * 0.5 * (L ? 1 : 2) * t, 480)} 0)`}>{pc(`M-10 1100V${700 + L * 90}Q240 ${610 + L * 90} 480 ${690 + L * 90}T960 ${690 + L * 90}T1440 ${690 + L * 90}T1930 ${700 + L * 90}V1100Z`, ['#a9d3a0', '#85bd86'][L], 0, 0.14)}</g>)}</g>)}<rect y={868} width={W} height={220} fill="#68a873" />
  <ellipse cx={980} cy={884} rx={430} ry={26} fill="#2a2438" opacity={0.25} />
  {leg(820, 0.5, '#7c879c', 'a')}{leg(1150, 0.0, '#7c879c', 'b')}
  <g transform={`translate(0 ${-7 * Math.abs(wave(t, 3, 0.1))})`}><path d={`M646 470Q${580 + 20 * wave(t, 3)} 540 ${600 + 30 * wave(t, 3)} 640`} stroke="#8d99ae" strokeWidth={17} fill="none" strokeLinecap="round" />{pc('M640 620C600 420 700 290 900 276C1060 264 1200 300 1260 400C1300 500 1270 610 1200 640H720C680 644 650 650 640 620Z', '#a3aec2')}<path d="M700 420Q880 330 1120 360M690 560H1200" stroke="#8591a8" strokeWidth={8} fill="none" />{N(8).map((i) => <circle key={i} cx={740 + i * 62} cy={590} r={8} fill="#7c879c" />)}{pc('M800 330Q900 300 1010 320L1000 430H810Z', '#ffc53a', 1)}<circle cx={905} cy={376} r={30} fill="#fff4cf" /><circle cx={905} cy={376} r={15 + 4 * wave(t, 4)} fill="#4fd0c0" /></g>
  {leg(740, 0.0, '#a3aec2', 'c')}{leg(1200, 0.5, '#a3aec2', 'd')}
  <g transform={`translate(0 ${-7 * Math.abs(wave(t, 2, 0.1))}) rotate(${4 + 2.5 * wave(t, 2)} 1260 430)`}>{pc(`M1420 470C1500 560 1490 680 ${1470 + 16 * wave(t, 2)} 770Q${1478 + 16 * wave(t, 2)} 806 ${1520 + 16 * wave(t, 2)} 800V836Q${1420 + 16 * wave(t, 2)} 850 ${1418 + 16 * wave(t, 2)} 760C1426 680 1420 620 1370 590Z`, '#a3aec2', 't')}{N(5).map((i) => <path key={i} d={`M${1424 + i * 2} ${600 + i * 38}q28 8 ${56 - i * 2} -4`} stroke="#8591a8" strokeWidth={6} fill="none" />)}{pc('M1190 420C1190 300 1290 240 1390 270C1480 300 1500 400 1460 490C1430 560 1330 590 1260 560C1210 530 1190 490 1190 420Z', '#b5bfd0', 'h')}<path d="M1380 560Q1430 620 1490 600" stroke="#fff6e4" strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={1400} cy={400} r={23} fill="#fff" /><circle cx={1408} cy={409} r={12} fill="#2a2438" /><path d={`M1372 ${382 + 20 * pulse(mod(t * 2), 0.5, 0.03)}Q1400 364 1428 ${384 + 20 * pulse(mod(t * 2), 0.5, 0.03)}`} stroke="#8591a8" strokeWidth={11} fill="none" strokeLinecap="round" /><g transform={`rotate(${7 * wave(t, 2, 0.3)} 1260 330)`}>{pc('M1270 300C1170 250 1090 330 1100 440C1108 540 1190 590 1260 550C1310 510 1310 360 1270 300Z', '#8f9bb2', 'e')}<path d="M1240 340C1180 320 1140 370 1146 440C1150 500 1200 530 1240 510" fill="none" stroke="#ffc53a" strokeWidth={9} /></g></g>
  {chick(1010, 860, 1, 0.0, 0)}{chick(930, 866, 0.8, 0.3, 1)}{chick(1660, 866, 1.1, 0.5, 2)}{chick(470, 872, 0.9, 0.7, 3)}{chick(360, 880, 0.75, 0.15, 4)}
  {N(30).map((i) => { const x = mod(i * 73 - 730 * t, 2190) - 120, y = 930 + ((i % 5) * 47) % 130; return <g key={i} transform={`translate(${x} ${y})`}><path d={`M0 20V-14`} stroke="#3f7a4f" strokeWidth={6} />{N(5).map((j) => <circle key={j} cx={Math.cos(j * TAU / 5) * 11} cy={-22 + Math.sin(j * TAU / 5) * 11} r={8.5} fill={['#fff', '#ff8f7a', '#ffc53a', '#c9a8f0'][(i % 5) % 4]} />)}<circle cy={-22} r={6.5} fill="#e8803a" /></g>; })}<Gr c="#2a2438" o={0.07} n={500} />
</>;
};

export const Z0759GentleElephant: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
