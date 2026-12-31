import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Peta garisan: laluan dari rumah ke hospital berbentuk degupan jantung, denyut cahaya bergerak tiga kali. */
const ROUTE: [number, number][] = [[250, 640], [520, 640], [560, 580], [600, 640], [680, 640], [730, 330], [800, 860], [860, 560], [890, 640], [1010, 640], [1050, 600], [1090, 640], [1210, 640], [1210, 420], [1330, 420]];
const SEG = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1])), TOT = SEG.reduce((a, b) => a + b, 0);
const at = (u: number): [number, number] => { let d = u * TOT; for (let i = 0; i < SEG.length; i++) { if (d <= SEG[i]) { const k = d / SEG[i]; return [ROUTE[i][0] + (ROUTE[i + 1][0] - ROUTE[i][0]) * k, ROUTE[i][1] + (ROUTE[i + 1][1] - ROUTE[i][1]) * k]; } d -= SEG[i]; } return ROUTE[ROUTE.length - 1]; };
const GX = [0, 130, 240, 400, 500, 650, 780, 930, 1040, 1150, 1290, 1420, 1540, 1690, 1800, 1920], GY = [0, 110, 250, 370, 500, 600, 720, 840, 960, 1080];
const LOTS = L(135, 8, (r, i) => { const a = i % 15, b = Math.floor(i / 15); return {x: GX[a] + 9, y: GY[b] + 9, w: GX[a + 1] - GX[a] - 18, h: GY[b + 1] - GY[b] - 18, k: r(), s: r()}; });
export const D010PulseRoute: React.FC = () => {
  const t = useT(), d = 'M' + ROUTE.map((p) => p.join(' ')).join('L');
  return (
    <Sv bg="#0c1b33">
      <defs><R id="g" s="0 #b8ffdc, .25 #4dffb0 .6, 1 #4dffb0 0" /><R id="hot" s="0 #ff9d8a .7, 1 #ff6a5a 0" /><R id="v" r={0.75} s=".4 #071022 0, 1 #071022 .85" /></defs>
      <g transform="translate(960 540) rotate(-9) scale(1.16) translate(-960 -540)">
        {LOTS.map((q, i) => <g key={i}><rect x={q.x} y={q.y} width={q.w} height={q.h} rx={8} fill={q.k > 0.88 ? '#14463f' : q.k > 0.5 ? '#13284a' : '#112340'} />{q.k <= 0.88 && q.w > 90 && <path d={`M${q.x + q.w * (0.3 + q.s * 0.4)} ${q.y}v${q.h}M${q.x} ${q.y + q.h * 0.5}h${q.w}`} stroke="#0c1b33" strokeWidth={4} />}{q.k > 0.88 && [0.25, 0.55, 0.8].map((z) => <circle key={z} cx={q.x + q.w * z} cy={q.y + q.h * (0.3 + z * 0.4)} r={11} fill="#1f6a58" />)}</g>)}
        <path d="M-60 900C300 760 420 1020 760 940S1300 780 1990 900" stroke="#1b4b7a" strokeWidth={64} fill="none" /><path d="M-60 900C300 760 420 1020 760 940S1300 780 1990 900" stroke="#3f86bd" strokeWidth={3} strokeDasharray="60 90" strokeDashoffset={-t * 1500} fill="none" opacity={0.7} />
        <path d={d} stroke="#06101f" strokeWidth={26} fill="none" strokeLinejoin="round" /><path d={d} stroke="#1f7d63" strokeWidth={12} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {[0, 1, 2].map((k) => N(26).map((i) => { const u = mod(t + k / 3) - i * 0.006; if (u < 0) return null; const [x, y] = at(u), e = Math.min(1, (1 - mod(t + k / 3)) * 14); return <circle key={`${k}${i}`} cx={x} cy={y} r={i ? 9 - i * 0.3 : 12} fill={i ? '#4dffb0' : '#eafff5'} opacity={e * (1 - i / 26)} />; }))}
        {[0, 1, 2].map((k) => { const u = mod(t + k / 3), [x, y] = at(u); return <circle key={k} cx={x} cy={y} r={70} fill="url(#g)" opacity={Math.min(1, u * 14, (1 - u) * 14)} />; })}
        {[0, 1, 2].map((k) => { const p = mod(t * 2 + k / 3); return <circle key={k} cx={250} cy={640} r={30 + p * 130} fill="none" stroke="#ff8a74" strokeWidth={6 * (1 - p)} opacity={1 - p} />; })}
        <g transform="translate(250 640)"><circle r={110} fill="url(#hot)" /><circle r={46} fill="#ff7a63" /><path d="M-24 4L0 -20L24 4H16V22H-16V4Z" fill="#fff" /></g>
        <g transform={`translate(1330 420) scale(${1 + 0.05 * Math.max(0, wave(t, 6))})`}><circle r={150} fill="url(#g)" opacity={0.6} /><path d="M0 40C-60 -20 -78 -50 -78 -86A78 78 0 0 1 78 -86C78 -50 60 -20 0 40Z" fill="#eafff5" /><circle cy={-86} r={56} fill="#159a72" /><path d={plus(0, -86, 34)} fill="#fff" /></g>
      </g>
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
