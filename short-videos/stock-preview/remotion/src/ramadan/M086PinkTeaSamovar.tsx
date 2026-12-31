import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Folk art Kashmir: samovar tembaga menuang teh merah jambu, corak bunga chinar. */
const CX = 600, NV = '#23214f';
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const Bloom: React.FC<{x: number; y: number; s: number; r: number; c: string[]; n?: number}> = ({x, y, s, r, c, n = 8}) => (<g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>{Array.from({length: n}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / n})`} d="M0 0C-26 -30 -22 -66 0 -78C22 -66 26 -30 0 0Z" fill={c[0]} />)}{Array.from({length: n}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / n})`} d="M0 -10C-11 -28 -9 -46 0 -54C9 -46 11 -28 0 -10Z" fill={c[1]} />)}<circle r={19} fill={c[2]} /><circle r={9} fill={c[3]} /></g>);
const Leaf: React.FC<{x: number; y: number; s: number; r: number; c: string; c2: string}> = ({x, y, s, r, c, c2}) => (<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C-34 -26 -34 -78 0 -112C34 -78 34 -26 0 0Z" fill={c} /><path d="M0 -8V-92M0 -34L-15 -50M0 -34L15 -50M0 -58L-12 -72M0 -58L12 -72" stroke={c2} strokeWidth={5} strokeLinecap="round" fill="none" /></g>);

const Cup: React.FC<{x: number; y: number; s: number; lv: number; t: number; hot?: boolean}> = ({x, y, s, lv, t, hot}) => (<g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={8} rx={112} ry={17} fill="#7a1f3a" /><ellipse cy={0} rx={112} ry={17} fill="#fff4e6" /><ellipse cy={-2} rx={76} ry={10} fill="#f2c14e" /><path d="M-86 -120C-84 -46 -50 -8 0 -6C50 -8 84 -46 86 -120Z" fill="#fff4e6" /><ellipse cy={-120} rx={86} ry={22} fill="#e9d3c4" />
  <clipPath id={`cp${x}`}><ellipse cy={-120} rx={79} ry={18} /></clipPath><g clipPath={`url(#cp${x})`}><rect x={-90} y={-150} width={180} height={60} fill="#c9a89a" /><ellipse cy={-96 - lv * 24} rx={42 + lv * 37} ry={9 + lv * 9} fill="#f59ab0" />{hot && [0, 1].map((i) => { const p = (4 * t + i / 2) % 1; return <ellipse key={i} cy={-96 - lv * 24} rx={8 + p * 60} ry={(8 + p * 60) * 0.23} fill="none" stroke="#ffe0e6" strokeWidth={5} opacity={1 - p} />; })}{lv > 0.6 && [[-30, 3], [14, -4], [38, 5]].map((q, i) => <ellipse key={i} cx={q[0] + wave(t, 1, i * 0.3) * 6} cy={-120 + q[1]} rx={7} ry={3.6} fill="#8fae4f" opacity={(lv - 0.6) * 2.5} />)}</g>
  {[-52, 0, 52].map((q, i) => <g key={i} transform={`translate(${q} ${-64 + Math.abs(q) * -0.12}) scale(0.3)`}><Bloom x={0} y={0} s={1} r={0} c={['#d9325a', '#ff9ab0', '#f2c14e', NV]} n={6} /></g>)}<path d="M-80 -92Q0 -66 80 -92" stroke="#2f7f86" strokeWidth={6} fill="none" /></g>);

export const M086PinkTeaSamovar: React.FC = () => {
  const t = useT(), pour = sm(t / 0.05) * (1 - sm((t - 0.42) / 0.05)), lv = sm((t - 0.05) / 0.4) * (1 - sm((t - 0.62) / 0.34)), tipT = Math.min(1, t / 0.06), endT = sm((t - 0.44) / 0.05);
  const sx = CX + 292, sy = 640, cy = 846;
  return (
    <AbsoluteFill style={{background: NV}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><linearGradient id="cu" x1="0" x2="1"><stop offset="0" stopColor="#a04a24" /><stop offset="0.22" stopColor="#f0a060" /><stop offset="0.38" stopColor="#ffd9a8" /><stop offset="0.6" stopColor="#d97a42" /><stop offset="1" stopColor="#86381a" /></linearGradient></defs>
        <rect width={W} height={H} fill="#262458" />
        <circle cx={CX} cy={520} r={470} fill="#312e6b" /><circle cx={CX} cy={520} r={470} fill="none" stroke="#f2c14e" strokeWidth={5} pathLength={2760} strokeDasharray="3 20" strokeLinecap="round" transform={`rotate(${30 * t} ${CX} 520)`} />
        {/* dahan bunga: kiri + penjuru kanan */}
        <g fill="none" stroke="#2f7f86" strokeWidth={9} strokeLinecap="round"><path d="M-20 260C90 220 120 120 90 -20M-20 640C60 600 100 520 90 420M1930 -10C1800 60 1700 40 1600 90C1540 120 1480 90 1420 40M1930 420C1860 330 1840 230 1760 170" /></g>
        {[[70, 150, 40], [40, 236, -60], [110, 60, 60], [60, 560, 30], [90, 470, -40], [1660, 70, -150], [1530, 104, 170], [1850, 330, -40], [1800, 230, 60], [1760, 40, 130]].map((l, i) => <Leaf key={i} x={l[0]} y={l[1]} r={l[2] + wave(t, 1, i * 0.17) * 6} s={0.85} c={i % 2 ? '#2f7f86' : '#4fa88f'} c2="#bfe8cf" />)}
        <Bloom x={88} y={-6} s={1.2} r={wave(t, 1) * 8} c={['#d9325a', '#ff9ab0', '#f2c14e', NV]} /><Bloom x={70} y={392} s={0.9} r={wave(t, 1, 0.3) * 8} c={['#f28a4a', '#ffd08a', '#d9325a', '#fff4e6']} /><Bloom x={1890} y={64} s={1.35} r={wave(t, 1, 0.5) * 8} c={['#f59ab0', '#fff4e6', '#d9325a', '#f2c14e']} /><Bloom x={1720} y={164} s={0.95} r={wave(t, 1, 0.2) * 8} c={['#d9325a', '#ff9ab0', '#f2c14e', NV]} /><Bloom x={1400} y={28} s={0.75} r={wave(t, 1, 0.7) * 8} c={['#f28a4a', '#ffd08a', '#d9325a', '#fff4e6']} />
        {/* permaidani */}
        <path d="M0 850H1920V1080H0Z" fill="#b3243f" /><path d="M0 850H1920" stroke="#f2c14e" strokeWidth={9} /><path d="M0 876H1920" stroke="#fff4e6" strokeWidth={5} strokeDasharray="22 12" />
        {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${i * 160} 984)`}><path d="M0 -72L80 0L0 72L-80 0Z" fill={i % 2 ? '#262458' : '#8f1730'} stroke="#f2c14e" strokeWidth={5} /><Bloom x={0} y={0} s={0.46} r={0} c={i % 2 ? ['#f59ab0', '#fff4e6', '#d9325a', '#f2c14e'] : ['#4fa88f', '#bfe8cf', '#f2c14e', NV]} /></g>)}
        {/* wap */}
        {[-1, 0, 1].map((k) => { let d = ''; for (let i = 0; i <= 34; i++) { const f = i / 34; d += `${i ? 'L' : 'M'}${(CX + k * 34 + k * 60 * f + Math.sin(f * 7.5 - TAU * 2 * t + k * 1.4) * (6 + 44 * f)).toFixed(1)} ${(150 - f * 190).toFixed(1)}`; } return <path key={k} d={d} stroke="#ffe0e6" strokeWidth={17 - Math.abs(k) * 5} fill="none" strokeLinecap="round" opacity={0.75} />; })}
        {/* samovar */}
        <ellipse cx={CX} cy={924} rx={250} ry={26} fill="#5f0f26" />
        <path d={`M${CX - 170} 920L${CX - 128} 846H${CX + 128}L${CX + 170} 920Z`} fill="url(#cu)" /><path d={`M${CX - 180} 916H${CX + 180}V936H${CX - 180}Z`} fill="#86381a" />{[-90, 0, 90].map((x) => <path key={x} d={`M${CX + x - 24} 912Q${CX + x - 24} 866 ${CX + x} 862Q${CX + x + 24} 866 ${CX + x + 24} 912Z`} fill={NV} opacity={0.75} />)}{[-90, 0, 90].map((x, i) => <circle key={x} cx={CX + x} cy={902} r={10 + wave(t, 5, i * 0.3) * 3} fill="#ff9a3a" />)}
        <path d={`M${CX - 150} 846C${CX - 250} 760 ${CX - 250} 520 ${CX - 128} 432H${CX + 128}C${CX + 250} 520 ${CX + 250} 760 ${CX + 150} 846Z`} fill="url(#cu)" />
        <path d={`M${CX - 128} 432C${CX - 96} 350 ${CX - 84} 330 ${CX - 78} 288H${CX + 78}C${CX + 84} 330 ${CX + 96} 350 ${CX + 128} 432Z`} fill="url(#cu)" /><path d={`M${CX - 140} 420H${CX + 140}V444H${CX - 140}Z`} fill="#86381a" /><path d={`M${CX - 140} 420H${CX + 140}V430H${CX - 140}Z`} fill="#ffd9a8" />
        <path d={`M${CX - 90} 292C${CX - 90} 236 ${CX - 50} 214 ${CX} 210C${CX + 50} 214 ${CX + 90} 236 ${CX + 90} 292Z`} fill="url(#cu)" /><rect x={CX - 100} y={282} width={200} height={18} rx={9} fill="#86381a" /><rect x={CX - 26} y={156} width={52} height={62} fill="url(#cu)" /><ellipse cx={CX} cy={156} rx={34} ry={9} fill="#ffd9a8" /><ellipse cx={CX} cy={156} rx={24} ry={5} fill={NV} />
        {/* ukiran */}
        <path d={`M${CX - 212} 560Q${CX} 606 ${CX + 212} 560M${CX - 216} 742Q${CX} 790 ${CX + 216} 742`} stroke="#86381a" strokeWidth={8} fill="none" /><path d={`M${CX - 212} 572Q${CX} 618 ${CX + 212} 572M${CX - 216} 730Q${CX} 778 ${CX + 216} 730`} stroke="#ffd9a8" strokeWidth={4} fill="none" />
        <Bloom x={CX} y={674} s={0.9} r={0} c={['#d9325a', '#ff9ab0', '#f2c14e', NV]} />{[-1, 1].map((s) => <g key={s}><Leaf x={CX + s * 76} y={690} r={s * 78} s={0.66} c="#2f7f86" c2="#bfe8cf" /><Leaf x={CX + s * 66} y={650} r={s * 44} s={0.5} c="#4fa88f" c2="#bfe8cf" /><g transform={`translate(${CX + s * 160} 654)`}><Bloom x={0} y={0} s={0.42} r={0} c={['#fff4e6', '#f59ab0', '#d9325a', '#f2c14e']} n={6} /></g><path d={`M${CX + s * 90} 386Q${CX + s * 40} 402 0 0`} opacity={0} /></g>)}
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${CX + i * 34} ${502 - i * i * 1.5})`} d="M0 -24C12 -8 12 10 0 24C-12 10 -12 -8 0 -24Z" fill={i % 2 ? '#2f7f86' : '#d9325a'} />)}
        {/* pemegang kiri */}
        <path d={`M${CX - 134} 440C${CX - 330} 420 ${CX - 350} 740 ${CX - 206} 772`} stroke="#86381a" strokeWidth={34} fill="none" /><path d={`M${CX - 134} 440C${CX - 330} 420 ${CX - 350} 740 ${CX - 206} 772`} stroke="#f0a060" strokeWidth={18} fill="none" /><path d={`M${CX - 268} 508C${CX - 304} 580 ${CX - 298} 660 ${CX - 270} 710`} stroke="#d9325a" strokeWidth={34} fill="none" />
        {/* cerat kanan */}
        <path d={`M${CX + 196} 760C${CX + 262} 750 ${CX + 236} 640 ${CX + 286} 608C${CX + 300} 600 ${CX + 318} 612 ${CX + 312} 634L${CX + 284} 650C${CX + 268} 700 ${CX + 290} 800 ${CX + 190} 822Z`} fill="url(#cu)" stroke="#86381a" strokeWidth={5} />
        {/* aliran */}
        {pour > 0 && <path d={`M${sx - 4} ${sy}C${sx + 40} ${sy + 4} ${sx + 74} ${sy + 60} ${sx + 78} ${cy - 60}`} stroke="#f59ab0" strokeWidth={17 * pour} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${tipT} 2`} strokeDashoffset={-endT * 0} />}{pour > 0 && <path d={`M${sx - 4} ${sy - 3}C${sx + 40} ${sy + 1} ${sx + 72} ${sy + 60} ${sx + 75} ${cy - 60}`} stroke="#ffe0e6" strokeWidth={5 * pour} fill="none" pathLength={1} strokeDasharray="0.12 0.08" strokeDashoffset={-8 * t} />}
        <Cup x={sx + 78} y={914} s={1.12} lv={lv} t={t} hot={pour > 0.2} /><Cup x={1230} y={930} s={0.9} lv={0.95} t={t} /><Cup x={1450} y={938} s={0.82} lv={0.95} t={t} />
        {[1230, 1450].map((x, k) => [-1, 1].map((q) => { let d = ''; for (let i = 0; i <= 20; i++) { const f = i / 20; d += `${i ? 'L' : 'M'}${(x + q * 18 + Math.sin(f * 7 - TAU * 2 * t + k + q) * (4 + 16 * f)).toFixed(1)} ${(800 - f * 130).toFixed(1)}`; } return <path key={`${k}${q}`} d={d} stroke="#ffe0e6" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />; }))}
      </svg>
    </AbsoluteFill>
  );
};
