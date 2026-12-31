import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Nordic flat: kerusi gantung resort salji bergerak di kabel, terhenti mengejut dan terhayun apabila motor diceroboh, kemudian bergerak semula. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const SN = (() => { const r = mulberry32(2); return Array.from({length: 170}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 3), s: 2 + r() * 5, d: r()})); })();
const TR = (() => { const r = mulberry32(31); return Array.from({length: 44}, () => ({x: r() * W, y: 640 + r() * 330, s: 0.5 + r() * 0.7, p: r()})).map((q) => ({...q, y: Math.max(q.y, 1010 - q.x * 0.22)})).sort((a, b) => a.y - b.y); })();
const A: [number, number] = [-140, 800], B: [number, number] = [2060, 130], GAP = 220;
const cab = (x: number, o: number) => { const u = (x - A[0]) / (B[0] - A[0]), seg = (u * 3) % 1; return A[1] + (B[1] - A[1]) * u + 60 * seg * (1 - seg) * 2 + o; };
const Pine: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${1.2 * wave(t, 2, p)})`}><path d="M-7 0H7V-26H-7Z" fill="#5b4a5a" />{[0, 1, 2].map((i) => <g key={i}><path d={`M0 ${-92 - i * 46}L${52 - i * 12} ${-20 - i * 44}H${-52 + i * 12}Z`} fill="#24577a" /><path d={`M0 ${-92 - i * 46}L${52 - i * 12} ${-20 - i * 44}H4Z`} fill="#1a4463" /><path d={`M0 ${-92 - i * 46}L${20 - i * 4} ${-64 - i * 45}L8 ${-70 - i * 45}L-2 ${-60 - i * 45}L-12 ${-70 - i * 45}L${-20 + i * 4} ${-64 - i * 45}Z`} fill="#fff" /></g>)}</g>;

export const Y383ChairliftHalt: React.FC = () => {
  const t = useT(), v = (x: number) => (x < 0.4 ? x : x < 0.43 ? 0.4 + (x - 0.4) * 0.5 : x < 0.68 ? 0.415 : x < 0.76 ? 0.415 + ((x - 0.68) ** 2) / 0.16 : 0.455 + (x - 0.76)), D = (v(t) / v(1)) * GAP * 6, halt = ss(0.4, 0.43, t) * (1 - ss(0.7, 0.75, t)), dt = t - 0.415, sw = dt > 0 && dt < 0.33 ? 19 * Math.exp(-dt * 11) * Math.sin(dt * 62) : 0;
  const n = 11;
  return (
    <AbsoluteFill style={{background: '#cfe6f4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc4e6" /><stop offset="1" stopColor="#f2f9fc" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" /><circle cx={420} cy={240} r={92} fill="#ffb35c" /><circle cx={420} cy={240} r={140 + 8 * wave(t, 1)} fill="#ffb35c" opacity={0.2} />
        <path d="M-20 700L260 420L420 560L700 260L900 470L1080 340L1420 640L1940 420V1100H-20Z" fill="#a9cfe6" /><path d="M700 260L820 386L760 372L720 420L670 366L604 362ZM260 420L330 480L280 476L250 500L208 474ZM1080 340L1180 430L1110 416L1060 450L1010 398Z" fill="#fff" /><path d="M700 260L900 470L1080 340L1000 700H760Z" fill="#8fbbd8" opacity={0.6} />
        <path d="M-20 820L340 690L620 780L1060 560L1380 660L1700 440L1940 520V1100H-20Z" fill="#d6ebf6" /><path d="M1700 440L1940 520V1100H1500Z" fill="#c0dded" />
        <path d="M-20 1010C300 960 640 940 960 850S1560 640 1940 560V1100H-20Z" fill="#fff" /><path d="M-20 1050C400 1010 800 980 1150 880S1700 720 1940 660V1100H-20Z" fill="#e6f2f9" />
        {/* jejak ski */}
        <path d="M1500 760C1380 830 1480 880 1330 930S1180 1000 1060 1080M1516 764C1396 836 1496 886 1346 938S1196 1008 1080 1084" stroke="#b9d6e8" strokeWidth={5} fill="none" />
        {/* tiang */}
        {[593, 1327].map((x) => { const y = cab(x, 0), g = 1010 - x * 0.17; return <g key={x}><path d={`M${x - 19} ${g + 40}L${x - 9} ${y + 6}H${x + 9}L${x + 19} ${g + 40}Z`} fill="#e8743a" /><path d={`M${x + 2} ${g + 40}V${y + 6}H${x + 9}L${x + 19} ${g + 40}Z`} fill="#b9521f" /><g transform={`translate(${x} ${y}) rotate(-17)`}><rect x={-74} y={-4} width={148} height={16} rx={7} fill="#24577a" />{[-56, -28, 0, 28, 56].map((q) => <g key={q} transform={`translate(${q} -8) rotate(${(D / (GAP * 6)) * 360 * 16})`}><circle r={12} fill="#1a4463" /><path d="M-7 0H7" stroke="#cfe6f4" strokeWidth={4} /></g>)}</g></g>; })}
        {TR.filter((q) => q.x < 560 || q.x > 1000).map((q, i) => <Pine key={i} {...q} t={t} />)}
        {/* kabel */}
        <path d={`M${Array.from({length: 74}, (_, i) => { const x = -80 + i * 28; return `${x} ${cab(x, -15).toFixed(1)}`; }).join('L')}`} stroke="#1a3a54" strokeWidth={6} fill="none" />
        {/* kerusi */}
        {Array.from({length: n}, (_, i) => { const x = -200 + ((i * GAP + D) % (GAP * n)), y = cab(x, -15), a = sw * (1 + 0.2 * Math.sin(i * 2)) + 1.6 * wave(t, 2, i * 0.21); return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-15} y={-8} width={30} height={16} rx={6} fill="#1a4463" /><path d="M0 4V104Q0 116 12 116" stroke="#1a3a54" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-56 116H56V126H-56Z" fill="#1a3a54" /><path d="M-54 120V196Q-54 206 -44 206H54M54 120V170" stroke="#1a3a54" strokeWidth={7} fill="none" strokeLinecap="round" /><rect x={-50} y={134} width={100} height={48} rx={11} fill={halt > 0.5 ? '#f0533c' : ['#e8743a', '#24577a', '#ffb35c'][i % 3]} /><rect x={-50} y={186} width={112} height={18} rx={8} fill={halt > 0.5 ? '#c2331f' : ['#b9521f', '#1a4463', '#e8943a'][i % 3]} /><path d="M-40 144H30" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" /><path d="M-46 128Q0 118 46 128" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M54 204V226H20" stroke="#1a3a54" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
        {/* stesen */}
        <g transform="translate(150 900)"><ellipse cx={0} cy={50} rx={250} ry={20} fill="#b9d6e8" /><path d="M-170 48V-60H190V48Z" fill="#c98a5a" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-170 ${-36 + i * 24}H190`} stroke="#a86c40" strokeWidth={5} />)}<path d="M-210 -56L-150 -140H170L230 -56Z" fill="#fff" /><path d="M-210 -56H230L222 -36H-202Z" fill="#24577a" /><rect x={-130} y={-34} width={84} height={56} rx={6} fill={halt > 0.5 ? '#ffb0a0' : '#ffe6a8'} /><path d="M-88 -34V22" stroke="#a86c40" strokeWidth={7} /><rect x={10} y={-32} width={64} height={80} rx={5} fill="#24577a" /><g transform={`translate(136 -4) rotate(${(D / (GAP * 6)) * 360 * 5})`}><circle r={35} fill="#e8743a" /><circle r={24} fill="#fff" />{[0, 60, 120].map((a) => <path key={a} d="M-30 0H30" stroke="#e8743a" strokeWidth={7} transform={`rotate(${a})`} />)}</g>
          <path d="M0 -140V-184" stroke="#1a3a54" strokeWidth={8} /><circle cy={-194} r={17} fill={halt > 0.5 ? '#f0533c' : '#5fc49a'} />{halt > 0.02 && [0, 1].map((k) => { const q = (t * 10 + k / 2) % 1; return <circle key={k} cy={-194} r={20 + q * 70} fill="none" stroke="#f0533c" strokeWidth={8 * (1 - q) + 1} opacity={halt * (1 - q)} />; })}</g>
        {SN.map((q, i) => { const k = (t * q.k + q.p) % 1; return <circle key={i} cx={q.x + 46 * Math.sin(6.283 * (k + q.d))} cy={-20 + k * 1120} r={q.s} fill="#fff" opacity={0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
