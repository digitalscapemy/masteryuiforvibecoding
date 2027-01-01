import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const C = [['#ff6f91', '#d8456b'], ['#4cc9a0', '#239a76'], ['#ffc145', '#e09a14'], ['#6c8cff', '#4260d8']];
const SH = ['M-44 -270V-120L-170 120Q-190 170 -130 170H130Q190 170 170 120L44 -120V-270Z', 'M-40 -270V-110A150 150 0 1 0 40 -110V-270Z', 'M-90 -270V140Q-90 170 -60 170H60Q90 170 90 140V-270Z', 'M-44 -270V-130Q-44 -100 -90 -80Q-150 -50 -150 10V130Q-150 170 -110 170H110Q150 170 150 130V10Q150 -50 90 -80Q44 -100 44 -130V-270Z'];
const LV = [-10, -40, -90, -30], NUM = [[-48, 6, 0.96], [-54, -56, 1.08], [-46, -30, 0.92], [-54, -4, 1.02]];
/** Empat kelalang makmal menggelegak dengan cecair berwarna dan tanda 2028. */
export const N0760FlaskQuartet: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#efe9fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6f2ff" /><stop offset="1" stopColor="#d9cff2" /></linearGradient>{SH.map((d, i) => <clipPath key={i} id={'c' + i}><path d={d} transform="scale(0.955 0.97)" /></clipPath>)}</defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(${(i * 331 + 80) % 1920} ${90 + (i * 149) % 420}) rotate(${i * 40 + t * (i % 2 ? 60 : -60)})`} opacity={0.35}><path d="M0 -40L35 -20V20L0 40L-35 20V-20Z" fill="none" stroke="#b9a8e6" strokeWidth={7} /></g>)}
<path d="M0 840H1920V1080H0Z" fill="#8a78c8" /><path d="M0 840H1920V862H0Z" fill="#a898e0" />
{YR.map((d, n) => { const x = 300 + n * 440, y = 650, [a, b] = C[n], ly = LV[n], sl = wave(t, 2, n * 0.2) * 5, wv = Array.from({length: 23}, (_, i) => `L${-200 + i * 18.2} ${(ly + Math.sin(i * 0.55 + TAU * (t * 3 + n * 0.3)) * 7 + (i - 11) * sl * 0.16).toFixed(1)}`).join(''); return <g key={n}><ellipse cx={x} cy={846} rx={190} ry={18} fill="#5c4a98" opacity={0.5} /><g transform={`translate(${x} ${y}) scale(1.12)`}><path d={SH[n]} fill="#fff" opacity={0.5} /><g clipPath={`url(#c${n})`}><path d={`M-200 200V${ly}${wv}V200Z`} fill={a} /><path d={`M-200 200V${ly + 60}Q0 ${ly + 90} 200 ${ly + 50}V200Z`} fill={b} opacity={0.4} />{Array.from({length: 13}, (_, i) => { const u = md(t * (2 + (i % 2)) + i * 0.137 + n * 0.1), R = 5 + (i % 4) * 4; return <circle key={i} cx={-120 + ((i * 53) % 240) + wave(u, 2, i * 0.3) * 8} cy={164 - u * (164 - ly)} r={R * (0.4 + 0.6 * u)} fill="#fff" opacity={0.5} />; })}</g>
  <path d={SH[n]} fill="none" stroke="#5c4a98" strokeWidth={11} strokeLinejoin="round" /><rect x={n === 2 ? -106 : -60} y={-292} width={n === 2 ? 212 : 120} height={28} rx={14} fill="#fff" stroke="#5c4a98" strokeWidth={9} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${[104, 118, 56, 116][n] - (n === 0 ? (3 - i) * 16 : 0)} ${120 - i * 34}h22`} stroke="#5c4a98" strokeWidth={6} opacity={0.6} strokeLinecap="round" />)}<g transform={`translate(${NUM[n][0]} ${NUM[n][1]}) scale(${NUM[n][2]} 0.88)`}><path d={BF[d]} fillRule="evenodd" fill="#fff" stroke="#5c4a98" strokeWidth={7} strokeLinejoin="round" /></g><path d={['M-92 20L-130 92', 'M-112 -30Q-130 20 -116 66', 'M-64 -200V-60', 'M-120 10V90'][n]} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} fill="none" /></g>
  {[0, 1, 2, 3].map((i) => { const u = md(t * 2 + i / 4 + n * 0.17); return <circle key={i} cx={x + wave(u, 1, i * 0.25 + n * 0.2) * 34} cy={330 - u * 260} r={11 + u * 24} fill={a} opacity={0.5 * Math.sin(Math.PI * u)} />; })}</g>; })}
<path d="M60 840V900H1860V840" fill="none" /><rect x={0} y={960} width={W} height={120} fill="#6f5cb0" />{[120, 560, 1000, 1440].map((x, i) => <g key={x}><rect x={x} y={910} width={360} height={40} rx={12} fill="#6f5cb0" /><rect x={x + 20} y={922} width={320 * (0.5 + 0.45 * wave(t, 1, i * 0.25))} height={16} rx={8} fill={C[i][0]} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
