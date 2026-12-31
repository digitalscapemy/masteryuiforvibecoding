import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca UI: telefon generik, kad notis bil meluncur masuk dan menolak yang lama; lencana berdenyut. */
const r = mulberry32(44), K = 5, CH = 124;
const CD = [{c: ['#ff5f6d', '#d92f4b'], i: 0}, {c: ['#ffb547', '#e0851a'], i: 1}, {c: ['#5ac8fa', '#2184d6'], i: 2}, {c: ['#b18cff', '#7a4be0'], i: 3}, {c: ['#4fdc9b', '#1f9f6a'], i: 4}];
const BK = Array.from({length: 15}, () => ({x: r() * W, y: r() * H, s: 40 + r() * 150, p: r(), c: ['#ff6b9a', '#8b7bff', '#ff8f5c', '#5ac8fa'][Math.floor(r() * 4)], o: 0.08 + r() * 0.12}));
const Ic: React.FC<{i: number}> = ({i}) => <g fill="#fff">{i === 0 ? <path d="M-22 20V-3L0 -22L22 -3V20H7V4H-7V20Z" /> : i === 1 ? <path d="M6 -26L-17 5H-2L-7 26L17 -6H2Z" /> : i === 2 ? <path d="M0 -26C13 -8 19 2 19 10A19 19 0 0 1 -19 10C-19 2 -13 -8 0 -26Z" /> : i === 3 ? <><rect x={-25} y={-18} width={50} height={36} rx={6} /><rect x={-25} y={-9} width={50} height={8} fill="#7a4be0" /></> : <path d="M-26 14V0L-16 -4L-8 -16H12L20 -4L27 0V14Z M-14 14a6 6 0 1 0 .1 0M14 14a6 6 0 1 0 .1 0" />}</g>;

export const W133PhoneBillAlerts: React.FC = () => {
  const t = useT(), s = t * K, n = Math.floor(s), u = s - n, e = u < 0.4 ? 1 - Math.pow(2, -9 * (u / 0.4)) * Math.cos((u / 0.4) * 5.5) : 1, buzz = u < 0.3 ? Math.sin(u * 130) * (1 - u / 0.3) * 5 : 0, badge = 1 + 0.34 * Math.exp(-(((u - 0.2) / 0.1) ** 2));
  const card = (d: number, y: number, k: number, o: number, sc = 1) => { const q = CD[(((n - d) % K) + K) % K]; return <g key={k} transform={`translate(0 ${y}) scale(${sc})`} opacity={o}><rect x={-196} y={0} width={392} height={106} rx={26} fill="#150a35" opacity={0.3} transform="translate(0 9)" /><rect x={-196} y={0} width={392} height={106} rx={26} fill="#fff" opacity={0.2} /><rect x={-196} y={0} width={392} height={106} rx={26} fill="url(#gl)" /><rect x={-195} y={1} width={390} height={104} rx={25} fill="none" stroke="#fff" strokeWidth={2} opacity={0.55} />
    <g transform="translate(-138 53)"><rect x={-36} y={-36} width={72} height={72} rx={20} fill={`url(#k${q.i})`} /><Ic i={q.i} /></g><rect x={-84} y={30} width={170 - q.i * 12} height={15} rx={7} fill="#fff" opacity={0.95} /><rect x={-84} y={60} width={120 + q.i * 14} height={11} rx={5} fill="#fff" opacity={0.55} /><circle cx={160} cy={40} r={9} fill="#ff4d63" /></g>; };
  return (
    <AbsoluteFill style={{background: '#2a1466'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1f1159" /><stop offset=".5" stopColor="#5b2a9e" /><stop offset="1" stopColor="#c23a72" /></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".32" /><stop offset=".5" stopColor="#fff" stopOpacity=".04" /><stop offset="1" stopColor="#fff" stopOpacity=".14" /></linearGradient>
          <linearGradient id="scr" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stopColor="#4b2fc0" /><stop offset=".55" stopColor="#9a3fb5" /><stop offset="1" stopColor="#ff6f7d" /></linearGradient><linearGradient id="bz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6f6a94" /><stop offset=".1" stopColor="#1a1433" /><stop offset=".9" stopColor="#120d26" /><stop offset="1" stopColor="#5b5683" /></linearGradient>
          {CD.map((c) => <linearGradient key={c.i} id={`k${c.i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c.c[0]} /><stop offset="1" stopColor={c.c[1]} /></linearGradient>)}{BK.map((b, i) => <radialGradient key={i} id={`b${i}`}><stop offset="0" stopColor={b.c} /><stop offset=".85" stopColor={b.c} stopOpacity=".75" /><stop offset="1" stopColor={b.c} stopOpacity="0" /></radialGradient>)}
          <clipPath id="sc"><rect x={-236} y={-440} width={472} height={880} rx={56} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{BK.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 46} cy={b.y + wave(t, 1, b.p + 0.25) * 34} r={b.s} fill={`url(#b${i})`} opacity={b.o * 1.7} />)}
        <g transform={`translate(${1270 + buzz} 548) rotate(${9 + buzz * 0.12})`}>
          <rect x={-262} y={-466} width={524} height={932} rx={80} fill="#0b0522" opacity={0.42} transform="translate(26 34)" /><rect x={-262} y={-466} width={524} height={932} rx={80} fill="url(#bz)" /><rect x={-246} y={-450} width={492} height={900} rx={66} fill="#0b0720" /><rect x={-236} y={-440} width={472} height={880} rx={56} fill="url(#scr)" />
          <g clipPath="url(#sc)">
            <circle cx={150} cy={-300} r={210} fill="#fff" opacity={0.08} /><circle cx={-190} cy={260} r={250} fill="#1f1159" opacity={0.22} />
            <circle cy={-318} r={54} fill="none" stroke="#fff" strokeWidth={7} opacity={0.9} /><path d="M0 0V-32" stroke="#fff" strokeWidth={8} strokeLinecap="round" transform={`translate(0 -318) rotate(${t * 360})`} /><path d="M0 0V-20" stroke="#fff" strokeWidth={9} strokeLinecap="round" transform="translate(0 -318) rotate(120)" />
            <rect x={-70} y={-240} width={140} height={12} rx={6} fill="#fff" opacity={0.6} />
            {[5, 4, 3, 2, 1].map((d) => card(d, -206 + (d - 1 + e) * CH, d, d === 5 ? 1 - Math.min(1, u * 3) : 1))}
            {card(0, -206, 0, Math.min(1, u * 8), 0.72 + 0.28 * e)}
          </g>
          <rect x={-66} y={-424} width={132} height={32} rx={16} fill="#0b0720" /><rect x={-70} y={414} width={140} height={8} rx={4} fill="#fff" opacity={0.8} /><path d="M-180 -440L60 -440L-236 210V-384A56 56 0 0 1 -180 -440Z" fill="#fff" opacity={0.05} />
          <g transform={`translate(232 -436) scale(${badge})`}><circle r={52} fill="#ff2f4e" /><circle r={52} fill="none" stroke="#fff" strokeWidth={8} /><path d="M0 -24V6" stroke="#fff" strokeWidth={13} strokeLinecap="round" /><circle cy={25} r={7.5} fill="#fff" /></g>
        </g>
        {/* kad kaca terapung */}
        {[[1660, 330, 0, 0.8], [1705, 760, 2, 0.95], [880, 860, 1, 0.8]].map(([x, y, i, q], k) => <g key={k} transform={`translate(${x} ${y + wave(t, 1, k * 0.33) * 18}) rotate(${(k - 1) * 7 + wave(t, 1, k * 0.2) * 2}) scale(${q})`}><rect x={-78} y={-78} width={156} height={156} rx={42} fill="#fff" opacity={0.15} /><rect x={-78} y={-78} width={156} height={156} rx={42} fill="url(#gl)" stroke="#fff" strokeOpacity={0.55} strokeWidth={2.5} /><g transform="scale(1.6)"><Ic i={i} /></g></g>)}
        {[0, 1, 2].map((i) => { const q = Math.min(1, u * 1.5 - i * 0.12); return q > 0 && q < 1 ? <path key={i} d={`M${1010 - q * 60} ${380 - q * 30}q-46 170 0 340`} stroke="#fff" strokeWidth={7 * (1 - q)} fill="none" strokeLinecap="round" opacity={0.6} transform={`translate(${-i * 34} 0)`} /> : null; })}<circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
