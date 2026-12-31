import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const CX = 1160, IN = '#2a0f1c';
/** Teater kertas: kursor tetikus bertali digerakkan palang kawalan, menari dan menekan butang di pentas; tirai merah beralun. */
export const Y096PuppetCursor: React.FC = () => {
  const t = useT(), bx = CX + 90 * wave(t, 1), by = 170 + 14 * wave(t, 2), ba = 13 * wave(t, 2, 0.1), hop = Math.abs(wave(t, 2, 0.05)), px = CX + 120 * wave(t, 1, -0.07), py = 640 - 80 * hop, pa = 15 * wave(t, 2, 0.02);
  const rot = (x: number, y: number, a: number) => { const q = (a * Math.PI) / 180; return [x * Math.cos(q) - y * Math.sin(q), x * Math.sin(q) + y * Math.cos(q)]; };
  const AT = [[-230, 0, -82, -84], [230, 0, 96, 32], [-90, 34, -78, 66], [90, -34, 26, 20]].map(([a, b, c, d]) => { const p = rot(a, b, ba), q = rot(c, d, pa); return [bx + p[0], by + p[1], px + q[0], py + q[1]]; });
  const press = Math.exp(-((hop / 0.16) ** 2));
  const curt = (s: number) => <g transform={s < 0 ? `translate(${W} 0) scale(-1 1)` : undefined}><path d={`M0 0H430C${404 + 14 * wave(t, 1, s * 0.1)} 260 ${330 + 16 * wave(t, 1, 0.1 + s * 0.1)} 470 200 610C${236 + 14 * wave(t, 1, 0.2)} 760 ${226 + 18 * wave(t, 1, 0.3)} 860 ${240 + 14 * wave(t, 1, 0.3)} 960H0Z`} fill={IN} opacity={0.4} transform="translate(16 12)" /><path d={`M0 0H430C${404 + 14 * wave(t, 1, s * 0.1)} 260 ${330 + 16 * wave(t, 1, 0.1 + s * 0.1)} 470 200 610C${236 + 14 * wave(t, 1, 0.2)} 760 ${226 + 18 * wave(t, 1, 0.3)} 860 ${240 + 14 * wave(t, 1, 0.3)} 960H0Z`} fill="#c22c3c" />{[70, 150, 230, 310, 380].map((x, i) => <path key={x} d={`M${x} 0C${x - 10} 260 ${x * 0.74 + 12 * wave(t, 1, 0.1 + s * 0.1)} 460 ${40 + x * 0.36} 600`} stroke={i % 2 ? '#e8505a' : '#8a1626'} strokeWidth={19} fill="none" strokeLinecap="round" opacity={0.8} />)}{[40, 100, 160, 210].map((x, i) => <path key={x} d={`M${x} 640C${x + 8} 740 ${x + 6 + 12 * wave(t, 1, 0.3)} 850 ${x + 10 + 12 * wave(t, 1, 0.3)} 950`} stroke={i % 2 ? '#e8505a' : '#8a1626'} strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.8} />)}<path d="M-10 590Q110 640 216 588L222 632Q110 686 -10 636Z" fill="#ffd27a" /><path d="M206 610l26 96l-50 -4Z" fill="#f0a93a" /></g>;
  return (
    <AbsoluteFill style={{background: '#1c2a5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2a5a" /><stop offset="1" stopColor="#4a64a8" /></linearGradient><radialGradient id="sp"><stop offset="0" stopColor="#fff3cf" stopOpacity="0.85" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></radialGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0a868" /><stop offset="1" stopColor="#8f5a34" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* latar kota kertas */}
        {[[['M0 700V520H120V440H260V560H400V470H520V600H700V500H820V620H980V480H1120V590H1260V430H1400V560H1540V490H1680V600H1920V880H0Z'], '#31488c'], [['M0 800V660H160V590H300V700H460V620H640V730H800V640H960V740H1140V630H1300V720H1460V600H1620V710H1780V640H1920V900H0Z'], '#23356e']].map(([d, c], i) => <g key={i} transform={`translate(${wave(t, 1, i * 0.3) * (10 + i * 8)} 0)`}><path d={d as unknown as string} fill="#0f1738" opacity={0.4} transform="translate(10 -8)" /><path d={d as unknown as string} fill={c as string} /></g>)}{Array.from({length: 44}, (_, i) => <rect key={i} x={300 + ((i * 173) % 1320)} y={690 + ((i * 67) % 130)} width={18} height={24} rx={3} fill="#ffd27a" opacity={0.35 + 0.35 * wave(t, 1 + (i % 3), i * 0.19)} />)}
        {Array.from({length: 18}, (_, i) => <g key={i}><path d={`M${330 + ((i * 197) % 1280)} -10V${90 + ((i * 71) % 230)}`} stroke="#c9d6ff" strokeWidth={2} opacity={0.35} /><path d="M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z" fill="#fff3cf" transform={`translate(${330 + ((i * 197) % 1280)} ${96 + ((i * 71) % 230)}) rotate(${wave(t, 2, i * 0.13) * 24})`} /></g>)}
        {/* lantai pentas */}
        <path d="M0 850H1920V1080H0Z" fill="url(#fl)" /><path d="M0 850H1920" stroke="#ffe0ae" strokeWidth={8} />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${960 + (i - 8) * 122} 854L${960 + (i - 8) * 250} 1080`} stroke="#7a4726" strokeWidth={5} opacity={0.6} />)}
        <path d={`M${CX - 60} -20H${CX + 60}L${CX + 420} 900H${CX - 420}Z`} fill="#fff3cf" opacity={0.15 + 0.02 * wave(t, 3)} /><ellipse cx={CX} cy={900} rx={440} ry={64} fill="url(#sp)" opacity={0.75} />
        {/* butang besar yang ditekan */}
        <g transform={`translate(${CX} 930)`}><path d="M-220 -20V22Q-220 40 -200 40H200Q220 40 220 22V-20Z" fill="#7a1626" /><g transform={`translate(0 ${15 * press})`}><rect x={-220} y={-60} width={440} height={76} rx={24} fill="#ff5a5f" /><rect x={-220} y={-60} width={440} height={26} rx={13} fill="#ff9a94" opacity={0.8} /><rect x={-120} y={-26} width={240} height={16} rx={8} fill="#fff" opacity={0.85} /></g>{press > 0.1 && [-1, 1].map((s) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M${s * (246 + k * 8)} ${-60 + k * 30}l${s * 50 * press} ${-20 + k * 14}`} stroke="#fff3cf" strokeWidth={11} strokeLinecap="round" opacity={press} />))}</g>
        <ellipse cx={px + 10} cy={862} rx={96 - 30 * hop} ry={12} fill={IN} opacity={0.35} />
        {/* tali */}
        {AT.map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b}Q${(a + c) / 2 + 12 * wave(t, 2, i * 0.2)} ${(b + d) / 2} ${c} ${d}`} stroke="#ffe9c4" strokeWidth={4.5} fill="none" />)}
        {/* kursor */}
        <g transform={`translate(${px} ${py}) rotate(${pa})`} strokeLinejoin="round"><path d="M-88 -128L-88 120L-30 66L12 168L64 146L22 48H104Z" fill={IN} opacity={0.35} transform="translate(16 18)" /><path d="M-88 -128L-88 120L-30 66L12 168L64 146L22 48H104Z" fill="#fff9ec" stroke={IN} strokeWidth={13} /><path d="M-66 -78V74L-34 44" stroke="#e8d9bd" strokeWidth={11} fill="none" />{[[-82, -84], [96, 32], [-78, 66], [26, 20]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={11} fill="#ffd27a" stroke={IN} strokeWidth={6} />)}<circle cx={-46} cy={-16} r={13} fill={IN} /><circle cx={0} cy={6} r={13} fill={IN} /><circle cx={-42} cy={-20} r={4.5} fill="#fff" /><circle cx={4} cy={2} r={4.5} fill="#fff" /><path d={`M-46 26Q-26 ${36 + 8 * wave(t, 2)} -8 34`} stroke={IN} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
        {/* palang */}
        <g transform={`translate(${bx} ${by}) rotate(${ba})`} strokeLinejoin="round"><path d="M0 -20V-190" stroke="#ffe9c4" strokeWidth={0} /><g transform="rotate(-70)"><rect x={-110} y={-15} width={220} height={30} rx={12} fill="#9a5c30" stroke={IN} strokeWidth={9} /></g><rect x={-262} y={-19} width={524} height={38} rx={15} fill="#d99550" stroke={IN} strokeWidth={10} /><path d="M-240 -8H230" stroke="#ffd9a0" strokeWidth={7} strokeLinecap="round" /><circle r={19} fill="#ff5a5f" stroke={IN} strokeWidth={8} />{[-230, 230].map((x) => <circle key={x} cx={x} r={8} fill={IN} />)}</g>
        {curt(1)}{curt(-1)}
        {/* pelmet */}
        <path d={'M0 -10H1920V96' + Array.from({length: 12}, (_, i) => `Q${1920 - i * 160 - 80} ${196 + 8 * wave(t, 1, i * 0.1)} ${1920 - (i + 1) * 160} 96`).join('') + 'Z'} fill={IN} opacity={0.35} transform="translate(0 14)" /><path d={'M0 -10H1920V84' + Array.from({length: 12}, (_, i) => `Q${1920 - i * 160 - 80} ${184 + 8 * wave(t, 1, i * 0.1)} ${1920 - (i + 1) * 160} 84`).join('') + 'Z'} fill="#a81e30" /><path d={'M1920 84' + Array.from({length: 12}, (_, i) => `Q${1920 - i * 160 - 80} ${184 + 8 * wave(t, 1, i * 0.1)} ${1920 - (i + 1) * 160} 84`).join('')} fill="none" stroke="#ffd27a" strokeWidth={13} />
        <rect y={-4} width={W} height={34} fill="#ffd27a" /><path d="" strokeWidth={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
