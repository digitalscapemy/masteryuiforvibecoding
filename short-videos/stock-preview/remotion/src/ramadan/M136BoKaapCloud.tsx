import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Deretan rumah pastel dan menara putih di lereng Cape Town; "alas meja" awan mengalir melimpah dari puncak gunung rata lalu hilang. */
const r = mulberry32(70);
const EDGE = (x: number) => 292 + 7 * Math.sin(x / 90) + 5 * Math.sin(x / 37 + 1);
type B = {x: number; p: number; s: number; f: number; o: number; k: number};
const SPILL: B[] = Array.from({length: 210}, () => ({x: 300 + r() * 1330, p: r(), s: 0.7 + r() * 0.9, f: 0.35 + r() * 0.75, o: 0.6 + r() * 0.4, k: 1 + Math.floor(r() * 2)}));
const TOPC = Array.from({length: 90}, () => ({x: 250 + r() * 1430, y: r() * 26, s: 26 + r() * 34, p: r()}));
const HCOL = [['#ff8fa3', '#e0647e', '#fff'], ['#6fd0c5', '#45aaa2', '#fff'], ['#ffc94f', '#e5a52c', '#fff'], ['#8fb7ff', '#6590e0', '#fff'], ['#b9e07a', '#93bf52', '#fff'], ['#ff9f68', '#e07c44', '#fff'], ['#c9a2f0', '#a37bd0', '#fff'], ['#5fc3ea', '#3a9cc8', '#fff'], ['#ff7f7f', '#dc5b5e', '#fff']];
const N = 9, HW = 228, SL = 0.105; // cerun jalan
const GY = (x: number) => 960 - x * SL;
const CLIFF = Array.from({length: 26}, (_, i) => { const x = 330 + i * 50 + r() * 20, y = EDGE(x) + 12; return `M${x.toFixed(0)} ${y.toFixed(0)}l${(-8 + r() * 16).toFixed(0)} ${(50 + r() * 60).toFixed(0)}l${(-10 + r() * 24).toFixed(0)} ${(40 + r() * 70).toFixed(0)}`; }).join('');

export const M136BoKaapCloud: React.FC = () => {
  const t = useT();
  const house = (i: number) => {
    const x = i * HW - 60, y = GY(x + HW), h = 268 + (i % 3) * 22, [c, d, w] = HCOL[i % N], top = y - h, st = i % 3;
    const win = (wx: number) => <g key={wx}><rect x={wx - 25} y={top + 76} width={50} height={82} fill={w} /><rect x={wx - 19} y={top + 82} width={38} height={70} fill="#3f5f86" /><path d={`M${wx - 19} ${top + 82}h38l-38 44Z`} fill="#8fb8d8" /><path d={`M${wx} ${top + 82}v70M${wx - 19} ${top + 117}h38`} stroke={w} strokeWidth={4.5} /><rect x={wx - 30} y={top + 156} width={60} height={9} fill={w} />{i % 2 === 0 && <g>{[-20, -7, 7, 20].map((q, k) => <circle key={q} cx={wx + q + wave(t, 2, k * 0.2 + i * 0.1) * 1.6} cy={top + 150 - (k % 2) * 6} r={8} fill={['#ff5f7e', '#ffd24f', '#ff5f7e', '#fff'][k]} />)}<path d={`M${wx - 28} ${top + 153}h56v7h-56Z`} fill="#3f8a55" /></g>}</g>;
    return (
      <g key={i}>
        <path d={`M${x} ${y + 60}V${top}H${x + HW}V${y + 60}Z`} fill={c} /><path d={`M${x + HW - 34} ${y + 60}V${top}H${x + HW}V${y + 60}Z`} fill={d} opacity={0.55} />
        {st === 0 ? <path d={`M${x - 4} ${top + 6}V${top - 16}H${x + 52}Q${x + 60} ${top - 54} ${x + HW / 2} ${top - 58}Q${x + HW - 60} ${top - 54} ${x + HW - 52} ${top - 16}H${x + HW + 4}V${top + 6}Z`} fill={w} /> : st === 1 ? <path d={`M${x - 4} ${top + 6}V${top - 18}H${x + HW + 4}V${top + 6}ZM${x + 6} ${top - 18}V${top - 30}h22v12h22v-12h22v12h22v-12h22v12h22v-12h22v12h22v-12h22v12Z`} fill={w} /> : <path d={`M${x - 4} ${top + 6}V${top - 12}L${x + HW / 2} ${top - 56}L${x + HW + 4} ${top - 12}V${top + 6}Z`} fill={w} />}
        <path d={`M${x} ${top + 14}H${x + HW}`} stroke={d} strokeWidth={5} opacity={0.6} />
        {win(x + 44)}{win(x + HW - 52)}
        <path d={`M${x + HW / 2 - 30} ${y + 26}V${top + 96}Q${x + HW / 2 - 2} ${top + 60} ${x + HW / 2 + 26} ${top + 96}V${y + 26}Z`} fill={w} /><path d={`M${x + HW / 2 - 22} ${y + 26}V${top + 100}Q${x + HW / 2 - 2} ${top + 72} ${x + HW / 2 + 18} ${top + 100}V${y + 26}Z`} fill={HCOL[(i + 4) % N][1]} /><path d={`M${x + HW / 2 - 2} ${top + 84}V${y + 26}M${x + HW / 2 - 16} ${top + 124}h11v44h-11ZM${x + HW / 2 + 2} ${top + 124}h11v44h-11Z`} stroke={w} strokeWidth={3} fill="none" opacity={0.8} />
        {[0, 1, 2].map((k) => <rect key={k} x={x + HW / 2 - 46 - k * 8} y={y + 20 + k * 11} width={88 + k * 16} height={12} fill={k % 2 ? '#d9d3cc' : '#f4efe8'} />)}
      </g>);
  };
  return (
    <AbsoluteFill style={{background: '#bfe6f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc5e8" /><stop offset="1" stopColor="#fbe6d0" /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f8fb8" /><stop offset="0.55" stopColor="#92a9b6" /><stop offset="1" stopColor="#9cc29c" /></linearGradient>
          <linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8aca6" /><stop offset="1" stopColor="#8d8088" /></linearGradient>
          <radialGradient id="cl"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="0.6" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <path d="M-20 760L120 520L190 470L250 520L330 600L420 640H1500L1590 560L1680 430L1740 470L1940 660V900H-20Z" fill="#a9c0cc" />
        <path d={`M190 760L262 ${EDGE(262) + 60}L300 ${EDGE(300)}` + Array.from({length: 34}, (_, i) => `L${300 + i * 40} ${EDGE(300 + i * 40).toFixed(0)}`).join('') + `L1660 ${EDGE(1660) + 70}L1760 760Z`} fill="url(#mt)" /><path d={CLIFF} stroke="#5f719c" strokeWidth={9} fill="none" opacity={0.42} strokeLinejoin="round" /><path d={CLIFF} stroke="#c4d0dc" strokeWidth={4} fill="none" opacity={0.5} transform="translate(-9 0)" />
        {/* awan melimpah: bergerak ke tebing, jatuh dan lenyap */}
        {SPILL.map((b, i) => { const p = (t * b.k + b.p) % 1, x = b.x + p * 26, y = EDGE(b.x) - 20 + (p < 0.28 ? -8 * (1 - p / 0.28) : ((p - 0.28) / 0.72) ** 1.35 * 215 * b.f), s = (34 + 34 * p) * b.s; return <ellipse key={i} cx={x} cy={y} rx={s * 1.15} ry={s * 0.72} fill="url(#cl)" opacity={b.o * Math.min(1, p * 6) * (1 - p) ** 1.1} />; })}
        {TOPC.map((b, i) => <ellipse key={i} cx={b.x + wave(t, 1, b.p) * 18} cy={EDGE(b.x) - 24 - b.y + wave(t, 1, b.p + 0.3) * 4} rx={b.s * 1.5} ry={b.s * 0.8} fill="url(#cl)" />)}
        <path d="M-20 780Q240 640 520 700T1080 660T1560 640T1940 560V1080H-20Z" fill="#8fbf8a" /><path d="M-20 830Q300 720 640 760T1300 700T1940 640V1080H-20Z" fill="#76ab78" />
        {Array.from({length: 22}, (_, i) => { const x = i * 92 - 20, y = 762 - i * 7 + (i % 3) * 14; return <g key={i}><rect x={x} y={y} width={62} height={60} fill={HCOL[(i * 4) % N][0]} opacity={0.75} /><path d={`M${x - 4} ${y}h70v-8h-70Z`} fill="#fff" opacity={0.85} /><rect x={x + 12} y={y + 16} width={12} height={18} fill="#5a7396" /><rect x={x + 36} y={y + 16} width={12} height={18} fill="#5a7396" /></g>; })}
        {/* masjid + menara putih */}
        <g transform="translate(1190 0)"><rect x={-22} y={420} width={62} height={420} fill="#fffdf7" /><rect x={16} y={420} width={24} height={420} fill="#dfe6ea" /><path d="M-32 520H50V534H-32ZM-32 420H50V408H-32Z" fill="#6fd0c5" /><path d="M-14 408V350H32V408Z" fill="#fffdf7" /><path d="M-6 404V372q15 -18 30 0V404Z" fill="#5a7396" /><path d="M-18 350Q-24 320 9 292Q42 320 36 350Z" fill="#45aaa2" /><path d="M9 292V272" stroke="#e5a52c" strokeWidth={4} /><path d="M19 254A13 13 0 1 1 1 252A11 11 0 0 0 19 254Z" fill="#ffc94f" />{[460, 580, 650].map((y) => <path key={y} d={`M2 ${y + 40}V${y + 12}q8 -12 16 0V${y + 40}Z`} fill="#5a7396" />)}</g>
        {/* jalan berbatu */}
        <path d={`M-20 ${GY(-20) + 40}L1940 ${GY(1940) + 40}V1080H-20Z`} fill="url(#rd)" /><path d={`M-20 ${GY(-20) + 40}L1940 ${GY(1940) + 40}V${GY(1940) + 62}L-20 ${GY(-20) + 62}Z`} fill="#e9dfd4" />
        {Array.from({length: 7}, (_, j) => <path key={j} d={`M-20 ${GY(-20) + 84 + j * 30}L1940 ${GY(1940) + 84 + j * 40}`} stroke="#6f6470" strokeWidth={3} strokeDasharray={`${40 + j * 8} 9`} strokeDashoffset={j * 27} opacity={0.35} />)}
        {Array.from({length: N}, (_, i) => N - 1 - i).map(house)}
        {/* bendera kain antara rumah */}
        <path d="M20 560Q300 650 620 520" stroke="#6f6470" strokeWidth={3} fill="none" />{Array.from({length: 13}, (_, i) => { const k = (i + 0.6) / 13.4, m = 1 - k, x = m * m * 20 + 2 * m * k * 300 + k * k * 620, y = m * m * 560 + 2 * m * k * 650 + k * k * 520, s = Math.sin(TAU * (3 * t - i * 0.13)) * 9; return <path key={i} d={`M${x - 15} ${y - 2}h30L${x + s} ${y + 40}Z`} fill={HCOL[(i * 2) % N][0]} stroke="#fff" strokeWidth={2} />; })}
        {/* burung camar */}
        {[0, 1, 2, 3].map((i) => { const f = wave(t, 5, i * 0.3) * 13; return <path key={i} d={`M-28 ${-f}Q-12 -12 0 0Q12 -12 28 ${-f}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" transform={`translate(${430 + i * 105 + wave(t, 1, i * 0.12) * 60} ${130 + (i % 2) * 50 + wave(t, 1, 0.3 + i * 0.1) * 18})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
