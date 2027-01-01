import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;

export const X0505RabbitCart: React.FC = () => {
  const t = useT(), pan = mod(t * 3) * W, b = Math.abs(wave(t, 9)) * 7 + wave(t, 7) * 2, e = wave(t, 9) * 7, g = 0.85 + 0.1 * wave(t, 5) + 0.05 * wave(t, 12), clay = (d: string, c: string, k?: any) => <g key={k}><path d={d} fill={c} /><path d={d} fill="url(#cs)" /></g>;
  const wh = (x: number, k: any) => <g key={k} transform={`translate(${x} 874)`}><g transform={`rotate(${f1(t * 360 * 9)})`}><circle r={54} fill="#c8402a" /><circle r={54} fill="url(#sh)" /><circle r={37} fill="#f0b64a" />{ar(4, (i) => <rect key={i} x={-6} y={-36} width={12} height={72} rx={6} fill="#a8571f" transform={`rotate(${i * 45})`} />)}<circle r={13} fill="#c8402a" /></g></g>;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#22265c'], [1, '#5b4a8c']]} /><Lg id="cs" a={[0.2, 0, 0.75, 1]} s={[[0, '#fff', 0.5], [0.4, '#fff', 0], [0.62, '#5a1a30', 0], [1, '#5a1a30', 0.36]]} /><Rg id="bo" a={[0.45, 0.5, 0.65]} s={[[0, '#fffbe6'], [0.45, '#ffe7b4'], [1, '#f6b98a']]} /></defs><Full f="url(#sk)" /><circle cx={360} cy={220} r={110} fill="#fff3cf" /><Glow x={360} y={220} r={360} c="#fff3cf" o={0.5} />
      {[0, 1].map((c) => <g key={c} transform={`translate(${f1(-mod(t) * W + c * W)} 0)`}>{[[0, 420, 380], [420, 340, 300], [800, 440, 420], [1260, 360, 330], [1640, 300, 390]].map(([x, w, h], i) => <g key={i}><path d={`M${x} 760V${760 - h}H${x + w - 20}V760Z`} fill={['#4a3f78', '#56488a'][i % 2]} /><path d={`M${x - 34} ${770 - h}C${x + 30} ${750 - h} ${x + w * 0.3} ${700 - h} ${x + w * 0.5} ${690 - h}C${x + w * 0.7} ${700 - h} ${x + w - 50} ${750 - h} ${x + w + 14} ${770 - h}L${x + w - 10} ${792 - h}H${x - 10}Z`} fill="#2c2856" />{ar(Math.floor(w / 130), (k) => <g key={k}><rect x={x + 34 + k * 130} y={800 - h + 20} width={74} height={96} rx={6} fill="#ffcf7a" opacity={0.85} /><path d={`M${x + 71 + k * 130} ${820 - h}v96M${x + 34 + k * 130} ${868 - h}h74`} stroke="#2c2856" strokeWidth={6} /></g>)}</g>)}</g>)}
      <path d="M0 740H1920V1080H0Z" fill="#6f6596" />{[0, 1].map((c) => <g key={c} transform={`translate(${f1(-pan + c * W)} 0)`}>{ar(5, (j) => ar(12, (i) => { const r = mulberry32(j * 13 + i)(), y = 760 + j * 66; return clay(`M${i * 160 + (j % 2) * 80 - 70} ${y + 8}c6 -14 130 -14 142 0c10 16 8 38 -2 48c-20 10 -120 10 -138 0c-10 -12 -10 -36 -2 -48Z`, mix('#8d82b6', '#a99cd0', r), j + '-' + i); }))}</g>)}
      <ellipse cx={1180} cy={950} rx={520} ry={62} fill="#ffc06a" opacity={0.36 * g} /><Shade x={1190} y={934} w={330} h={26} /><Glow x={1190} y={650} r={620} c="#ffb45c" o={0.6 * g} />
      {wh(1040, 0)}{wh(1360, 1)}
      <g transform={`translate(0 ${f1(-b)})`}>{clay('M930 818C1060 800 1320 800 1460 818C1474 838 1470 858 1456 866C1320 880 1060 880 938 866C922 856 920 836 930 818Z', '#a8571f')}<path d="M938 842C780 820 600 720 330 640" stroke="#fff0c8" strokeWidth={6} fill="none" strokeDasharray="1 0" />
        {clay('M1450 690C1500 660 1560 690 1552 744C1544 792 1480 794 1446 764Z', '#fff6e0')}
        <path d="M980 800C930 700 980 560 1140 540C1320 520 1480 600 1480 720C1480 790 1440 820 1380 822H1040C1010 822 990 818 980 800Z" fill="url(#bo)" /><path d="M980 800C930 700 980 560 1140 540C1320 520 1480 600 1480 720C1480 790 1440 820 1380 822H1040C1010 822 990 818 980 800Z" fill="url(#cs)" />
        {[1120, 1220, 1320, 1410].map((x, i) => <path key={x} d={`M${x} ${546 + Math.abs(i - 0.6) * 12}C${x + 36} 640 ${x + 34} 740 ${x + 6} 820`} stroke="#e08a4a" strokeWidth={6} fill="none" opacity={0.7} />)}{[[1180, 690], [1284, 650], [1372, 720], [1260, 760]].map(([x, y], i) => <g key={i}>{ar(5, (k) => <circle key={k} cx={f1(x + Math.cos(k * TAU / 5) * 17)} cy={f1(y + Math.sin(k * TAU / 5) * 17)} r={13} fill="#ee5f6c" />)}<circle cx={x} cy={y} r={9} fill="#ffd76a" /></g>)}
        {[[960, 480, -14 + e], [1050, 470, 9 - e * 0.7]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${f1(r)})`}>{clay('M-34 20C-52 -60 -44 -190 0 -210C46 -190 52 -60 36 20Z', '#fff6e0')}<path d="M-14 6C-24 -60 -20 -150 0 -168C22 -150 26 -60 16 6Z" fill="#f7a2a8" /></g>)}
        <path d="M860 590C850 500 930 440 1010 440C1100 440 1160 510 1150 600C1140 680 1080 720 1000 716C920 712 868 670 860 590Z" fill="url(#bo)" /><path d="M860 590C850 500 930 440 1010 440C1100 440 1160 510 1150 600C1140 680 1080 720 1000 716C920 712 868 670 860 590Z" fill="url(#cs)" />
        {[930, 1040].map((x) => <g key={x}><circle cx={x} cy={572} r={22} fill="#c8202e" /><circle cx={x} cy={572} r={11} fill="#3a0a14" /><circle cx={x - 7} cy={564} r={6} fill="#fff" /></g>)}<path d="M968 622C974 612 998 612 1002 622C1000 638 972 638 968 622Z" fill="#ee5f6c" /><path d="M985 636v14M985 650q-16 14 -28 4M985 650q16 14 28 4" stroke="#8a3a2c" strokeWidth={5} fill="none" strokeLinecap="round" />{[894, 1086].map((x) => <ellipse key={x} cx={x} cy={630} rx={26} ry={16} fill="#f7a2a8" opacity={0.8} />)}
        {clay('M910 704C980 740 1060 740 1120 700L1130 726C1060 770 970 770 904 730Z', '#d6303c')}<circle cx={1010} cy={756} r={22} fill="#f0b64a" /><path d="M998 760h24" stroke="#8a4a14" strokeWidth={5} /></g>
      {rng(7, 26, (r, i) => { const k = mod(r() + t); return <circle key={i} cx={f1(r() * W - 120 * k)} cy={f1(900 - k * 700)} r={f1(2 + r() * 4)} fill="#ffe0a0" opacity={f1(0.7 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
