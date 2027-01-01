import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const HC = ['#ff6b57', '#ffc93c', '#3fb5c4', '#8f6bd8'];
/** Tikus mondok muncul dari lubang taman bergilir-gilir memakai topi keledar 2028. */
export const N0623MolePop: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#8ed0e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#9ad8ec" /><circle cx={1650} cy={170} r={86} fill="#fff3b8" /><g fill="#fff">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${md(i * 780 + t * 2340, 2340) - 220} ${120 + i * 76})`}><rect x={-70} y={-10} width={230} height={54} rx={27} /><circle cx={0} cy={-14} r={46} /><circle cx={70} cy={-26} r={60} /></g>)}</g>
<path d="M0 420Q480 330 960 400T1920 370V700H0Z" fill="#a8d977" /><g fill="#fff8ec">{Array.from({length: 26}, (_, i) => <path key={i} d={`M${i * 76 - 10} 520V400l22 -26l22 26V520Z`} />)}<rect y={424} width={W} height={18} /><rect y={480} width={W} height={18} /></g>
<rect y={512} width={W} height={570} fill="#7cc15a" /><path d="M0 512H1920V540Q1500 560 960 540T0 548Z" fill="#8fd06a" />
{Array.from({length: 70}, (_, i) => <path key={i} d={`M${(i * 167) % 1920} ${560 + (i * 61) % 160}q-4 -16 -10 -22M${(i * 167) % 1920 + 6} ${560 + (i * 61) % 160}q2 -16 8 -24`} stroke="#5ba044" strokeWidth={5} fill="none" />)}
<path d="M0 830Q480 800 960 826T1920 812V1080H0Z" fill="#a4683c" /><path d="M0 900Q480 880 960 900T1920 890V1080H0Z" fill="#84502c" />{Array.from({length: 40}, (_, i) => <ellipse key={i} cx={(i * 263) % 1920} cy={880 + (i * 47) % 190} rx={12 + (i % 4) * 7} ry={8 + (i % 3) * 5} fill={i % 2 ? '#c98d5c' : '#6b3e20'} />)}
{YR.map((d, n) => { const p = n * 0.07, k = ss(0.0, 0.1, md(t * 2 - p + 0.4)) * (1 - ss(0.74, 0.86, md(t * 2 - p + 0.4))), ov = k * (1 + 0.06 * Math.sin(k * 9)), x = 300 + n * 440, tl = wave(t, 4, p) * 3 * k, y = 430 * (1 - ov); return <g key={n} transform={`translate(${x} 800)`}><path d="M-200 30Q-190 -60 -130 -40Q-90 -90 0 -76Q90 -90 130 -40Q190 -60 200 30Z" fill="#a4683c" /><ellipse cy={-20} rx={146} ry={38} fill="#3c2110" />
  <clipPath id={'m' + n}><path d="M-146 -20V-700H146V-20A146 38 0 0 1 -146 -20Z" /></clipPath><g clipPath={`url(#m${n})`}><g transform={`translate(0 ${y}) rotate(${tl})`}><path d="M-112 60V-150C-112 -250 112 -250 112 -150V60Z" fill="#5c4a66" /><path d="M-70 60V-90C-70 -140 70 -140 70 -90V60Z" fill="#7a6685" /><ellipse cy={-130} rx={66} ry={42} fill="#8f7a99" /><circle cy={-152} r={24} fill="#ff8fa0" /><circle cx={-7} cy={-159} r={6} fill="#fff" opacity={0.8} /><circle cx={-60} cy={-176} r={9} fill="#1d1526" /><circle cx={60} cy={-176} r={9} fill="#1d1526" /><path d="M-18 -116q18 16 36 0" stroke="#3a2c44" strokeWidth={6} fill="none" /><rect x={-12} y={-112} width={11} height={15} fill="#fff" /><rect x={1} y={-112} width={11} height={15} fill="#fff" /><path d="M-40 -130l-60 -12M-40 -122l-58 8M40 -130l60 -12M40 -122l58 8" stroke="#3a2c44" strokeWidth={3.5} />
    {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 104} ${-60 + wave(t, 8, p + s * 0.2) * 8})`}><ellipse rx={34} ry={28} fill="#ff9fae" />{[-16, 0, 16].map((q) => <path key={q} d={`M${q} 16l-5 18h10z`} fill="#fff8ec" />)}</g>)}
    <path d="M-132 -196C-132 -470 132 -470 132 -196Z" fill={HC[n]} /><path d="M-96 -212C-96 -400 -30 -416 -10 -418C-90 -380 -70 -260 -70 -212Z" fill="#fff" opacity={0.3} /><rect x={-150} y={-212} width={300} height={28} rx={14} fill={HC[n]} stroke="#00000022" strokeWidth={5} /><g transform="translate(-45 -378) scale(0.9 0.86)"><path d={BF[d]} fill="#fff" fillRule="evenodd" /></g></g></g>
  <path d="M-196 32Q-150 -10 -140 -12A146 38 0 0 0 140 -12Q160 -6 196 32Q100 60 0 56T-196 32Z" fill="#b87a48" />{[-120, -60, 20, 90, 140].map((q, i) => <circle key={q} cx={q} cy={28 + (i % 2) * 8} r={13} fill="#8d5730" />)}
  {[0, 1, 2, 3, 4, 5].map((i) => { const u = cl(md(t * 2 - p + 0.4) * 4.5); return u > 0 && u < 1 && <circle key={i} cx={(i - 2.5) * (30 + u * 60)} cy={-30 - Math.sin(u * Math.PI) * (90 + (i % 3) * 40)} r={13 * (1 - u * 0.6)} fill="#84502c" />; })}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
