import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

/** suis bilah gergasi membuka litar dengan selamat | bilah turun naik, arka */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const k = trap(t, 0.08, 0.2, 0.56, 0.68), A = -44 * k - 2, on = 1 - ss(0.1, 0.35, k), BX = 380, BY = 720, LN = 560, sp = Math.max(pulse(t, 0.1, 0.018), pulse(t, 0.66, 0.018)), dg = (x: number, y: number, c: string) => <g><circle cx={x} cy={y} r={20} fill={sh(c, -0.3)} /><circle cx={x} cy={y} r={15} fill={c} /><path d={`M${x - 11} ${y - 7}L${x + 11} ${y + 7}`} stroke={sh(c, -0.5)} strokeWidth={5} /></g>;
return <>
  <Bg c={['#3f6f5f', '#2c5448', '#1c3a33']} />{N(9).map((j) => N(16).map((i) => <circle key={`${i}${j}`} cx={60 + i * 120} cy={60 + j * 120} r={5} fill="#5a8f7c" opacity={0.4} />))}<rect x={170} y={610} width={1010} height={340} rx={28} fill="#10241f" opacity={0.5} transform="translate(12 20)" /><rect x={170} y={610} width={1010} height={340} rx={28} fill="#6b3f26" /><rect x={196} y={634} width={958} height={292} rx={18} fill="#875334" />{N(6).map((i) => <path key={i} d={`M200 ${668 + i * 46}Q520 ${648 + i * 46} 760 ${672 + i * 46}T1150 ${664 + i * 46}`} stroke="#6b3f26" strokeWidth={5} fill="none" opacity={0.6} />)}{dg(226, 664, '#d9a94a')}{dg(1124, 664, '#d9a94a')}{dg(226, 896, '#d9a94a')}{dg(1124, 896, '#d9a94a')}
  <path d="M170 850H100V330Q100 250 180 250H250" stroke="#d98a3a" strokeWidth={19} fill="none" /><path d="M1180 850H1260V420" stroke="#d98a3a" strokeWidth={19} fill="none" />{N(12).map((i) => { const u = mod(i / 12 + t * 3), L = 1030, d = u * L, p = d < 80 ? [180 - d, 850] : d < 600 ? [100, 850 - (d - 80)] : d < 1030 && d < 720 ? [100 + (d - 600) * 0.66, 330 - (d - 600) * 0.66] : [180 + (d - 720) * 0.23, 250]; return <circle key={i} cx={p[0]} cy={p[1]} r={7} fill="#fff3b0" opacity={on * 0.9} />; })}
  <path d="M420 250H560V80H1440V404H1310" stroke="#d98a3a" strokeWidth={19} fill="none" strokeLinejoin="round" /><rect x={240} y={186} width={190} height={128} rx={18} fill="#1f1a1a" /><rect x={240} y={186} width={70} height={128} rx={18} fill="#d9a94a" /><rect x={256} y={202} width={150} height={20} rx={10} fill="#fff" opacity={0.25} />{N(3).map((i) => <rect key={i} x={326 + i * 30} y={242} width={18} height={44} rx={5} fill={cm('#4a5a50', '#9dffb0', on)} />)}<rect x={428} y={224} width={18} height={52} rx={5} fill="#b98a2e" />
  <g transform="translate(1260 330)"><Gl x={0} y={-50} r={360} c="#9dffb0" o={0.85 * on} /><path d="M-62 92H62V54H-62Z" fill="#d9a94a" /><path d="M-62 74H62" stroke="#8a6420" strokeWidth={7} /><path d="M-58 54C-58 10 -108 -14 -108 -80A108 108 0 0 1 108 -80C108 -14 58 10 58 54Z" fill={cm('#5a7a70', '#c9ffd2', on)} opacity={0.9} /><path d={`M-26 50V-30L-12 -70L0 -40L12 -70L26 -30V50`} stroke={cm('#3a524a', '#ffffff', on)} strokeWidth={9} fill="none" strokeLinejoin="round" /><path d="M-76 -96Q-66 -150 -14 -160" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} /></g>
  <path d="M300 860H460V820H300Z" fill="#b98a2e" /><path d="M330 820V700H430V820Z" fill="#d9a94a" /><path d="M330 820V700H352V820Z" fill="#f5d68a" /><path d="M850 860H1010V820H850Z" fill="#b98a2e" />
  <g transform={`rotate(${A} ${BX} ${BY})`}><path d={`M${BX - 46} ${BY - 23}H${BX + LN + 30}V${BY + 23}H${BX - 46}Z`} fill="#c9783a" /><path d={`M${BX - 46} ${BY - 23}H${BX + LN + 30}V${BY - 9}H${BX - 46}Z`} fill="#f2b27a" /><path d={`M${BX + LN + 20} ${BY - 17}h70v34h-70Z`} fill="#b98a2e" /><rect x={BX + LN + 80} y={BY - 38} width={210} height={76} rx={36} fill="#1f1a1a" /><rect x={BX + LN + 96} y={BY - 28} width={176} height={18} rx={9} fill="#5a4f4f" /></g><circle cx={BX} cy={BY} r={38} fill="#8a6420" /><circle cx={BX} cy={BY} r={27} fill="#f5d68a" /><path d={`M${BX - 18} ${BY}h36`} stroke="#8a6420" strokeWidth={7} transform={`rotate(${A} ${BX} ${BY})`} />
  <path d="M890 820V676L876 656H920L912 676V820Z" fill="#d9a94a" /><path d="M948 820V676L940 656H984L970 676V820Z" fill="#f5d68a" opacity={0.96} />
  {sp > 0.03 && <g opacity={sp}><Gl x={930} y={680} r={260} c="#d9f6ff" />{N(5).map((j) => <path key={j} d={pl(N(7).map((i) => [930 + (j - 2) * 16 * i * 0.5 + ((i * 37 + j * 53 + Math.floor(t * 120) * 29) % 40 - 20), 690 - i * 34])).replace('Z', '')} stroke={j % 2 ? '#fff' : '#8fe0ff'} strokeWidth={7} fill="none" strokeLinejoin="round" />)}</g>}
</>;
};

export const Z0789KnifeSwitch: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
