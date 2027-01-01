import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

const Rt: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-12 -56C-22 -90 -46 -100 -58 -122M0 -58C0 -100 -8 -120 -4 -146M12 -56C22 -90 44 -98 60 -116" stroke="#5f9a5c" strokeWidth={11} strokeLinecap="round" fill="none" /><path d="M-70 -8C-70 -50 -36 -66 0 -66C36 -66 70 -50 70 -8C70 34 30 54 8 66C4 84 2 92 -4 104C-6 88 -6 78 -8 66C-30 54 -70 34 -70 -8Z" fill="#f0c65e" /><path d="M-70 -8C-70 -50 -36 -66 0 -66C36 -66 70 -50 70 -8C40 8 18 -8 0 2C-20 10 -44 -6 -70 -8Z" fill="#8a4a9c" /><path d="M-52 -26C-44 -46 -24 -54 -6 -55" stroke="#d9a5e6" strokeWidth={8} strokeLinecap="round" fill="none" /><path d="M-40 26q14 8 28 4M14 36q12 0 22 -8" stroke="#b98a2e" strokeWidth={5} strokeLinecap="round" fill="none" /></g>;
const Pine: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-9} y={-20} width={18} height={40} fill="#5b4038" /><path d="M0 -250L46 -160H24L68 -90H38L86 -10H-86L-38 -90H-68L-24 -160H-46Z" fill="#2f6470" /><path d="M0 -250L46 -160Q20 -176 0 -160Q-20 -176 -46 -160ZM-30 -96Q0 -116 30 -96L68 -90Q40 -112 20 -140H-20Q-40 -112 -68 -90ZM-86 -10Q-50 -34 0 -22Q50 -34 86 -10L60 -50Q0 -66 -60 -50Z" fill="#f5faff" /></g>;
const House: React.FC<{x: number; y: number; s: number; c: string; t: number}> = ({x, y, s, c, t}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-90} y={-110} width={180} height={110} fill={c} /><path d="M-112 -104L0 -196L112 -104Z" fill="#8c3a3a" /><path d="M-118 -98L0 -204L118 -98L96 -104L0 -178L-96 -104Z" fill="#f5faff" /><rect x={40} y={-196} width={24} height={52} fill="#6b3a3a" />{R(3).map((i) => { const q = fr(t * 2 + i / 3); return <circle key={i} cx={52 + Math.sin(q * 5) * 10} cy={-206 - q * 110} r={10 + q * 20} fill="#fff" opacity={0.6 * Math.sin(q * Math.PI)} />; })}<rect x={-62} y={-82} width={40} height={42} fill="#ffdf8a" stroke="#fff" strokeWidth={6} /><rect x={20} y={-82} width={40} height={42} fill="#ffdf8a" stroke="#fff" strokeWidth={6} /></g>;
export const G0215RutabagaSled: React.FC = () => {
  const t = useT(), r = mulberry32(19), sf = (p: number, k: number) => -fr(t * k) * p;
  return (
    <Svg>
      <defs><Lg id="s" c={['#8fb9d8', '#c8dfea', '#fbe6d4']} /><Lg id="g" c={['#ffffff', '#cfe2f1']} /></defs><rect width={W} height={H} fill="url(#s)" />
      <circle cx={1560} cy={250} r={80} fill="#fff4d6" opacity={0.9} />
      <g transform={`translate(${sf(960, 1)} 0)`}>{[0, 960, 1920].map((o) => <g key={o} transform={`translate(${o} 0)`}><path d="M0 620C160 480 300 470 480 560S820 660 960 620V1080H0Z" fill="#b5d0e4" />{[90, 210, 640, 860].map((x, i) => <Pine key={x} x={x} y={600 + (i % 2) * 20} s={0.5} />)}</g>)}</g>
      <g transform={`translate(${sf(1200, 2)} 0)`}>{[0, 1200, 2400].map((o) => <g key={o} transform={`translate(${o} 0)`}><path d="M0 720C260 640 520 660 760 710S1080 760 1200 720V1080H0Z" fill="#dcebf5" /><House x={250} y={710} s={1.05} c="#c9504a" t={t} /><House x={720} y={726} s={0.85} c="#e0b04a" t={t} />{[90, 430, 940, 1090].map((x, i) => <Pine key={x} x={x} y={740} s={0.8 + (i % 2) * 0.2} />)}<path d="M480 742h360M500 720v36M570 720v36M640 720v36M710 720v36M780 720v36" stroke="#7d5a48" strokeWidth={8} /></g>)}</g>
      <path d="M0 830C500 800 1300 846 1920 816V1080H0Z" fill="url(#g)" />
      <g transform={`translate(${sf(480, 8)} 0)`}>{R(6).map((i) => <path key={i} d={`M${i * 480} 1000q90 -14 180 0M${i * 480 + 250} 940q60 -10 120 0`} stroke="#a9c8e0" strokeWidth={9} strokeLinecap="round" fill="none" />)}</g>
      <g transform={`translate(1130 ${905 + wave(t, 4) * 7}) rotate(${wave(t, 4, 0.2) * 1.8})`}>
        <ellipse cy={56} rx={420} ry={22} fill="#8fb0cc" opacity={0.6} />
        {[[-190, -150, 1, -18], [-70, -168, 1.1, 8], [60, -160, 1.05, -6], [185, -148, 1, 20], [-130, -262, 1, 14], [0, -286, 1.1, -10], [130, -258, 1, 6], [-50, -380, 0.95, 20], [72, -372, 0.95, -16]].sort((a, b) => a[1] - b[1]).map(([x, y, s, a], i) => <Rt key={i} x={x} y={y + Math.abs(wave(t, 4, i * 0.1)) * -7} s={s} a={a + wave(t, 4, i * 0.13) * 3} />)}
        <path d="M-310 -96H290V-60H-310Z" fill="#a8683c" /><path d="M-310 -96H290V-84H-310Z" fill="#cf8a52" />{[-250, -100, 60, 220].map((x) => <rect key={x} x={x} y={-62} width={20} height={88} fill="#8b5230" />)}<path d="M-330 34H330C410 34 440 -30 400 -90C384 -112 350 -104 352 -78" stroke="#6b3d26" strokeWidth={20} strokeLinecap="round" fill="none" /><path d="M-310 -96C-322 -190 -316 -250 -306 -300M290 -96C302 -170 300 -210 292 -250" stroke="#8b5230" strokeWidth={17} strokeLinecap="round" />
        <path d={`M396 -60C520 ${-90 + wave(t, 4) * 8} 660 -120 860 -130`} stroke="#b3573c" strokeWidth={9} fill="none" />
      </g>
      {R(110).map((i) => { const z = 1 + (i % 3), X = fr(r() - t * z), Y = fr(r() + t * z); return <circle key={i} cx={X * 2000 - 40} cy={Y * 1120 - 20} r={2.5 + z * 2.2} fill="#fff" opacity={0.9} />; })}
    </Svg>
  );
};
