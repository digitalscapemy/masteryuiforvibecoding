import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Knolling: kit ujian pantas dari atas; titisan jatuh ke telaga, cecair meresap, garis kawalan muncul. */
const r = mulberry32(335), SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const SPK = Array.from({length: 130}, () => [r() * W, r() * H, 1 + r() * 2.4]);
const Sh: React.FC<{children: React.ReactNode; x: number; y: number; a?: number; s?: number}> = ({children, x, y, a = 0, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{children}</g>;
const Cas: React.FC<{q: number; line2?: boolean}> = ({q, line2}) => {
  const wet = SM((q - 0.16) / 0.34), c = SM((q - 0.42) / 0.16), d = SM((q - 0.5) / 0.16), out = 1 - SM((q - 0.88) / 0.1);
  return (<g><rect x={-104} y={-290} width={208} height={580} rx={44} fill="#0f4a52" opacity={0.28} transform="translate(16 20)" /><rect x={-104} y={-290} width={208} height={580} rx={44} fill="#fff" /><rect x={-104} y={-290} width={208} height={580} rx={44} fill="none" stroke="#cfe3e5" strokeWidth={5} /><path d="M-84 -190V210" stroke="#eef6f7" strokeWidth={12} strokeLinecap="round" />
    <rect x={-44} y={-176} width={88} height={226} rx={30} fill="#dbe9eb" /><rect x={-33} y={-164} width={66} height={202} rx={16} fill="#fffdf8" /><rect x={-33} y={38 - 202 * wet} width={66} height={202 * wet} rx={14} fill="#f7a6cf" opacity={0.34 * out * (1 - 0.55 * SM((q - 0.55) / 0.2))} />
    <rect x={-31} y={-112} width={62} height={13} rx={4} fill="#d0206e" opacity={c * out} />{line2 && <rect x={-31} y={-50} width={62} height={13} rx={4} fill="#d0206e" opacity={d * out * 0.75} />}
    <path d="M70 -106h16M70 -44h16" stroke="#2f9aa0" strokeWidth={8} strokeLinecap="round" />
    <ellipse cy={150} rx={42} ry={56} fill="#dbe9eb" /><ellipse cy={152} rx={29} ry={42} fill="#fffdf8" /><ellipse cy={152} rx={29 * SM((q - 0.1) / 0.1)} ry={42 * SM((q - 0.1) / 0.1)} fill="#f7a6cf" opacity={0.7 * out} />
    {[0, 1].map((k) => { const u = (q - 0.02 - k * 0.07) / 0.09; return u > 0 && u < 1 ? <g key={k}><circle cy={152 - 0} r={34 - 20 * u} fill="#d0206e" opacity={0.35 + 0.3 * u} /></g> : u >= 1 && u < 2.2 ? <ellipse key={k} cy={152} rx={26 + 34 * (u - 1)} ry={38 + 40 * (u - 1)} fill="none" stroke="#f07ab5" strokeWidth={5 * (2.2 - u)} opacity={(2.2 - u) / 1.2} /> : null; })}
    <path d="M-28 -240h56M-28 -222h34" stroke="#cfe3e5" strokeWidth={9} strokeLinecap="round" /></g>);
};

export const D335RapidCassette: React.FC = () => {
  const t = useT(), roll = 26 * wave(t, 1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="a" cx="0.35" cy="0.35" r="1"><stop offset="0" stopColor="#5fc7c5" /><stop offset="1" stopColor="#2a9499" /></radialGradient><linearGradient id="g"><stop offset="0" stopColor="#c9dfe2" /><stop offset="0.35" stopColor="#fff" /><stop offset="1" stopColor="#a9c8cc" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />{SPK.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} fill={i % 2 ? '#fff' : '#14676c'} opacity={0.22} />)}
      <Sh x={330} y={560}><Cas q={t} line2 /></Sh><Sh x={620} y={560}><Cas q={(t + 0.5) % 1} /></Sh>
      {/* botol penitis di atas telaga (turut menjunam) */}
      {(() => { const k = Math.exp(-(((t - 0.03) / 0.05) ** 2)) + Math.exp(-(((t - 0.13) / 0.05) ** 2)) + Math.exp(-(((t - 1.03) / 0.05) ** 2)); return <Sh x={905} y={360 - 8 * k}><rect x={-60} y={-40} width={120} height={180} rx={26} fill="#0f4a52" opacity={0.25} transform="translate(14 18)" /><rect x={-60} y={-40} width={120} height={180} rx={26} fill="url(#g)" /><rect x={-60} y={10} width={120} height={78} fill="#d0206e" /><path d="M0 24v48M-24 48h48" stroke="#fff" strokeWidth={13} strokeLinecap="round" /><path d="M-40 -40L-22 -84H22L40 -40Z" fill="#fff" /><path d="M-16 -84L-7 -146H7L16 -84Z" fill="#ffd0e4" /></Sh>; })()}
      {/* putik kapas berguling */}
      {[0, 1].map((i) => <Sh key={i} x={1010 + i * 74 + roll * (i ? 0.7 : 1)} y={560} a={2 * wave(t, 1, i * 0.2)}><path d="M-6 -270H10V230H-6Z" fill="#0f4a52" opacity={0.22} transform="translate(12 14)" /><rect x={-6} y={-240} width={12} height={480} rx={6} fill="#fff" /><rect x={-6} y={-240} width={4} height={480} fill="#cfe3e5" /><rect x={-17} y={-300} width={34} height={104} rx={17} fill="#fffdf8" stroke="#dbe9eb" strokeWidth={4} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M-13 ${-280 + k * 22}q13 ${8} 26 0`} stroke="#dbe9eb" strokeWidth={4} fill="none" />)}</Sh>)}
      {/* tiub ekstrak */}
      <Sh x={905} y={680} a={-3 * wave(t, 1)}><rect x={-42} y={-120} width={84} height={300} rx={40} fill="#0f4a52" opacity={0.22} transform="translate(14 16)" /><path d="M-40 -96V130A40 48 0 0 0 40 130V-96Z" fill="#eafafa" opacity={0.8} /><path d={`M-36 ${-6 + 6 * wave(t, 2)}Q0 ${-6 - 6 * wave(t, 2)} 36 ${-6 + 6 * wave(t, 2)}V130A36 44 0 0 1 -36 130Z`} fill="#f7a6cf" /><rect x={-50} y={-122} width={100} height={34} rx={10} fill="#fff" />{[0, 1, 2, 3].map((k) => { const q = (t * 2 + k / 4) % 1; return <circle key={k} cx={-16 + k * 11} cy={150 - q * 140} r={5 * Math.sin(Math.PI * q)} fill="#fff" />; })}<path d="M-24 -76V110" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></Sh>
      <Sh x={330} y={940}><rect x={-104} y={-22} width={498} height={70} rx={16} fill="#0f4a52" opacity={0.2} transform="translate(12 14)" /><rect x={-104} y={-22} width={498} height={70} rx={16} fill="#ffe3ef" /><path d="M-104 -6H394" stroke="#d0206e" strokeWidth={5} strokeDasharray="10 9" /><path d="M-70 22h180M150 22h70" stroke="#e58ab5" strokeWidth={11} strokeLinecap="round" /></Sh>
      <Sh x={330} y={150}><rect x={-104} y={-52} width={498} height={90} rx={20} fill="#0f4a52" opacity={0.2} transform="translate(12 14)" /><rect x={-104} y={-52} width={498} height={90} rx={20} fill="#fff" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={-64 + i * 52} cy={-6} r={15} fill="#2f9aa0" opacity={0.18 + 0.82 * SM((0.5 - 0.5 * Math.cos(2 * Math.PI * t)) * 10 - i)} />)}</Sh>
    </svg>
  );
};
