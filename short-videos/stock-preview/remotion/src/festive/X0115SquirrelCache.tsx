import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

export const X0115SquirrelCache: React.FC = () => {
  const t = useT();

  const dig = (ss(0.06, 0.12, t) - ss(0.5, 0.56, t)), D = wave(t, 26) * dig, up = ss(0.56, 0.66, t) - ss(0.9, 0.98, t), bl = pulse(t, 0.72, 0.008) + pulse(t, 0.8, 0.008), ny = up, mun = up * wave(t, 30) * (t > 0.68 && t < 0.88 ? 1 : 0), depth = ss(0.06, 0.5, t) - ss(0.9, 0.99, t), tail = 6 * wave(t, 2) + 5 * D;
  const body = (1 - up) * 30;
  return (
    <Svg bg="#cfe0ee">
      <defs><RG id="b" c={['#f3f8fb', '#cfe0ee .6', '#a3bdd6']} x={0.5} y={0.3} r={0.85} /><RG id="f" c={['#f6a860', '#dd7434 .55', '#a84a1c']} x={0.4} y={0.28} r={0.85} /><RG id="tl" c={['#f9b670', '#e07c3a .5', '#b0521f']} x={0.45} y={0.3} r={0.8} /><LG id="tr" h c={['#5f4636', '#a5836a .35', '#7d5f4a .7', '#48342a']} /><RG id="bl" c={['#ffffff', '#f6ead8 .7', '#e0c9ac']} /><RG id="ac" c={['#e5b06a', '#b87a34 .6', '#7d4a1a']} x={0.35} y={0.3} r={0.8} /><LG id="sn" c={['#ffffff', '#c9dcec']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{[[1060, 0.5], [1320, 0.7], [1600, 0.55], [1810, 0.8]].map(([x, s], i) => <g key={i} transform={`translate(${x} 800) scale(${s})`}><rect x={-26} y={-1700} width={52} height={1700} fill="#a9bfd3" /><path d="M10 -760C60 -800 110 -800 160 -860M-10 -560C-60 -620 -90 -620 -140 -690" stroke="#a9bfd3" strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={0} cy={4} rx={120} ry={22} fill="#dbe8f2" /></g>)}
      <path d="M0 800C400 760 1000 790 1920 776V1080H0Z" fill="#e6f0f8" />
      <path d="M150 1000C190 860 190 500 170 -20H470C456 400 470 800 530 1000Z" fill="url(#tr)" />{rg(4, 26, (r, i) => <path key={i} d={`M${190 + r() * 260} ${r() * 820}q${r() * 20 - 10} ${50 + r() * 50} ${r() * 16 - 8} ${100 + r() * 90}`} stroke={i % 2 ? '#3f2c22' : '#c9a88c'} strokeWidth={6 + r() * 8} fill="none" strokeLinecap="round" opacity={0.4} />)}<ellipse cx={330} cy={360} rx={54} ry={76} fill="#2f1f18" /><path d="M270 300Q330 250 392 306Q332 288 270 300Z" fill="#fff" /><path d="M464 200C560 170 640 190 700 150" stroke="#6b4f3e" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M470 180C560 150 640 172 706 130" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M0 920C260 880 560 900 860 912C1200 926 1600 890 1920 906V1080H0Z" fill="url(#sn)" />
      <ellipse cx={960} cy={936} rx={130} ry={30} fill="#9db8d0" opacity={0.25 + 0.55 * depth} /><ellipse cx={962} cy={942} rx={96 * depth + 4} ry={20 * depth + 1} fill="#5f4a3a" opacity={depth} /><g transform={`translate(980 ${966 - 34 * ss(0.3, 0.52, t)})`} opacity={t > 0.28 && t < 0.58 ? 1 : 0}><ellipse rx={26} ry={30} fill="url(#ac)" /><path d="M-30 -8C-30 -36 30 -36 30 -8Q0 2 -30 -8Z" fill="#7a5230" /></g><path d="M840 950Q960 986 1090 948Q1060 1004 960 1008Q860 1004 840 950Z" fill="url(#sn)" />
      <g transform={`translate(740 ${930})`}>
        <ellipse cx={20} cy={14} rx={200} ry={20} fill="#9db8d0" opacity={0.6} />
        <g transform={`rotate(${tail - 6 * up} -90 -40)`}><path d="M-70 -20C-200 -10 -250 -120 -220 -230C-200 -320 -110 -370 -40 -330C10 -300 0 -230 -50 -226C-90 -224 -96 -190 -80 -150C-64 -110 -40 -90 -40 -50Z" fill="url(#tl)" />{seq(13).map((i) => { const a = 2.5 + i * 0.26; return <path key={i} d={`M${-120 + Math.cos(a) * 90} ${-190 + Math.sin(a) * 116}l${Math.cos(a) * 40} ${Math.sin(a) * 40}`} stroke="#f9c48a" strokeWidth={12} strokeLinecap="round" opacity={0.55} />; })}</g>
        <ellipse cx={-50} cy={-10} rx={66} ry={24} fill="#b0521f" />
        <g transform={`rotate(${34 * (1 - up) + 2 * D} -60 -40)`}><path d="M-110 -30C-130 -120 -90 -210 0 -222C70 -226 100 -160 84 -90C70 -30 30 4 -30 6C-76 6 -102 -6 -110 -30Z" fill="url(#f)" /><path d="M20 -200C76 -190 92 -140 78 -86C66 -36 30 -6 -6 -4C10 -60 0 -130 20 -200Z" fill="url(#bl)" /><ellipse cx={-54} cy={-40} rx={66} ry={54} fill="url(#f)" /><path d="M-100 -20Q-60 20 -6 -6" stroke="#a84a1c" strokeWidth={7} fill="none" opacity={0.5} />
          <g transform={`translate(50 -226) rotate(${-16 * (1 - up) + 4 * mun * 0.3 + 3 * wave(t, 1)})`}><path d="M-44 -50C-56 -100 -50 -130 -36 -152C-14 -130 -4 -100 -6 -60ZM8 -58C8 -104 20 -130 38 -146C52 -120 50 -84 36 -46Z" fill="url(#f)" /><path d="M-38 -140q-10 -26 -4 -46M36 -136q8 -26 2 -46M-30 -142q0 -24 8 -42" stroke="#b0521f" strokeWidth={9} strokeLinecap="round" /><path d="M-74 0C-76 -50 -30 -78 14 -70C60 -62 100 -24 104 4C104 32 60 46 10 46C-40 46 -72 34 -74 0Z" fill="url(#f)" /><path d="M10 10C40 -4 84 -6 104 6C102 32 60 46 14 46C0 36 0 20 10 10Z" fill="url(#bl)" /><ellipse cx={104} cy={-2} rx={11} ry={9} fill="#3a2018" /><ellipse cx={34} cy={-20} rx={14} ry={16 * (1 - bl)} fill="#1f1210" /><circle cx={39} cy={-26} r={5} fill="#fff" opacity={1 - bl} /><path d={`M88 16q-14 ${10 + 4 * mun} -30 6`} stroke="#7d3c18" strokeWidth={5} fill="none" strokeLinecap="round" /><ellipse cx={20} cy={12} rx={16} ry={10} fill="#f08a6a" opacity={0.45} /></g>
          <g>{[0, 1].map((k) => { const a = (1 - ny) * (26 + (k ? -1 : 1) * 30 * D) + ny * -50, L = 96; return <g key={k} transform={`translate(${44 + k * 12} ${-140 + k * 6}) rotate(${a})`}><path d={`M-14 -8L${L * 0.5} 22Q${L} 40 ${L} 54Q${L - 10} 72 ${L - 34} 60L-10 24Z`} fill={k ? '#e07c3a' : '#c2622a'} /></g>; })}{ny > 0.5 && <g transform={`translate(128 -184) rotate(${-14 + 5 * mun})`}><ellipse rx={27} ry={31} fill="url(#ac)" /><path d="M-31 -8C-31 -38 31 -38 31 -8Q0 2 -31 -8Z" fill="#7a5230" /><path d="M0 -32v-11" stroke="#7a5230" strokeWidth={7} strokeLinecap="round" /><ellipse cx={-9} cy={4} rx={5} ry={10} fill="#fff" opacity={0.4} /></g>}</g></g>
      </g>
      {dig > 0.05 && rg(9, 44, (r, i) => { const q = mod(r() + t * 20), a = Math.PI * (1.08 + r() * 0.34), v = 190 + r() * 240; return <circle key={i} cx={930 + Math.cos(a) * v * q * 1.3} cy={940 + Math.sin(a) * v * q * 1.5 + 420 * q * q} r={(6 + r() * 13) * (1 - q * 0.5)} fill={i % 5 ? '#fff' : '#b9a08a'} opacity={dig * (1 - q * 0.4)} />; })}
      <Snow t={t} n={80} s={6} r={[3, 8]} />
    </Svg>
  );
};
