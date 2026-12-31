import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const TAG = ['#c8402f', '#2f7d6b', '#e0a93a', '#274b7a'];
const X0 = 770, Y0 = 150, CW = 176, CH = 222;
const Key: React.FC<{c: string; a: number; b: number}> = ({c, a, b}) => (
  <g transform={`rotate(${a})`}>
    <circle r={17} cy={14} fill="none" stroke="#e9c46a" strokeWidth={7} /><rect x={-4.5} y={30} width={9} height={52} rx={3} fill="#e9c46a" /><path d="M4 60h13v7h-6v6h6v7H4Z" fill="#c99a3b" /><path d="M-2 32v46" stroke="#fff3c7" strokeWidth={2.5} />
    <g transform={`rotate(${b})`}><path d="M-3 18Q-14 34 -14 46" stroke="#b98a35" strokeWidth={4} fill="none" /><path d="M-14 42L-36 66V118Q-36 128 -26 128H-2Q8 128 8 118V66Z" fill={c} /><path d="M-14 48L-31 69V116Q-31 123 -26 123" fill="none" stroke="#fff" strokeWidth={3} opacity={0.4} /><circle cx={-14} cy={56} r={5} fill="#3a1b12" /><circle cx={-14} cy={94} r={11} fill="none" stroke="#fff3d9" strokeWidth={4} /></g>
  </g>
);

/** Rak kunci hotel: kunci bertag bergoyang di petaknya, satu petak menyala dan kuncinya dipinjam lalu dipulangkan. */
export const Y011HotelRack: React.FC = () => {
  const t = useT();
  const take = [pulse(t, 0.28, 0.1), pulse(t, 0.76, 0.1)], HOT = [8, 14];
  return (
    <AbsoluteFill style={{background: '#22463d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2f6b5b" /><stop offset="1" stopColor="#1b3d36" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f4a2b" /><stop offset="1" stopColor="#5d2a19" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d0b08" /><stop offset="1" stopColor="#4b2116" /></linearGradient>
          <linearGradient id="ct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b3683d" /><stop offset="0.12" stopColor="#7c3f24" /><stop offset="1" stopColor="#43200f" /></linearGradient>
          <radialGradient id="lp"><stop offset="0" stopColor="#ffe2a0" stopOpacity="0.85" /><stop offset="0.4" stopColor="#ffcf7a" stopOpacity="0.3" /><stop offset="1" stopColor="#ffcf7a" stopOpacity="0" /></radialGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7d98c" /><stop offset="1" stopColor="#fff3cf" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {Array.from({length: 77}, (_, i) => { const x = (i % 11) * 180 + (Math.floor(i / 11) % 2) * 90, y = Math.floor(i / 11) * 130 + 40; return <g key={i} transform={`translate(${x} ${y})`} opacity={0.32}><path d="M0 -40C26 -18 26 14 0 36C-26 14 -26 -18 0 -40Z" fill="none" stroke="#8fc0a5" strokeWidth={3} /><path d="M0 -20V22M0 0L12 -10M0 0L-12 -10M0 12L12 2M0 12L-12 2" stroke="#8fc0a5" strokeWidth={3} /></g>; })}
        <circle cx={330} cy={610} r={640} fill="url(#lp)" opacity={0.8 + 0.05 * wave(t, 3)} />
        {/* rak */}
        <rect x={X0 - 34} y={Y0 - 60} width={CW * 6 + 100} height={CH * 3 + 130} fill="#0d2019" opacity={0.5} /><rect x={X0 - 52} y={Y0 - 84} width={CW * 6 + 104} height={CH * 3 + 132} rx={10} fill="url(#wd)" />
        <path d={`M${X0 - 80} ${Y0 - 84}H${X0 + CW * 6 + 80}L${X0 + CW * 6 + 52} ${Y0 - 48}H${X0 - 52}Z`} fill="#b0623a" /><path d={`M${X0 - 80} ${Y0 - 84}H${X0 + CW * 6 + 80}`} stroke="#e6a06a" strokeWidth={6} />
        {Array.from({length: 18}, (_, i) => {
          const x = X0 + (i % 6) * CW, y = Y0 + Math.floor(i / 6) * CH, h = HOT.indexOf(i), g = h < 0 ? 0 : take[h];
          const sw = wave(t, 2 + (i % 2), i * 0.137) * (4 + (i % 3) * 1.6), no = i === 3 || i === 11;
          return (
            <g key={i}>
              <rect x={x + 7} y={y + 7} width={CW - 14} height={CH - 14} fill="url(#in)" /><path d={`M${x + 7} ${y + 7}h${CW - 14}l-16 18H${x + 23}V${y + CH - 7}H${x + 7}Z`} fill="#120605" opacity={0.6} />
              {g > 0.01 && <><rect x={x + 7} y={y + 7} width={CW - 14} height={CH - 14} fill="#ffd173" opacity={0.75 * g} /><rect x={x + 2} y={y + 2} width={CW - 4} height={CH - 4} fill="none" stroke="#fff0b8" strokeWidth={6} opacity={g} /></>}
              <rect x={x + CW / 2 - 24} y={y + CH - 12} width={48} height={9} rx={3} fill="#e9c46a" />
              {no && <g transform={`translate(${x + CW / 2} ${y + 120}) rotate(-8)`}><rect x={-44} y={-60} width={88} height={128} fill="#f6ead0" /><path d="M-44 -60L0 -14L44 -60" fill="none" stroke="#c7b48e" strokeWidth={4} /></g>}
              <path d={`M${x + CW / 2} ${y + 14}v14q0 10 10 8`} stroke="#d8dcd8" strokeWidth={6} fill="none" strokeLinecap="round" />
              {!no && <g transform={`translate(${x + CW / 2 + 2} ${y + 30 - 34 * g}) scale(${1 + 0.28 * g})`}><g transform="translate(10 8)" opacity={0.35} style={{filter: undefined}}><Key c="#000" a={sw} b={sw * 0.8} /></g><Key c={TAG[(i * 3 + Math.floor(i / 6)) % 4]} a={sw} b={sw * 0.8} /></g>}
            </g>
          );
        })}
        {/* kaunter, lampu, loceng */}
        <rect x={0} y={872} width={W} height={208} fill="url(#ct)" /><rect x={0} y={872} width={W} height={12} fill="#e6a06a" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 380} y={930} width={320} height={190} rx={6} fill="none" stroke="#2e1409" strokeWidth={6} opacity={0.6} />)}
        <g transform="translate(330 872)"><ellipse cx={0} cy={0} rx={92} ry={16} fill="#c99a3b" /><rect x={-9} y={-210} width={18} height={210} fill="#e9c46a" /><rect x={-9} y={-210} width={6} height={210} fill="#fff3c7" opacity={0.7} /><circle cy={-120} r={24} fill="#c99a3b" /><path d="M-150 -210L-92 -372H92L150 -210Z" fill="url(#sd)" /><path d="M-150 -210H150" stroke="#c8402f" strokeWidth={14} /><path d="M-92 -372H92" stroke="#c8402f" strokeWidth={10} /></g>
        <g transform="translate(610 872)"><rect x={-70} y={-16} width={140} height={16} rx={6} fill="#3a1b12" /><path d="M-58 -16A58 54 0 0 1 58 -16Z" fill="#e9c46a" /><path d="M-40 -26A44 42 0 0 1 -8 -60" stroke="#fff6d5" strokeWidth={8} fill="none" strokeLinecap="round" /><rect x={-6} y={-88 + 9 * (pulse(t, 0.18, 0.012) + pulse(t, 0.66, 0.012))} width={12} height={22} rx={4} fill="#b98a35" />
          {[0.18, 0.66].map((c) => { const k = (t - c) / 0.1; return k > 0 && k < 1 && [0, 1].map((q) => <path key={`${c}${q}`} d={`M${-60 - 50 * k - q * 22} -90A${90 + 50 * k} ${90 + 50 * k} 0 0 1 ${60 + 50 * k + q * 22} -90`} fill="none" stroke="#ffe7a6" strokeWidth={6 * (1 - k)} />); })}</g>
      </svg>
    </AbsoluteFill>
  );
};
