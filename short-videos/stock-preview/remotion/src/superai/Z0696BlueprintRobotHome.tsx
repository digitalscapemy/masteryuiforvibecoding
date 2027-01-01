import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** pelan rumah dengan laluan peranti bergerak | titik bergerak, pintu buka */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const ln2 = '#e6f1ff', door = (x: number, y: number, r: number, L: number, ph: number, k: number, fx = 1) => { const o = trap(mod(t + ph), 0.05, 0.16, 0.34, 0.46) * 82; return <g key={k} transform={`translate(${x} ${y}) rotate(${r}) scale(1 ${fx})`}><rect x={-2} y={-11} width={L + 4} height={22} fill="#0f4a94" /><path d={`M${L} 0A${L} ${L} 0 0 1 0 ${L}`} stroke={ln2} strokeWidth={2.5} strokeDasharray="6 7" fill="none" opacity={0.7} /><rect width={L} height={8} y={-4} fill="#ffd76a" transform={`rotate(${o})`} /></g>; };
const PA = [[300, 760], [300, 560], [560, 560], [560, 300], [860, 300], [860, 560], [860, 790], [560, 790], [560, 560], [300, 560]], LL = PA.map((p, i) => { const q = PA[(i + 1) % PA.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); }), TT = LL.reduce((a, b) => a + b, 0), at = (u: number) => { let s = mod(u) * TT; for (let i = 0; i < LL.length; i++) { if (s <= LL[i]) { const p = PA[i], q = PA[(i + 1) % PA.length]; return [mix(p[0], q[0], s / LL[i]), mix(p[1], q[1], s / LL[i])]; } s -= LL[i]; } return PA[0]; };
const B = at(t);
return <>
  <rect width={W} height={H} fill="#0f4a94" /><path d={N(49).map((i) => `M${i * 40} 0V1080`).join('') + N(28).map((i) => `M0 ${i * 40}H1920`).join('')} stroke="#fff" strokeWidth={1} opacity={0.14} />
  {N(4).map((i) => { const u = mod(t * 2 + i / 4); return <circle key={i} cx={700} cy={430} r={40 + u * 480} fill="none" stroke="#7fd0ff" strokeWidth={3} opacity={0.5 * (1 - u)} />; })}
  <g stroke={ln2} strokeWidth={17} fill="none" strokeLinejoin="miter"><path d="M150 150H1050V930H150Z" /><path d="M430 150V440M430 640V930M150 460H430M700 150V220M700 380V480M700 640V930M700 480H1050" /></g><path d="M150 150H1050V930H150Z" stroke="#0f4a94" strokeWidth={5} fill="none" />
  {[[230, 150, 130, 0], [800, 150, 160, 0], [1050, 560, 200, 90], [150, 620, 160, 90], [500, 930, 140, 0]].map(([x, y, L, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect y={-11} width={L} height={22} fill="#0f4a94" stroke={ln2} strokeWidth={4} /><path d={`M0 0H${L}`} stroke={ln2} strokeWidth={3} /></g>)}
  {door(430, 500, 90, 100, 0.0, 0)}{door(700, 240, 90, 110, 0.7, 1, -1)}{door(700, 500, 90, 110, 0.45, 2)}{door(210, 930, 0, 100, 0.2, 3, -1)}
  <g stroke={ln2} strokeWidth={4} fill="none"><path d="M180 190H390V330H180ZM190 200H270V250H190ZM300 200H380V250H300ZM180 270H390" /><path d="M470 190H640V250H470ZM490 190V250M530 205h0M600 220a14 14 0 1 0 .1 0M550 220a14 14 0 1 0 .1 0" /><path d="M780 190H1010V270H780ZM790 200H885V260H790ZM905 200H1000V260H905Z" /><circle cx={940} cy={390} r={52} /><path d="M180 720H240V900H180ZM190 740H230M190 880H230" /><path d="M480 700a60 60 0 1 0 .1 0M760 700H1010V900H760ZM780 720H990V880H780ZM850 800a34 24 0 1 0 .1 0" /></g>
  <path d={pl(PA)} stroke="#ffd76a" strokeWidth={5} fill="none" strokeDasharray="4 16" strokeLinecap="round" strokeLinejoin="round" strokeDashoffset={-t * 20 * 20} />
  <circle cx={B[0]} cy={B[1]} r={34} fill="#0f4a94" stroke="#ffd76a" strokeWidth={7} /><circle cx={B[0]} cy={B[1]} r={13} fill="#ffd76a" /><path d="M0 -24V-34" stroke="#ffd76a" strokeWidth={6} transform={`translate(${B[0]} ${B[1]}) rotate(${360 * 6 * t})`} />
  {[[300, 390], [560, 380], [940, 390], [880, 800], [210, 810], [480, 760], [700, 430]].map(([x, y], i) => { const near = Math.exp(-((Math.hypot(x - B[0], y - B[1]) / 190) ** 2)); return <g key={i}><Gl x={x} y={y} r={90} c="#ffe9a0" o={0.15 + 0.85 * near} /><circle cx={x} cy={y} r={17} fill={cm('#0f4a94', '#ffe9a0', near)} stroke={ln2} strokeWidth={4} /><path d={`M${x - 7} ${y}h14M${x} ${y - 7}v14`} stroke={cm('#e6f1ff', '#0f4a94', near)} strokeWidth={4} /></g>; })}
  <g stroke="#9fc8ff" strokeWidth={3} fill="none"><path d="M150 1000H1050M150 984v32M1050 984v32M430 990v20M700 990v20M1120 150V930M1104 150h32M1104 930h32M1110 480h20" /></g>
</>;
};

export const Z0696BlueprintRobotHome: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
