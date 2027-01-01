import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Kaca: uncang kompos dalam balang, lajur buih bergulung dua arus, warna teh merebak. */
const r = mulberry32(21), X = 1240, BB = R(190, () => ({p: r(), o: (r() - 0.5), s: 3 + r() * 10, k: 2 + Math.floor(r() * 3), c: r()}));
export const G0671CompostTea: React.FC = () => {
  const t = useT();
  const sw = 7 * wave(t, 2), jar = `M${X - 290} 250V820Q${X - 290} 920 ${X - 190} 920H${X + 190}Q${X + 290} 920 ${X + 290} 820V250Z`;
  return (
    <Sv bg="#123a3c">
      <defs><G id="b" r c={['#3f7f7c', '#1c4a4c', '#0b2426']} u="0.62 0.4 0.85" /><G id="te" c={['#e0a04a', '#b36a22 1 .5', '#6f3a12']} /><G id="gl" h c={['#ffffff .55', '#ffffff .08 .1', '#ffffff .02 .75', '#ffffff .3 .93', '#ffffff .5']} /><G id="wd" c={['#8a5a34', '#5a3820']} /><G id="bg" r c={['#a8804e', '#6b4a2a', '#3f2a18']} u="0.4 0.35 0.8" /><G id="lt" r c={['#ffe0a0 .5', '#ffe0a0 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      <path d="M0 360H900M0 380H900" stroke="#2c5f60" strokeWidth={9} />{[[110, 120], [260, 170], [420, 110], [590, 150], [740, 100]].map(([x, h], i) => <g key={i}><rect x={x - 44} y={354 - h} width={88} height={h} rx={12} fill={['#2f6a68', '#3f7f6a', '#2a5a62', '#4a8a74', '#2f6a68'][i]} /><rect x={x - 34} y={340 - h} width={68} height={18} rx={6} fill="#c98a4a" opacity={0.7} /></g>)}
      <rect y={920} width={W} height={170} fill="url(#wd)" /><path d="M0 924H1920" stroke="#c98f5c" strokeWidth={7} />{R(10, (i) => <path key={i} d={`M${i * 210 - 40} ${960 + (i % 3) * 34}q90 -9 180 2`} stroke="#3a2212" strokeWidth={4} fill="none" opacity={0.6} />)}<ellipse cx={X} cy={940} rx={380} ry={26} fill="#1c0f08" opacity={0.5} /><ellipse cx={X} cy={560} rx={520} ry={460} fill="url(#lt)" />
      {/* cecair */}
      <clipPath id="j"><path d={jar} /></clipPath><g clipPath="url(#j)"><path d={wl(X - 300, X + 300, 40, (x) => 372 + 7 * Math.sin(TAU * (x / 150 + 3 * t)) + 4 * Math.sin(TAU * (x / 75 - 4 * t))) + `V930H${X - 300}Z`} fill="url(#te)" />
        {R(7, (i) => { const s = i % 2 ? 1 : -1, d = `M${X + s * 20} 860C${X + s * 40} 620 ${X + s * 60} 430 ${X + s * (150 + i * 10)} 420C${X + s * (270 + i * 4)} 430 ${X + s * (270 - i * 8)} 760 ${X + s * (190 - i * 10)} 850C${X + s * 120} 900 ${X + s * 50} 890 ${X + s * 20} 860Z`; return <path key={i} d={d} stroke={i % 3 ? '#f2c06a' : '#7a3f12'} strokeWidth={9 + i * 2} strokeDasharray="130 190" strokeDashoffset={-t * 320 * 2 - i * 60} strokeLinecap="round" fill="none" opacity={0.28} />; })}
        {/* uncang */}
        <g transform={`rotate(${sw * 0.5} ${X + 110} 250)`}><path d={`M${X + 110} 240V470`} stroke="#e9dcc0" strokeWidth={8} /><path d={`M${X + 84} 470C${X + 30} 520 ${X + 8} 640 ${X + 40} 720C${X + 70} 770 ${X + 170} 770 ${X + 192} 716C${X + 220} 640 ${X + 196} 520 ${X + 136} 470Z`} fill="url(#bg)" stroke="#2c1a0e" strokeWidth={5} />{R(8, (i) => <path key={i} d={`M${X + 62 + i * 15} ${500 + Math.abs(i - 3.5) * 8}Q${X + 40 + i * 21} 630 ${X + 62 + i * 15} ${748 - Math.abs(i - 3.5) * 5}`} stroke="#e9cf9a" strokeWidth={3} fill="none" opacity={0.5} />)}{R(7, (i) => <path key={i} d={`M${X + 34 - (i % 2) * 6} ${540 + i * 30}Q${X + 112} ${560 + i * 30} ${X + 196} ${540 + i * 30}`} stroke="#e9cf9a" strokeWidth={3} fill="none" opacity={0.5} />)}<path d={`M${X + 82} 474H${X + 140}`} stroke="#e9dcc0" strokeWidth={15} strokeLinecap="round" /></g>
        {R(14, (i) => { const u = fr(t * 2 + i * 0.381); return <circle key={i} cx={X + 40 + ((i * 41) % 150) - 60 * u} cy={740 + 90 * u} r={16 + 26 * u} fill="#4f260c" opacity={0.16 * hp(u)} />; })}
        {/* batu udara + buih */}
        <rect x={X - 130} y={868} width={170} height={34} rx={15} fill="#9fc0c8" stroke="#4f7480" strokeWidth={4} />
        {BB.map((b, i) => { const u = fr(t * b.k + b.p), sp = 40 + 210 * u ** 1.6, x = X - 45 + b.o * 2 * sp + 12 * Math.sin(u * 16 + b.p * 9), y = 866 - 486 * u; return <g key={i}><circle cx={x} cy={y} r={b.s * (0.5 + 0.6 * u)} fill="#ffeec2" opacity={0.42} stroke="#fff8e0" strokeWidth={2} /><circle cx={x - b.s * 0.25} cy={y - b.s * 0.3} r={b.s * 0.2} fill="#fff" /></g>; })}
        {R(34, (i) => <circle key={i} cx={X - 280 + i * 17} cy={372 + (i % 3) * 8 + 4 * wave(t, 4, i * 0.13)} r={(12 + (i % 4) * 5) * (1 + 0.14 * wave(t, 3, i * 0.29))} fill="#f6ddb0" stroke="#fff8e6" strokeWidth={2.5} opacity={0.94} />)}</g>
      {/* hos udara */}
      <path d={`M${X - 46} 872C${X - 250} 800 ${X - 240} 420 ${X - 230} 240C${X - 226} 130 ${X - 420} 150 ${X - 440} 420C${X - 450} 620 ${X - 440} 760 ${X - 470} 846`} stroke="#cfeaf0" strokeWidth={17} fill="none" opacity={0.85} strokeLinecap="round" /><path d={`M${X - 470} 846C${X - 440} 760 ${X - 450} 620 ${X - 440} 420C${X - 420} 150 ${X - 226} 130 ${X - 230} 240C${X - 240} 420 ${X - 250} 800 ${X - 46} 872`} stroke="#4fa6b8" strokeWidth={5} strokeDasharray="14 26" strokeDashoffset={-t * 40 * 14} fill="none" strokeLinecap="round" />
      <path d={jar} fill="url(#gl)" stroke="#e6f6f6" strokeWidth={7} /><path d={`M${X - 300} 250H${X + 300}`} stroke="#e6f6f6" strokeWidth={17} strokeLinecap="round" /><path d={`M${X - 246} 300V800`} stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.5} /><path d={`M${X + 250} 300V600`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} /><path d={`M${X + 40} 236H${X + 180}`} stroke="#c98a4a" strokeWidth={20} strokeLinecap="round" />
      {/* pam */}
      <g transform={`translate(${X - 500} ${920 + 1.5 * wave(t, 20)})`}><rect x={-80} y={-84} width={160} height={80} rx={24} fill="#e0a04a" /><rect x={-80} y={-84} width={160} height={28} rx={14} fill="#f6c578" /><circle cx={-44} cy={-34} r={9} fill={Math.floor(t * 20) % 2 ? '#8fffc8' : '#2f8a64'} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${0 + i * 16} -46v26`} stroke="#8a5514" strokeWidth={6} strokeLinecap="round" />)}</g>
    </Sv>
  );
};
