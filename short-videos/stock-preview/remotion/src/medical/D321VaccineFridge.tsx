import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Flat depan: peti sejuk vaksin pintu kaca, lampu rak menyala bergilir, dulang gelongsor keluar, graf suhu berjalan. */
const X = 900, Y = 70, FW = 780, FH = 930;
const C = ['#ff7f6b', '#2fb7a5', '#ffc04d', '#5a7ff0', '#b06fe0'];
const Vial: React.FC<{x: number; k: number; l: number}> = ({x, k, l}) => (<g transform={`translate(${x} 0)`}><rect x={-17} y={-62} width={34} height={62} rx={7} fill="#f3fffd" /><rect x={-17} y={-l} width={34} height={l} rx={6} fill={C[k % 5]} opacity={0.45} /><rect x={-17} y={-44} width={34} height={25} fill="#fff" /><rect x={-12} y={-39} width={19} height={5} rx={2} fill={C[k % 5]} /><rect x={-12} y={-30} width={13} height={4} rx={2} fill="#b9d3d1" /><rect x={-11} y={-73} width={22} height={13} fill="#c6d9d8" /><rect x={-14} y={-84} width={28} height={13} rx={4} fill={C[k % 5]} /></g>);
const Pack: React.FC<{x: number; w: number; h: number; k: number}> = ({x, w, h, k}) => (<g transform={`translate(${x} 0)`}><rect y={-h} width={w} height={h} rx={5} fill="#fff" /><rect y={-h} width={w} height={h * 0.3} rx={5} fill={C[k % 5]} /><rect x={12} y={-h * 0.56} width={w * 0.55} height={8} rx={4} fill={C[k % 5]} opacity={0.6} /><rect x={12} y={-h * 0.36} width={w * 0.38} height={6} rx={3} fill="#c6d9d8" /><path d={`M${w - 22} ${-h * 0.36}v18M${w - 31} ${-h * 0.36 + 9}h18`} stroke={C[k % 5]} strokeWidth={6} strokeLinecap="round" /></g>);

export const D321VaccineFridge: React.FC = () => {
  const t = useT();
  const g = (x: number) => 26 * Math.sin((x / 420) * Math.PI * 4 + t * Math.PI * 4) + 9 * Math.sin((x / 420) * Math.PI * 10 + t * Math.PI * 6);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9f1ec" /><stop offset="1" stopColor="#8fd3cf" /></linearGradient><linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><clipPath id="gr"><rect x={150} y={560} width={420} height={170} /></clipPath></defs>
      <rect width={W} height={H} fill="#0f6f73" /><path d={`M0 0H${W}V900H0Z`} fill="#17868a" />{Array.from({length: 14}, (_, i) => <rect key={i} x={i * 142} width={71} height={900} fill="#1a8e92" />)}
      <rect y={900} width={W} height={180} fill="#0b5457" /><rect y={900} width={W} height={14} fill="#0a474a" />
      <ellipse cx={X + FW / 2} cy={1008} rx={480} ry={26} fill="#07383a" opacity={0.6} />
      {/* panel suhu di dinding */}
      <g><rect x={122} y={490} width={476} height={280} rx={28} fill="#0a474a" /><rect x={110} y={476} width={476} height={280} rx={28} fill="#f4fffd" /><g clipPath="url(#gr)"><rect x={150} y={612} width={420} height={66} fill="#c9f1ec" /><path d={Array.from({length: 61}, (_, i) => `${i ? 'L' : 'M'}${150 + i * 7} ${645 + g(i * 7)}`).join('')} stroke="#ff7f6b" strokeWidth={9} fill="none" strokeLinejoin="round" /></g><circle cx={552} cy={645 + g(402)} r={13} fill="#ff7f6b" stroke="#fff" strokeWidth={5} />{[0, 1, 2].map((i) => <circle key={i} cx={166 + i * 34} cy={518} r={10} fill={C[i]} />)}<g transform="translate(528 520)" stroke="#5a7ff0" strokeWidth={6} strokeLinecap="round">{[0, 60, 120].map((a) => <path key={a} d="M-20 0H20" transform={`rotate(${a + t * 60})`} />)}</g></g>
      {/* badan */}
      <rect x={X - 34} y={Y - 34} width={FW + 68} height={FH} rx={40} fill="#dff0ee" /><rect x={X - 34} y={Y - 34} width={30} height={FH} rx={15} fill="#fff" /><rect x={X} y={Y + 70} width={FW} height={FH - 190} rx={16} fill="#0a474a" /><rect x={X + 14} y={Y + 84} width={FW - 28} height={FH - 218} rx={8} fill="url(#in)" />
      <rect x={X + 20} y={Y - 6} width={FW - 40} height={58} rx={18} fill="#0a474a" />{Array.from({length: 18}, (_, i) => <rect key={i} x={X + 56 + i * 24} y={Y + 12} width={14} height={22} rx={5} fill={i / 18 < 0.5 + 0.22 * wave(t, 2) ? '#7df0d2' : '#1f6a6c'} />)}<circle cx={X + FW - 76} cy={Y + 23} r={12} fill="#7df0d2" opacity={0.6 + 0.4 * wave(t, 5)} />
      {[0, 1, 2, 3].map((s) => {
        const y = Y + 262 + s * 172, on = Math.max(0, Math.cos(Math.PI * 2 * (t - s / 4))) ** 2, out = 30 * on;
        return <g key={s}><rect x={X + 14} y={y - 172} width={FW - 28} height={150} fill="url(#lt)" opacity={0.2 + 0.7 * on} /><g transform={`translate(${s % 2 ? -out : out} 0)`}>
          {s === 0 && Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${X + 74 + i * 62} ${y})`}><Vial x={0} k={i} l={40 + 3 * wave(t, 2, i * 0.1)} /></g>)}
          {s === 1 && [0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(0 ${y})`}><Pack x={X + 48 + i * 136} w={122} h={[110, 84, 118, 92, 104][i]} k={i + 1} /></g>)}
          {s === 2 && Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${X + 92 + i * 72} ${y}) scale(1.22)`}><Vial x={0} k={i * 2 + 1} l={46 + 3 * wave(t, 2, i * 0.1)} /></g>)}
          {s === 3 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${X + 50 + i * 232} ${y})`}><rect y={-86} width={212} height={86} rx={12} fill={C[(i * 2 + 1) % 5]} opacity={0.9} /><rect x={12} y={-74} width={188} height={26} rx={8} fill="#fff" opacity={0.35} /><rect x={76} y={-34} width={60} height={12} rx={6} fill="#fff" /></g>)}
        </g><rect x={X + 14} y={y} width={FW - 28} height={13} fill="#f4fffd" /><rect x={X + 14} y={y + 13} width={FW - 28} height={8} fill="#5fb3b0" /></g>;
      })}
      <path d={`M${X + 90} ${Y + 84}H${X + 230}L${X + 60} ${Y + FH - 134}H${X + 14}V${Y + 420}Z`} fill="#fff" opacity={0.14} /><path d={`M${X + 300} ${Y + 84}H${X + 350}L${X + 180} ${Y + FH - 134}H${X + 130}Z`} fill="#fff" opacity={0.12} />
      <rect x={X + FW - 40} y={Y + 330} width={22} height={250} rx={11} fill="#fff" /><rect x={X + FW - 26} y={Y + 330} width={8} height={250} rx={4} fill="#b9d3d1" />
      {Array.from({length: 13}, (_, i) => <rect key={i} x={X + 60 + i * 52} y={Y + FH - 96} width={34} height={12} rx={6} fill="#b2d0cd" />)}
      {/* pasu */}
      <g transform="translate(720 905)">{[-46, -22, 0, 24, 48].map((a, i) => <path key={i} d="M0 -60C-24 -130 -18 -190 0 -230C18 -190 24 -130 0 -60Z" transform={`rotate(${a + 3 * wave(t, 1, i * 0.15)} 0 -50)`} fill={i % 2 ? '#7bd389' : '#4fb37a'} />)}<path d="M-54 -76H54L40 34H-40Z" fill="#ff7f6b" /><path d="M-60 -86H60V-58H-60Z" fill="#ffa08f" /></g>
    </svg>
  );
};
