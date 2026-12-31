import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran garis lama: perah skru epal; palang berputar, plat turun, jus mengalir ke baldi. Ruang teks kanan. */
const K = '#231a14', PA = '#f3e8cf', RED = '#b5382a', JU = '#d98a2b';
const X = 600;
const hat = (x: number, y: number, w: number, h: number, gap: number, seed: number, vert = false) => { const r = mulberry32(seed); let d = ''; for (let i = gap; i < (vert ? w : h); i += gap) { let p = r() * 12; while (p < (vert ? h : w) - 6) { const l = 20 + r() * 60, e = Math.min(p + l, (vert ? h : w) - 3); d += vert ? `M${x + i} ${y + p}L${x + i + r() * 2 - 1} ${y + e}` : `M${x + p} ${y + i}L${x + e} ${y + i + r() * 2 - 1}`; p = e + 4 + r() * 10; } } return d; };
const Beam: React.FC<{x: number; y: number; w: number; h: number; s: number; v?: boolean; f?: string}> = ({x, y, w, h, s, v, f = PA}) => (
  <g><rect x={x} y={y} width={w} height={h} fill={f} stroke={K} strokeWidth={4} /><path d={hat(x, y, w, h, 7, s, v)} stroke={K} strokeWidth={1.5} opacity={0.75} />{v ? <rect x={x + w * 0.62} y={y} width={w * 0.38} height={h} fill={K} opacity={0.22} /> : <rect x={x} y={y + h * 0.6} width={w} height={h * 0.4} fill={K} opacity={0.22} />}</g>
);
const Apple: React.FC<{x: number; y: number; s: number; r?: number}> = ({x, y, s, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 -24C16 -40 48 -34 48 0C48 32 24 48 0 42C-24 48 -48 32 -48 0C-48 -34 -16 -40 0 -24Z" fill={RED} stroke={K} strokeWidth={4} /><path d="M20 -26C34 -8 34 20 14 40M29 -24C42 -6 41 18 26 34M37 -16C46 -2 44 14 36 24M10 -20C24 0 22 26 4 41" stroke={K} strokeWidth={2} fill="none" /><path d="M-32 -8C-32 -18 -26 -24 -19 -26" stroke={PA} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M0 -24C-2 -36 2 -44 8 -50" stroke={K} strokeWidth={5} fill="none" /><path d="M4 -40C18 -56 36 -52 44 -44C30 -34 16 -32 4 -40Z" fill={PA} stroke={K} strokeWidth={3} /></g>
);
const PILE = (() => { const r = mulberry32(8), o: number[][] = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 5 - j; i++) o.push([X - 132 + i * 66 + j * 33, 622 - j * 48, 0.74 + r() * 0.12, r() * 50 - 25]); return o; })();

export const F122CiderPress: React.FC = () => {
  const t = useT(), d = 0.5 - 0.5 * Math.cos(TAU * t), turn = d * 2.5 * TAU, py = 330 + d * 86, press = Math.max(0, (d - 0.12) / 0.88);
  const flow = Math.max(0.12, press), LV = 902;
  const sy = 1 - press * 0.26; // timbunan epal dimampat
  const stream = (x: number, w: number, k: number) => { const L: string[] = [], R: string[] = []; for (let i = 0; i <= 16; i++) { const u = i / 16, y = 770 + u * (LV - 770), q = w * (0.7 + 0.3 * Math.sin(TAU * (u * 2 - k * t))) * flow; L.push(`${x - q + Math.sin(u * 3) * 3} ${y}`); R.unshift(`${x + q + Math.sin(u * 3) * 3} ${y}`); } return `M${L.join('L')}L${R.join('L')}Z`; };
  const bar = Math.cos(turn), bz = Math.sin(turn), bl = 250;
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="pg" cx="0.45" cy="0.45" r="0.8"><stop offset="0" stopColor="#fbf4e0" /><stop offset="0.7" stopColor="#f1e4c6" /><stop offset="1" stopColor="#d9c193" /></radialGradient><clipPath id="bs"><rect x={X - 186} y={330} width={372} height={360} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#pg)" />
        {/* lantai + dinding bangsal arsir */}
        <path d={hat(60, 936, 1800, 110, 9, 3)} stroke={K} strokeWidth={1.7} opacity={0.6} /><path d={`M60 934H1860`} stroke={K} strokeWidth={4} />
        <g opacity={0.3}>{Array.from({length: 11}, (_, i) => <path key={i} d={`M${80 + i * 96} 90V934`} stroke={K} strokeWidth={2.4} />)}<path d={hat(80, 90, 960, 844, 32, 9, true)} stroke={K} strokeWidth={1.3} /></g>
        <path d="M1040 90L1180 934" stroke={K} strokeWidth={0} />
        <ellipse cx={X} cy={940} rx={440} ry={22} fill={K} opacity={0.4} />
        {/* rangka */}
        <Beam x={X - 300} y={170} w={56} h={760} s={11} v /><Beam x={X + 244} y={170} w={56} h={760} s={12} v />
        <Beam x={X - 360} y={690} w={720} h={62} s={14} /><Beam x={X - 352} y={894} w={150} h={42} s={15} /><Beam x={X + 202} y={894} w={150} h={42} s={16} />
        {/* skru + palang putar */}
        <g transform={`translate(0 ${d * 86})`}>
          <rect x={X - 25} y={30} width={50} height={330} fill={PA} stroke={K} strokeWidth={4} />
          {Array.from({length: 15}, (_, i) => { const y = 34 + i * 22 + ((turn / TAU) % 1) * 22; return y < 342 ? <path key={i} d={`M${X - 28} ${y}C${X - 10} ${y + 15} ${X + 10} ${y + 15} ${X + 28} ${y + 6}`} stroke={K} strokeWidth={5} fill="none" /> : null; })}<rect x={X + 8} y={30} width={17} height={330} fill={K} opacity={0.22} />
          {bz < 0 && <path d={`M${X - bl * bar} ${64 - bz * 26}L${X + bl * bar} ${64 + bz * 26}`} stroke={K} strokeWidth={24} strokeLinecap="round" />}
          <rect x={X - 42} y={36} width={84} height={56} rx={8} fill={RED} stroke={K} strokeWidth={4} /><path d={hat(X - 42, 36, 84, 56, 8, 4)} stroke={K} strokeWidth={1.4} />
          <path d={`M${X - bl * bar} ${64 - bz * 26}L${X + bl * bar} ${64 + bz * 26}`} stroke={K} strokeWidth={24} strokeLinecap="round" opacity={bz >= 0 ? 1 : 0} /><path d={`M${X - bl * bar} ${64 - bz * 26}L${X + bl * bar} ${64 + bz * 26}`} stroke={PA} strokeWidth={15} strokeLinecap="round" opacity={bz >= 0 ? 1 : 0} />
          {[-1, 1].map((q) => <circle key={q} cx={X + q * bl * bar} cy={64 + q * bz * 26} r={17 + q * bz * 3} fill={RED} stroke={K} strokeWidth={4} />)}
        </g>
        <Beam x={X - 340} y={176} w={680} h={78} s={13} /><path d={`M${X - 44} 254h88l-12 24h-64Z`} fill={PA} stroke={K} strokeWidth={4} />{[-280, 280].map((q) => <g key={q}><circle cx={X + q} cy={215} r={15} fill={PA} stroke={K} strokeWidth={4} /><path d={`M${X + q - 8} 215h16`} stroke={K} strokeWidth={4} /></g>)}
        {/* bakul: isi */}
        <rect x={X - 186} y={400} width={372} height={290} fill="#4a3526" /><g clipPath="url(#bs)"><g transform={`translate(0 ${690 * (1 - sy)}) scale(1 ${sy})`}>{PILE.map((p, i) => <Apple key={i} x={p[0]} y={p[1]} s={p[2] * (1 + press * 0.1)} r={p[3] + press * 16} />)}</g></g>
        <g><rect x={X - 176} y={py + 24} width={352} height={38} fill={PA} stroke={K} strokeWidth={4} /><path d={hat(X - 176, py + 24, 352, 38, 7, 21)} stroke={K} strokeWidth={1.5} /><rect x={X - 66} y={py} width={132} height={28} fill={PA} stroke={K} strokeWidth={4} /></g>
        {/* bilah bakul */}
        {Array.from({length: 9}, (_, i) => { const x = X - 200 + i * 45; return <g key={i}><rect x={x} y={398} width={32} height={294} fill={PA} stroke={K} strokeWidth={3.6} /><path d={hat(x, 398, 32, 294, 6, 30 + i, true)} stroke={K} strokeWidth={1.3} opacity={0.8} />{i > 5 && <rect x={x} y={398} width={32} height={294} fill={K} opacity={0.2} />}</g>; })}
        {[436, 620].map((y) => <g key={y}><rect x={X - 208} y={y} width={416} height={24} fill="#8d8371" stroke={K} strokeWidth={4} /><path d={hat(X - 208, y, 416, 24, 6, y)} stroke={K} strokeWidth={1.3} />{Array.from({length: 9}, (_, i) => <circle key={i} cx={X - 184 + i * 45} cy={y + 12} r={4} fill={K} />)}</g>)}
        {/* jus menitis antara bilah */}
        {Array.from({length: 8}, (_, i) => { const u = (t * 4 + i * 0.29) % 1, x = X - 161 + i * 45; return <path key={i} d="M0 -10C6 -2 7 6 0 8C-7 6 -6 -2 0 -10Z" transform={`translate(${x} ${646 + u * 46}) scale(${Math.sin(Math.PI * u) * (0.4 + press * 0.9)})`} fill={JU} stroke={K} strokeWidth={2} />; })}
        <path d={`M${X - 70} 752H${X + 70}L${X + 34} 786H${X - 34}Z`} fill={PA} stroke={K} strokeWidth={4} /><path d={hat(X - 40, 752, 80, 32, 6, 60)} stroke={K} strokeWidth={1.4} />
        {/* baldi */}
        <path d={`M${X - 116} 846A116 20 0 0 1 ${X + 116} 846Z`} fill="#4a3526" stroke={K} strokeWidth={4} /><path d={stream(X, 21, 4)} fill={JU} stroke={K} strokeWidth={3} /><path d={`M${X - 6} 790V${LV - 12}`} stroke={PA} strokeWidth={4} strokeDasharray="26 14 50 10" strokeDashoffset={-100 * 4 * t} opacity={flow} />
        <path d={`M${X - 118} 846C${X - 60} 872 ${X + 60} 872 ${X + 118} 846L${X + 92} 962C${X + 50} 978 ${X - 50} 978 ${X - 92} 962Z`} fill={PA} stroke={K} strokeWidth={4.5} />{[-78, -40, 0, 40, 78].map((q) => <path key={q} d={`M${X + q} ${866 - Math.abs(q) * 0.1}L${X + q * 0.8} ${972 - Math.abs(q) * 0.1}`} stroke={K} strokeWidth={3} />)}<path d={hat(X + 20, 868, 74, 96, 6, 71, true)} stroke={K} strokeWidth={1.6} />
        {[884, 938].map((y) => <path key={y} d={`M${X - 110 + (y - 870) * 0.2} ${y}C${X - 50} ${y + 24} ${X + 50} ${y + 24} ${X + 110 - (y - 870) * 0.2} ${y}`} stroke={K} strokeWidth={11} fill="none" />)}
        {[884, 938].map((y) => <path key={y} d={`M${X - 108 + (y - 870) * 0.2} ${y}C${X - 50} ${y + 24} ${X + 50} ${y + 24} ${X + 108 - (y - 870) * 0.2} ${y}`} stroke="#b8ad94" strokeWidth={4} fill="none" />)}
        {/* epal di lantai */}
        <Apple x={148} y={900} s={0.9} r={-12} /><Apple x={236} y={908} s={0.78} r={16} /><Apple x={186} y={832} s={0.8} r={6} /><Apple x={1010} y={900} s={0.95} r={wave(t, 1) * 6} /><Apple x={1106} y={912} s={0.72} r={-20} />
        <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={K} strokeWidth={5} /><rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke={K} strokeWidth={1.6} />
      </svg>
    </AbsoluteFill>
  );
};
