import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Susu kurma dalam pengisar: pusaran corong, kurma dan buih berputar, potongan grafik kaca. */
const CX = 640, T0 = 236, B0 = 742;
const hw = (y: number) => 238 - ((y - 180) / 580) * 84;
const DT = Array.from({length: 11}, (_, i) => ({y: 330 + ((i * 97) % 340), a: i * 2.1, k: i % 2 ? 3 : 2, s: 0.8 + ((i * 7) % 5) * 0.09, r: 0.62 + ((i * 3) % 4) * 0.1}));
const BUB = (() => { const r = mulberry32(4); return Array.from({length: 120}, () => ({y: 300 + r() * 430, a: r(), k: 2 + Math.floor(r() * 3), d: 0.35 + r() * 0.62, s: 3 + r() * 9})); })();
const FO = (() => { const r = mulberry32(14); return Array.from({length: 46}, () => ({a: r() * TAU, d: 0.55 + r() * 0.45, s: 9 + r() * 17, ph: r()})); })();

export const M099DateShake: React.FC = () => {
  const t = useT(), fr = TAU * 3 * t, jit = wave(t, 30) * 1.1;
  const fun = (y: number) => { const f = Math.min(1, (y - T0) / 400); return Math.max(9, 118 * (1 - f) ** 1.9 + 9); }; const fx = (y: number) => CX + Math.sin(fr * 1 + y / 90) * 13 * Math.min(1, (y - T0) / 200);
  let L = '', R = ''; for (let y = T0; y <= 660; y += 12) { L += `${L ? 'L' : 'M'}${(fx(y) - fun(y)).toFixed(1)} ${y}`; R = `L${(fx(y) + fun(y)).toFixed(1)} ${y}` + R; }
  const jar = `M${CX - 246} 128L${CX - 158} 742Q${CX - 154} 772 ${CX - 120} 772H${CX + 120}Q${CX + 154} 772 ${CX + 158} 742L${CX + 246} 128Z`;
  const items = [...DT.map((d, i) => ({...d, t: 0, i})), ...BUB.map((b, i) => ({...b, a: b.a * TAU, t: 1, i, r: b.d}))].map((d) => { const q = d.a + TAU * d.k * t; return {...d, q, z: Math.sin(q)}; });
  const draw = (front: boolean) => items.filter((d) => d.z > 0 === front).map((d) => { const rx = (hw(d.y) - 30) * d.r, x = CX + Math.cos(d.q) * rx, y = d.y + d.z * rx * 0.2, o = front ? 1 : 0.5; return d.t ? <circle key={`b${d.i}`} cx={x} cy={y} r={d.s} fill="#fff6e6" opacity={0.65 * o} /> : <g key={`d${d.i}`} transform={`translate(${x} ${y}) rotate(${(d.q * 180) / Math.PI * 2 + d.i * 40}) scale(${d.s})`} opacity={front ? 1 : 0.55}><path d="M-44 0C-38 -26 34 -28 45 0C36 26 -38 26 -44 0Z" fill="#6b2a14" /><path d="M-32 -6C-16 -17 14 -17 30 -5M-28 8Q0 15 26 8" stroke="#b0562a" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={-42} r={6} fill="#d9a060" /></g>; });
  return (
    <AbsoluteFill style={{background: '#f3d3b0'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbe6cc" /><stop offset="1" stopColor="#edbf93" /></linearGradient>
          <linearGradient id="mk" x1="0" x2="1"><stop offset="0" stopColor="#c08a5e" /><stop offset="0.25" stopColor="#f0cda4" /><stop offset="0.6" stopColor="#e2b385" /><stop offset="1" stopColor="#a8714a" /></linearGradient>
          <linearGradient id="fn" x1="0" x2="1"><stop offset="0" stopColor="#8a5636" /><stop offset="0.5" stopColor="#c99468" /><stop offset="1" stopColor="#f6dcb8" /></linearGradient>
          <linearGradient id="mt" x1="0" x2="1"><stop offset="0" stopColor="#2f5f5a" /><stop offset="0.3" stopColor="#6fb0a6" /><stop offset="1" stopColor="#1f4641" /></linearGradient>
          <clipPath id="j"><path d={`M${CX - 240} ${T0}L${CX - 146} 740Q${CX - 144} 758 ${CX - 120} 758H${CX + 120}Q${CX + 144} 758 ${CX + 146} 740L${CX + 240} ${T0}Z`} /></clipPath><clipPath id="j2"><path d={jar} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* jubin dinding */}
        {Array.from({length: 7}, (_, j) => Array.from({length: 13}, (_, i) => <rect key={`${i}${j}`} x={i * 160 + (j % 2) * 80 - 80 + 5} y={j * 128 + 5} width={150} height={118} rx={12} fill="#fff" opacity={0.13 + ((i * 7 + j * 5) % 4) * 0.035} />))}
        <rect y={890} width={W} height={190} fill="#a8573a" /><rect y={890} width={W} height={18} fill="#d98a62" />
        <ellipse cx={CX + 30} cy={1006} rx={330} ry={28} fill="#5f2a1a" opacity={0.6} />
        <g transform={`translate(${jit} 0)`}>
          {/* tapak motor */}
          <path d={`M${CX - 172} 806H${CX + 172}L${CX + 236} 1000Q${CX + 238} 1012 ${CX + 222} 1012H${CX - 222}Q${CX - 238} 1012 ${CX - 236} 1000Z`} fill="url(#mt)" /><rect x={CX - 186} y={764} width={372} height={48} rx={14} fill="#e9a83c" /><rect x={CX - 186} y={764} width={372} height={14} rx={7} fill="#ffdf98" />
          <circle cx={CX} cy={908} r={56} fill="#163430" /><circle cx={CX} cy={908} r={45} fill="#e9a83c" /><rect x={CX - 6} y={868} width={12} height={34} rx={6} fill="#163430" transform={`rotate(52 ${CX} 908)`} />{[-120, 120].map((x, i) => <circle key={x} cx={CX + x} cy={908} r={13} fill={i ? '#e2543a' : '#8fe0b0'} opacity={0.75 + 0.25 * wave(t, 5, i * 0.5)} />)}
          {/* pemegang jag */}
          <path d={`M${CX + 226} 220C${CX + 370} 210 ${CX + 350} 560 ${CX + 186} 596`} stroke="#2f5f5a" strokeWidth={42} fill="none" strokeLinecap="round" /><path d={`M${CX + 230} 210C${CX + 356} 210 ${CX + 344} 520 ${CX + 210} 574`} stroke="#6fb0a6" strokeWidth={12} fill="none" strokeLinecap="round" />
          <path d={jar} fill="#fff" opacity={0.35} />
          <g clipPath="url(#j)"><rect x={CX - 260} y={T0} width={520} height={540} fill="url(#mk)" />
            {draw(false)}
            {/* jalur pusaran */}
            {Array.from({length: 11}, (_, i) => { const y = 300 + i * 42, h = hw(y) - 14; return <path key={i} d={`M${CX - h} ${y - 14}A${h} ${h * 0.24} 0 0 0 ${CX + h} ${y + 14}`} pathLength={1} stroke={i % 2 ? '#fff0d6' : '#a86a40'} strokeWidth={15 - (i % 3) * 3} fill="none" strokeLinecap="round" strokeDasharray="0.3 0.2 0.12 0.38" strokeDashoffset={-((3 * t) % 1) - i * 0.17} opacity={0.5} />; })}
            <path d={L + R + 'Z'} fill="url(#fn)" />{Array.from({length: 9}, (_, i) => { const y = T0 + 22 + i * 44, w = fun(y); return <path key={i} d={`M${fx(y) - w} ${y}A${w} ${w * 0.24} 0 0 0 ${fx(y) + w} ${y}`} pathLength={1} stroke="#fff3dc" strokeWidth={6} fill="none" strokeDasharray="0.36 0.14" strokeDashoffset={-((6 * t) % 1) * 0.5 - i * 0.1} opacity={0.7} strokeLinecap="round" />; })}
            {draw(true)}
            {/* bilah */}
            <g transform={`translate(${CX} 716)`}><rect x={-12} y={0} width={24} height={50} fill="#6d7a80" />{[0, 1].map((i) => { const q = fr * 3 + (i * Math.PI) / 2, c = Math.cos(q); return <path key={i} d={`M${-c * 104} ${-16 + i * 9}L0 ${-9 + i * 6}L${c * 104} ${-16 + i * 9}L0 ${9 + i * 6}Z`} fill={i ? '#aebac0' : '#e9f0f2'} stroke="#6d7a80" strokeWidth={2} />; })}<ellipse rx={108} ry={17} fill="#fff" opacity={0.25} /></g>
          </g>
          {/* permukaan + buih */}
          <ellipse cx={CX} cy={T0} rx={234} ry={43} fill="#f6dcb8" /><ellipse cx={fx(T0)} cy={T0 + 4} rx={128} ry={24} fill="#a8714a" />{[0.95, 0.76].map((k, i) => <ellipse key={i} cx={CX} cy={T0 + 1} rx={220 * k} ry={39 * k} fill="none" stroke="#fffaf0" strokeWidth={8} pathLength={1} strokeDasharray="0.22 0.28" strokeDashoffset={-((3 * t) % 1) - i * 0.2} strokeLinecap="round" />)}
          {FO.map((f, i) => { const q = f.a + TAU * 2 * t; return <circle key={i} cx={CX + Math.cos(q) * 218 * (0.8 + f.d * 0.2)} cy={T0 + Math.sin(q) * 38 * (0.8 + f.d * 0.2)} r={f.s * (0.85 + 0.15 * wave(t, 3, f.ph))} fill="#fffaf0" stroke="#ecd0a8" strokeWidth={2.4} />; })}
          <path d={jar} fill="none" stroke="#fff" strokeWidth={12} opacity={0.85} strokeLinejoin="round" /><path d={`M${CX - 196} 190L${CX - 126} 690`} stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.55} /><path d={`M${CX - 158} 190L${CX - 128} 400`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />{[330, 430, 530, 630].map((y) => <path key={y} d={`M${CX + hw(y) - 14} ${y}h-40`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.75} />)}
          <path d={`M${CX - 262} 98H${CX + 262}Q${CX + 268} 134 ${CX + 240} 136H${CX - 240}Q${CX - 268} 134 ${CX - 262} 98Z`} fill="#2f5f5a" /><rect x={CX - 262} y={92} width={524} height={16} rx={8} fill="#6fb0a6" /><rect x={CX - 74} y={50} width={148} height={46} rx={16} fill="#e9a83c" /><rect x={CX - 74} y={50} width={148} height={14} rx={7} fill="#ffdf98" />
        </g>
        {/* gelas + kurma atas kaunter */}
        <g transform="translate(1130 1000)"><ellipse cx={14} cy={4} rx={110} ry={14} fill="#5f2a1a" opacity={0.5} /><path d="M-82 -230H82L62 0H-62Z" fill="#fff" opacity={0.4} /><path d="M-74 -176H74L58 -8H-58Z" fill="#e2b385" /><path d="M20 -176H74L58 -8H20Z" fill="#c08a5e" opacity={0.6} /><path d="M-76 -180C-72 -214 -40 -206 -30 -216C-8 -236 24 -228 32 -212C60 -214 78 -198 76 -176Z" fill="#fffaf0" /><path d="M24 -206L66 -330L92 -322L46 -200Z" fill="#e2543a" /><path d="M-82 -230H82L62 0H-62Z" fill="none" stroke="#fff" strokeWidth={8} opacity={0.85} /></g>
        {[[1310, 1008, -8], [1392, 1016, 12], [1350, 972, 4]].map((d, i) => <g key={i} transform={`translate(${d[0]} ${d[1]}) rotate(${d[2]})`}><ellipse cx={4} cy={22} rx={48} ry={8} fill="#5f2a1a" opacity={0.4} /><path d="M-50 0C-42 -30 38 -32 51 0C40 30 -42 30 -50 0Z" fill="#6b2a14" /><path d="M-36 -7C-18 -20 16 -20 34 -6M-30 9Q0 17 30 9" stroke="#b0562a" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
