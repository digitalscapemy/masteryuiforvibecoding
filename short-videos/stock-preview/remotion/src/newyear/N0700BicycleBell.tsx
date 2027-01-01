import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;
const VX = 960, VY = 380;
/** Basikal dari pandangan penunggang: bakul bunga, loceng berdering dan laluan bergerak. */
export const N0700BicycleBell: React.FC = () => {
  const t = useT();
  const st = wave(t, 1) * 5, sh = wave(t, 12) * 2, rg = pulse(t, 0.3, 0.05) + pulse(t, 0.8, 0.05), bs = Math.sin(TAU * t * 30) * 5 * rg;
  const row = (n: number, sp: number) => Array.from({length: n}, (_, i) => ({i, z: 0.28 * 30 ** (1 - md(i / n + t * sp))})).sort((a, b) => b.z - a.z);
  const hat = (x: number, y: number, n: number, w: number, h: number, s: number) => Array.from({length: n}, (_, i) => `M${x + i * w} ${y}l${s} ${h}`).join('');
  return (
    <AbsoluteFill style={{background: '#e9ecd2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#eef0d8" />{Array.from({length: 22}, (_, i) => <path key={i} d={`M0 ${14 + i * 16}H1920`} stroke="#3f5a3c" strokeWidth={1.4 + (i % 3) * 0.8} strokeDasharray={`${160 + (i % 4) * 80} ${30 + (i % 5) * 30}`} strokeDashoffset={i * 97} opacity={0.35} />)}<circle cx={960} cy={300} r={120} fill="#f6d98a" stroke="#3f5a3c" strokeWidth={5} />
<path d="M0 400L260 300L520 380L800 330L960 380L1180 320L1460 390L1700 300L1920 390V460H0Z" fill="#a8bd8a" stroke="#3f5a3c" strokeWidth={5} /><path d={hat(20, 392, 94, 20, -44, 12)} stroke="#3f5a3c" strokeWidth={2} opacity={0.6} />
<rect y={VY} width={W} height={H} fill="#8fae74" /><path d={`M${VX - 6} ${VY}L-260 1080H2180L${VX + 6} ${VY}Z`} fill="#e3cf9c" stroke="#3f5a3c" strokeWidth={5} />
{row(18, 3).map(({i, z}) => { const y = VY + 210 / z, w = 300 / z; return y < 1100 && <path key={i} d={`M${VX - w * 1.3} ${y}Q${VX - w * 0.4} ${y + 12 / z} ${VX - w * 0.2 + (i % 3) * w * 0.2} ${y}M${VX + w * 0.3} ${y + 4 / z}q${w * 0.3} ${8 / z} ${w * 0.7} 0`} stroke="#9c8250" strokeWidth={Math.min(9, 5 / z)} fill="none" strokeLinecap="round" />; })}
{row(30, 2).map(({i, z}) => { const s = 1 / z, sd = i % 2 ? 1 : -1, x = VX + (sd * (430 + (i % 5) * 70)) / z, y = VY + 200 / z, c = ['#d9503c', '#e8a23c', '#fff6e0', '#c9607a'][i % 4]; return x > -400 && x < 2320 && <g key={i} transform={`translate(${x} ${y}) scale(${Math.min(5, s)})`} opacity={cl((8.2 - z) * 1.5)} stroke="#3f5a3c" strokeWidth={4}>{[-46, 0, 42].map((q, k) => <g key={q}><path d={`M${q} 0Q${q + 6} -50 ${q + wave(t, 2, i * 0.1 + k * 0.2) * 6} ${-90 - k * 18}`} fill="none" strokeWidth={6} /><g transform={`translate(${q + wave(t, 2, i * 0.1 + k * 0.2) * 6} ${-96 - k * 18})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-16} rx={11} ry={17} fill={c} strokeWidth={3} transform={`rotate(${a})`} />)}<circle r={9} fill="#f6d98a" strokeWidth={3} /></g></g>)}<path d="M-70 0q10 -40 -10 -60M70 0q-10 -40 16 -60M-20 0q0 -30 -16 -44" fill="none" strokeWidth={6} /></g>; })}
<g transform={`translate(960 ${930 + sh}) rotate(${st})`} stroke="#2c3f2c" strokeWidth={7} strokeLinejoin="round"><path d="M-34 -40V240H34V-40Z" fill="#4f7f74" /><path d="M-280 -170L-230 60Q0 100 230 60L280 -170Z" fill="#d9a860" />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${-272 + j * 10} ${-130 + j * 40}Q0 ${-96 + j * 42} ${272 - j * 10} ${-130 + j * 40}`} fill="none" strokeWidth={5} />)}{Array.from({length: 19}, (_, i) => <path key={i} d={`M${-262 + i * 29} ${-164 + Math.sin((i / 18) * Math.PI) * 22}L${-218 + i * 24.4} ${62 + Math.sin((i / 18) * Math.PI) * 18}`} strokeWidth={4} />)}
  {[[-210, -210, '#d9503c'], [-120, -262, '#fff6e0'], [-30, -230, '#e8a23c'], [60, -276, '#c9607a'], [150, -236, '#fff6e0'], [220, -204, '#d9503c'], [-70, -190, '#c9607a'], [110, -186, '#e8a23c'], [10, -178, '#d9503c']].map(([x, y, c]: any, i) => <g key={i} transform={`translate(${x + wave(t, 3, i * 0.17) * 5} ${y}) rotate(${wave(t, 3, i * 0.17) * 6})`}><path d="M-50 30Q-80 -10 -46 -34M50 30Q80 -6 50 -30" fill="#6f9a5a" strokeWidth={5} />{Array.from({length: 7}, (_, k) => <ellipse key={k} cy={-28} rx={18} ry={27} fill={c} strokeWidth={4} transform={`rotate(${k * 51.4})`} />)}<circle r={17} fill="#f6d98a" strokeWidth={4} /></g>)}<path d="M-286 -176Q0 -130 286 -176" fill="none" stroke="#2c3f2c" strokeWidth={22} /><path d="M-286 -176Q0 -130 286 -176" fill="none" stroke="#b87f3c" strokeWidth={12} />
  <path d="M0 60Q-200 60 -420 20Q-560 -10 -640 70L-760 150M0 60Q200 60 420 20Q560 -10 640 70L760 150" fill="none" stroke="#2c3f2c" strokeWidth={40} strokeLinecap="round" /><path d="M0 60Q-200 60 -420 20Q-560 -10 -640 70L-760 150M0 60Q200 60 420 20Q560 -10 640 70L760 150" fill="none" stroke="#dfe6e0" strokeWidth={26} strokeLinecap="round" />{[-1, 1].map((s) => <path key={s} d={`M${s * 640} 70L${s * 770} 158`} stroke="#8a4f28" strokeWidth={46} strokeLinecap="round" />)}
  <g transform={`translate(${-430 + bs} ${-26}) rotate(${bs})`}><path d="M-74 20C-74 -70 74 -70 74 20Z" fill="#f2c14e" /><path d="M-82 20H82V36H-82Z" fill="#c9922c" /><path d="M-44 -4Q-36 -34 -8 -40" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cy={-52} r={11} fill="#c9922c" strokeWidth={5} /></g>{rg > 0.1 && [0, 1, 2].map((i) => <path key={i} d={`M${-540 - i * 34} ${-60 - i * 30}Q${-580 - i * 40} ${-10} ${-540 - i * 34} ${40 + i * 20}M${-320 + i * 34} ${-70 - i * 30}Q${-280 + i * 40} -20 ${-320 + i * 34} ${20 + i * 14}`} fill="none" strokeWidth={8} opacity={cl(rg * 1.3 - i * 0.25)} strokeLinecap="round" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
