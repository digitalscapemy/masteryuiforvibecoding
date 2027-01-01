import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const HL = (x0: number, y0: number, n: number, dx: number, dy: number, lx: number, ly: number) => Array.from({length: n}, (_, i) => `M${x0 + i * dx} ${y0 + i * dy}l${lx} ${ly}`).join('');
/** Kanggaru cukilan melompat dengan anaknya memegang panji 2028 dalam kantung. */
export const N0645KangarooJoey: React.FC = () => {
  const t = useT();
  const v = md(t * 5), j = Math.sin(Math.PI * cl((v - 0.15) / 0.7)), air = v > 0.15 && v < 0.85 ? j : 0, up = air * 190, fold = 1 - air, rot = air > 0 ? (v - 0.5) * 22 : (v < 0.5 ? -7.7 * (1 - v / 0.15) * 0 - 7.7 : 7.7 * 1);
  const rt = v < 0.15 ? 7.7 - 15.4 * ss(0, 0.15, v) * 1 : v > 0.85 ? 7.7 : rot, tl = wave(t, 5, 0.25) * 14;
  return (
    <AbsoluteFill style={{background: '#f3e2c3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#f3e2c3" /><circle cx={1480} cy={330} r={190} fill="#c9502c" />{Array.from({length: 36}, (_, i) => <path key={i} d="M0 -212V-270" stroke="#c9502c" strokeWidth={i % 2 ? 11 : 5} transform={`translate(1480 330) rotate(${i * 10})`} />)}
{Array.from({length: 16}, (_, i) => <path key={i} d={`M0 ${40 + i * 30}Q400 ${30 + i * 30} 900 ${44 + i * 30}`} stroke="#d8a06a" strokeWidth={3 + (i % 3) * 2} fill="none" strokeDasharray={`${200 + i * 30} 60`} strokeDashoffset={i * 90} />)}
<g><path d="M-10 720L220 560Q620 480 960 560L1060 720Z" fill="#b5441f" /><path d={HL(60, 720, 26, 36, 0, 30, -120)} stroke="#3a1a10" strokeWidth={6} /></g><path d="M0 720H1920V1080H0Z" fill="#d98a4a" />
{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${md(i * 440 - t * 2640, 2640) - 300} ${760 + (i % 2) * 20})`}><path d="M-6 0Q-20 -90 10 -170M0 -70Q40 -110 70 -120" stroke="#3a1a10" strokeWidth={15} fill="none" /><path d="M-90 -170Q-70 -250 10 -240Q120 -250 140 -150Q90 -120 20 -140Q-50 -120 -90 -170Z" fill="#5d6b35" stroke="#3a1a10" strokeWidth={7} /><path d="M-60 -180h50M-20 -210h60M30 -170h70M60 -200h40" stroke="#f3e2c3" strokeWidth={5} /></g>)}
<path d="M0 880Q600 850 1200 880T1920 870V1080H0Z" fill="#a84e26" />{Array.from({length: 44}, (_, i) => <path key={i} d={`M${md(i * 90 - t * 3960, 3960) - 200} ${912 + (i * 37) % 150}h${40 + (i % 4) * 22}`} stroke={i % 2 ? '#3a1a10' : '#f0b070'} strokeWidth={6} />)}
<ellipse cx={640} cy={944} rx={210 - up * 0.5} ry={18} fill="#3a1a10" opacity={0.7} />
<g transform={`translate(640 ${930 - up}) rotate(${rt} 0 -250) scale(1.08)`} stroke="#3a1a10" strokeWidth={8} strokeLinejoin="round">
  <path d={`M-90 -150C-200 -130 -300 ${-90 + tl * 2} -420 ${-130 + tl * 4}C-320 ${-50 + tl * 2} -190 -60 -60 -70Z`} fill="#c97a3c" /><path d="M-120 -130C-150 -260 -60 -340 40 -400C70 -450 90 -470 120 -450C130 -380 110 -300 90 -240C100 -150 40 -60 -40 -70C-90 -76 -110 -100 -120 -130Z" fill="#c97a3c" /><path d={HL(-96, -200, 12, 12, -14, 40, 26)} strokeWidth={5} /><path d="M70 -380C100 -300 100 -200 60 -110C40 -90 10 -90 0 -100C30 -180 40 -290 70 -380Z" fill="#f3e2c3" strokeWidth={6} />
  <path d="M90 -440C80 -500 110 -540 160 -540C190 -540 250 -510 262 -490C264 -470 230 -460 190 -456C160 -440 130 -420 90 -440Z" fill="#c97a3c" /><path d="M110 -530L96 -620Q130 -610 140 -540ZM140 -538L150 -626Q178 -600 166 -540Z" fill="#b5602a" /><circle cx={186} cy={-506} r={8} fill="#3a1a10" /><circle cx={258} cy={-488} r={9} fill="#3a1a10" /><path d="M100 -330q50 20 76 -6M96 -310q40 40 80 24" fill="none" strokeWidth={17} /><path d="M100 -330q50 20 76 -6M96 -310q40 40 80 24" fill="none" stroke="#c97a3c" strokeWidth={8} />
  <g transform={`translate(70 ${-196 + wave(t, 5, 0.3) * 8})`}><path d="M-10 20C-14 -40 20 -60 50 -50C80 -40 96 -26 92 -14C70 0 50 20 30 40Z" fill="#e0a060" strokeWidth={6} /><path d="M10 -46L2 -90Q24 -84 26 -50ZM28 -50L36 -90Q52 -70 46 -46Z" fill="#c97a3c" strokeWidth={5} /><circle cx={56} cy={-26} r={5} fill="#3a1a10" /></g><path d="M20 -190Q60 -150 112 -184Q110 -110 50 -96Q14 -130 20 -190Z" fill="#d98a4a" strokeWidth={6} />
  {[[-14, 1], [10, 0]].map(([dx, b], i) => <path key={i} d={`M${-50 + dx} -130Q${20 + dx} -130 ${0 + dx - air * 50} ${-60 + air * 10}L${-60 + dx - air * 70} ${-16 + air * 0}L${80 + dx - air * 130} ${-2 + air * 24}L${-70 + dx - air * 90} ${6 + air * 14}L${-96 + dx - air * 60} ${-50 - air * 10}Z`} fill={b ? '#a85e2a' : '#c97a3c'} />)}</g>
<path d={`M${770} ${690 - up}Q900 ${500 - up * 0.6} 960 ${262 - up * 0.1}`} stroke="#3a1a10" strokeWidth={6} fill="none" /><path d={`M950 ${252}Q1340 ${360 + wave(t, 5) * 12} 1850 ${262}`} stroke="#3a1a10" strokeWidth={8} fill="none" />
{YR.map((d, n) => { const x = 1010 + n * 212, sag = 52 * Math.sin(((x + 90 - 950) / 900) * Math.PI); return <g key={n} transform={`translate(${x} ${258 + sag}) rotate(${wave(t, 5, n * 0.13) * 5})`}><path d="M0 0H186L172 300L93 250L14 300Z" fill={['#f3e2c3', '#5d6b35', '#f3e2c3', '#5d6b35'][n]} stroke="#3a1a10" strokeWidth={9} strokeLinejoin="round" /><path d={HL(20, 20, 9, 18, 0, 0, 14)} stroke="#3a1a10" strokeWidth={5} /><g transform="translate(45 50) scale(0.96 1.06)"><path d={BF[d]} fillRule="evenodd" fill={n % 2 ? '#f3e2c3' : '#b5441f'} stroke="#3a1a10" strokeWidth={6} /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
