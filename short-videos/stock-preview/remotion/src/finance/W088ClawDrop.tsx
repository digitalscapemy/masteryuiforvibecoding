import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papercut: cakar mesin permainan turun, mencengkam syiling, mengangkatnya, lalu syiling terlepas semula ke timbunan. */
const r = mulberry32(188), BX = 200, BW = 860, FL = 800;
const PILE = Array.from({length: 30}, (_, i) => { const row = i < 11 ? 0 : i < 21 ? 1 : 2, k = i - [0, 11, 21][row]; return {x: BX + 70 + k * 76 + row * 38 + (r() - 0.5) * 18, y: FL - 34 - row * 44 + (r() - 0.5) * 10, a: r() * 60 - 30, c: ['#ffcf4d', '#ffb93a', '#ffdf85'][Math.floor(r() * 3)], b: r() > 0.84}; }).sort((a, b) => a.y - b.y);
const CON = Array.from({length: 34}, () => ({x: r() * W, y: r() * H, a: r() * 360, s: 0.6 + r() * 0.9, c: ['#ffd1e0', '#fff3d0', '#a9e4f5'][Math.floor(r() * 3)]}));
const ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
const Sh: React.FC<{d: string; f: string; o?: number}> = ({d, f, o = 1}) => <g><path d={d} fill="#1d4f73" opacity={0.26 * o} transform="translate(9 13)" /><path d={d} fill={f} /></g>;
const Coin: React.FC<{c: string; s?: number}> = ({c, s = 1}) => <g transform={`scale(${s})`}><circle r={46} cx={6} cy={9} fill="#1d4f73" opacity={0.28} /><circle r={46} fill="#d98f22" /><circle r={40} fill={c} /><path d="M0 -24L7 -8L24 -7L11 4L15 21L0 12L-15 21L-11 4L-24 -7L-7 -8Z" fill="#d98f22" /></g>;
export const W088ClawDrop: React.FC = () => {
  const t = useT(), mv = ez((t - 0.02) / 0.14) - ez((t - 0.84) / 0.14), cx = 420 + 220 * mv + 90 * (ez((t - 0.5) / 0.14) - ez((t - 0.84) / 0.14)), dn = ez((t - 0.18) / 0.14) - ez((t - 0.38) / 0.14), cl = ez((t - 0.32) / 0.05) - ez((t - 0.64) / 0.02), cy = 300 + 268 * dn, sway = (3.5 * wave(t, 4) + 5 * (ez((t - 0.5) / 0.05) - ez((t - 0.66) / 0.1)) * wave(t, 9)) * (1 - 0.6 * dn), held = t > 0.34 && t < 0.655, f = (t - 0.655) / 0.1, drop = f >= 0 && f < 2.6;
  const rad = (sway * Math.PI) / 180, L = cy - 176, hx = cx - Math.sin(rad) * L, hy = 176 + Math.cos(rad) * L, fx = 730, gy = FL - 170, dy = 390 + (gy - 390) * Math.min(1, f) ** 2, b = Math.max(0, f - 1), by = drop ? (f < 1 ? dy : gy - 70 * Math.abs(Math.sin(b * Math.PI)) * Math.exp(-b * 1.3) + 26 * ez((b - 1.2) / 0.4)) : 0;
  const op = 34 - 27 * cl;
  return (
    <AbsoluteFill style={{background: '#8fd6f2'}}>
      <svg width={W} height={H}>
        <defs><clipPath id="w88c"><rect x={BX} y={150} width={BW} height={FL - 150} /></clipPath></defs>
        {CON.map((c, i) => <path key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a + 14 * wave(t, 1, i * 0.07)}) scale(${c.s})`} d={i % 2 ? 'M-18 -6H18V6H-18Z' : 'M0 -13A13 13 0 1 0 0.1 -13Z'} fill={c.c} opacity={0.8} />)}
        <Sh d="M1080 1090C1200 900 1400 790 1560 830S1800 850 1960 810V1090Z" f="#b9ecb4" /><Sh d="M-20 1000Q600 930 1200 990T1960 950V1090H-20Z" f="#7fd09a" />
        <Sh d={`M${BX - 70} 60Q${BX - 70} 20 ${BX - 30} 20H${BX + BW + 30}Q${BX + BW + 70} 20 ${BX + BW + 70} 60V1030H${BX - 70}Z`} f="#ff7fa6" /><path d={`M${BX - 44} 46H${BX + BW + 44}V122H${BX - 44}Z`} fill="#ffa6c1" />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={BX + 6 + i * 77} cy={84} r={15} fill={wave(t, 6, -i / 4) > 0 ? '#fff6d2' : '#e0567f'} />)}
        <rect x={BX} y={150} width={BW} height={FL - 150} fill="#3f86b8" /><path d={`M${BX} 150H${BX + BW}V176H${BX}Z`} fill="#1d4f73" />
        <g clipPath="url(#w88c)">
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${BX + 90 + i * 180} 150V${FL}`} stroke="#5a9dca" strokeWidth={26} opacity={0.5} />)}
          <Sh d={`M${BX - 10} ${FL}V${FL - 70}Q${BX + 200} ${FL - 160} ${BX + 430} ${FL - 130}T${BX + BW + 10} ${FL - 60}V${FL}Z`} f="#2f6f9e" />
          {!held && !drop && <g transform={`translate(${fx} ${gy + 26})`}><Coin c="#ffdf85" s={1.1} /></g>}
          {PILE.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y + 2 * wave(t, 2, i * 0.1)}) rotate(${p.a})`}>{p.b ? <g><circle r={44} cx={6} cy={9} fill="#1d4f73" opacity={0.28} /><circle r={44} fill="#ff9fbd" /><circle cx={-24} cy={-36} r={16} fill="#ff9fbd" /><circle cx={24} cy={-36} r={16} fill="#ff9fbd" /><circle cx={-14} cy={-6} r={5} fill="#1d4f73" /><circle cx={14} cy={-6} r={5} fill="#1d4f73" /><ellipse cy={12} rx={16} ry={11} fill="#ffd1e0" /></g> : <Coin c={p.c} />}</g>)}
          {drop && <g transform={`translate(${fx} ${by}) rotate(${Math.min(1, f) * 160 + 200 * ez(b)})`}><Coin c="#ffdf85" s={1.1} /></g>}
          {f > 1 && f < 1.8 && Array.from({length: 7}, (_, i) => { const a = Math.PI + (i + 0.5) * Math.PI / 7, d = 60 + 110 * (f - 1); return <path key={i} d={`M${fx + Math.cos(a) * d} ${gy + 36 + Math.sin(a) * d}l${Math.cos(a) * 34} ${Math.sin(a) * 34}`} stroke="#fff6d2" strokeWidth={9} strokeLinecap="round" opacity={1.8 - f} />; })}
          <Sh d={`M${cx - 74} 158H${cx + 74}V206H${cx - 74}Z`} f="#fff3d0" /><circle cx={cx - 44} cy={164} r={15} fill="#e0567f" /><circle cx={cx + 44} cy={164} r={15} fill="#e0567f" />
          <path d={`M${cx} 200L${hx} ${hy}`} stroke="#1d4f73" strokeWidth={15} /><path d={`M${cx} 200L${hx} ${hy}`} stroke="#ffd1e0" strokeWidth={8} strokeDasharray="13 9" />
          <g transform={`translate(${hx} ${hy}) rotate(${sway})`}>
            {held && <g transform="translate(0 124)"><Coin c="#ffdf85" s={1.1} /></g>}
            {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1) rotate(${-op} 20 44)`}><Sh d="M8 34H40Q98 70 88 132L46 182L36 164L58 126Q58 92 12 66Z" f="#e8edf2" /><path d="M36 48Q82 78 76 128" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" /></g>)}
            <Sh d="M-56 -6H56L42 62H-42Z" f="#ffcf4d" /><Sh d="M-22 30H22V84Q0 100 -22 84Z" f="#e0567f" />
          </g>
        </g>
        <path d={`M${BX + 40} 190L${BX + 40} 560M${BX + 74} 190V330`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.55} />
        <Sh d={`M${BX - 70} ${FL}H${BX + BW + 70}V1044H${BX - 70}Z`} f="#ff6592" /><Sh d={`M${BX + 60} 850H${BX + 330}V1000H${BX + 60}Z`} f="#1d4f73" /><path d={`M${BX + 60} 850H${BX + 330}V890H${BX + 60}Z`} fill="#ffa6c1" opacity={0.7} />
        <g transform={`translate(${BX + 560} 900) rotate(${16 * wave(t, 1, 0.05) + 9 * wave(t, 3)})`}><path d="M0 20V-60" stroke="#fff3d0" strokeWidth={17} strokeLinecap="round" /><circle cy={-68} r={30} fill="#ffcf4d" /></g><Sh d={`M${BX + 490} 906H${BX + 630}V940H${BX + 490}Z`} f="#1d4f73" /><Sh d={`M${BX + 730} 880A34 34 0 1 1 ${BX + 730} 948A34 34 0 1 1 ${BX + 730} 880Z`} f={dn > 0.02 ? '#fff6d2' : '#ffcf4d'} />
      </svg>
    </AbsoluteFill>
  );
};
