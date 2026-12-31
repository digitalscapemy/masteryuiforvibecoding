import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Van perisai membawa tunai di lebuh raya kota: syiling tercicir dari pintu belakang yang terbuka sedikit. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const HW = 1920;
const city = (seed: number, n: number, h0: number, h1: number) => many(seed, n, (r, i) => ({x: i * HW / n, w: HW / n * (0.72 + r() * 0.28), h: h0 + r() * (h1 - h0), k: r(), s: Math.floor(r() * 3)}));
const C1 = city(2, 17, 220, 520), C2 = city(6, 12, 120, 330);
const LV: React.FC<{b: typeof C1; y: number; c: string; w: string; dx: number}> = ({b, y, c, w, dx}) => <g transform={`translate(${-dx} 0)`}>{[0, HW].map((o) => <g key={o} transform={`translate(${o} 0)`}>{b.map((q, i) => <g key={i}><path d={q.s === 0 ? `M${q.x} ${y}V${y - q.h}H${q.x + q.w}V${y}Z` : q.s === 1 ? `M${q.x} ${y}V${y - q.h}L${q.x + q.w} ${y - q.h - 44}V${y}Z` : `M${q.x} ${y}V${y - q.h}H${q.x + q.w * 0.3}V${y - q.h - 36}H${q.x + q.w * 0.7}V${y - q.h}H${q.x + q.w}V${y}Z`} fill={c} />{seq(Math.floor(q.h / 46)).map((k) => <path key={k} d={`M${q.x + 14} ${y - 26 - k * 42}H${q.x + q.w - 14}`} stroke={w} strokeWidth={14} strokeDasharray="13 12" opacity={(k * 7 + i * 3) % 5 ? 0.5 : 0.12} />)}</g>)}</g>)}</g>;
const CN = many(4, 20, (r, i) => ({p: i / 20, vy: 90 + r() * 190, z: r(), s: 0.75 + r() * 0.6, k: r() > 0.5 ? 1 : -1}));

export const W212ArmoredLeak: React.FC = () => {
  const t = useT();
  const b = Math.abs(wave(t, 5)) * -7 + wave(t, 3) * 2, rot = t * 360 * 6, door = 15 + wave(t, 5) * 5;
  const wheel = (x: number) => <g transform={`translate(${x} 846)`}><circle r={78} fill="#241a3c" /><circle r={60} fill="#3a2d5c" /><circle r={42} fill="#f3e6d0" /><g transform={`rotate(${rot})`}>{seq(6).map((i) => <rect key={i} x={-6} y={-38} width={12} height={24} rx={5} fill="#7a5fa8" transform={`rotate(${i * 60})`} />)}</g><circle r={13} fill="#7a5fa8" /></g>;
  return (
    <AbsoluteFill style={{background: '#ffcf5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#ffb83d', '#ffe08a')}{L('bd', 1, '#8a6fd0', '#5a3f9e')}{L('gl', 2, '#d4f3ff', '#7cc4e6')}{L('rd', 1, '#4a3a70', '#2f2450')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1460} cy={270} r={170} fill="#fff3c4" opacity={0.8} />
        <LV b={C1} y={780} c="#f29a3a" w="#ffd98a" dx={t * HW} /><LV b={C2} y={790} c="#d9743a" w="#ffc27a" dx={fr(t * 2) * HW} />
        <rect y={786} width={W} height={300} fill="url(#rd)" /><rect y={770} width={W} height={24} fill="#f3e6d0" /><g transform={`translate(${-fr(t * 24) * 160} 0)`}>{seq(14).map((i) => <rect key={i} x={i * 160} y={742} width={18} height={40} fill="#b85a3a" />)}</g><rect y={734} width={W} height={12} fill="#f3e6d0" />
        <g transform={`translate(${-fr(t * 12) * 320} 0)`}>{seq(8).map((i) => <path key={i} d={`M${i * 320} 1000h170l-20 18h-170z`} fill="#ffe08a" />)}</g>
        <ellipse cx={1060} cy={926} rx={500} ry={22} fill="#1c1436" opacity={0.6} />
        {wheel(800)}{wheel(1330)}
        <g transform={`translate(0 ${b})`}>
          <path d="M612 830V420Q612 392 640 392H1210V830Z" fill="url(#bd)" /><path d="M1210 480H1396Q1420 480 1434 506L1482 634Q1532 644 1536 690V830H1210Z" fill="#6d52b4" /><path d="M1250 510H1382L1424 632H1250Z" fill="url(#gl)" /><path d="M1290 510L1258 600V632L1330 510Z" fill="#fff" opacity={0.5} />
          <rect x={612} y={392} width={598} height={26} rx={12} fill="#a78fe6" /><rect x={600} y={796} width={950} height={44} rx={12} fill="#3a2d5c" />
          <rect x={660} y={600} width={510} height={52} fill="#ffcf5c" /><rect x={660} y={640} width={510} height={12} fill="#e0a030" /><circle cx={915} cy={560} r={78} fill="#5a3f9e" stroke="#ffcf5c" strokeWidth={12} /><circle cx={915} cy={560} r={48} fill="#ffcf5c" /><circle cx={915} cy={560} r={34} fill="none" stroke="#e0a030" strokeWidth={8} />
          {[690, 1070].map((x) => <g key={x}><rect x={x} y={456} width={74} height={50} rx={8} fill="#2f2450" /><path d={`M${x + 18} 456v50M${x + 37} 456v50M${x + 55} 456v50`} stroke="#a78fe6" strokeWidth={6} /></g>)}
          {seq(12).map((i) => <circle key={i} cx={640 + i * 50} cy={736} r={6} fill="#a78fe6" />)}
          <path d="M1268 650V780M1300 690h34" stroke="#3a2d5c" strokeWidth={7} strokeLinecap="round" /><ellipse cx={1518} cy={706} rx={16} ry={24} fill="#fff3c4" /><path d="M1530 690L1900 640V800L1530 724Z" fill="#fff3c4" opacity={0.28} />
          <path d="M790 392q20 -40 60 -40h40v40Z" fill="#ff6a50" opacity={0.7 + 0.3 * wave(t, 8)} />
          <path d="M612 470h26v320h-26Z" fill="#1c1436" /><path d="M618 780q26 -120 0 -240v240Z" fill="#ffcf5c" />
          <path d={`M614 456L${614 - door * 5.4} ${470 + door * 0.4}V${800 - door * 0.4}L614 806Z`} fill="#7a5fc4" stroke="#3a2d5c" strokeWidth={6} /><path d={`M${614 - door * 2} 610V680`} stroke="#ffcf5c" strokeWidth={9} strokeLinecap="round" />
        </g>
        {CN.map((c, i) => { const u = fr(c.p + t * 3), n = 3, h = Math.abs(Math.sin(Math.PI * (u * n + 0.28))) * c.vy * (1 - u * 0.75), x = 590 - u * 720, y = 930 + c.z * 90 - h - (1 - ss(0, 0.12, u)) * 190, w = Math.cos(TAU * (u * 4 + c.p)); return <g key={i} transform={`translate(${x} ${y}) scale(${c.s * ss(0, 0.05, u)}) rotate(${-u * 700})`}><ellipse rx={Math.max(6, 25 * Math.abs(w))} ry={25} fill="#e0952a" /><ellipse cx={-3} rx={Math.max(4, 23 * Math.abs(w))} ry={23} fill="#ffd95a" /><ellipse cx={-3} rx={Math.max(2, 14 * Math.abs(w))} ry={14} fill="none" stroke="#e0952a" strokeWidth={4} /></g>; })}
        {seq(7).map((i) => { const u = fr(i / 7 + t * 4); return <path key={i} d={`M${1900 - u * 2300} ${440 + ((i * 97) % 260)}h${120 + (i % 3) * 70}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.35} />; })}
      </svg>
    </AbsoluteFill>
  );
};
