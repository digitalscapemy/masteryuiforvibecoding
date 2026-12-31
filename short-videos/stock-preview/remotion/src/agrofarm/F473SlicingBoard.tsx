import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tegak atas: pisau menghiris timun berirama, setiap hirisan rebah dan bergerak menjadi barisan bulat. */
const CH = 12, S = 34, KX = 830, CY = 640, R = 104; // CH hirisan setiap loop
const sm = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };
const SEED = Array.from({length: 18}, (_, i) => ({a: i * 20, r: i % 2 ? 42 : 56}));
const Slice: React.FC<{sx: number; rot: number}> = ({sx, rot}) => ( // sx 0 = berdiri (nipis), 1 = rebah penuh
  <g transform={`scale(${Math.max(0.13, sx)} 1)`}><circle r={R} fill="#1f5c2e" /><circle r={R - 5} fill="#3f8f3f" /><circle r={R - 12} fill="#d4eca0" /><circle r={R - 20} fill="#ecf8cb" /><circle r={R * 0.64} fill="#dcefb0" />
    <g transform={`rotate(${rot})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 0L0 -62" stroke="#f7ffe4" strokeWidth={9} strokeLinecap="round" transform={`rotate(${a})`} />)}{SEED.map((s, i) => <ellipse key={i} cy={-s.r} rx={4.4} ry={10} transform={`rotate(${s.a + 10})`} fill="#fbffe9" stroke="#a9cf72" strokeWidth={2.2} />)}</g><path d={`M-70 -48A86 86 0 0 1 -20 -84`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.75} /></g>
);
const GR = (() => { const r = mulberry32(3); return Array.from({length: 30}, (_, i) => ({y: 300 + i * 25, a: r() * 14 - 7, b: r() * 14 - 7})); })();
const Coin: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><ellipse cx={5} cy={8} rx={r} ry={r} fill="#4a260f" opacity={0.35} /><circle r={r} fill="#e0701a" /><circle r={r - 4} fill="#ff9838" /><circle r={r * 0.5} fill="#ffc06a" />{[0, 60, 120, 180, 240, 300].map((q) => <path key={q} d={`M0 ${-r * 0.5}V${-r * 0.8}`} stroke="#ffc06a" strokeWidth={3} transform={`rotate(${q})`} />)}</g>;

export const F473SlicingBoard: React.FC = () => {
  const t = useT(), c = t * CH, n = Math.floor(c), u = c - n;
  const lift = u < 0.3 ? 1 - sm(u / 0.3) : sm((u - 0.42) / 0.45), feed = sm((u - 0.5) / 0.5) * S; // potong di u=.3-.42, kemudian suap
  const sl = Array.from({length: 16}, (_, k) => { const age = k + Math.max(0, u - 0.42) / 0.58 * 1 - 0; const v = u < 0.42 ? k : k + sm((u - 0.42) / 0.58); return {k, v, id: (((n - k) % CH) + CH) % CH, age}; });
  return (
    <AbsoluteFill style={{background: '#e9efe6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7faf4" /><stop offset="1" stopColor="#cfdccf" /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9b878" /><stop offset="0.5" stopColor="#d59a57" /><stop offset="1" stopColor="#b97a3c" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c5a2c" /><stop offset="0.25" stopColor="#5cab4c" /><stop offset="0.5" stopColor="#37853b" /><stop offset="1" stopColor="#123e20" /></linearGradient>
          <linearGradient id="bl"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#c6d2d8" /><stop offset="0.6" stopColor="#eef4f6" /><stop offset="1" stopColor="#8b9ba4" /></linearGradient>
          <linearGradient id="hd"><stop offset="0" stopColor="#6b3a1f" /><stop offset="0.4" stopColor="#b0713f" /><stop offset="1" stopColor="#4a2412" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240} 0V1080M0 ${i * 240 - 60}H1920`} stroke="#b9cabb" strokeWidth={3} opacity={0.4} />)}
        {/* papan */}
        <rect x={-60} y={318} width={1920} height={690} rx={60} fill="#3f4f3c" opacity={0.25} /><rect x={-80} y={300} width={1920} height={690} rx={56} fill="#9c6330" /><rect x={-80} y={292} width={1920} height={686} rx={56} fill="url(#bd)" /><circle cx={1752} cy={636} r={36} fill="#8a5426" /><circle cx={1755} cy={642} r={31} fill="#dbe5da" />
        <clipPath id="b"><rect x={-80} y={292} width={1920} height={686} rx={56} /></clipPath><g clipPath="url(#b)">{GR.map((g, i) => <path key={i} d={`M-80 ${g.y}C400 ${g.y + g.a * 2} 900 ${g.y + g.b * 2} 1860 ${g.y + g.a}`} stroke={i % 3 ? '#a86c34' : '#f3cd94'} strokeWidth={i % 3 ? 2.5 : 4} fill="none" opacity={0.4} />)}{Array.from({length: 9}, (_, i) => <path key={i} d={`M${KX - 40 + ((i * 37) % 90)} ${450 + ((i * 53) % 60)}L${KX - 36 + ((i * 37) % 90)} ${780 + ((i * 41) % 90)}`} stroke="#8a5426" strokeWidth={2.4} opacity={0.4} />)}</g>
        {/* hirisan lama di kanan */}
        {sl.slice().reverse().map(({k, v, id}) => { const fall = sm(v / 1.6), x = KX + 12 + 26 * Math.min(v, 1.6) + Math.max(0, v - 0.6) * 74, y = CY + 14 * Math.sin(id * 2.1) * fall, o = Math.min(1, (13 - v) / 1.2); return k > 13 || o <= 0 || (k === 0 && u < 0.3) ? null : <g key={k} opacity={o} transform={`translate(${x} ${y})`}><ellipse cx={12} cy={14} rx={R * Math.max(0.16, fall)} ry={R} fill="#4a260f" opacity={0.3} /><Slice sx={fall} rot={id * 47} /></g>; })}
        {/* timun */}
        <g><path d={`M-200 ${CY - R + 18}H${KX}V${CY + R + 22}H-200Z`} fill="#4a260f" opacity={0.3} /><path d={`M-200 ${CY - R}H${KX - 4}A17 ${R} 0 0 1 ${KX - 4} ${CY + R}H-200Z`} fill="url(#cu)" />
          {Array.from({length: 6}, (_, i) => <path key={i} d={`M-200 ${CY - 74 + i * 30}H${KX - 2}`} stroke={i % 2 ? '#8fd06f' : '#1c5a2c'} strokeWidth={5} strokeDasharray="46 22 18 16" strokeDashoffset={-feed - i * 13 - n * S} opacity={0.5} />)}
          {Array.from({length: 36}, (_, i) => { const p = ((i * S + n * S + feed) % (36 * S)), x = -260 + p; return x < KX - 14 && <circle key={i} cx={x} cy={CY - 70 + (((i % 12) * 67) % 140)} r={4.5} fill="#a9dc8a" opacity={0.8} />; })}
          <path d={`M-200 ${CY - 62}H${KX - 20}`} stroke="#d8f5bf" strokeWidth={10} opacity={0.35} strokeLinecap="round" />
          <ellipse cx={KX - 4} cy={CY} rx={17} ry={R} fill="#ecf8cb" /><ellipse cx={KX - 4} cy={CY} rx={10} ry={R * 0.62} fill="#cfe89a" /></g>
        {/* pisau */}
        <g><g transform={`translate(${KX + 20 + lift * 34} ${CY + 20 + lift * 34})`} opacity={0.34 - 0.14 * lift}><path d="M-14 -330L30 -300L34 190H-14Z" fill="#2b1a0e" /><rect x={-16} y={190} width={48} height={250} rx={20} fill="#2b1a0e" /></g>
          <g transform={`translate(${KX + 4 - lift * 26} ${CY - lift * 34}) scale(${1 + lift * 0.07}) rotate(${lift * 2.4})`}><path d="M-10 -340C24 -320 38 -240 38 -120V196H-10Z" fill="url(#bl)" /><path d="M-10 -340V196" stroke="#fff" strokeWidth={5} /><path d="M12 -250V180" stroke="#8b9ba4" strokeWidth={3} opacity={0.6} /><rect x={-14} y={188} width={56} height={30} rx={6} fill="#5f6f78" /><path d="M-12 214H40C46 300 48 380 40 446C30 470 -4 470 -12 446Z" fill="url(#hd)" />{[270, 340, 410].map((y) => <g key={y}><circle cx={15} cy={y} r={9} fill="#e9d7b0" /><circle cx={13} cy={y - 2} r={4} fill="#fff" /></g>)}<path d="M-2 236V430" stroke="#e0a872" strokeWidth={5} strokeLinecap="round" opacity={0.6} /></g></g>
        {/* titis air sewaktu potong */}
        {u > 0.28 && u < 0.72 && Array.from({length: 8}, (_, i) => { const q = (u - 0.28) / 0.44, a = i * 0.8 + n, d = 60 + ((i * 41) % 70); return <circle key={i} cx={KX + 14 + Math.cos(a) * d * q * 1.3} cy={CY + Math.sin(a) * (R + d * q)} r={(7 - (i % 3) * 1.6) * (1 - q)} fill="#fbffee" stroke="#a9cf72" strokeWidth={1.5} />; })}
        {/* hiasan atas papan: lobak, herba */}
        {[[150, 860, 40], [232, 886, 38], [312, 858, 41], [196, 928, 36], [386, 900, 37], [280, 930, 34]].map(([x, y, r], i) => <Coin key={i} x={x} y={y + 1.5 * wave(t, CH, 0.4 + i * 0.02)} r={r} a={i * 40} />)}
        <g transform={`translate(1480 900) rotate(-16)`}>{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${i * 40} ${i % 2 ? -16 : 16}) rotate(${(i % 2 ? -40 : 40) + 3 * wave(t, 2, i * 0.13)})`}><path d="M0 0C-24 -26 -22 -60 0 -84C22 -60 24 -26 0 0Z" fill={i % 2 ? '#3f8f4a' : '#58a95a'} /><path d="M0 -6V-70M0 -26L-10 -40M0 -26L10 -40" stroke="#bfe6a4" strokeWidth={3} fill="none" /></g>)}<path d="M-30 6C80 -10 160 10 290 -4" stroke="#6f9a4a" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
