import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kartun keratan: di dalam tulang panjang, kilang sumsum mencetak sel darah dan menghantarnya atas tali sawat ke salur keluar. */
const Red: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><ellipse rx={34} ry={24} fill="#8e1b36" /><ellipse cy={-3} rx={31} ry={20} fill="#ef4f55" /><ellipse cy={-2} rx={15} ry={8} fill="#b8263f" /><path d="M-22 -10Q-10 -19 6 -18" stroke="#ffb3aa" strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
const Whi: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><circle r={30} fill="#8478b8" /><circle cy={-2} r={27} fill="#efeaff" /><path d="M-14 -8A11 11 0 1 1 0 4A11 11 0 1 1 10 14A9 9 0 0 1 -6 10A12 12 0 0 1 -14 -8Z" fill="#9b83d6" /></g>;
const Pla: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-17 0L-10 -12L4 -16L15 -8L18 6L6 15L-10 13Z" fill="#c77f1d" /><path d="M-13 -2L-8 -11L4 -14L12 -7L14 4L5 11L-8 10Z" fill="#ffc957" /></g>;
export const D135MarrowFactory: React.FC = () => {
  const t = useT(), N = 12, st = (x: number) => ((x % 1) + 1) % 1;
  const stamp = (ph: number) => { const u = st(t * N + ph); return u < 0.16 ? u / 0.16 : u < 0.26 ? 1 : u < 0.6 ? 1 - (u - 0.26) / 0.34 : 0; };
  // tali sawat bergerak bertangga supaya cetakan tepat
  const adv = Math.floor(t * N + 1e-9) + (() => { const u = st(t * N); const v = Math.min(1, Math.max(0, (u - 0.34) / 0.6)); return v * v * (3 - 2 * v); })();
  const X = (i: number) => 520 + (((i + adv) % 12) * 96);
  const bone = 'M210 620C120 560 110 420 210 370C300 330 380 380 420 440C520 470 620 480 960 480C1300 480 1400 470 1500 440C1540 380 1620 330 1710 370C1810 420 1800 560 1710 620C1800 680 1810 830 1710 880C1620 920 1540 870 1500 810C1400 782 1300 772 960 772C620 772 520 782 420 810C380 870 300 920 210 880C110 830 120 680 210 620Z';
  const cav = 'M470 528C620 540 800 534 960 534C1120 534 1300 540 1450 528C1500 560 1500 690 1450 724C1300 712 1120 718 960 718C800 718 620 712 470 724C420 690 420 560 470 528Z';
  return (
    <AbsoluteFill style={{background: '#bfe6df'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8f3ec" /><stop offset="1" stopColor="#9fd6cf" /></linearGradient>
          <linearGradient id="bn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffbee" /><stop offset="0.6" stopColor="#f3e3c3" /><stop offset="1" stopColor="#d9bd8d" /></linearGradient>
          <linearGradient id="cv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d2340" /><stop offset="1" stopColor="#bf4152" /></linearGradient>
          <clipPath id="cc"><path d={cav} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={160 + i * 330} cy={300 + (i % 2) * 90 + wave(t, 1, i / 6) * 12} rx={130} ry={40} fill="#fff" opacity={0.35} />)}
        <ellipse cx={960} cy={985} rx={760} ry={44} fill="#4c8f88" opacity={0.3} />
        <path d={bone} fill="#a98a58" transform="translate(0 16)" /><path d={bone} fill="url(#bn)" stroke="#8c6d3f" strokeWidth={9} strokeLinejoin="round" />
        {[[250, 470], [310, 540], [220, 760], [320, 730], [1660, 480], [1600, 560], [1690, 740], [1610, 720], [270, 830], [1650, 830]].map(([x, y], i) => <path key={i} d={`M${x - 30} ${y}q14 -22 34 -8t28 6q-8 24 -30 18t-32 -16Z`} fill="#e2c795" />)}
        <path d="M300 420Q240 400 200 430M1620 410Q1690 390 1730 440" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.9} />
        <path d={cav} fill="#d8b983" stroke="#8c6d3f" strokeWidth={8} transform="translate(960 626) scale(1.025 1.09) translate(-960 -626)" /><path d={cav} fill="url(#cv)" />
        <g clipPath="url(#cc)">
          {Array.from({length: 24}, (_, i) => <circle key={i} cx={440 + i * 46} cy={546 + (i % 3) * 10} r={13 + (i % 4) * 3} fill="#a83049" opacity={0.6} />)}
          {/* tali sawat */}
          <rect x={440} y={686} width={1050} height={18} rx={9} fill="#2f6d72" />{Array.from({length: 23}, (_, i) => <rect key={i} x={440 + (((i * 48 + adv * 96) % 1104))} y={686} width={10} height={18} fill="#1f4c52" />)}
          {Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(${470 + i * 92} 714) rotate(${adv * 180})`}><circle r={13} fill="#f0b64c" stroke="#1f4c52" strokeWidth={4} /><path d="M-9 0H9" stroke="#1f4c52" strokeWidth={4} /></g>)}
          {/* bahan mentah kelabu jadi sel selepas setiap stesen */}
          {Array.from({length: 12}, (_, i) => { const x = X(i), k = i % 4, d = x < 660 ? 0 : 1, pop = 1 + 0.16 * Math.exp(-(((x - 700) / 40) ** 2)); const born = Math.min(1, (x - 500) / 60 < 0 ? 0 : (x - 500) / 60); return x > 1500 ? null : <g key={i} transform={`translate(${x} ${660 - (k === 3 ? -6 : 0)}) scale(${born * pop})`}>{d === 0 ? <><circle r={24} fill="#7c5a86" /><circle cy={-2} r={21} fill="#d9b8dc" /><circle r={10} fill="#a57bb0" /></> : k === 1 ? <Whi s={0.95} /> : k === 3 ? <><Pla /><g transform="translate(-22 6)"><Pla s={0.7} /></g></> : <Red />}</g>; })}
          {/* penekan */}
          {[[712, 0, '#e8604c'], [904, 0.5, '#6c62b5'], [1096, 0, '#f0a63a']].map(([x, p, c], i) => { const h = stamp(p as number) * 34; return <g key={i} transform={`translate(${x} 0)`}><rect x={-13} y={520} width={26} height={60 + h} fill="#c9d6d6" stroke="#1f4c52" strokeWidth={4} /><path d={`M-44 ${576 + h}H44V${598 + h}Q44 ${612 + h} 30 ${612 + h}H-30Q-44 ${612 + h} -44 ${598 + h}Z`} fill={c as string} stroke="#1f4c52" strokeWidth={5} /></g>; })}
        </g>
        {/* mesin di atas tulang: tiang omboh keluar melalui dinding, gear dan cerobong */}
        {[[712, 0, '#e8604c'], [904, 0.5, '#6c62b5'], [1096, 0, '#f0a63a']].map(([x, p, c], i) => { const h = stamp(p as number); return <g key={i} transform={`translate(${x} 0)`}><rect x={-62} y={392} width={124} height={96} rx={14} fill={c as string} stroke="#1f4c52" strokeWidth={6} /><rect x={-40} y={414} width={80} height={24} rx={12} fill="#1f4c52" />{[0, 1, 2].map((q) => <circle key={q} cx={-24 + q * 24} cy={426} r={7} fill={h > q * 0.3 + 0.05 ? '#ffe98a' : '#4c7b80'} />)}<rect x={-28} y={456} width={56} height={12} rx={6} fill="#fff" opacity={0.6} /></g>; })}
        <path d="M774 440H842M966 440H1034" stroke="#1f4c52" strokeWidth={16} /><path d="M774 440H842M966 440H1034" stroke="#7fb8b8" strokeWidth={7} strokeDasharray="12 10" strokeDashoffset={-22 * 10 * t} />
        <g transform="translate(560 430)">{[[0, 0, 12, 48, 1], [-66, -36, 8, 32, -1.5]].map(([x, y, n, r, k], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${360 * k * t * 2 + (i ? 12 : 0)})`}>{Array.from({length: n}, (_, q) => <rect key={q} x={-7} y={-r - 8} width={14} height={18} rx={3} transform={`rotate(${(q / n) * 360})`} fill="#1f4c52" />)}<circle r={r} fill={i ? '#f0b64c' : '#5aa5a5'} stroke="#1f4c52" strokeWidth={6} /><circle r={r * 0.32} fill="#1f4c52" />{[0, 90, 180, 270].map((q) => <circle key={q} cx={Math.cos((q * TAU) / 360) * r * 0.62} cy={Math.sin((q * TAU) / 360) * r * 0.62} r={r * 0.15} fill="#1f4c52" />)}</g>)}</g>
        {/* salur keluar kanan: sel hanyut ke luar bingkai */}
        <path d="M1470 626C1560 626 1560 700 1640 720C1760 750 1830 720 1960 730" stroke="#8c1b34" strokeWidth={104} fill="none" /><path d="M1450 626C1560 626 1560 700 1640 720C1760 750 1830 720 1960 730" stroke="#e8606a" strokeWidth={86} fill="none" /><path d="M1450 600C1570 600 1580 680 1650 694C1760 720 1830 694 1960 700" stroke="#ffb0ab" strokeWidth={10} fill="none" opacity={0.7} />
        {Array.from({length: 6}, (_, i) => { const u = st(i / 6 + t * 2), x = 1450 + u * 520, y = 626 + 100 * (0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, u / 0.42))) + 8 * Math.sin(u * 9 + i); return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 200 + i * 60}) scale(${Math.min(1, u * 9)})`}>{i % 3 === 1 ? <Whi s={0.86} /> : i % 3 === 2 ? <Pla s={1.1} /> : <Red s={0.92} />}</g>; })}
        <rect x={1440} y={566} width={34} height={120} rx={10} fill="#f0b64c" stroke="#1f4c52" strokeWidth={6} />
      </svg>
    </AbsoluteFill>
  );
};
