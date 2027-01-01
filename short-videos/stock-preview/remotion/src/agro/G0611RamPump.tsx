import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Keratan teknikal rata: injap buangan dan injap hantar berdenyut, air naik ke tangki atas bukit. */
export const G0611RamPump: React.FC = () => {
  const t = useT();
  const k = fr(t * 8), w = 1 - ss(0.35, 0.5, k) + ss(0.82, 0.95, k), d = ss(0.45, 0.55, k) * (1 - ss(0.75, 0.88, k));
  const Flow = (p: string, wd: number, n: number, key: string, o = 1) => <g key={key} fill="none" strokeLinecap="round"><path d={p} stroke="#5b1d16" strokeWidth={wd + 18} /><path d={p} stroke="#2f8fc4" strokeWidth={wd} /><path d={p} stroke="#bfe9fb" strokeWidth={wd * 0.18} strokeDasharray="34 66" strokeDashoffset={-t * 100 * n} opacity={o} transform={`translate(0 ${-wd * 0.18})`} /><path d={p} stroke="#8fd3f0" strokeWidth={wd * 0.16} strokeDasharray="20 80" strokeDashoffset={-t * 100 * (n + 2)} opacity={o} transform={`translate(0 ${wd * 0.2})`} /></g>;
  return (
    <Sv bg="#f7ead2">
      <defs><G id="sk" c={['#fbf1dc', '#f3dcb6']} /><G id="wa" c={['#7cc9ea', '#2f8fc4']} /><G id="ai" c={['#fff6dd', '#ffe2a6']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <path d="M0 360C180 330 300 420 420 560C520 680 640 770 900 790C1200 810 1330 640 1480 440C1590 300 1740 260 1920 250V1080H0Z" fill="#b9cf8a" /><path d="M0 410C170 384 280 470 400 610C500 730 640 820 900 838C1220 852 1380 690 1520 490C1620 350 1760 310 1920 300V1080H0Z" fill="#a8683f" /><path d="M0 640C240 660 420 860 900 920C1300 950 1560 720 1920 600V1080H0Z" fill="#8a4f30" />
      {R(26, (i) => <ellipse key={i} cx={(i * 331) % W} cy={880 + ((i * 97) % 180)} rx={18 + (i % 4) * 9} ry={10 + (i % 3) * 5} fill={i % 2 ? '#a8683f' : '#6d3b22'} opacity={0.7} />)}
      {/* mata air kiri */}
      <path d="M-10 318H250V402Q120 430 -10 420Z" fill="url(#wa)" /><path d={wl(-10, 250, 30, (x) => 318 + 4 * Math.sin(TAU * (x / 130 - 3 * t)))} stroke="#fff" strokeWidth={6} fill="none" /><path d="M250 300V430H226" stroke="#7d8a8f" strokeWidth={18} fill="none" />
      {Flow('M236 380C330 400 400 560 500 690C560 766 620 800 700 800H1060', 50, 8, 'a', 0.4 + 0.6 * w)}
      {/* paip hantar */}
      {Flow('M1010 690H1190C1290 690 1360 600 1440 480C1500 390 1560 300 1560 190H1640', 26, 5, 'b', 0.5 + 0.5 * d)}
      {/* tangki atas */}
      <path d="M1640 320H1880M1660 320V300M1860 320V300" stroke="#5b1d16" strokeWidth={12} /><rect x={1610} y={150} width={280} height={166} rx={14} fill="#f7ead2" stroke="#5b1d16" strokeWidth={9} /><clipPath id="tk"><rect x={1616} y={156} width={268} height={154} rx={10} /></clipPath><g clipPath="url(#tk)"><path d={wl(1600, 1900, 30, (x) => 214 + 6 * Math.sin(TAU * (x / 150 + 2 * t))) + 'V330H1600Z'} fill="url(#wa)" /><path d={`M1640 190q16 4 16 ${30}`} stroke="#5fb8e0" strokeWidth={14 + 8 * d} fill="none" strokeLinecap="round" /></g>
      {/* badan pam */}
      <g transform={`translate(${2 * (1 - w) * hp(k)} 0)`}>
        <path d="M690 740H1090V860H690Z" fill="#c0402f" stroke="#5b1d16" strokeWidth={9} strokeLinejoin="round" /><path d="M700 766H1066V834H700Z" fill="url(#wa)" /><path d="M690 720V880M1090 740V860" stroke="#5b1d16" strokeWidth={20} />
        {R(7, (i) => { const u = fr(t * 8 + i / 7); return <circle key={i} cx={710 + u * 340} cy={785 + ((i * 17) % 32)} r={6} fill="#e6f8ff" opacity={hp(u)} />; })}
        {/* injap buangan */}
        <path d="M760 740V672H726V650H874V672H840V740" fill="#d85a43" stroke="#5b1d16" strokeWidth={8} /><rect x={766} y={668} width={68} height={92} fill="url(#wa)" opacity={0.35 + 0.65 * w} />
        <g transform={`translate(0 ${18 * w})`}><path d="M800 590V742" stroke="#3b4348" strokeWidth={13} /><rect x={752} y={722} width={96} height={18} rx={6} fill="#f1c24b" stroke="#5b1d16" strokeWidth={5} /><rect x={776} y={586} width={48} height={16} rx={6} fill="#f1c24b" stroke="#5b1d16" strokeWidth={5} /></g><path d={pa(R(13, (i) => [800 + (i % 2 ? 22 : -22), 604 + i * (3.6 + 1.4 * w)]), '')} stroke="#3b4348" strokeWidth={5} fill="none" />
        {R(16, (i) => { const u = fr(k - 0.02 + i / 40), s = i % 2 ? 1 : -1; return <circle key={i} cx={800 + s * (40 + u * (60 + (i * 13) % 70))} cy={650 - 150 * u * (1.2 - u * 1.5) * (0.6 + (i % 5) * 0.2)} r={9 * w * hp(u)} fill={i % 3 ? '#4fb0dc' : '#dff5ff'} />; })}
        {/* kebuk udara */}
        <path d="M905 742V560C905 400 1075 400 1075 560V742Z" fill="#c0402f" stroke="#5b1d16" strokeWidth={9} /><path d="M925 728V562C925 428 1055 428 1055 562V728Z" fill="url(#ai)" /><clipPath id="ac"><path d="M925 728V562C925 428 1055 428 1055 562V728Z" /></clipPath>
        <g clipPath="url(#ac)"><path d={wl(900, 1080, 20, (x) => 636 - 34 * d + 5 * Math.sin(TAU * (x / 90 + 4 * t))) + 'V740H900Z'} fill="url(#wa)" />{R(9, (i) => <circle key={i} cx={946 + (i % 3) * 44} cy={480 + Math.floor(i / 3) * (46 - 12 * d)} r={7} fill="#e7a63a" opacity={0.75} />)}</g>
        <path d="M945 740H1035" stroke="#5b1d16" strokeWidth={10} /><g transform={`translate(950 736) rotate(${-46 * d})`}><rect x={0} y={-8} width={84} height={14} rx={6} fill="#f1c24b" stroke="#5b1d16" strokeWidth={4} /></g>
        {R(5, (i) => { const u = fr(k + i / 12); return <circle key={i} cx={975 + i * 14} cy={724 - 70 * u} r={6 * d} fill="#eafaff" />; })}
        {[[700, 0], [1078, 0]].map(([x], i) => R(3, (j) => <circle key={`${i}${j}`} cx={x + 2} cy={764 + j * 36} r={6} fill="#f1c24b" />))}
        <path d="M710 866L680 930H1100L1070 866Z" fill="#9aa5a8" stroke="#5b1d16" strokeWidth={8} strokeLinejoin="round" /></g>
      {/* gelombang tekanan */}
      {[0, 1, 2].map((i) => { const u = Math.min(1, Math.max(0, (k - 0.42 - i * 0.07) * 2.4)); return <path key={i} d={`M${850 - 130 * u} ${560 - 60 * i - 20}q-20 -26 0 -52`} stroke="#c0402f" strokeWidth={7} fill="none" strokeLinecap="round" opacity={u > 0 ? hp(u) : 0} />; })}
      {[[1345, 640, 1], [1450, 520, 0.75], [1262, 720, 0.7], [560, 740, 0.75]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * wave(t, 1, i * 0.3)})`}><rect x={-8} y={-50} width={16} height={60} fill="#6d3b22" /><path d="M0 -190L62 -42H-62Z" fill="#4f7d45" /><path d="M0 -190L0 -42H-62Z" fill="#6b9a56" /></g>)}
    </Sv>
  );
};
