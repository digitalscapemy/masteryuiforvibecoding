import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Chiaroscuro sejuk: syiling emas berpusing di sebalik jeriji penjara, cahaya tingkap menyapu, bayang jeriji pada lantai. */
const r = mulberry32(39), X = 1180, Y = 610, HX = 1180;
const BR = Array.from({length: 9}, (_, j) => Array.from({length: 12}, (_, i) => ({x: i * 176 - (j % 2) * 88, y: j * 92, v: r(), w: 170}))).flat();
const DAB = Array.from({length: 260}, () => ({x: r() * W, y: r() * 830, l: 20 + r() * 60, a: r() * 60 - 30, w: 4 + r() * 10, v: r()}));
const DUST = Array.from({length: 46}, () => ({u: r(), v: r(), p: r(), s: 1 + r() * 2.6, k: 1 + Math.floor(r() * 2)}));

export const W144CoinJail: React.FC = () => {
  const t = useT(), a = TAU * t * 2, c = Math.cos(a), s = Math.sin(a), sw = wave(t, 1), R = 150, th = 17, bob = wave(t, 2) * 8, front = c >= 0;
  const beam = `M${1050 + sw * 10} 90H${1330 + sw * 10}L${1520 + sw * 130} 1000H${860 + sw * 130}Z`;
  const star = Array.from({length: 10}, (_, i) => { const q = (i / 10) * TAU, k = i % 2 ? 34 : 78; return `${i ? 'L' : 'M'}${Math.sin(q) * k} ${-Math.cos(q) * k}`; }).join('') + 'Z';
  return (
    <AbsoluteFill style={{background: '#0a1420'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="wl" gradientUnits="userSpaceOnUse" cx={HX + sw * 60} cy={500} r={900}><stop offset="0" stopColor="#5f86a3" stopOpacity=".95" /><stop offset=".4" stopColor="#2c4a63" stopOpacity=".7" /><stop offset="1" stopColor="#08101a" stopOpacity="0" /></radialGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dff1ff" stopOpacity=".62" /><stop offset=".6" stopColor="#bcdcf5" stopOpacity=".2" /><stop offset="1" stopColor="#bcdcf5" stopOpacity=".06" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6c8" /><stop offset=".4" stopColor="#f3bd48" /><stop offset="1" stopColor="#8f5b10" /></linearGradient><linearGradient id="ed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a4" /><stop offset=".5" stopColor="#b77a17" /><stop offset="1" stopColor="#5a3706" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#05080d" /><stop offset=".25" stopColor="#5f7486" /><stop offset=".42" stopColor="#a9bfce" /><stop offset=".6" stopColor="#34434f" /><stop offset="1" stopColor="#04060a" /></linearGradient><linearGradient id="bh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7e95a6" /><stop offset=".4" stopColor="#34434f" /><stop offset="1" stopColor="#05080d" /></linearGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#ffc95c" stopOpacity=".5" /><stop offset="1" stopColor="#ffb02e" stopOpacity="0" /></radialGradient><radialGradient id="vg" gradientUnits="userSpaceOnUse" cx={HX} cy={560} r={1180}><stop offset=".4" stopColor="#03060b" stopOpacity="0" /><stop offset="1" stopColor="#03060b" stopOpacity=".88" /></radialGradient><clipPath id="wn"><path d="M1060 200V120A130 78 0 0 1 1320 120V200Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#101d2b" />{BR.map((b, i) => <rect key={i} x={b.x + 4} y={b.y + 4} width={b.w - 4} height={86} rx={5} fill={['#1d3144', '#22384d', '#182a3b', '#263f55'][Math.floor(b.v * 3.99)]} />)}{DAB.map((d, i) => <path key={i} transform={`translate(${d.x} ${d.y}) rotate(${d.a})`} d={`M${-d.l} 0q${d.l} -9 ${d.l * 2} 0`} stroke={d.v > 0.5 ? '#3a5870' : '#0c1824'} strokeWidth={d.w} fill="none" strokeLinecap="round" opacity={0.35} />)}
        <rect width={W} height={830} fill="url(#wl)" opacity={0.62} />
        <path d="M1040 214V120A150 96 0 0 1 1340 120V214Z" fill="#0a131d" /><g clipPath="url(#wn)"><rect x={1050} y={30} width={280} height={180} fill="#dff1ff" /><circle cx={1190 + sw * 20} cy={110} r={46} fill="#fff" /></g>{[1125, 1190, 1255].map((x) => <rect key={x} x={x - 7} y={34} width={14} height={170} fill="#0a131d" />)}<rect x={1030} y={204} width={320} height={22} fill="#34506a" />
        <path d={`M0 830H${W}V1080H0Z`} fill="#0d1925" /><path d={`M${600 + sw * 130} 1080L${880 + sw * 130} 830H${1500 + sw * 130}L${1800 + sw * 130} 1080Z`} fill="#7fa5c2" opacity={0.34} />
        {/* bayang jeriji pada lantai */}
        {[0, 1, 2].map((i) => <path key={i} d={`M${1010 + i * 170 + sw * 130} 830h44l${40 + i * 40 - 60} 250h-70Z`} fill="#0a131d" opacity={0.6} />)}
        <path d={beam} fill="url(#bm)" />
        {DUST.map((d, i) => { const v = (d.v + t * d.k) % 1; return <circle key={i} cx={1190 + sw * 110 * v + (d.u - 0.5) * (240 + v * 420)} cy={130 + v * 820} r={d.s} fill="#eef8ff" opacity={0.75 * Math.sin(Math.PI * v)} />; })}
        <ellipse cx={X + sw * 20} cy={870} rx={70 + 90 * Math.abs(c)} ry={18} fill="#03060b" opacity={0.75} /><circle cx={X} cy={Y + bob} r={330} fill="url(#gw)" opacity={0.75} />
        {/* syiling 3D */}
        <g transform={`translate(${X} ${Y + bob})`}>
          <path d={`M0 ${-R}H${s * th * 2 * (front ? -1 : 1)}V${R}H0Z`} fill="url(#ed)" /><ellipse cx={s * th * (front ? -2 : 2)} rx={Math.abs(c) * R} ry={R} fill="url(#ed)" />{Array.from({length: 20}, (_, i) => { const y = -R + 8 + i * 15; const w = Math.sqrt(Math.max(0, R * R - y * y)) / R; void w; return <path key={i} d={`M${Math.min(0, s * th * (front ? -2 : 2)) - 0} ${y}h${Math.abs(s) * th * 2}`} stroke="#5a3706" strokeWidth={3} opacity={Math.abs(s) > 0.75 ? 0.6 * (Math.abs(s) - 0.75) * 4 : 0} />; })}
          <g transform={`scale(${Math.max(0.01, Math.abs(c))} 1)`}><circle r={R} fill="url(#gd)" stroke="#ffe9a4" strokeWidth={4} /><circle r={R - 24} fill="none" stroke="#8f5b10" strokeWidth={7} /><circle r={R - 30} fill="none" stroke="#fff3bd" strokeWidth={3} opacity={0.7} />{front ? <path d={star} fill="#b77a17" stroke="#fff0b0" strokeWidth={4} /> : <g><circle r={70} fill="none" stroke="#b77a17" strokeWidth={15} /><circle r={34} fill="#b77a17" stroke="#fff0b0" strokeWidth={4} /></g>}</g>
          {Math.abs(c) > 0.86 && <path d={`M${-R * 0.55} ${-R * 0.75}l0 -44m-22 22h44`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={(Math.abs(c) - 0.86) * 7} />}
        </g>
        {/* jeriji depan */}
        {Array.from({length: 7}, (_, i) => 720 + i * 158).map((x, i) => <g key={i}><rect x={x - 25} y={-10} width={50} height={1100} fill="#03060b" opacity={0.5} transform="translate(12 0)" /><rect x={x - 22} y={-10} width={44} height={1100} fill="url(#br)" /><rect x={x - 5} y={120} width={6} height={800} fill={i > 1 && i < 6 ? '#ffd27a' : '#cfe4f3'} opacity={i > 1 && i < 5 ? 0.45 : 0.18} /></g>)}
        {[250, 900].map((y) => <g key={y}><rect x={690} y={y} width={1010} height={46} fill="url(#bh)" />{Array.from({length: 7}, (_, i) => <circle key={i} cx={720 + i * 158} cy={y + 23} r={11} fill="#8fa6b7" stroke="#05080d" strokeWidth={4} />)}</g>)}
        <g transform="translate(720 580)"><rect x={-54} y={-86} width={108} height={172} rx={12} fill="url(#br)" stroke="#05080d" strokeWidth={5} /><circle cy={-16} r={20} fill="#03060b" /><path d="M-10 -10L-16 42H16L10 -10Z" fill="#03060b" />{[[-38, -70], [38, -70], [-38, 70], [38, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#a9bfce" />)}</g>
        <rect x={0} y={0} width={690} height={H} fill="#070e17" opacity={0.55} /><rect x={676} width={26} height={H} fill="#0a131d" /><rect x={1690} width={260} height={H} fill="#070e17" opacity={0.6} /><rect x={1684} width={26} height={H} fill="#0a131d" />
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
