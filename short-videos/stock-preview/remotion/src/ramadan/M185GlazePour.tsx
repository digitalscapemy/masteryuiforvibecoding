import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Glaze turquoise dituang atas mangkuk terbalik; lapisan licin mengalir turun, hujungnya berjari dan menitis ke besen. */
const CX = 1220, TOP = 392, R = 330, HB = 330;
const bowl = (v: number) => R * (0.2 + 0.8 * Math.pow(Math.sin((Math.min(1, v) * Math.PI) / 2), 0.62)); // v 0 kaki → 1 bibir
const Yb = (v: number) => TOP + v * HB;
const edge = (a: number, b: number, k: number) => { const o: string[] = []; for (let i = 0; i <= 30; i++) { const v = a + ((b - a) * i) / 30; o.push(`${(CX + k * bowl(v)).toFixed(1)} ${Yb(v).toFixed(1)}`); } return o; };
const BOWL = `M${edge(0, 1, -1).join('L')}A${R} 52 0 0 0 ${CX + R} ${Yb(1)}L${edge(0, 1, 1).reverse().join('L')}A${bowl(0)} 12 0 0 0 ${CX - bowl(0)} ${TOP}Z`;
const F = Array.from({length: 15}, (_, i) => ({u: -0.96 + (i * 1.92) / 14, p: (i * 0.381) % 1, k: 1 + (i % 2), l: 0.72 + ((i * 5) % 7) * 0.035}));

export const M185GlazePour: React.FC = () => {
  const t = useT();
  const front = F.map((f) => ({x: Math.sin((f.u * Math.PI) / 2 * 0.98), v: f.l + 0.05 * wave(t, 1, f.p) + (f.k > 1 ? 0.04 : 0)}));
  const P = (s: number, v: number) => { const r = bowl(v); return [CX + s * r, Yb(v) + Math.sqrt(Math.max(0, 1 - s * s)) * 52 * v]; };
  let g = `M${edge(0, front[0].v, -1).join('L')}`;
  front.forEach((f, i) => { const [x, y] = P(f.x, f.v), n = front[i + 1]; if (!n) { g += `L${x} ${y}`; return; } const [nx, ny] = P(n.x, n.v), mx = (x + nx) / 2, my = Math.min(y, ny) - Math.min(34 + 12 * ((i * 3) % 4), (nx - x) * 1.1); g += `L${x} ${y}C${x + (nx - x) * 0.28} ${y + 13} ${mx - (nx - x) * 0.24} ${my} ${mx} ${my}S${nx - (nx - x) * 0.28} ${ny + 13} ${nx} ${ny}`; });
  g += `L${edge(0, front[front.length - 1].v, 1).reverse().join('L')}A${bowl(0)} 12 0 0 0 ${CX - bowl(0)} ${TOP}Z`;
  const st = (y: number, o: number) => CX - 6 + Math.sin(y / 70 - t * TAU * 6) * 4 * (y / 400) + o;
  const stream = `M${CX - 34} 196C${CX - 24} 250 ${st(300, -17)} 280 ${st(330, -15)} 330L${st(TOP - 6, -20)} ${TOP - 6}H${st(TOP - 6, 26)}L${st(330, 15)} 330C${st(300, 17)} 280 ${CX + 22} 250 ${CX + 34} 196Z`;
  return (
    <AbsoluteFill style={{background: '#f0ece4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.6" cy="0.35" r="0.95"><stop offset="0" stopColor="#fffdf8" /><stop offset="0.6" stopColor="#ece4d6" /><stop offset="1" stopColor="#c9baa3" /></radialGradient>
          <linearGradient id="cl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9b69a" /><stop offset="0.3" stopColor="#fffaf0" /><stop offset="0.6" stopColor="#ecdcc3" /><stop offset="1" stopColor="#a88f6d" /></linearGradient>
          <linearGradient id="gz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#077684" /><stop offset="0.16" stopColor="#12a5ad" /><stop offset="0.34" stopColor="#5fe0dc" /><stop offset="0.55" stopColor="#13aab2" /><stop offset="0.85" stopColor="#066b7c" /><stop offset="1" stopColor="#1fb5b9" /></linearGradient>
          <linearGradient id="bs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a9296" /><stop offset="0.3" stopColor="#f5f8f8" /><stop offset="1" stopColor="#6b757b" /></linearGradient>
          <linearGradient id="jg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdfaf2" /><stop offset="0.6" stopColor="#dccfb8" /><stop offset="1" stopColor="#a89474" /></linearGradient>
          <radialGradient id="sh"><stop offset="0.3" stopColor="#4a3a24" stopOpacity="0.5" /><stop offset="1" stopColor="#4a3a24" stopOpacity="0" /></radialGradient>
          <clipPath id="g"><path d={g} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={`M0 930H${W}V1080H0Z`} fill="#b99f7b" /><path d={`M0 930H${W}V941H0Z`} fill="#e9d6b8" />
        {/* mangkuk siap di kiri */}
        {[[170, 0.8, '#13a0a8', '#7fe3de'], [370, 0.62, '#e9e2d2', '#ffffff'], [540, 0.72, '#22548f', '#7fb0e8']].map(([x, s, c, l], i) => <g key={i} transform={`translate(${x} 930) scale(${s})`}><ellipse cy={6} rx={130} ry={14} fill="url(#sh)" /><path d="M-120 -124C-112 -40 -60 -14 -36 -12V0H36V-12C60 -14 112 -40 120 -124Z" fill={c as string} /><path d="M-96 -110C-88 -56 -60 -34 -44 -28" stroke={l as string} strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.85} /><ellipse cy={-124} rx={120} ry={20} fill={l as string} /><ellipse cy={-121} rx={108} ry={15} fill={c as string} /></g>)}
        {/* besen + kaki tiga */}
        <ellipse cx={CX} cy={1010} rx={560} ry={44} fill="url(#sh)" />
        <path d={`M${CX - 470} 872C${CX - 460} 980 ${CX - 380} 1020 ${CX - 300} 1022H${CX + 300}C${CX + 380} 1020 ${CX + 460} 980 ${CX + 470} 872Z`} fill="url(#bs)" /><ellipse cx={CX} cy={872} rx={470} ry={82} fill="#7b858b" /><ellipse cx={CX} cy={876} rx={446} ry={70} fill="#0c8a96" />
        {[0, 1, 2, 3].map((k) => { const p = (t * 2 + k / 4) % 1; return <ellipse key={k} cx={CX} cy={880} rx={300 + p * 140} ry={44 + p * 23} fill="none" stroke="#7ff0ea" strokeWidth={5} opacity={0.65 * Math.sin(Math.PI * p)} />; })}
        <path d={`M${CX - 390} 866C${CX - 300} ${842 + wave(t, 1) * 4} ${CX - 200} 836 ${CX - 100} 834`} stroke="#c4fffa" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} />
        {[-190, 0, 190].map((x) => <g key={x}><path d={`M${CX + x - 9} ${740 + (x ? 0 : 22)}V${880 + (x ? 0 : 26)}H${CX + x + 9}V${740 + (x ? 0 : 22)}Z`} fill="#6b5a45" /><path d={`M${CX + x - 9} ${740}V${880}`} stroke="#b79c78" strokeWidth={5} /></g>)}
        <ellipse cx={CX} cy={756} rx={230} ry={30} fill="#8a745a" />
        {/* mangkuk terbalik */}
        <path d={BOWL} fill="url(#cl)" /><path d={`M${CX - R} ${Yb(1)}A${R} 52 0 0 0 ${CX + R} ${Yb(1)}`} stroke="#8f7654" strokeWidth={5} fill="none" /><path d={`M${CX - R + 12} ${Yb(1) - 14}A${R - 12} 50 0 0 0 ${CX + R - 12} ${Yb(1) - 14}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} />
        <path d={g} fill="#3a2c18" opacity={0.25} transform="translate(5 13)" clipPath="url(#bw)" /><path d={g} fill="url(#gz)" />
        <g clipPath="url(#g)">
          {Array.from({length: 13}, (_, i) => { const p = (t * 2 + i * 0.37) % 1, s = Math.sin(((-0.9 + (i * 1.8) / 12) * Math.PI) / 2), a = P(s, Math.max(0.02, p * 1.1 - 0.16)), b = P(s, Math.min(1, p * 1.1 + 0.1)), m = P(s, p * 1.1 - 0.02); return <path key={i} d={`M${a[0]} ${a[1]}Q${m[0]} ${m[1]} ${b[0]} ${b[1]}`} stroke={i % 3 ? '#a8fff6' : '#fff'} strokeWidth={13 - (i % 3) * 3} strokeLinecap="round" fill="none" opacity={0.42 * Math.sin(Math.PI * p)} />; })}
          {[0, 1, 2].map((k) => { const p = (t * 2 + k / 3) % 1, v = p * 0.95; return <path key={k} d={`M${CX - bowl(v)} ${Yb(v)}A${bowl(v)} ${52 * v + 6} 0 0 0 ${CX + bowl(v)} ${Yb(v)}`} stroke="#055e6e" strokeWidth={9} fill="none" opacity={0.3 * Math.sin(Math.PI * p)} />; })}
          <path d={`M${edge(0.08, 0.86, -0.72).join('L')}`} stroke="#fff" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.72} /><path d={`M${edge(0.16, 0.6, -0.5).join('L')}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.5} /><path d={`M${edge(0.2, 0.9, 0.9).join('L')}`} stroke="#9ff5ee" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6} />
        </g>
        {/* titis dari hujung jari */}
        {F.map((f, i) => { const s = front[i].x, [x, y0] = P(s, front[i].v), [, rim] = P(s, 1), p = (t * f.k + f.p) % 1, q1 = Math.min(1, p / 0.55), q2 = Math.max(0, (p - 0.55) / 0.45), y = y0 + (rim - y0 + 8) * q1, yy = y + (884 - y) * q2 * q2, xx = x + s * (R - bowl(front[i].v)) * q1; return <g key={i}>{q2 <= 0 && <path d={`M${x} ${y0 - 6}L${xx} ${y}`} stroke="#13a6ae" strokeWidth={9} strokeLinecap="round" opacity={0.95} />}<path transform={`translate(${xx} ${yy}) scale(${Math.min(1, p * 8) * (q2 > 0.96 ? (1 - q2) / 0.04 : 1)})`} d="M0 -22C6 -8 12 -2 12 6A12 12 0 0 1 -12 6C-12 -2 -6 -8 0 -22Z" fill="#14a9b1" /><circle cx={xx - 4} cy={yy + 2} r={3} fill="#e6fffc" opacity={q2 > 0.9 || p < 0.1 ? 0 : 0.9} /></g>; })}
        {/* jag + aliran */}
        <path d={stream} fill="url(#gz)" /><path d={`M${CX - 14} 214C${CX - 10} 260 ${st(330, -7)} 300 ${st(TOP - 10, -9)} ${TOP - 12}`} stroke="#d8fffb" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        {[0, 1].map((k) => { const p = (t * 3 + k / 2) % 1; return <ellipse key={k} cx={CX} cy={TOP - 2} rx={20 + p * 44} ry={5 + p * 8} fill="none" stroke="#c4fffa" strokeWidth={5} opacity={(1 - p) * Math.min(1, p * 5)} />; })}
        <g transform={`translate(${CX} 190) rotate(${wave(t, 1) * 1.4})`}><path d="M-46 8C-30 -14 20 -26 60 -60C130 -128 190 -190 330 -230L420 -40C330 40 200 66 100 44C50 32 4 30 -46 8Z" fill="url(#jg)" stroke="#9c8766" strokeWidth={3} /><path d="M-46 8C-30 -14 20 -26 60 -60C80 -40 60 10 20 24C-6 24 -26 18 -46 8Z" fill="#12a5ad" /><path d="M110 -84C170 -140 230 -176 310 -200" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.8} /><path d="M330 -70C460 -100 520 -20 400 40" stroke="#c9b797" strokeWidth={30} fill="none" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
