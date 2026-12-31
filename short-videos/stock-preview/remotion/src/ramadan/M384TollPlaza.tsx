import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Plaza tol musim balik kampung, isometrik: palang naik, kereta bermuatan beg lalu, palang turun, kereta seterusnya sampai. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const OX = 960, OY = 545, C = 0.866;
const I = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * C, OY + (x + y) * 0.5 - z];
const P = (p: [number, number][]) => p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z, w, d, h, c}) => <g><polygon points={P([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[1]} /><polygon points={P([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={c[2]} /><polygon points={P([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[0]} /></g>;
const ease = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const LANE = 176, NL = 5, COL = [['#ff7f5c', '#e05f42', '#b84730'], ['#4fb3c4', '#3594a6', '#22707f'], ['#ffd15c', '#e3b03a', '#b88722'], ['#f7f1e6', '#d9cfbf', '#b0a48f'], ['#9a7fd0', '#7c61b4', '#5c4490']];
const GP = 460; // jarak antara kereta dalam lorong
// setiap lorong: 3 kitaran setiap 10 s; u: 0-.45 bergerak satu GP, kemudian berhenti di palang
const lane = (t: number, i: number) => { const u = (t * 3 + i * 0.23) % 1, k = Math.floor(t * 3 + i * 0.23); return {adv: ease((u - 0.12) / 0.5), bar: ease(u / 0.14) - ease((u - 0.6) / 0.16), k}; };
const Car: React.FC<{x: number; y: number; k: number; t: number}> = ({x, y, k, t}) => { const c = COL[k % 5], b = wave(t, 24, k * 0.2) * 0.8; return <g><polygon points={P([I(x - 78, y - 40), I(x + 84, y - 40), I(x + 84, y + 50), I(x - 78, y + 50)])} fill="#2a2348" opacity={0.42} />
  {[-48, 44].map((q) => { const [a, d] = I(x + q, y + 37, 15); return <g key={q} transform={`matrix(0.866 0.5 0 1 ${a} ${d})`}><circle r={16} fill="#26203c" /><circle r={7.4} fill="#e6e0ee" /></g>; })}
  <Box x={x - 76} y={y - 35} z={13 + b} w={152} d={70} h={27} c={c} /><polygon points={P([I(x - 56, y + 33, 40 + b), I(x + 40, y + 33, 40 + b), I(x + 22, y + 28, 70 + b), I(x - 46, y + 28, 70 + b)])} fill="#bfe6f2" /><polygon points={P([I(x + 40, y - 33, 40 + b), I(x + 40, y + 33, 40 + b), I(x + 22, y + 28, 70 + b), I(x + 22, y - 28, 70 + b)])} fill="#8fc6dc" /><polygon points={P([I(x - 46, y - 28, 70 + b), I(x + 22, y - 28, 70 + b), I(x + 22, y + 28, 70 + b), I(x - 46, y + 28, 70 + b)])} fill={c[0]} /><path d={`M${I(x - 8, y + 32, 40 + b).join(' ')}L${I(x - 10, y + 28, 70 + b).join(' ')}`} stroke={c[1]} strokeWidth={6} />
  {k % 5 !== 3 && <g><Box x={x - 40} y={y - 22} z={71 + b} w={34} d={42} h={18} c={['#c98a54', '#a86c3c', '#7f4e2a']} /><Box x={x - 4} y={y - 18} z={71 + b} w={22} d={34} h={13} c={['#e8604c', '#c44836', '#983224']} /></g>}
  {[-24, 24].map((q) => { const [a, d] = I(x + 77, y + q, 28 + b); return <g key={q}><circle cx={a} cy={d} r={26} fill="url(#hl)" /><circle cx={a} cy={d} r={6} fill="#fffbe0" /></g>; })}</g>; };
export const M384TollPlaza: React.FC = () => {
  const t = useT(), Y = (i: number) => (i - 2) * LANE;
  const Rf = (i: number) => <g key={i}>{N(4, (k) => <polygon key={k} points={P([I(-150, Y(i) - LANE / 2 + (k * LANE) / 4, 262), I(120, Y(i) - LANE / 2 + (k * LANE) / 4, 262), I(120, Y(i) - LANE / 2 + ((k + 1) * LANE) / 4, 262), I(-150, Y(i) - LANE / 2 + ((k + 1) * LANE) / 4, 262)])} fill={k % 2 ? '#ff9466' : '#ff7f5c'} />)}<polygon points={P([I(120, Y(i) - LANE / 2, 262), I(120, Y(i) + LANE / 2, 262), I(120, Y(i) + LANE / 2, 218), I(120, Y(i) - LANE / 2, 218)])} fill="#8a3a4c" />{(() => { const [a, b] = I(121, Y(i), 240), s = lane(t, i); return <g transform={`matrix(0.866 -0.5 0 1 ${a} ${b})`}><circle r={18} fill="#2a2348" />{i % 2 ? <path transform="scale(0.13) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={s.bar > 0.5 ? '#6ff0a8' : '#ff8a7a'} /> : <path d="M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z" fill={s.bar > 0.5 ? '#6ff0a8' : '#ff8a7a'} />}</g>; })()}</g>;
  return (
    <AbsoluteFill style={{background: '#ffb48a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8a878" /><stop offset="1" stopColor="#c97a6a" /></linearGradient><radialGradient id="hl"><stop offset="0" stopColor="#fff3b8" stopOpacity="0.75" /><stop offset="1" stopColor="#fff3b8" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#g)" />
        {N(70, (i) => { const x = -1500 + (i * 397) % 3000, y = i % 2 ? 560 + (i * 71) % 700 : -560 - (i * 71) % 700, [a, b] = I(x, y); return a > -60 && a < 1980 && b > -20 && b < 1140 ? <g key={i} transform={`translate(${a} ${b}) scale(${0.8 + (i % 3) * 0.16})`}><ellipse cx={-16} cy={6} rx={36} ry={13} fill="#7a3f52" opacity={0.3} /><path d="M-4 0L-2 -58H4L6 0Z" fill="#8a5a50" />{i % 3 ? N(7, (k) => <path key={k} transform={`translate(1 -58) rotate(${k * 51 + wave(t, 2, k * 0.1 + i * 0.1) * 5})`} d="M0 0C14 -14 40 -12 56 6C36 2 16 6 0 0Z" fill={k % 2 ? '#3f8f7c' : '#5fae92'} />) : <g><circle cy={-74} r={32} fill="#3f8f7c" /><circle cx={-8} cy={-82} r={21} fill="#6fbf9c" /></g>}</g> : null; })}
        <polygon points={P([I(-1900, -LANE * 2.5 - 50), I(1900, -LANE * 2.5 - 50), I(1900, LANE * 2.5 + 50), I(-1900, LANE * 2.5 + 50)])} fill="#fff0d8" /><polygon points={P([I(-1900, -LANE * 2.5 - 30), I(1900, -LANE * 2.5 - 30), I(1900, LANE * 2.5 + 30), I(-1900, LANE * 2.5 + 30)])} fill="#5f5a80" />
        {N(4, (i) => N(30, (k) => { const x = -1500 + k * 100, y = Y(i) + LANE / 2; return Math.abs(x) < 300 ? null : <polygon key={i + '-' + k} points={P([I(x, y - 4), I(x + 54, y - 4), I(x + 54, y + 4), I(x, y + 4)])} fill="#fff0d8" />; }))}
        {N(NL, (i) => <polygon key={i} points={P([I(86, Y(i) - 60), I(100, Y(i) - 60), I(100, Y(i) + 60), I(86, Y(i) + 60)])} fill="#fff0d8" />)}
        {/* lukis lorong demi lorong (belakang ke depan) */}
        {N(NL, (i) => { const s = lane(t, i), y = Y(i), a = s.bar * 74 * Math.PI / 180, [bx, by] = I(92, y - 76, 62), tip = I(92, y - 76 + Math.cos(a) * 140, 62 + Math.sin(a) * 140); return (
          <g key={i}>
            {/* pondok tol di kiri lorong */}
            <Box x={-170} y={y - LANE / 2 - 20} z={0} w={310} d={40} h={13} c={['#fff0d8', '#e0c8a8', '#bfa283']} />{N(3, (k) => <polygon key={k} points={P([I(140, y - LANE / 2 - 20 + k * 14, 0), I(140, y - LANE / 2 - 13 + k * 14, 0), I(140, y - LANE / 2 - 13 + k * 14, 13), I(140, y - LANE / 2 - 20 + k * 14, 13)])} fill="#e0503c" />)}
            {N(6, (k) => { const q = -1500 + (k + s.adv) * GP + 100 - 150, x = q; return x < 20 && x > -1560 ? <Car key={'a' + k} x={x} y={y} k={(((k - s.k + 600) % 3) + i) % 5} t={t} /> : null; })}
            <Box x={-60} y={y - LANE / 2 - 17} z={13} w={90} d={34} h={94} c={['#fff8ea', '#ffe2bd', '#e8bd92']} /><polygon points={P([I(-50, y - LANE / 2 + 17, 52), I(20, y - LANE / 2 + 17, 52), I(20, y - LANE / 2 + 17, 94), I(-50, y - LANE / 2 + 17, 94)])} fill="#ffd36a" opacity={0.85 + 0.12 * wave(t, 1, i * 0.2)} /><polygon points={P([I(30, y - LANE / 2 - 12, 52), I(30, y - LANE / 2 + 12, 52), I(30, y - LANE / 2 + 12, 94), I(30, y - LANE / 2 - 12, 94)])} fill="#ffbe4a" />
            {[-120, 96].map((x) => <Box key={x} x={x} y={y - LANE / 2 - 8} z={13} w={16} d={16} h={208} c={['#f7e6cc', '#e0c8a8', '#bfa283']} />)}
            {/* palang */}
            <Box x={84} y={y - 88} z={0} w={17} d={17} h={66} c={['#ffd15c', '#e3b03a', '#b88722']} /><path d={`M${bx} ${by}L${tip.join(' ')}`} stroke="#fff8ea" strokeWidth={13} strokeLinecap="round" /><path d={`M${bx} ${by}L${tip.join(' ')}`} stroke="#e0503c" strokeWidth={13} strokeDasharray="22 22" /><circle cx={bx} cy={by} r={11} fill="#5f5a80" />
            {N(6, (k) => { const x = -1500 + (k + s.adv) * GP + 100 - 150; return x >= 20 ? <Car key={'b' + k} x={x} y={y} k={(((k - s.k + 600) % 3) + i) % 5} t={t} /> : null; })}{N(4, (k) => { const x = -1500 + (k + 6 + s.adv) * GP - 50; return x < 1800 ? <Car key={'c' + k} x={x} y={y} k={(((k + 6 - s.k + 600) % 3) + i) % 5} t={t} /> : null; })}
          </g>); })}
        <Box x={-170} y={Y(NL - 1) + LANE / 2 - 20} z={0} w={310} d={40} h={13} c={['#fff0d8', '#e0c8a8', '#bfa283']} />{[-120, 96].map((x) => <Box key={x} x={x} y={Y(NL - 1) + LANE / 2 - 8} z={13} w={16} d={16} h={208} c={['#f7e6cc', '#e0c8a8', '#bfa283']} />)}
        <polygon points={P([I(-150, Y(4) + LANE / 2, 262), I(120, Y(4) + LANE / 2, 262), I(120, Y(4) + LANE / 2, 218), I(-150, Y(4) + LANE / 2, 218)])} fill="#c9553f" />{N(NL, Rf)}
        {/* kubah kecil + bulan atas bumbung */}
        {(() => { const [a, b] = I(-15, 0, 262); return <g transform={`translate(${a} ${b})`}><ellipse rx={92} ry={50} fill="#c9553f" opacity={0.6} /><path d="M-76 -4C-92 -70 -30 -92 0 -148C30 -92 92 -70 76 -4Q0 42 -76 -4Z" fill="#3fa596" /><path d="M0 -148C30 -92 92 -70 76 -4Q44 22 14 22C50 -40 26 -100 0 -148Z" fill="#2b7f76" /><path d="M0 -148V-172" stroke="#ffd98a" strokeWidth={7} /><path transform="translate(0 -196) scale(0.24) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#ffe9a8" /></g>; })()}
        {N(NL * 5 + 1, (i) => { const [a, b] = I(124, -LANE * 2.5 + (i * LANE) / 5, 216), o = 0.5 + 0.5 * wave(t, 4, i / 6); return <g key={i}><circle cx={a} cy={b} r={18} fill="#ffe08a" opacity={0.4 * o} /><circle cx={a} cy={b} r={6.4} fill="#fffbe0" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
