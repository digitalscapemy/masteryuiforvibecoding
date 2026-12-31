import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro: mesin cakar arked menangkap sampul "hadiah". */
const r0 = mulberry32(116);
const PILE = Array.from({length: 34}, (_, i) => ({x: 560 + (i % 12) * 66 + (r0() - 0.5) * 40, y: 772 - Math.floor(i / 12) * 42 + r0() * 14 - (i >= 24 ? 6 : 0), a: (r0() - 0.5) * 70, c: ['#fff4dc', '#e63b2e', '#1f8a86', '#f5b23c'][Math.floor(r0() * 4)]}));
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const Env: React.FC<{c: string}> = ({c}) => { const k = c === '#fff4dc' ? '#c79a5a' : '#2b1a14'; return <g><rect x={-50} y={-32} width={100} height={64} fill={c} stroke="#2b1a14" strokeWidth={5} /><path d="M-50 -32L0 8L50 -32" stroke={k} strokeWidth={5} fill="none" /></g>; };

export const Y116ClawMachine: React.FC = () => {
  const t = useT();
  const cx = 700 + 420 * (ss(0.04, 0.24, t) - ss(0.7, 0.9, t)), down = ss(0.26, 0.4, t) - ss(0.5, 0.66, t), grip = ss(0.41, 0.48, t) - ss(0.88, 0.94, t);
  const cy = 330 + down * 330, sw = Math.sin(TAU * t * 3) * 5 * (1 - down), a = 34 - grip * 24;
  const held = t > 0.44 && t < 0.91, drop = ss(0.89, 0.97, t);
  const finger = (s: number) => <g transform={`rotate(${s * a})`}><path d={`M0 0L${s * 46} 62L${s * 12} 128`} fill="none" stroke="#2b1a14" strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" /><path d={`M0 0L${s * 46} 62L${s * 12} 128`} fill="none" stroke="#dfe6df" strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#f3d9a4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="gl"><rect x={510} y={230} width={820} height={590} /></clipPath><radialGradient id="ag" r=".75"><stop offset=".6" stopColor="#6b3a10" stopOpacity="0" /><stop offset="1" stopColor="#6b3a10" stopOpacity=".4" /></radialGradient></defs>
        <g transform="translate(920 560)">{Array.from({length: 32}, (_, i) => <path key={i} transform={`rotate(${i * 11.25 + t * 22.5})`} d="M0 0L-150 -1500H150Z" fill={i % 2 ? '#f3d9a4' : '#eeb65a'} />)}</g>
        <path d="M0 960H1920V1080H0Z" fill="#1f8a86" /><path d="M0 960H1920" stroke="#2b1a14" strokeWidth={8} />
        {/* kabinet */}
        <path d="M470 200H1370V1030H470Z" fill="#c42a20" stroke="#2b1a14" strokeWidth={10} /><path d="M430 60C640 10 1200 10 1410 60V210H430Z" fill="#e63b2e" stroke="#2b1a14" strokeWidth={10} strokeLinejoin="round" /><path d="M480 88C680 48 1160 48 1360 88V176H480Z" fill="#fff4dc" stroke="#2b1a14" strokeWidth={6} />
        {[-2, -1, 0, 1, 2].map((i) => <path key={i} transform={`translate(${920 + i * 160} 124) rotate(${wave(t, 2, i * 0.2) * 12}) scale(${1 + 0.16 * wave(t, 3, i * 0.2)})`} d="M0 -36L10 -12L36 -10L16 7L23 33L0 18L-23 33L-16 7L-36 -10L-10 -12Z" fill={i % 2 ? '#1f8a86' : '#f5b23c'} stroke="#2b1a14" strokeWidth={5} strokeLinejoin="round" />)}
        <g clipPath="url(#gl)">
          <rect x={510} y={230} width={820} height={590} fill="#15605e" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${440 + i * 90} 230L${620 + i * 90 - 420} 820`} stroke="#1f8a86" strokeWidth={26} opacity={0.35} />)}
          <rect x={510} y={262} width={820} height={18} fill="#2b1a14" /><rect x={cx - 60} y={246} width={120} height={50} rx={6} fill="#f5b23c" stroke="#2b1a14" strokeWidth={6} />
          {PILE.slice(0, 24).map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}><Env c={p.c} /></g>)}
          <g transform={`rotate(${sw} ${cx} 290)`}>
            {Array.from({length: 16}, (_, i) => <path key={i} d={`M${cx - 9} ${296 + (i * (cy - 296)) / 16}L${cx + 9} ${296 + ((i + 1) * (cy - 296)) / 16}`} stroke="#dfe6df" strokeWidth={6} />)}
            {held && drop < 1 && <g transform={`translate(${cx} ${cy + 128 + drop * 420}) rotate(${8 + drop * 40})`}><Env c="#f5b23c" /><circle r={13} cy={8} fill="#e63b2e" /></g>}
            <g transform={`translate(${cx} ${cy})`}>{finger(-1)}{finger(1)}<path d="M-9 0H9V112L0 128L-9 112Z" fill="#aab8b2" stroke="#2b1a14" strokeWidth={5} /><path d="M-40 -22H40L28 16H-28Z" fill="#e63b2e" stroke="#2b1a14" strokeWidth={6} /></g>
          </g>
          {PILE.slice(24).map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y + 62}) rotate(${p.a})`}><Env c={p.c} /></g>)}{PILE.slice(0, 12).map((p, i) => <g key={i} transform={`translate(${p.x + 30} ${p.y + 34}) rotate(${-p.a})`}><Env c={PILE[33 - i].c} /></g>)}
          <path d="M560 230L760 230L520 640V300Z" fill="#fff" opacity={0.13} /><path d="M1240 420L1330 300V520L1190 800H1120Z" fill="#fff" opacity={0.1} />
        </g>
        <rect x={510} y={230} width={820} height={590} fill="none" stroke="#2b1a14" strokeWidth={10} />
        <path d="M450 830H1390L1420 900H420Z" fill="#f5b23c" stroke="#2b1a14" strokeWidth={9} strokeLinejoin="round" />
        <g transform={`translate(700 850) rotate(${t < 0.24 ? 16 * Math.sin((Math.PI * t) / 0.24) : t > 0.7 && t < 0.9 ? -16 * Math.sin((Math.PI * (t - 0.7)) / 0.2) : 0})`}><path d="M0 16V-60" stroke="#2b1a14" strokeWidth={16} strokeLinecap="round" /><circle cy={-70} r={28} fill="#e63b2e" stroke="#2b1a14" strokeWidth={7} /><circle cx={-9} cy={-79} r={7} fill="#fff4dc" /></g><ellipse cx={700} cy={868} rx={48} ry={13} fill="#2b1a14" /><ellipse cx={900} cy={866} rx={42} ry={16} fill="#2b1a14" /><ellipse cx={900} cy={856 + 6 * Math.exp(-(((t - 0.27) / 0.02) ** 2))} rx={36} ry={14} fill="#1f8a86" />
        <rect x={1030} y={912} width={240} height={96} rx={12} fill="#2b1a14" /><path d={`M1046 ${926}H1254V${992 - 22 * drop * (1 - ss(0.97, 1, t))}H1046Z`} fill="#8b1c15" />
        {Array.from({length: 40}, (_, i) => { const L = i < 20, x = L ? 490 : 1350, y = 222 + (i % 20) * 31.4, f = 0.5 + 0.5 * wave(t, 10, (i % 4) / 4); return <circle key={i} cx={x} cy={y} r={11} fill={f > 0.6 ? '#fff4b8' : '#a86a1c'} stroke="#2b1a14" strokeWidth={4} />; })}
        <rect width={W} height={H} fill="url(#ag)" />
      </svg>
    </AbsoluteFill>
  );
};
