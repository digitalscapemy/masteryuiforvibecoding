import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kerbau berkubang di tepi sawah: badan timbul tenggelam, telinga mengibas, riak lumpur merebak, bangau atas belakang. */
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  }
  return d + (close ? 'Z' : '');
};
const MUD = 742;
const BODY = sp([[560, 900], [548, 770], [590, 650], [690, 580], [820, 570], [960, 596], [1080, 560], [1180, 540], [1270, 560], [1330, 640], [1330, 780], [1300, 900]]);
const HEAD = sp([[1190, 560], [1262, 500], [1330, 482], [1402, 500], [1470, 552], [1540, 610], [1602, 650], [1626, 690], [1606, 728], [1548, 740], [1462, 728], [1392, 742], [1310, 790], [1230, 760], [1190, 660]]);
const HORN_NEAR = 'M1352 502C1300 470 1216 470 1150 492C1080 514 1020 500 988 440C1000 540 1070 572 1150 560C1226 548 1290 540 1344 548Z';
const HORN_FAR = 'M1390 492C1350 430 1290 396 1224 392C1170 390 1130 366 1116 320C1110 392 1150 440 1220 444C1280 448 1320 470 1352 512Z';
const r0 = mulberry32(51);
const HAIRS = Array.from({length: 90}, () => { const x = 600 + r0() * 700; return {x, y: 590 + r0() * 160, l: 12 + r0() * 22}; });
const SPLAT = Array.from({length: 26}, () => ({x: 620 + r0() * 800, y: 620 + r0() * 110, r: 4 + r0() * 13, q: 0.4 + r0() * 0.5}));
const RICE = Array.from({length: 210}, (_, i) => ({x: (i / 210) * 2000 - 40 + r0() * 14, h: 46 + r0() * 50, ph: r0() * 0.1, c: ['#7f9a3c', '#a3b04c', '#64833a', '#c2bb5c'][i % 4]}));
const REED = Array.from({length: 46}, (_, i) => ({x: (i < 25 ? r0() * 430 - 30 : 1630 + r0() * 330), h: 130 + r0() * 240, l: r0() * 80 - 40, ph: r0() * 0.15, c: ['#26301a', '#34411f', '#1c2415'][i % 3]}));
const LUMP = Array.from({length: 40}, () => ({x: r0() * W, y: 800 + r0() * 260, w: 30 + r0() * 120}));

const Buffalo: React.FC<{t: number; flat?: boolean}> = ({t, flat}) => {
  const nod = wave(t, 2, 0.1) * 1.6 + wave(t, 1) * 1.4, ear = 14 * Math.max(0, wave(t, 6)) * Math.max(0, wave(t, 1, 0.1)) + wave(t, 2) * 5;
  return (
    <g>
      <path d={BODY} fill="url(#bod)" />
      {!flat && <g clipPath="url(#bc)"><path d={BODY} fill="none" stroke="#c8a583" strokeWidth={26} opacity={0.5} transform="translate(-6 -6)" />
        <path d="M1180 545C1130 620 1120 700 1150 800M700 585C660 650 650 720 670 800M900 590C930 650 930 720 910 790" stroke="#1d1a1c" strokeWidth={34} opacity={0.22} fill="none" />
        {HAIRS.map((h, i) => <path key={i} d={`M${h.x} ${h.y}q${-h.l * 0.4} ${h.l * 0.4} ${-h.l} ${h.l * 0.7}`} stroke={i % 3 ? '#1f1c1f' : '#a88a74'} strokeWidth={2.2} opacity={0.5} fill="none" />)}
        {SPLAT.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.r * 1.5} ry={s.r} fill="#8b6547" opacity={s.q} />)}</g>}
      <g transform={`rotate(${nod} 1230 700)`}>
        <path d={HORN_FAR} fill="#2b2628" />
        <path d={HEAD} fill="url(#hed)" />
        {!flat && <g clipPath="url(#hc)">
          <path d="M1262 500C1330 470 1420 490 1500 570C1560 624 1620 650 1640 690" stroke="#d6b391" strokeWidth={22} opacity={0.55} fill="none" />
          <path d="M1300 790C1360 700 1440 690 1500 720" stroke="#171417" strokeWidth={30} opacity={0.35} fill="none" />
          <path d="M1560 640C1600 640 1640 680 1620 740L1530 750C1530 700 1536 660 1560 640Z" fill="#1d191b" opacity={0.6} />
          <ellipse cx={1592} cy={676} rx={15} ry={9} fill="#0c0a0b" transform="rotate(35 1592 676)" />
          <path d="M1610 712C1580 722 1540 716 1510 704" stroke="#0f0c0d" strokeWidth={5} fill="none" />
        </g>}
        <path d={HORN_NEAR} fill="url(#hor)" />
        {!flat && <g><path d="M1330 512C1260 484 1180 490 1120 512C1070 524 1026 510 1002 474" stroke="#e5cdb0" strokeWidth={5} opacity={0.7} fill="none" />
          {[1300, 1262, 1222, 1182, 1142, 1104].map((x, i) => <path key={x} d={`M${x} ${487 + i * 4}q-9 34 4 62`} stroke="#1b1719" strokeWidth={4} opacity={0.35} fill="none" />)}
          <ellipse cx={1428} cy={576} rx={19} ry={14 * (1 - Math.min(1, Math.max(0, wave(t, 3, 0.3) * 18 - 16.6)))} fill="#0d0a0b" /><circle cx={1434} cy={571} r={4.5} fill="#f8e6cf" />
          <path d="M1402 566C1414 550 1444 552 1454 572" stroke="#141112" strokeWidth={7} fill="none" strokeLinecap="round" /></g>}
        <g transform={`rotate(${ear} 1336 560)`}><path d="M1346 548C1300 556 1236 590 1206 640C1260 652 1330 630 1356 590Z" fill="#3a3335" /><path d="M1328 566C1290 578 1250 602 1228 632C1270 632 1318 612 1338 588Z" fill="#8a6a5e" /></g>
      </g>
    </g>
  );
};

const Egret: React.FC<{t: number}> = ({t}) => {
  const n = wave(t, 2, 0.4) * 6;
  return (
    <g transform="translate(812 572) scale(1.35)">
      <path d="M-6 -40L-10 2M10 -38L12 0" stroke="#3a3028" strokeWidth={4} strokeLinecap="round" />
      <path d="M-58 -44C-34 -78 10 -92 34 -66C44 -44 14 -30 -14 -32Z" fill="#fffaf0" /><path d="M-58 -44C-30 -52 4 -54 30 -46C14 -30 -20 -28 -58 -44Z" fill="#d9cbb8" />
      <g transform={`translate(${n} ${Math.abs(n) * 0.2})`}><path d="M20 -58C44 -72 24 -98 34 -118C40 -132 58 -132 62 -122C54 -118 48 -112 46 -100C44 -82 52 -66 30 -48Z" fill="#fffaf0" /><path d="M60 -126L94 -116L60 -115Z" fill="#e89a35" /><circle cx={53} cy={-123} r={2.6} fill="#241a14" /><path d="M46 -130C36 -130 30 -122 30 -108" stroke="#e6b071" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
    </g>
  );
};

export const F051MudBuffalo: React.FC = () => {
  const t = useT(), bob = wave(t, 1) * 13;
  const mist = (y: number, o: number, ph: number) => <ellipse cx={960 + wave(t, 1, ph) * 60} cy={y} rx={1300} ry={44} fill="#fbe6c3" opacity={o} />;
  return (
    <AbsoluteFill style={{background: '#efcf9f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9b48c" /><stop offset="0.55" stopColor="#f2d2a0" /><stop offset="1" stopColor="#fbe3b8" /></linearGradient>
          <linearGradient id="bod" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#8b7468" /><stop offset="0.35" stopColor="#564a49" /><stop offset="0.75" stopColor="#332c2e" /></linearGradient>
          <linearGradient id="hed" x1="0" y1="0" x2="0.1" y2="1"><stop offset="0" stopColor="#8f776a" /><stop offset="0.45" stopColor="#544848" /><stop offset="1" stopColor="#2b2527" /></linearGradient>
          <linearGradient id="hor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a08a78" /><stop offset="0.5" stopColor="#54474a" /><stop offset="1" stopColor="#292325" /></linearGradient>
          <linearGradient id="mud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c49a6c" /><stop offset="0.3" stopColor="#94694a" /><stop offset="1" stopColor="#4a3226" /></linearGradient>
          <linearGradient id="ref" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.62" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <mask id="rm"><rect y={MUD} width={W} height={230} fill="url(#ref)" /></mask>
          <clipPath id="bc"><path d={BODY} /></clipPath><clipPath id="hc"><path d={HEAD} /></clipPath><clipPath id="up"><rect width={W} height={MUD + 6} /></clipPath>
          <radialGradient id="glow"><stop offset="0" stopColor="#fff4d6" stopOpacity="0.9" /><stop offset="1" stopColor="#fff4d6" stopOpacity="0" /></radialGradient>
          <radialGradient id="vig" cx="0.5" cy="0.42" r="0.8"><stop offset="0.6" stopColor="#2a1a10" stopOpacity="0" /><stop offset="1" stopColor="#2a1a10" stopOpacity="0.45" /></radialGradient>
        </defs>
        <rect width={W} height={640} fill="url(#sky)" /><ellipse cx={420} cy={430} rx={760} ry={330} fill="url(#glow)" />
        <path d={sp([[-40, 660], [-40, 470], [160, 430], [380, 470], [620, 440], [840, 490], [1120, 430], [1400, 380], [1700, 420], [1960, 390], [1960, 660]])} fill="#c9b387" />
        <path d={sp([[-40, 680], [-40, 540], [240, 520], [520, 545], [900, 520], [1260, 545], [1600, 500], [1960, 520], [1960, 680]])} fill="#a59c66" />
        {mist(520, 0.5, 0)}
        {[70, 180, 1500, 1610, 1760, 1850].map((x, i) => { const s = wave(t, 1, i * 0.17) * 8, h = 170 + (i % 3) * 40; return <g key={x} transform={`translate(${x} 580)`}><path d={`M-5 0Q4 ${-h * 0.5} ${12 + s} ${-h}L${20 + s} ${-h}Q14 ${-h * 0.5} 7 0Z`} fill="#77713f" />{[-160, -130, -95, -60, -30, 0, 190].map((a, k) => <path key={k} transform={`translate(${16 + s} ${-h}) rotate(${a + wave(t, 2, i * 0.2 + k * 0.08) * 4})`} d="M0 0C30 -20 70 -16 100 14C68 4 34 6 0 8Z" fill={k % 2 ? '#77713f' : '#8d8449'} />)}</g>; })}
        <rect y={566} width={W} height={180} fill="#9aa04c" />
        {[0, 1, 2].map((k) => <g key={k}>{RICE.map((b, i) => { const y = 612 + k * 44, s = wave(t, 2, -b.x / 1300 + b.ph + k * 0.1) * (6 + k * 3); return <path key={i} d={`M${b.x + k * 5} ${y}q${s * 0.3} ${-b.h * 0.6} ${s} ${-b.h * (0.6 + k * 0.18)}`} stroke={b.c} strokeWidth={3 + k} fill="none" strokeLinecap="round" opacity={0.75 + k * 0.1} />; })}{mist(606 + k * 44, 0.22, k * 0.3)}</g>)}
        <path d={sp([[-40, 1120], [-40, 716], [200, 700], [500, 722], [900, 706], [1300, 716], [1650, 700], [1960, 716], [1960, 1120]])} fill="#6f5233" />
        <rect y={MUD - 8} width={W} height={360} fill="url(#mud)" />
        <ellipse cx={420} cy={800} rx={820} ry={70} fill="url(#glow)" opacity={0.55} />
        <g mask="url(#rm)"><g transform={`translate(${wave(t, 2) * 5} ${2 * MUD - bob}) scale(1 -1)`} opacity={0.75}><Buffalo t={t} flat /></g></g>
        {LUMP.map((l, i) => <path key={i} d={`M${l.x - l.w} ${l.y}q${l.w} ${-9 - (i % 4) * 2 + wave(t, 1, i * 0.13) * 3} ${l.w * 2} 0`} stroke={i % 2 ? '#e0b98a' : '#3f2a20'} strokeWidth={3} opacity={0.35} fill="none" />)}
        {Array.from({length: 7}, (_, i) => { const p = (t * 2 + i / 7) % 1; return <ellipse key={i} cx={1010} cy={MUD + 14 + p * 26} rx={430 + p * 520} ry={16 + p * 92} fill="none" stroke="#f3d3a4" strokeWidth={5 * (1 - p) + 1} opacity={Math.sin(p * Math.PI) * 0.5} />; })}
        <g clipPath="url(#up)"><g transform={`translate(0 ${bob})`}><Egret t={t} /><Buffalo t={t} /></g></g>
        <path d={`M560 ${MUD + 8}C700 ${MUD - 8 + bob * 0.3} 1200 ${MUD - 8 - bob * 0.3} 1330 ${MUD + 8}C1200 ${MUD + 24} 700 ${MUD + 24} 560 ${MUD + 8}Z`} fill="#7b563c" /><path d={`M548 ${MUD + 6}C700 ${MUD - 10} 1200 ${MUD - 10} 1344 ${MUD + 6}`} stroke="#f0cc9b" strokeWidth={4} fill="none" opacity={0.7} />
        {REED.map((b, i) => { const s = b.l + wave(t, 2, -b.x / 1200 + b.ph) * b.h * 0.1; return <path key={i} d={`M${b.x - 8} 1090Q${b.x + s * 0.2} ${1090 - b.h * 0.6} ${b.x + s} ${1090 - b.h}Q${b.x + s * 0.3 + 10} ${1090 - b.h * 0.5} ${b.x + 9} 1090Z`} fill={b.c} />; })}
        <rect width={W} height={H} fill="url(#vig)" />
      </svg>
    </AbsoluteFill>
  );
};
