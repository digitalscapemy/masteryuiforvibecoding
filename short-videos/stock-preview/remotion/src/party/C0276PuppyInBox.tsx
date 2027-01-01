import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT, wave} from '../lib';

/** anak anjing keluar dari kotak hadiah | melompat, telinga beralun, ekor | permaidani | depan | buku cerita krayon | coklat, pic, biru | kanan */
const md = (v: number) => ((v % 1) + 1) % 1;
const heart = (s: number) => `M0 ${s * 0.9}C${-s * 1.5} ${-s * 0.1} ${-s * 0.9} ${-s * 1.1} 0 ${-s * 0.4}C${s * 0.9} ${-s * 1.1} ${s * 1.5} ${-s * 0.1} 0 ${s * 0.9}Z`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;


export const C0276PuppyInBox: React.FC = () => {
  const t = useT();
const j = Math.abs(wave(t, 2)), y = -j * 74, e = wave(t, 4, 0.12) * 26, hd = wave(t, 2, 0.1) * 5, bl = 1 - pulse(t, 0.37, 0.012) - pulse(t, 0.83, 0.012), F = '#c98a52', D = '#8a5430', L = '#fbe6c8';
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#ffe3cc'], [1, '#ffcfb0']]} /></defs><rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 40}, (_, i) => <g key={i} transform={`translate(${(i % 10) * 210 + (Math.floor(i / 10) % 2) * 105} ${70 + Math.floor(i / 10) * 190}) rotate(${i * 40})`} fill="#ffbf9a" opacity={0.6}><ellipse cy={7} rx={14} ry={11} /><circle cx={-15} cy={-8} r={6} /><circle cx={-5} cy={-15} r={6} /><circle cx={6} cy={-15} r={6} /><circle cx={16} cy={-8} r={6} /></g>)}
    <ellipse cx={760} cy={950} rx={640} ry={96} fill="#7fb7c9" /><ellipse cx={760} cy={944} rx={590} ry={80} fill="#a5d3de" /><ellipse cx={760} cy={944} rx={540} ry={68} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="20 16" /><Sh x={760} y={940} r={380} k={0.14} o={0.45} c="#1f4a5a" />
    <rect x={500} y={620} width={520} height={60} fill="#7a2c2c" />
    <g transform={`translate(0 ${y})`}><g transform={`translate(910 560) rotate(${wave(t, 10) * 24 + 20})`}><path d="M0 60C10 0 30 -50 70 -76C92 -84 98 -60 84 -44C60 -20 44 20 40 70Z" fill={F} /></g>
      <path d="M600 760C590 600 640 520 760 520C880 520 930 600 920 760Z" fill={F} /><path d="M680 760C676 640 700 580 760 580C820 580 844 640 840 760Z" fill={L} />
      <g transform={`rotate(${hd} 760 520)`}><path d="M760 250C880 250 950 330 944 420C940 520 860 576 760 576C660 576 580 520 576 420C570 330 640 250 760 250Z" fill={F} /><path d="M760 262C790 300 800 360 800 400C850 410 874 450 860 496C840 548 800 566 760 566C720 566 680 548 660 496C646 450 670 410 720 400C720 360 730 300 760 262Z" fill={L} />
        <path d={`M622 300C560 ${290 - e * 0.5} ${510 - e} ${360 - e} ${500 - e * 0.8} ${450 - e * 1.4}C${500 - e * 0.5} ${500 - e} ${552 - e * 0.4} ${500 - e * 0.5} 590 440Z`} fill={D} /><path d={`M898 300C960 ${290 - e * 0.5} ${1010 + e} ${360 - e} ${1020 + e * 0.8} ${450 - e * 1.4}C${1020 + e * 0.5} ${500 - e} ${968 + e * 0.4} ${500 - e * 0.5} 930 440Z`} fill={D} />
        {[682, 838].map((x) => <g key={x} transform={`translate(${x} 390) scale(1 ${Math.max(0.1, bl)})`}><circle r={25} fill="#2e1a10" /><circle cx={-8} cy={-9} r={9} fill="#fff" /><circle cx={8} cy={8} r={4} fill="#fff" opacity={0.7} /></g>)}<path d="M652 340Q680 322 706 338M814 338Q842 322 868 340" stroke={D} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d={`M726 500Q760 ${540 + j * 10} 794 500Q790 ${560 + j * 24} 760 ${566 + j * 26}Q730 ${560 + j * 24} 726 500Z`} fill="#ef7f86" /><path d="M690 486Q726 520 760 490Q794 520 830 486" stroke="#2e1a10" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M726 436Q760 420 794 436Q794 466 760 476Q726 466 726 436Z" fill="#2e1a10" /><ellipse cx={748} cy={442} rx={10} ry={5} fill="#fff" opacity={0.5} /><circle cx={640} cy={468} r={20} fill="#ff9a8a" opacity={0.45} /><circle cx={880} cy={468} r={20} fill="#ff9a8a" opacity={0.45} /></g></g>
    <path d="M480 660H1040L1010 930H510Z" fill="#e4574d" /><path d="M820 660H1040L1010 930H820Z" fill="#c43f3d" /><path d="M716 660H804V930H716Z" fill="#fff3dc" />{[[570, 740], [640, 850], [570, 890], [890, 740], [950, 840], [880, 880]].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={15} fill="#fff3dc" opacity={0.8} />)}<path d="M466 640H1054V694H466Z" fill="#f0716a" /><path d="M716 640H804V694H716Z" fill="#fff" />
    {[640, 880].map((x, i) => <g key={i} transform={`translate(${x} ${646 + y * 0.12})`}><ellipse rx={46} ry={36} fill={F} /><path d="M-16 6V26M2 8V30M20 6V26" stroke={D} strokeWidth={6} strokeLinecap="round" /></g>)}
    <g transform={`translate(1150 900) rotate(${58 + wave(t, 2) * 2})`}><rect x={-60} y={-250} width={90} height={500} rx={10} fill="#c43f3d" /><rect x={-76} y={-250} width={30} height={500} rx={10} fill="#f0716a" /></g>
    {[0, 1, 2].map((i) => { const u = md(t * 2 + i / 3); return <path key={i} d={heart(24)} transform={`translate(${[420, 1080, 380][i] + Math.sin(u * 8) * 20} ${560 - u * 380}) scale(${Math.sin(u * Math.PI)}) rotate(${i * 20 - 16})`} fill="#ef6a78" />; })}
  </Svg></AbsoluteFill>;
};
