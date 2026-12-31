import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Kolar pintar lembu: gelang tali dengan modul sensor, gelombang isyarat, kad kaca UI tanpa huruf. */
const G = '#5dffa8', TL = '#39d5ff', AM = '#ffcf5a';
const COW = 'M-92 -18C-100 -34 -84 -44 -64 -42C-30 -46 10 -44 34 -42C44 -52 54 -62 64 -64L62 -76L74 -68L88 -72L84 -62C96 -54 108 -44 110 -34C106 -26 96 -26 88 -28C80 -22 72 -14 66 -4C64 12 62 34 62 54H50C50 36 48 22 44 12C20 18 -24 18 -48 12C-54 24 -56 38 -56 54H-68C-68 36 -72 20 -78 8C-84 2 -88 -8 -92 -18ZM-92 -20C-104 -10 -106 10 -102 30L-108 32C-114 8 -112 -14 -98 -28Z';
const NODE = (() => { const r = mulberry32(49); return Array.from({length: 46}, () => ({x: r() * W, y: r() * H, p: r(), s: 1.5 + r() * 3, k: 1 + Math.floor(r() * 2)})); })();
const Glass: React.FC<{x: number; y: number; w: number; h: number; t: number; p: number; children: React.ReactNode}> = ({x, y, w, h, t, p, children}) => <g transform={`translate(${x} ${y + 12 * wave(t, 1, p)})`}><rect x={12} y={20} width={w} height={h} rx={34} fill="#000" opacity={0.28} /><rect width={w} height={h} rx={34} fill="#0f3b38" opacity={0.62} /><rect width={w} height={h} rx={34} fill="url(#f49gl)" /><rect x={1.500} y={1.500} width={w - 3} height={h - 3} rx={33} fill="none" stroke="url(#f49st)" strokeWidth={3} />{children}</g>;

export const F049SmartCollar: React.FC = () => {
  const t = useT(), CX = 640, CY = 560, RX = 430, RY = 178, HH = 96;
  const ring = (rx: number, ry: number, y: number, a0: number, a1: number, rev = false) => { const o = Array.from({length: 61}, (_, i) => { const a = a0 + ((a1 - a0) * i) / 60; return `${(CX + rx * Math.cos(a)).toFixed(1)} ${(CY + y + ry * Math.sin(a)).toFixed(1)}`; }); return (rev ? o.reverse() : o).join('L'); };
  const band = (a0: number, a1: number, r = 0) => `M${ring(RX - r, RY - r * 0.42, -HH / 2, a0, a1)}L${ring(RX - r, RY - r * 0.42, HH / 2, a0, a1, true)}Z`;
  const beat = (x: number) => { const u = ((x % 1) + 1) % 1; return -46 * Math.exp(-(((u - 0.42) / 0.022) ** 2)) + 24 * Math.exp(-(((u - 0.47) / 0.02) ** 2)) + 12 * Math.exp(-(((u - 0.36) / 0.03) ** 2)) - 10 * Math.exp(-(((u - 0.62) / 0.05) ** 2)); };
  const ecg = 'M' + Array.from({length: 151}, (_, i) => `${34 + i * 2.720} ${(120 + beat(i / 50 - 3 * t)).toFixed(1)}`).join('L');
  const hb = pulse(t * 3 % 1, 0.42, 0.07);
  return (
    <AbsoluteFill style={{background: '#04211f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="f49b" cx="0.34" cy="0.5" r="0.85"><stop offset="0" stopColor="#0f6b58" /><stop offset="0.5" stopColor="#073a36" /><stop offset="1" stopColor="#021413" /></radialGradient>
          <linearGradient id="f49gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.26" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#7dffd0" stopOpacity="0.12" /></linearGradient>
          <linearGradient id="f49st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.12" /><stop offset="1" stopColor={G} stopOpacity="0.6" /></linearGradient>
          <linearGradient id="f49in"><stop offset="0" stopColor="#5a3016" /><stop offset="0.5" stopColor="#2e170a" /><stop offset="1" stopColor="#6d3c1c" /></linearGradient>
          <linearGradient id="f49ou"><stop offset="0" stopColor="#5f3317" /><stop offset="0.25" stopColor="#c67d42" /><stop offset="0.45" stopColor="#e8a868" /><stop offset="0.75" stopColor="#9a5828" /><stop offset="1" stopColor="#4a2510" /></linearGradient>
          <linearGradient id="f49mo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6fffb" /><stop offset="0.5" stopColor="#c4d8d2" /><stop offset="1" stopColor="#6f8c86" /></linearGradient>
          <radialGradient id="f49le"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor={G} /><stop offset="1" stopColor={G} stopOpacity="0" /></radialGradient>
          <radialGradient id="f49fl"><stop offset="0" stopColor={G} stopOpacity="0.4" /><stop offset="1" stopColor={G} stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f49b)" />
        {/* grid titik + jaringan */}
        {Array.from({length: 24}, (_, i) => Array.from({length: 14}, (_, j) => <circle key={`${i}-${j}`} cx={40 + i * 80} cy={20 + j * 80} r={2.200} fill="#8affd0" opacity={0.1 + 0.26 * pulse(t * 2 % 1, (Math.hypot(40 + i * 80 - CX, 20 + j * 80 - CY) / 1500) % 1, 0.08)} />))}
        {NODE.map((n, i) => <circle key={i} cx={n.x + 14 * wave(t, 1, n.p)} cy={n.y + 14 * wave(t, 1, n.p + 0.3)} r={n.s} fill={i % 3 ? G : TL} opacity={0.3 + 0.3 * wave(t, n.k, n.p)} />)}
        {/* pelantar cahaya */}
        <ellipse cx={CX} cy={830} rx={560} ry={120} fill="url(#f49fl)" />{[0, 1, 2].map((i) => <ellipse key={i} cx={CX} cy={830} rx={300 + i * 90} ry={62 + i * 19} fill="none" stroke={G} strokeWidth={3} opacity={0.5 - i * 0.12} strokeDasharray={`${70 - i * 16} ${20 + i * 14}`} strokeDashoffset={(i % 2 ? 1 : -1) * 90 * 4 * t} />)}
        {/* gelombang isyarat dari modul */}
        {[0, 1, 2, 3].map((i) => { const u = (2 * t + i / 4) % 1; return <ellipse key={i} cx={CX} cy={CY + RY} rx={120 + 720 * u} ry={90 + 420 * u} fill="none" stroke={i % 2 ? TL : G} strokeWidth={8 * (1 - u) + 1} opacity={0.6 * Math.sin(Math.PI * u) ** 1.2} />; })}
        <g transform={`translate(0 ${10 * wave(t, 1)})`}>
          {/* bahagian belakang kolar (dalam) */}
          <path d={band(Math.PI, TAU)} fill="url(#f49in)" /><path d={`M${ring(RX, RY, -HH / 2, Math.PI, TAU)}`} stroke="#d99a5e" strokeWidth={7} fill="none" /><path d={`M${ring(RX - 8, RY - 4, -HH / 2 + 20, Math.PI * 1.04, TAU * 0.98)}`} stroke="#c98a52" strokeWidth={3.500} strokeDasharray="16 11" fill="none" opacity={0.6} />
          <path d={`M${ring(RX, RY, HH / 2, Math.PI, TAU)}`} stroke="#1c0c04" strokeWidth={5} fill="none" opacity={0.6} />
          {/* hadapan */}
          <path d={band(0, Math.PI)} fill="url(#f49ou)" /><path d={`M${ring(RX, RY, -HH / 2, 0, Math.PI)}`} stroke="#ffd6a0" strokeWidth={6} fill="none" /><path d={`M${ring(RX, RY, HH / 2, 0, Math.PI)}`} stroke="#3a1c0a" strokeWidth={7} fill="none" />
          {[-30, 30].map((y) => <path key={y} d={`M${ring(RX, RY, y, 0.03, Math.PI - 0.03)}`} stroke="#fff0d0" strokeWidth={4} strokeDasharray="17 12" fill="none" opacity={0.85} />)}
          {/* gesper + lubang */}
          {[0.5, 0.62, 0.74].map((a) => <ellipse key={a} cx={CX + RX * Math.cos(a)} cy={CY + RY * Math.sin(a)} rx={9} ry={12} fill="#2a1206" />)}<g transform={`translate(${CX + RX * Math.cos(0.32)} ${CY + RY * Math.sin(0.32)}) skewY(-22)`}><rect x={-30} y={-66} width={56} height={132} rx={14} fill="none" stroke="#7d918c" strokeWidth={15} /><rect x={-30} y={-66} width={56} height={132} rx={14} fill="none" stroke="#eafaf4" strokeWidth={5} /><path d="M-30 0H34" stroke="#c4d8d2" strokeWidth={11} strokeLinecap="round" /></g>
          <g transform={`translate(${CX + RX * Math.cos(2.62)} ${CY + RY * Math.sin(2.62)}) skewY(18)`}><rect x={-34} y={-30} width={68} height={62} rx={10} fill={AM} /><path d="M-34 -8H34M-34 14H34" stroke="#c98f1c" strokeWidth={5} /><circle r={12} fill="#7a5210" /></g>
          {/* modul sensor */}
          <g transform={`translate(${CX} ${CY + RY + 4})`}><rect x={-150} y={-82} width={300} height={184} rx={48} fill="#02100f" opacity={0.5} transform="translate(8 18)" /><rect x={-150} y={-92} width={300} height={184} rx={48} fill="url(#f49mo)" /><rect x={-150} y={-92} width={300} height={184} rx={48} fill="none" stroke="#fff" strokeWidth={4} opacity={0.75} /><rect x={-118} y={-64} width={236} height={128} rx={32} fill="#06302c" /><rect x={-118} y={-64} width={236} height={62} rx={32} fill="#fff" opacity={0.06} />
            <circle cx={-56} r={44 + 6 * hb} fill="url(#f49le)" opacity={0.5 + 0.5 * hb} /><path transform={`translate(-56 4) scale(${1 + 0.16 * hb})`} d="M0 26C-30 6 -34 -14 -20 -24C-10 -30 -2 -24 0 -14C2 -24 10 -30 20 -24C34 -14 30 6 0 26Z" fill="#eafff5" />
            <g transform="translate(52 20)" fill="none" stroke={TL} strokeLinecap="round" strokeWidth={8}><circle r={5} fill={TL} />{[18, 34, 50].map((r, i) => <path key={r} d={`M${-r * 0.7} ${-r * 0.7}A${r} ${r} 0 0 1 ${r * 0.7} ${-r * 0.7}`} opacity={0.25 + 0.75 * pulse(t * 5 % 1, i / 4 + 0.15, 0.14)} />)}</g>
            {[[-132, -74], [132, -74], [-132, 74], [132, 74]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={9} fill="#5a736d" /><path d={`M${x - 5} ${y - 3}l10 6`} stroke="#dff0ea" strokeWidth={3} /></g>)}</g>
        </g>
        {/* garis sambungan ke kad */}
        {[[1210, 200, 0], [1210, 560, 0.3], [1210, 866, 0.6]].map(([x, y, p], i) => { const d = `M${CX + 160} ${CY + RY - 10}C${CX + 380} ${CY + RY - 40} ${x - 200} ${y} ${x} ${y}`; return <g key={i} fill="none"><path d={d} stroke="#8affd0" strokeWidth={2.600} opacity={0.35} /><path d={d} stroke={i === 1 ? TL : G} strokeWidth={8} strokeLinecap="round" pathLength={100} strokeDasharray="5 45" strokeDashoffset={-100 * 2 * t - 50 * (p as number)} /><circle cx={x} cy={y} r={9} fill={i === 1 ? TL : G} /></g>; })}
        {/* kad 1: degup */}
        <Glass x={1210} y={80} w={480} h={232} t={t} p={0}><path d={ecg} stroke={G} strokeWidth={18} fill="none" opacity={0.16} strokeLinejoin="round" /><path d={ecg} stroke={G} strokeWidth={6.500} fill="none" strokeLinejoin="round" strokeLinecap="round" />{[0, 1, 2, 3].map((i) => <rect key={i} x={36 + i * 106} y={196} width={84} height={9} rx={4} fill="#fff" opacity={0.14 + 0.4 * pulse(t * 2 % 1, i / 4, 0.12)} />)}</Glass>
        {/* kad 2: lembu + cincin */}
        <Glass x={1210} y={410} w={600} h={272} t={t} p={0.3}><g transform="translate(158 138)"><circle r={92} fill="none" stroke="#fff" strokeWidth={17} opacity={0.12} /><circle r={92} fill="none" stroke={TL} strokeWidth={17} strokeLinecap="round" pathLength={100} strokeDasharray={`${68 + 9 * wave(t, 1)} 100`} transform="rotate(-90)" /><circle r={64} fill="none" stroke={AM} strokeWidth={11} strokeLinecap="round" pathLength={100} strokeDasharray={`${46 + 12 * wave(t, 2, 0.3)} 100`} transform="rotate(-90)" /><circle r={12} fill={G} opacity={0.6 + 0.4 * hb} /></g>
          <g transform="translate(430 142) scale(1.250)"><path d={COW} fill="#eafff5" /><path d="M46 -46L64 -14L74 -22L58 -56Z" fill={G} /><circle cx={64} cy={-12} r={7 + 3 * hb} fill={AM} /><path d="M-40 -40C-20 -44 -10 -24 -26 -12C-46 -6 -56 -30 -40 -40ZM6 -40C24 -40 22 -20 10 -16C-4 -18 -6 -36 6 -40Z" fill="#0f3b38" opacity={0.75} /><path d="M-120 60H120" stroke="#fff" strokeWidth={4} opacity={0.3} strokeLinecap="round" /></g></Glass>
        {/* kad 3: bar + peta */}
        <Glass x={1210} y={770} w={540} h={224} t={t} p={0.6}>{Array.from({length: 9}, (_, i) => { const h = 40 + 90 * (0.5 + 0.5 * wave(t, 1 + (i % 2), i * 0.13)); return <g key={i}><rect x={38 + i * 32} y={38} width={18} height={148} rx={9} fill="#fff" opacity={0.09} /><rect x={38 + i * 32} y={186 - h} width={18} height={h} rx={9} fill={i === 6 ? AM : G} /></g>; })}
          <g transform="translate(430 112)"><path d="M-76 -58L-20 -76L30 -56L78 -70V52L30 70L-20 50L-76 66Z" fill="#1b7a5e" opacity={0.75} /><path d="M-20 -76V50M30 -56V70M-76 6C-40 -20 0 26 78 -10" stroke="#8affd0" strokeWidth={3.500} fill="none" opacity={0.7} />{[0, 0.5].map((q) => { const u = (2 * t + q) % 1; return <circle key={q} cx={6} cy={-6} r={8 + 34 * u} fill="none" stroke={AM} strokeWidth={4} opacity={1 - u} />; })}<path d={`M6 ${-2 - 5 * hb}C-14 -26 -12 -50 6 -52C24 -50 26 -26 6 ${-2 - 5 * hb}Z`} fill={AM} /><circle cx={6} cy={-34} r={7} fill="#0f3b38" /></g></Glass>
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
