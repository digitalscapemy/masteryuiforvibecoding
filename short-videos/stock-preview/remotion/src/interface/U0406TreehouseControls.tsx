// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const LV = A(90, (i) => { const r = mulberry32(i * 7 + 1), a = r() * TAU, d = Math.sqrt(r()); return {x: 1330 + Math.cos(a) * d * 520, y: 250 + Math.sin(a) * d * 215, r: 46 + r() * 60, c: i % 4, p: r()}; });

/** rumah pokok pintar | lampu menyala bergilir, bakul tali naik turun | pokok besar | depan | keratan rentas | kuning, biru tua | kiri */
export const U0406TreehouseControls: React.FC = () => {
  const t = useT();
  const on = (i) => { const q = fr(t - i * 0.14); return ss(0, 0.04, q) - ss(0.6, 0.64, q); };
  const by = 560 + 190 * (0.5 - 0.5 * Math.cos(TAU * t));
  const room = (i, x, y, w, h, c, ch) => <g key={i}><rect x={x} y={y} width={w} height={h} fill={col('#26264a', c, on(i))} /><path d={`M${x + w / 2} ${y}L${x + w * 0.12} ${y + h}H${x + w * 0.88}Z`} fill="#fff3b8" opacity={0.35 * on(i)} />{ch}<path d={`M${x + w / 2} ${y}v24`} stroke="#3a2415" strokeWidth={4} /><path d={`M${x + w / 2 - 22} ${y + 44}Q${x + w / 2} ${y + 10} ${x + w / 2 + 22} ${y + 44}Z`} fill={col('#55506e', '#ffd45e', on(i))} /></g>;
  return (
    <AbsoluteFill style={{background: '#10193d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#0b1233,#1d2c62,#3a4c86" /><LG id="tr" h c="#3b2416,#6b4527,#2c1a10" /><RG id="mn" c="#fff6d0,#ffe9a8" /></defs>
        <rect width={W} height={H} fill="url(#sk)" />{A(70, (i) => { const r = mulberry32(i + 50); return <circle key={i} cx={r() * W} cy={r() * 700} r={1 + r() * 2.4} fill="#fff" opacity={0.4 + 0.4 * wave(t, 1 + (i % 3), r())} />; })}
        <circle cx={330} cy={210} r={70} fill="url(#mn)" /><circle cx={360} cy={190} r={62} fill="#16214e" />
        <path d="M0 900Q480 820 960 890T1920 860V1080H0Z" fill="#142045" />
        <path d="M1210 1080C1270 900 1250 700 1180 520L1240 480L1320 600L1400 440L1470 480C1400 680 1410 900 1480 1080Z" fill="url(#tr)" />{A(5, (i) => <path key={i} d={`M${1275 + i * 34} 1070Q${1290 + i * 24} 900 ${1290 + i * 20} 800`} stroke="#22130a" strokeWidth={5} fill="none" opacity={0.5} />)}
        {LV.map((l, i) => <circle key={i} cx={l.x + 7 * wave(t, 1, l.p)} cy={l.y + 5 * wave(t, 1, l.p + 0.3)} r={l.r} fill={['#1f5a4c', '#2a7159', '#184a44', '#37866340'][l.c]} />)}
        <path d="M960 800L1690 800L1650 830H1000Z" fill="#54331c" /><path d="M1040 830L1240 960M1610 830L1430 960" stroke="#3f2614" strokeWidth={22} />
        <path d="M980 470L1180 330L1380 470Z" fill="#a33f3a" /><path d="M1290 420L1480 300L1680 420Z" fill="#c2564a" />
        <rect x={1010} y={462} width={650} height={340} fill="#7a4d2b" />
        {room(0, 1030, 480, 290, 140, '#f0b45c', <><rect x={1050} y={580} width={120} height={40} rx={10} fill="#d1604d" /><rect x={1050} y={560} width={36} height={26} rx={10} fill="#fff2dd" /><rect x={1232} y={560} width={64} height={60} fill="#8b5a33" /></>)}
        {room(1, 1340, 440, 300, 180, '#f5c56e', <><rect x={1370} y={540} width={90} height={80} fill="#2f7f8a" /><path d="M1560 620V560M1530 560H1610" stroke="#6a4426" strokeWidth={10} /><circle cx={1572} cy={542} r={18} fill="#63a86b" /></>)}
        {room(2, 1030, 640, 380, 150, '#e99a58', <><rect x={1060} y={730} width={150} height={12} fill="#6a4426" /><path d="M1075 742V790M1195 742V790" stroke="#6a4426" strokeWidth={9} /><rect x={1290} y={690} width={90} height={100} fill="#5f7fb0" /><path d="M1290 740h90" stroke="#37507d" strokeWidth={4} /></>)}
        {room(3, 1430, 640, 210, 150, '#f2b866', <><path d="M1470 790V700h70v90Z" fill="#8b3d32" /><circle cx={1528} cy={748} r={5} fill="#ffe08a" /></>)}
        <path d="M1690 800V500H1760" stroke="#54331c" strokeWidth={14} fill="none" /><circle cx={1752} cy={506} r={15} fill="#caa26b" /><path d={`M1766 506V${by}`} stroke="#e8cf9c" strokeWidth={4} /><path d={`M1728 ${by + 50}Q1766 ${by - 50} 1804 ${by + 50}`} stroke="#e8cf9c" strokeWidth={4} fill="none" /><path d={`M1722 ${by + 50}H1810L1796 ${by + 108}H1736Z`} fill="#c48a4a" /><circle cx={1752} cy={by + 44} r={17} fill="#e2574c" /><circle cx={1780} cy={by + 42} r={18} fill="#f2c14e" /><path d={`M1722 ${by + 50}H1810L1796 ${by + 108}H1736Z`} fill="#c48a4a" />
        <g transform="translate(700 700)"><rect x={-90} y={-170} width={180} height={320} rx={28} fill="#0a0f26" stroke="#5168a8" strokeWidth={4} />{A(4, (i) => <g key={i}><rect x={-66} y={-138 + i * 68} width={132} height={50} rx={16} fill="#1c2a5c" /><rect x={0} y={-126 + i * 68} width={54} height={26} rx={13} fill={col('#3c4a7d', '#ffce54', on(i))} /><circle cx={13 + 28 * on(i)} cy={-113 + i * 68} r={10} fill="#fff" /><circle cx={-38} cy={-113 + i * 68} r={12} fill={col('#3c4a7d', '#ffce54', on(i))} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
