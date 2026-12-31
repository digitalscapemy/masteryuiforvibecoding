import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Linocut dua warna: acuan kayu mengecap maamoul di atas jalur bergerak. */
const INK = '#8e2c1c', PAP = '#f4e6cb', K = 3, P = 400, PX = 1220, Y = 820;
const ease = (x: number) => x * x * (3 - 2 * x);
const CUT = (() => { const r = mulberry32(44); return Array.from({length: 420}, () => { const y = r() * 700; return {x: r() * W, y, l: 26 + r() * 90, w: 1.5 + r() * 4, a: Math.atan2(y - 420, 600) * 6 + (r() - 0.5) * 12}; }); })();
const FL = (() => { const r = mulberry32(2); return Array.from({length: 90}, () => ({x: r() * W, y: 925 + r() * 140, l: 20 + r() * 110, w: 2 + r() * 4})); })();
const gouge = (x: number, y: number, l: number, w: number, a: number) => <path transform={`translate(${x} ${y}) rotate(${a})`} d={`M${-l / 2} 0Q0 ${-w} ${l / 2} 0Q0 ${w} ${-l / 2} 0Z`} />;

const Cookie: React.FC<{s: number}> = ({s}) => { // s: 0 = bola doh, 1 = tercap
  const w = 112 + 28 * s, h = 150 - 38 * s;
  return (<g>
    <path d={`M${-w} 0C${-w - 6} ${-h * 0.75} ${-w * 0.55} ${-h} 0 ${-h}C${w * 0.55} ${-h} ${w + 6} ${-h * 0.75} ${w} 0Z`} fill={PAP} stroke={INK} strokeWidth={9} />
    {s > 0.5 ? <g fill={INK}>
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 27 - 7} -8Q${i * 22} ${-h * 0.45} ${i * 9} ${-h * 0.64}Q${i * 25 + 6} ${-h * 0.4} ${i * 27 + 9} -8Z`} />)}
      <path d={`M-52 ${-h * 0.7}Q0 ${-h * 0.95} 52 ${-h * 0.7}Q0 ${-h * 0.79} -52 ${-h * 0.7}Z`} />
      {[-3, -2, -1, 1, 2, 3].map((i) => <circle key={i} cx={i * 27 + (i > 0 ? -13 : 13)} cy={-h * 0.24} r={4} />)}
    </g> : <g fill={INK}>{[[60, -40, 60], [76, -58, 50], [46, -24, 50], [72, -26, 40], [40, -100, 34]].map((q, i) => <React.Fragment key={i}>{gouge(q[0], q[1], q[2], 5, -58 + i * 6)}</React.Fragment>)}</g>}
  </g>);
};

export const M056MaamoulMold: React.FC = () => {
  const t = useT(), u = t * K + 0.12, f = u % 1, n = Math.floor(u);
  const mv = f < 0.45 ? 0 : ease((f - 0.45) / 0.55), off = (n + mv) * P;
  const press = f < 0.18 ? ease(f / 0.18) : f < 0.26 ? 1 : f < 0.44 ? 1 - ease((f - 0.26) / 0.18) : 0;
  const my = Y - 112 - 190 * (1 - press);
  const items = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => ({x: PX + i * P + (off % P) , i}));
  const flash = f > 0.16 && f < 0.42 ? (f - 0.16) / 0.26 : -1;
  return (
    <AbsoluteFill style={{background: PAP}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <g fill={INK} opacity={0.9}>{CUT.filter((c) => c.x > 1180 || c.y < 40 || c.y > 560 || c.x < 60).map((c, i) => <React.Fragment key={i}>{gouge(c.x, c.y, c.l, c.w, c.a)}</React.Fragment>)}</g>
        {/* rak & cahaya */}
        <circle cx={PX} cy={470} r={390} fill={INK} />
        <g fill={PAP}>{Array.from({length: 48}, (_, i) => <path key={i} transform={`translate(${PX} 470) rotate(${i * 7.5})`} d={`M${262 + (i % 2) * 26} 0Q320 -7 372 0Q320 7 ${262 + (i % 2) * 26} 0Z`} />)}</g>
        {/* jalur */}
        <rect y={Y} width={W} height={H - Y} fill={INK} />
        <g fill={PAP}><rect y={Y + 12} width={W} height={6} />{Array.from({length: 26}, (_, i) => <path key={i} transform={`translate(${i * 80 - 80 + ((off / 5) * 5) % 80} ${Y + 32})`} d="M8 0H60L52 30H0Z" />)}<rect y={Y + 76} width={W} height={6} />
          {FL.map((c, i) => <React.Fragment key={i}>{gouge(c.x, c.y, c.l, c.w, 0)}</React.Fragment>)}</g>
        {items.map((q) => { const passed = q.i > 0 || (q.i === 0 && (mv > 0 || f > 0.17)); return <g key={q.i} transform={`translate(${q.x} ${Y})`}><Cookie s={passed ? 1 : q.i === 0 ? press * 0.45 : 0} /></g>; })}
        {flash >= 0 && <g fill={INK}>{[-1, 1].map((s) => [0, 1, 2, 3].map((k) => <path key={`${s}${k}`} transform={`translate(${PX + s * (170 + flash * 110)} ${Y - 20 - k * 26 - flash * 24}) rotate(${s * (-8 - k * 14)}) scale(${s * (1 - flash)} ${1 - flash})`} d="M0 0Q34 -9 78 0Q34 9 0 0Z" stroke={PAP} strokeWidth={2} />))}</g>}
        {/* acuan */}
        <g transform={`translate(${PX} ${my})`}>
          <path d="M-34 -900H34V-250H-34Z" fill={PAP} stroke={INK} strokeWidth={9} />
          {[-16, 0, 15].map((x, i) => <path key={i} d={`M${x} -900V-262`} stroke={INK} strokeWidth={4} strokeDasharray={`${90 + i * 30} 22 40 16`} />)}
          <path d="M-60 -262Q0 -290 60 -262L150 -190Q186 -160 186 -110V6H-186V-110Q-186 -160 -150 -190Z" fill={PAP} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <g fill={INK}>{Array.from({length: 13}, (_, i) => <React.Fragment key={i}>{gouge(-150 + i * 25, -90 + (i % 3) * 9, 90 + (i % 4) * 16, 6, 90)}</React.Fragment>)}<rect x={-186} y={-22} width={372} height={16} /></g>
          <path d="M-138 6Q-130 -100 0 -106Q130 -100 138 6Z" fill={INK} opacity={press > 0.2 ? 0 : 0} />
          <g transform="translate(0 -160)" fill={INK}>{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -8Q12 -24 0 -44Q-12 -24 0 -8Z" />)}</g>
        </g>
        <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={INK} strokeWidth={12} />
        <path d={`M34 34H${W - 34}V${H - 34}H34Z`} fill="none" stroke={PAP} strokeWidth={5} opacity={0.9} />
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 397) % W} cy={(i * 211) % H} r={1.5 + (i % 3)} fill={i % 2 ? PAP : INK} opacity={0.5 + 0 * TAU} />)}
      </svg>
    </AbsoluteFill>
  );
};
