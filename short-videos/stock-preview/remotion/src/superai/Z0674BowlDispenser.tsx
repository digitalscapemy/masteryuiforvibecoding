import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** pemberi makan haiwan pintar dan kucing menunggu | biji jatuh, ekor */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const k = mod(t * 2), dr = trap(k, 0.1, 0.16, 0.44, 0.5), fill = ss(0.18, 0.5, k) * (1 - ss(0.62, 0.95, k)), eat = trap(k, 0.54, 0.62, 0.92, 0.99), nod = eat * (1 + 0.14 * wave(t, 16)), bl = 1 - pulse(mod(t * 2), 0.28, 0.02);
return <>
  <Bg c={['#fbe3a2', '#f6cf73']} />{N(9).map((i) => <rect key={i} x={i * 240 - 20} y={0} width={120} height={830} fill="#f9d988" />)}<rect y={830} width={W} height={260} fill="#3c7fa8" /><rect y={818} width={W} height={26} fill="#fff4d8" />{N(12).map((i) => <path key={i} d={`M${i * 200 - 100} 844L${i * 200 - 220} 1090`} stroke="#336f95" strokeWidth={6} />)}
  <Sd x={330} y={950} rx={250} ry={30} c="#123247" o={0.5} /><Sd x={880} y={956} rx={300} ry={34} c="#123247" o={0.5} />
  <rect x={170} y={290} width={300} height={660} rx={46} fill="#e9f1f5" /><rect x={170} y={290} width={70} height={660} rx={36} fill="#fff" /><path d="M200 300Q200 190 320 190T440 300Z" fill="#3c5f78" /><rect x={212} y={350} width={216} height={220} rx={26} fill="#bfdbe8" /><path d={`M212 ${410 + 10 * mod(k) * 0}Q270 ${396} 320 410T428 404V544Q428 570 402 570H238Q212 570 212 544Z`} fill="#b5733a" />{N(18).map((i) => <circle key={i} cx={232 + (i % 6) * 36} cy={430 + Math.floor(i / 6) * 42 + 4 * wave(t, 12, i * 0.2) * dr} r={16} fill={i % 2 ? '#c98648' : '#a5632e'} />)}<circle cx={320} cy={650} r={34} fill="#22485f" /><circle cx={320} cy={650} r={20} fill={cm('#57c7e8', '#7dffb0', dr)} /><path d="M400 720H520Q544 720 544 746V800H452V770H400Z" fill="#3c5f78" />
  {N(16).map((i) => { const u = mod(k * 6 + i / 16); return <circle key={i} cx={500 + ((i * 29) % 46) - 22 + u * 24} cy={800 + u * 90} r={9} fill={i % 2 ? '#c98648' : '#a5632e'} opacity={dr} />; })}
  <path d={`M440 ${894 - 2}Q530 ${892 - 62 * fill} 620 892Z`} fill="#b5733a" />{N(9).map((i) => <circle key={i} cx={462 + i * 17} cy={892 - 34 * fill * Math.sin((i + 0.6) / 9.2 * Math.PI)} r={9 * Math.min(1, fill * 3)} fill={i % 2 ? '#c98648' : '#a5632e'} />)}<path d="M410 888H650L622 956Q618 966 606 966H454Q442 966 438 956Z" fill="#f2604a" /><path d="M410 888H650L644 904H416Z" fill="#ff8a74" />
  <g><path d={`M1080 900C1200 ${900} 1240 ${820 + 30 * wave(t, 2)} ${1210 + 40 * wave(t, 2, 0.1)} ${720 + 20 * wave(t, 2, 0.2)}`} stroke="#e8862e" strokeWidth={52} fill="none" strokeLinecap="round" /><path d={`M${1214 + 36 * wave(t, 2, 0.1)} ${740 + 20 * wave(t, 2, 0.2)}L${1210 + 40 * wave(t, 2, 0.1)} ${720 + 20 * wave(t, 2, 0.2)}`} stroke="#fff3dc" strokeWidth={52} strokeLinecap="round" />
    <path d={`M${1120} 950C1160 800 1060 620 900 620C${800 - 30 * eat} 640 770 760 790 950Z`} fill="#f59a3c" /><path d="M1096 740q-40 -10 -66 10M1118 800q-44 -10 -72 12M1126 860q-40 -8 -66 10" stroke="#d9752a" strokeWidth={18} strokeLinecap="round" fill="none" /><path d="M850 950C840 860 850 760 880 700C800 740 780 860 794 950Z" fill="#fff3dc" /><path d="M770 950Q770 912 810 912H870Q900 912 900 950ZM1020 950Q1020 900 1080 900Q1150 904 1146 950Z" fill="#ffb15c" />
    <g transform={`translate(${860 - 150 * nod} ${560 + 210 * nod}) rotate(${-24 * nod + 3 * wave(t, 2) * (1 - eat)})`}><path d="M-120 -60L-104 -176L-30 -116ZM120 -60L104 -176L30 -116Z" fill="#f59a3c" /><path d="M-102 -84L-92 -144L-52 -110ZM102 -84L92 -144L52 -110Z" fill="#ffc9a8" /><ellipse rx={142} ry={116} fill="#f59a3c" /><path d="M-18 -114h36l-8 50h-20ZM-58 -104l20 -6l6 40ZM58 -104l-20 -6l-6 40Z" fill="#d9752a" /><ellipse cy={44} rx={70} ry={50} fill="#fff3dc" />{[-58, 58].map((x) => <g key={x}><ellipse cx={x} cy={-4} rx={21} ry={25 * (eat > 0.5 ? 0.12 : Math.max(0.1, bl))} fill="#2c2a33" />{eat < 0.5 && <circle cx={x + 7 - 14 * (dr > 0.1 ? 1 : 0)} cy={-12} r={7} fill="#fff" />}</g>)}<path d="M-13 22H13L0 38Z" fill="#e8604c" /><path d="M0 38V50M0 50Q-18 64 -30 50M0 50Q18 64 30 50" stroke="#2c2a33" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-84 30L-156 18M-84 46L-152 56M84 30L156 18M84 46L152 56" stroke="#fff3dc" strokeWidth={5} strokeLinecap="round" /></g></g>
</>;
};

export const Z0674BowlDispenser: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
