import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bebola besi menahan syiling emas: syiling bergolek menjauh, rantai menegang, ditarik balik. */
const FLOOR = 868;
const r0 = mulberry32(5);
const SPECK = Array.from({length: 170}, () => ({x: r0() * W, y: FLOOR - 40 + r0() ** 1.4 * 260, r: 1 + r0() * 4, o: 0.1 + r0() * 0.3, d: r0() > 0.5}));
const PITS = Array.from({length: 46}, () => { const a = r0() * TAU, q = Math.sqrt(r0()) * 0.93; return {x: Math.cos(a) * q, y: Math.sin(a) * q, r: 3 + r0() * 8}; });
const N = 15;

const Coin: React.FC<{x: number; a: number}> = ({x, a}) => (
  <g transform={`translate(${x} ${FLOOR - 176})`}>
    <ellipse cx={30} cy={0} rx={168} ry={176} fill="url(#edge)" />
    {Array.from({length: 44}, (_, i) => { const q = a + (i / 44) * TAU, c = Math.cos(q), s = Math.sin(q); return c > -0.1 ? <path key={i} d={`M${c * 168} ${s * 176}h30`} stroke="#6b4207" strokeWidth={3} opacity={0.55} /> : null; })}
    <ellipse rx={168} ry={176} fill="url(#gold)" />
    <ellipse rx={168} ry={176} fill="none" stroke="#fff0b0" strokeWidth={4} opacity={0.75} />
    <ellipse rx={138} ry={145} fill="url(#gold2)" stroke="#8a5a0c" strokeWidth={5} />
    <g transform={`scale(.955 1) rotate(${(a * 360) / TAU})`}>
      {Array.from({length: 36}, (_, i) => <circle key={i} cx={Math.cos((i / 36) * TAU) * 126} cy={Math.sin((i / 36) * TAU) * 126} r={4.2} fill="#ffe9a0" stroke="#94600f" strokeWidth={1.6} />)}
      <path d={Array.from({length: 10}, (_, i) => { const q = (i / 10) * TAU, k = i % 2 ? 40 : 88; return `${i ? 'L' : 'M'}${Math.sin(q) * k} ${-Math.cos(q) * k}`; }).join('') + 'Z'} fill="#e9a92c" stroke="#8a5a0c" strokeWidth={6} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 0L0 -88L23.5 -32Z" transform={`rotate(${i * 72})`} fill="#fff1b5" opacity={0.6} />)}
    </g>
    <path d="M-120 -90C-90 -140 -30 -160 20 -158C-20 -140 -80 -110 -104 -60Z" fill="#fffbe2" opacity={0.7} />
  </g>
);

export const W101BallChainCoin: React.FC = () => {
  const t = useT();
  const pull = 0.5 - 0.5 * Math.cos(TAU * t), k = 0.5 - 0.5 * Math.cos(Math.PI * pull);
  const cx = 1130 + 330 * k + wave(t, 6) * 5 * k, a = (cx - 1130) / 172;
  const ball = wave(t, 1, -0.27) * 1.6, bx = 520 + 6 * k;
  const p0 = {x: bx + 208, y: 742}, p1 = {x: cx - 158, y: FLOOR - 176 + 26};
  const dist = p1.x - p0.x, sag = 26 + 560 * Math.sqrt(Math.max(0, 1 - dist / 600)) * 0.42;
  const pt = (u: number) => ({x: p0.x + dist * u, y: Math.min(FLOOR + 6, p0.y + (p1.y - p0.y) * u + sag * 4 * u * (1 - u))});
  const links = Array.from({length: N}, (_, i) => { const p = pt(i / N), q = pt((i + 1) / N); return {x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, l: Math.hypot(q.x - p.x, q.y - p.y), r: (Math.atan2(q.y - p.y, q.x - p.x) * 360) / TAU}; });
  return (
    <AbsoluteFill style={{background: '#22252b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="wall" cx=".3" cy=".25" r=".95"><stop offset="0" stopColor="#7e848c" /><stop offset=".45" stopColor="#4b5159" /><stop offset="1" stopColor="#1b1e23" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3e45" /><stop offset=".25" stopColor="#5c6169" /><stop offset="1" stopColor="#25282d" /></linearGradient>
          <radialGradient id="iron" cx=".34" cy=".27" r=".8"><stop offset="0" stopColor="#b8c1cb" /><stop offset=".16" stopColor="#717a85" /><stop offset=".48" stopColor="#363b43" /><stop offset=".82" stopColor="#14161a" /><stop offset="1" stopColor="#3b4048" /></radialGradient>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2b0" /><stop offset=".35" stopColor="#f0b73c" /><stop offset=".7" stopColor="#b9780f" /><stop offset="1" stopColor="#f3c65a" /></linearGradient>
          <linearGradient id="gold2" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffe28a" /><stop offset=".5" stopColor="#d2921f" /><stop offset="1" stopColor="#f6cb5d" /></linearGradient>
          <linearGradient id="edge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe28a" /><stop offset=".5" stopColor="#b4740f" /><stop offset="1" stopColor="#5a3503" /></linearGradient>
          <linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe5ea" /><stop offset=".4" stopColor="#7d858f" /><stop offset="1" stopColor="#262a30" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#000" stopOpacity=".75" /><stop offset=".55" stopColor="#000" stopOpacity=".4" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={FLOOR - 40} fill="url(#wall)" />
        {[270, 545].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#15181c" strokeWidth={5} opacity={0.5} />)}
        {[[380, 0, 270], [1240, 0, 270], [820, 270, 545], [1660, 270, 545], [380, 545, 828], [1240, 545, 828]].map(([x, a1, b1], i) => <g key={i}><path d={`M${x} ${a1}V${b1}`} stroke="#15181c" strokeWidth={5} opacity={0.5} /><circle cx={x + 60} cy={a1 + 60} r={9} fill="#1a1d22" opacity={0.6} /></g>)}
        <path d={`M-50 0L700 0L1700 ${FLOOR - 40}L300 ${FLOOR - 40}Z`} fill="#dfe7ee" opacity={0.07} />
        <rect y={FLOOR - 40} width={W} height={H - FLOOR + 40} fill="url(#fl)" />
        {SPECK.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.r * 1.8} ry={s.r * 0.7} fill={s.d ? '#14161a' : '#a5abb3'} opacity={s.o} />)}
        <path d={`M0 ${FLOOR + 92}H${W}`} stroke="#1d2025" strokeWidth={7} opacity={0.6} />
        <ellipse cx={bx + 70} cy={FLOOR + 6} rx={330} ry={42} fill="url(#sh)" />
        <ellipse cx={cx + 50} cy={FLOOR + 6} rx={230} ry={26} fill="url(#sh)" />
        <ellipse cx={(p0.x + p1.x) / 2} cy={FLOOR + 24} rx={dist * 0.55} ry={16} fill="url(#sh)" opacity={0.4 + 0.5 * (1 - k)} />
        <Coin x={cx} a={a} />
        <g transform={`translate(${bx} ${FLOOR - 226})`}>
          <circle r={232} fill="url(#iron)" />
          <g transform={`rotate(${ball})`}>
            {PITS.map((p, i) => <g key={i}><ellipse cx={p.x * 226} cy={p.y * 226} rx={p.r} ry={p.r * 0.8} fill="#0c0e11" opacity={0.5} /><path d={`M${p.x * 226 - p.r} ${p.y * 226 + p.r * 0.5}q${p.r} ${p.r * 0.9} ${p.r * 2} 0`} stroke="#a4adb7" strokeWidth={1.6} fill="none" opacity={0.4} /></g>)}
          </g>
          <path d="M-196 60A206 206 0 0 0 150 142" stroke="#8b95a1" strokeWidth={7} fill="none" opacity={0.3} strokeLinecap="round" />
          <ellipse cx={-84} cy={-108} rx={62} ry={38} transform="rotate(-38 -84 -108)" fill="#f2f7fb" opacity={0.5} />
          <circle cx={196} cy={98} r={44} fill="none" stroke="#0c0e11" strokeWidth={30} /><circle cx={196} cy={98} r={44} fill="none" stroke="url(#lk)" strokeWidth={20} />
        </g>
        {[0, 1].map((k2) => links.map((l, i) => i % 2 === k2 ? (
          <g key={`${k2}${i}`} transform={`translate(${l.x} ${l.y}) rotate(${l.r})`}>
            {k2 ? <><rect x={-l.l * 0.92} y={-9} width={l.l * 1.84} height={18} rx={9} fill="#0d0f12" /><rect x={-l.l * 0.88} y={-7} width={l.l * 1.76} height={13} rx={6.5} fill="url(#lk)" /></>
              : <><rect x={-l.l * 0.86} y={-20} width={l.l * 1.72} height={40} rx={20} fill="none" stroke="#0d0f12" strokeWidth={18} /><rect x={-l.l * 0.86} y={-20} width={l.l * 1.72} height={40} rx={20} fill="none" stroke="url(#lk)" strokeWidth={12} /></>}
          </g>) : null))}
        <circle cx={p1.x + 6} cy={p1.y} r={26} fill="none" stroke="#0d0f12" strokeWidth={20} /><circle cx={p1.x + 6} cy={p1.y} r={26} fill="none" stroke="url(#lk)" strokeWidth={13} />
      </svg>
    </AbsoluteFill>
  );
};
