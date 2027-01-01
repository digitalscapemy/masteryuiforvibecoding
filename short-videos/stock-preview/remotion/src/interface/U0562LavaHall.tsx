// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** dewan data tepi medan lava geoterma | stim naik dari paip, lava menyala | Iceland | tiga suku | gouache | hitam, merah, kelabu | atas */
export const U0562LavaHall: React.FC = () => {
  const t = useT();
  const rv = 'M1000 500Q930 560 1010 620Q1110 680 980 760Q820 850 900 940Q940 1010 860 1100', fl = (w, c, o = 1, d, s) => <path d={rv} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={d} strokeDashoffset={s} />;
  const st = (x, y, s, p) => A(8, (i) => { const u = fr(i / 8 + t + p); return <circle key={`${x}${i}`} cx={x + (110 * u * u + 18 * Math.sin(u * 8 + i)) * s} cy={y - 300 * u * s} r={(20 + 84 * u) * s} fill="url(#sm)" opacity={0.85 * Math.sin(Math.PI * Math.pow(u, 0.6))} />; });
  return (
    <AbsoluteFill style={{background: '#2b2830'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#23222e,#473d4c,#8a5a58,#c9784f" /><RG id="sm" c="#f4e9e4ee,#d9c9c666,#d9c9c600" /><RG id="gl" c="#ff7a2ecc,#ff4a1a55,#ff3a1000" /><pattern id="br" width="260" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-11)"><path d="M0 9Q130 1 260 11" stroke="#fff" strokeWidth="6" opacity=".055" fill="none" /><path d="M0 26Q130 33 260 24" stroke="#000" strokeWidth="5" opacity=".08" fill="none" /></pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" /><path d="M700 520L930 210Q1000 190 1070 214L1330 520Z" fill="#38323d" /><path d="M1000 200L1070 214L1330 520H1080Q1060 340 1000 200Z" fill="#27232c" /><ellipse cx={1000} cy={208} rx={66} ry={12} fill="#ff8a3a" /><ellipse cx={1000} cy={200} rx={260} ry={150} fill="url(#gl)" opacity={0.75 + 0.2 * wave(t, 2)} /><path d="M980 212Q960 320 1000 400T1000 510" stroke="#ff6a2a" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M980 212Q960 320 1000 400T1000 510" stroke="#ffd36a" strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="30 44" strokeDashoffset={-74 * 4 * t} />
        {A(12, (i) => { const r = mulberry32(i + 3), u = fr(r() + t * (2 + (i % 2))); return <circle key={i} cx={1000 + (r() - 0.5) * 300 * u} cy={200 - 260 * u + 240 * u * u} r={3 + r() * 5} fill="#ffb54a" opacity={Math.sin(Math.PI * u)} />; })}
        <path d="M0 560L180 490L360 540L620 480L860 530L1240 500L1520 540L1760 470L1920 520V700H0Z" fill="#37323c" /><path d="M0 640Q480 560 960 600T1920 580V1080H0Z" fill="#221f27" />{A(30, (i) => { const r = mulberry32(i + 40), x = r() * W, y = 640 + r() * 420, s = 26 + r() * 60; return <path key={i} d={`M${x} ${y}l${s} ${-s * 0.5}l${s * 0.9} ${s * 0.3}l${s * 0.3} ${s * 0.4}l${-s * 1.2} ${s * 0.24}Z`} fill={i % 2 ? '#35303a' : '#18161c'} />; })}
        <g>{fl(190, '#ff5a1e', 0.14)}{fl(120, '#3a1410')}{fl(84, '#e0401a')}{fl(54, '#ff7a26')}{fl(34, '#ffb23e', 1, '90 70', -160 * 3 * t)}{fl(12, '#fff0b0', 0.95, '40 120', -160 * 3 * t)}</g>
        <g><path d="M1160 870L1830 870L1880 900H1130Z" fill="#000" opacity={0.35} /><path d="M1190 640H1700V880H1190Z" fill="#c9c4c6" /><path d="M1700 640L1820 612V846L1700 880Z" fill="#7d7880" /><path d="M1190 640L1310 612H1820L1700 640Z" fill="#e9e3e1" /><path d="M1190 640H1230V880H1190Z" fill="#ff8a4a" opacity={0.28} />{A(8, (i) => <rect key={i} x={1222 + i * 59} y={690} width={38} height={130} rx={5} fill={i % 3 === 1 ? '#ffc46a' : '#57525c'} opacity={i % 3 === 1 ? 0.8 + 0.2 * wave(t, 2, i * 0.2) : 1} />)}<path d="M1190 656H1700" stroke="#d9402a" strokeWidth={11} /></g>
        <path d="M1190 850H1080V930H640V860H420" stroke="#15131a" strokeWidth={48} fill="none" strokeLinejoin="round" opacity={0.5} transform="translate(0 14)" /><path d="M1190 850H1080V930H640V860H420" stroke="#8f8a92" strokeWidth={42} fill="none" strokeLinejoin="round" /><path d="M1190 842H1072V922H632V852H420" stroke="#d9d3d4" strokeWidth={9} fill="none" strokeLinejoin="round" opacity={0.7} />{[[1120, 850], [900, 930], [740, 930], [520, 860]].map(([x, y]) => <rect key={x} x={x - 10} y={y - 28} width={20} height={56} rx={5} fill="#d9402a" />)}
        <g><path d="M340 900V800Q340 740 400 740Q460 740 460 800V900Z" fill="#a9a3aa" /><path d="M360 740H440V700H360Z" fill="#8f8a92" /><circle cx={400} cy={826} r={30} fill="#f4efe9" /><path d="M0 0V-22" stroke="#d9402a" strokeWidth={6} strokeLinecap="round" transform={`translate(400 826) rotate(${60 * wave(t, 2)})`} /></g>{st(400, 700, 1, 0)}{st(1400, 622, 0.8, 0.3)}{st(1620, 622, 0.7, 0.7)}{st(740, 905, 0.45, 0.5)}<rect width={W} height={H} fill="url(#br)" />
      </svg>
    </AbsoluteFill>
  );
};
