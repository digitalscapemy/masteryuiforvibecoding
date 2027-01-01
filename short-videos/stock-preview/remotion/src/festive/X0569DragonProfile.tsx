import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
/** Bulu: gerigi lembut di sebelah luar garisan titik p (arah jam), panjang l, n helai, condong s. */
const tuft = (p: number[][], l: number, n: number, s = 0) => { const at = (u: number) => { const q = Math.min(0.99999, u) * (p.length - 1), m = Math.floor(q); return [lerp(p[m][0], p[m + 1][0], q - m), lerp(p[m][1], p[m + 1][1], q - m)]; }; let d = ''; for (let i = 0; i < n; i++) { const a = at(i / n), b = at((i + 1) / n), dx = b[0] - a[0], dy = b[1] - a[1], h = Math.hypot(dx, dy) || 1, X = dy / h, Y = -dx / h, k = l * (i % 2 ? 0.82 : 1); d += `${i ? '' : `M${f1(a[0])} ${f1(a[1])}`}Q${f1(a[0] + X * k * 0.6)} ${f1(a[1] + Y * k * 0.6)} ${f1((a[0] + b[0]) / 2 + X * k + (dx / h) * s)} ${f1((a[1] + b[1]) / 2 + Y * k + (dy / h) * s)}Q${f1(b[0] + X * k * 0.45)} ${f1(b[1] + Y * k * 0.45)} ${f1(b[0])} ${f1(b[1])}`; } return d + 'Z'; };

export const X0569DragonProfile: React.FC = () => {
  const t = useT(), K = '#141c3c', I = '#2f4f8f', C = '#f2e4c4', R = '#c8392c', w = (k: number, p: number) => wave(t, k, p), o = {stroke: K, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const cloud = (x: number, y: number, s: number, f: string, k: any, op = 1) => <g key={k} transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`} opacity={op}><path d="M-190 50C-250 50 -256 -30 -190 -34C-190 -104 -90 -120 -66 -60C-30 -120 70 -110 76 -40C130 -70 200 -30 180 20C230 20 230 56 200 56Z" fill={f} {...o} /><path d="M-170 30C-150 -6 -96 2 -110 36M-40 36C-56 -20 30 -30 22 16C16 36 -12 30 -8 12M90 40C90 4 146 8 138 38" fill="none" {...o} strokeWidth={6} /></g>;
  return (
    <Svg bg={C}>
      <defs><Lg id="sk" s={[[0, '#2f4f8f'], [0.16, '#7f98bc'], [0.34, '#f2e4c4'], [1, '#f2e4c4']]} /><pattern id="wg" width={1920} height={44} patternUnits="userSpaceOnUse"><path d="M0 11C400 4 900 20 1920 11M0 31C600 38 1200 24 1920 31" stroke="#8a6a3c" strokeWidth={2} fill="none" opacity={0.14} /></pattern></defs><Full f="url(#sk)" /><circle cx={1480} cy={400} r={210} fill={R} /><Full f="url(#wg)" />
      {[0, 1, 2].map((i) => { const k = mod(t + i / 3); return cloud(900 + k * 1000, 690 - Math.sin(k * 3) * 60 + i * 16, 0.5 + k * 0.7, C, 'b' + i, f1(Math.min(1, Math.sin(Math.PI * k) * 2.4))); })}
      <g transform={`translate(${f1(w(1, 0) * 12)} ${f1(w(2, 0.1) * 9)})`}>
        <path d="M-60 1140C-40 900 20 740 190 600L470 560C420 760 380 940 420 1140Z" fill={I} {...o} /><path d="M420 1140C380 940 420 760 470 560L560 640C500 800 500 980 540 1140Z" fill={C} {...o} />{ar(7, (i) => <path key={i} d={`M${396 + i * 9 * (i < 3 ? 0 : 0) + (i > 3 ? 6 : 0)} ${720 + i * 62}Q470 ${740 + i * 62} ${530 - i * 3} ${712 + i * 62}`} fill="none" {...o} strokeWidth={6} />)}{ar(7, (r) => ar(5, (i) => { const x = 60 + i * 76 + (r % 2) * 38 - r * 12, y = 690 + r * 66; return x < 360 - r * 2 ? <path key={r + '-' + i} d={`M${x - 36} ${y}C${x - 36} ${y + 50} ${x + 36} ${y + 50} ${x + 36} ${y}`} fill={r % 2 ? '#3f68ac' : I} {...o} strokeWidth={6} /> : null; }))}
        {ar(9, (i) => { const a = 150 + i * 16, x = 250 + Math.cos(a * 0.01745) * 60, y = 430 + Math.sin(a * 0.01745) * -10 + i * 22 - 90, s = w(2, i * 0.09) * 22; return <path key={i} d={`M${f1(x + 50)} ${f1(y - 20)}C${f1(x - 70)} ${f1(y - 60 + s * 0.4)} ${f1(x - 150)} ${f1(y + 10 + s)} ${f1(x - 260)} ${f1(y - 20 + s * 1.4)}C${f1(x - 190)} ${f1(y + 50 + s)} ${f1(x - 80)} ${f1(y + 50 + s * 0.5)} ${f1(x + 50)} ${f1(y + 40)}Z`} fill={i % 2 ? R : '#e0664c'} {...o} />; })}
        <path d="M300 300C260 200 170 140 60 130C130 100 190 110 230 130C210 80 170 50 130 30C230 30 310 90 340 190C360 220 380 250 390 280Z" fill={C} {...o} /><path d="M250 190q20 -14 34 4M290 240q20 -14 36 4" fill="none" {...o} strokeWidth={6} />
        <g transform={`rotate(${f1(5 + w(2, 0.2) * 3)} 380 560)`}><path d="M300 540C400 600 560 620 700 600C760 596 800 580 830 590C840 650 760 690 660 690C520 710 380 690 300 620Z" fill={I} {...o} /><path d="M420 590C540 620 700 612 800 600C740 640 540 650 420 590Z" fill={R} {...o} strokeWidth={6} />{[500, 580, 660, 740].map((x, i) => <path key={x} d={`M${x} ${614 - i * 3}l16 -44l22 42Z`} fill={C} {...o} strokeWidth={6} />)}{[330, 400, 480, 560].map((x, i) => <path key={x} d={`M${x} ${650 + i * 12}C${f1(x - 10)} 730 ${f1(x - 50 + w(2, i * 0.1) * 12)} 770 ${f1(x - 90 + w(2, i * 0.1) * 24)} 790C${x - 20} 790 ${x + 40} 750 ${x + 64} 690Z`} fill={R} {...o} />)}</g>
        <path d="M230 480C210 360 290 270 420 264C490 230 580 250 620 320C700 300 800 300 850 350C890 400 870 460 810 470C720 490 640 500 560 530C460 570 330 610 250 570C236 544 232 512 230 480Z" fill={I} {...o} />{[560, 640, 720, 790].map((x, i) => <path key={x} d={`M${x} ${530 - i * 17}l${14} 54l${24} -62Z`} fill={C} {...o} strokeWidth={6} />)}<path d="M760 320C770 270 850 260 868 310C880 350 840 370 810 350" fill={R} {...o} /><path d="M640 360C690 346 740 350 770 370M650 400C700 390 750 396 790 410M340 560C320 500 350 450 400 460C440 476 420 520 390 510" fill="none" {...o} strokeWidth={7} />
        <circle cx={530} cy={370} r={60} fill={C} {...o} /><circle cx={f1(548 + w(1, 0) * 4)} cy={374} r={27} fill={K} /><circle cx={558} cy={363} r={8} fill={C} /><path d="M420 340C460 270 560 260 620 330C560 310 500 320 440 380Z" fill={R} {...o} /><path d={tuft([[260, 380], [300, 300], [400, 250], [500, 236]], 50, 8, w(2, 0.2) * 8)} fill={R} {...o} />
        {[0, 1].map((i) => <g key={i}>{[[22, K], [9, '#f2b84a']].map(([q, c]: any) => <path key={q} d={`M${820 - i * 30} ${360 + i * 90}C${f1(960 + w(1, 0.1) * 20)} ${f1(250 + i * 200 + w(2, 0.1) * 30)} ${f1(1040 + w(1, 0.2) * 20)} ${f1(480 + i * 90 + w(2, 0.25) * 36)} ${f1(1160 + w(1, 0.3) * 30)} ${f1(400 + i * 190 + w(2, 0.4) * 40)}S${f1(1290 + w(1, 0.4) * 30)} ${f1(290 + i * 280 + w(2, 0.5) * 30)} ${f1(1400 + w(1, 0.4) * 30)} ${f1(400 + i * 220 + w(2, 0.5) * 40)}`} stroke={c} strokeWidth={q} fill="none" strokeLinecap="round" />)}</g>)}
      </g>
      {[[160, 1010, 1.2, 0], [1750, 1000, 1.3, 0.4], [1240, 1050, 1, 0.7]].map(([x, y, s, p], i) => cloud(x + w(1, p) * 36, y, s, i % 2 ? '#c8d4e0' : C, 'f' + i))}<rect x={20} y={20} width={1880} height={1040} fill="none" stroke={K} strokeWidth={10} /><rect x={38} y={38} width={1844} height={1004} fill="none" stroke={K} strokeWidth={3} />
    </Svg>
  );
};
