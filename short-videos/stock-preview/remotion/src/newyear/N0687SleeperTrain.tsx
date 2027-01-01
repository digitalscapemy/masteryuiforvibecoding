import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const TR = (k: number) => { const q = mulberry32(k); return Array.from({length: 16}, () => [q(), q(), q()]); };
const A = TR(3), B = TR(8), C = TR(12);
/** Landskap desa berlalu di luar tingkap kereta api malam dengan gelas teh di meja. */
export const N0687SleeperTrain: React.FC = () => {
  const t = useT();
  const jg = wave(t, 20) * 2 + wave(t, 7) * 2, P = (v: number, n: number, w: number) => md(v * w - t * w * n, w) - 200;
  return (
    <AbsoluteFill style={{background: '#5b3422'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb7c9" /><stop offset="1" stopColor="#fbe6b8" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a4528" /><stop offset="0.5" stopColor="#9c5c36" /><stop offset="1" stopColor="#6b3a20" /></linearGradient><linearGradient id="c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2f6b58" /><stop offset="0.5" stopColor="#4f9a7c" /><stop offset="1" stopColor="#2f6b58" /></linearGradient><linearGradient id="te" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e08a2c" /><stop offset="1" stopColor="#a8480f" /></linearGradient><clipPath id="v"><rect x={330} y={110} width={1260} height={620} rx={46} /></clipPath></defs>
<rect width={W} height={H} fill="url(#w)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160 - 10} 0V1080`} stroke="#5b3018" strokeWidth={5} opacity={0.6} />)}
<rect x={292} y={72} width={1336} height={696} rx={70} fill="#d9a35c" /><rect x={312} y={92} width={1296} height={656} rx={58} fill="#8a5a2c" />
<g clipPath="url(#v)"><rect x={320} y={100} width={1290} height={640} fill="url(#s)" /><circle cx={1240} cy={300} r={74} fill="#fff6d8" />
  {[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${P(i / 4, 1, 2200)} ${170 + (i % 2) * 70})`} d="M0 40Q0 0 50 4Q80 -40 140 -20Q200 -30 210 20Q250 20 250 44Z" fill="#fffaf0" opacity={0.9} />)}
  {[0, 1].map((k) => <path key={k} transform={`translate(${k * 1600 - md(t * 1600, 1600) + 200} 0)`} d="M0 740V470Q200 360 420 450T820 420T1220 440T1600 470V740Z" fill="#8fb59a" />)}
  {[0, 1].map((k) => <g key={k} transform={`translate(${k * 1600 - md(t * 3200, 1600) + 200} 0)`}><path d="M0 740V540Q240 470 480 530T960 520T1600 540V740Z" fill="#6a9c62" /><path d="M140 520L300 500L340 560L150 580ZM700 520L900 510L930 560L690 572Z" fill="#e8c65a" /><path d="M420 530h70v-50l-35 -30l-35 30zM1180 524h84v-56l-42 -32l-42 32z" fill="#fffaf0" /><path d="M410 484l45 -40l45 40zM1170 472l52 -42l52 42z" fill="#c9503c" /></g>)}
  {B.map(([p, a, b], i) => <g key={i} transform={`translate(${P(p, 4, 2200)} ${590 + a * 40}) scale(${0.8 + b * 0.5})`}><rect x={-7} y={-40} width={14} height={50} fill="#6b4226" /><ellipse cy={-86} rx={46} ry={62} fill={i % 2 ? '#3f7a4a' : '#55904f'} /></g>)}
  <path d="M320 620H1600V740H320Z" fill="#3f7a4a" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${P(i / 12, 12, 2400)} 640l60 90h-90z`} fill="#55904f" />)}{[0, 1].map((i) => <g key={i} transform={`translate(${P(i / 2, 10, 2600)} 0)`}><rect x={-14} y={100} width={28} height={640} fill="#4a2f1c" /><path d="M-70 170H70M-54 210H54" stroke="#4a2f1c" strokeWidth={14} /></g>)}<path d={`M320 176Q960 ${206 + wave(t, 10) * 14} 1600 176M320 214Q960 ${246 + wave(t, 10, 0.2) * 14} 1600 214`} stroke="#4a2f1c" strokeWidth={4} fill="none" />
  <path d="M420 100H620L440 740H330V420ZM700 100H760L580 740H520Z" fill="#fff" opacity={0.13} /></g>
<path d="M240 60H1680" stroke="#d9a35c" strokeWidth={17} strokeLinecap="round" />{[0, 1].map((s) => <g key={s} transform={s ? 'translate(1920 0) scale(-1 1)' : ''}><path d={`M262 62H470Q${440 + jg * 2} 300 ${370 + jg * 3} 470Q${330} 620 ${350 + jg * 4} 800H262Z`} fill="url(#c)" />{[300, 340, 384, 428].map((x, i) => <path key={x} d={`M${x} 70Q${x - 6 + jg} 300 ${x - 20 - i * 18 + jg * 2} 470`} stroke="#1f5242" strokeWidth={7} fill="none" opacity={0.6} />)}<path d="M262 480Q320 500 384 470L380 506Q320 530 262 516Z" fill="#d9a35c" /></g>)}
<path d="M140 850H1780L1860 1080H60Z" fill="#b87442" /><path d="M140 850H1780L1786 872H132Z" fill="#e0a468" /><path d="M500 872L460 1080H1460L1420 872Z" fill="#fffaf0" /><path d="M500 872L460 1080H1460L1420 872Z" fill="none" stroke="#c9503c" strokeWidth={9} strokeDasharray="20 12" />
<g transform={`translate(1130 ${900 + jg * 0.5}) rotate(${jg * 0.3})`}><ellipse cy={80} rx={150} ry={24} fill="#8a5a2c" opacity={0.4} /><ellipse cy={66} rx={140} ry={24} fill="#fff" /><ellipse cy={62} rx={100} ry={15} fill="#dfe6e2" /><path d="M-64 -130H64L54 54Q0 70 -54 54Z" fill="#fff" opacity={0.3} /><path d={`M-60 ${-80 - jg}Q0 ${-88 + jg * 2} 60 ${-80 + jg}L54 50Q0 66 -54 50Z`} fill="url(#te)" /><path d="M-66 -40H66L58 54Q0 74 -58 54Z" fill="#cfd6da" opacity={0.55} /><path d="M-66 -40H66M-62 6H62" stroke="#8d979c" strokeWidth={6} /><path d="M64 -30Q120 -30 110 20Q100 50 58 44" stroke="#cfd6da" strokeWidth={13} fill="none" /><path d={`M${18 + jg * 2} -40L${44 + jg * 3} -190`} stroke="#aab4ba" strokeWidth={9} strokeLinecap="round" /><path d="M-64 -130H64" stroke="#fff" strokeWidth={6} opacity={0.8} />{[0, 1, 2].map((i) => { const u = md(t * 3 + i / 3); return <path key={i} d={`M${-26 + i * 24} ${-140 - u * 110}q${-18 + wave(u, 1) * 8} -26 0 -50t0 -46`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5 * Math.sin(Math.PI * u)} />; })}</g>
<g transform="translate(740 930) rotate(-5)"><path d="M-150 -20L0 -4L150 -20V66L0 82L-150 66Z" fill="#c9503c" /><path d="M-138 -30Q-70 -44 0 -14Q70 -44 138 -30V54Q70 42 0 72Q-70 42 -138 54Z" fill="#fffaf0" /><path d="M0 -14V72M-116 -8Q-66 -18 -20 2M-116 14Q-66 4 -20 24M116 -8Q66 -18 20 2M116 14Q66 4 20 24" stroke="#c9b898" strokeWidth={5} fill="none" /></g>
      </svg>
    </AbsoluteFill>
  );
};
