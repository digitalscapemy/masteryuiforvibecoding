import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumah terbiar ditelan rumput yang meninggi; mesin rumput berkarat, bunga liar dan rama-rama terbang. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const GRS = (seed: number, n: number, y: number, h0: number, h1: number, c: string[]) => many(seed, n, (r, i) => ({x: i / n * 1980 - 30 + r() * 14, y: y + r() * 24, h: h0 + r() * (h1 - h0), w: 7 + r() * 9, l: (r() - 0.5) * 50, p: r(), c: c[Math.floor(r() * c.length)]}));
const G1 = GRS(3, 130, 830, 60, 130, ['#6fb04a', '#83c257', '#5b9a3e']), G2 = GRS(5, 150, 940, 130, 290, ['#4f9a3c', '#66b04a', '#3f8433', '#8acb58']), G3 = GRS(8, 110, 1100, 200, 420, ['#2f7030', '#3f8a38', '#245a28', '#5aa545']);
const FL = many(11, 24, (r) => ({x: r() * W, h: 230 + r() * 260, p: r(), c: ['#ffd23c', '#fff', '#ff8fb0', '#c08aff'][Math.floor(r() * 4)], s: 0.7 + r() * 0.6}));
const BT = many(4, 6, (r) => ({x: 200 + r() * 1500, y: 420 + r() * 330, p: r(), c: ['#ff9a3c', '#fff3b0', '#8fd0ff'][Math.floor(r() * 3)], k: 1 + Math.floor(r() * 2)}));

export const W263OvergrownLawn: React.FC = () => {
  const t = useT();
  const gw = 0.5 - 0.5 * Math.cos(TAU * t);
  const Gr = ({g, k, a}: {g: typeof G1; k: number; a: number}) => <g>{g.map((q, i) => { const h = q.h * (1 + gw * k), b = q.l + wave(t, 2, -q.x / 1700 + q.p * 0.12) * a; return <path key={i} d={`M${q.x - q.w} ${q.y}Q${q.x - q.w * 0.4 + b * 0.2} ${q.y - h * 0.55} ${q.x + b} ${q.y - h}Q${q.x + q.w * 0.7 + b * 0.3} ${q.y - h * 0.5} ${q.x + q.w} ${q.y}Z`} fill={q.c} />; })}</g>;
  return (
    <AbsoluteFill style={{background: '#9fdcf2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#6fc3ea', '#d3f1f5 .8', '#eef9e6')}{L('wl', 1, '#f7ead0', '#d9c39a')}{G('sn', '#fffbe0', '#fff0a8 .35 .8', '#fff0a8 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={300} cy={220} r={230} fill="url(#sn)" />{[[0.12, 190, 1.2], [0.5, 110, 0.9], [0.8, 260, 0.8]].map(([p, y, s], i) => <path key={i} transform={`translate(${-250 + fr(p + t) * 2420} ${y}) scale(${s})`} d="M-120 30C-160 30-156-20-110-18C-96-66-20-70 0-34C36-58 96-36 88-4C130-6 130 30 92 30Z" fill="#fff" opacity={0.9} />)}
        <path d="M0 700Q400 620 900 680T1920 640V900H0Z" fill="#a9d98a" /><path d="M0 760H1920V1080H0Z" fill="#6fb04a" />
        <g transform="translate(1180 830)"><path d="M-330 0V-300H330V0Z" fill="url(#wl)" />{seq(8).map((i) => <path key={i} d={`M-330 ${-266 + i * 36}H330`} stroke="#c2aa7c" strokeWidth={4} opacity={0.6} />)}<path d="M-390 -290L-60 -500H60L390 -290Z" fill="#7a5a6a" /><path d="M-390 -290L-60 -500H60L390 -290H330L40 -470H-40L-330 -290Z" fill="#94707f" /><path d="M150 -440h70l-20 40l24 30l-60 -8z" fill="#3a2a36" /><rect x={-230} y={-510} width={60} height={120} fill="#a5563a" />
          {[[-250, -240, 0], [150, -240, 1]].map(([x, y, k]) => <g key={x}><rect x={x} y={y} width={110} height={120} fill="#3a4a5a" stroke="#fff" strokeWidth={11} />{k ? <path d={`M${x - 6} ${y + 20}l122 60M${x - 6} ${y + 96}l122 -70`} stroke="#b98a5c" strokeWidth={22} /> : <path d={`M${x + 55} ${y}v120M${x} ${y + 60}h110M${x + 60} ${y + 8}l30 30l-14 14`} stroke="#fff" strokeWidth={7} fill="none" />}<g transform={`rotate(${k ? 0 : 12 + wave(t, 2) * 5} ${x - 14} ${y})`}><rect x={x - 46} y={y - 6} width={32} height={132} fill="#4f8a8a" /></g><rect x={x + 124} y={y - 6} width={32} height={132} fill="#4f8a8a" /></g>)}
          <path d="M-60 0V-190H60V0Z" fill="#8a4a3a" stroke="#fff" strokeWidth={10} /><circle cx={36} cy={-90} r={7} fill="#ffd23c" /><path d="M-110 0V-210H110V0M-130 -216H130" stroke="#fff" strokeWidth={13} fill="none" /><path d="M-110 -210L0 -262L110 -210Z" fill="#94707f" />
          <path d={`M330 0Q${300} -120 ${322} -240T${290} ${-330 - gw * 60}`} stroke="#4f9a3c" strokeWidth={13} fill="none" />{seq(12).map((i) => <g key={i} transform={`translate(${316 + Math.sin(i * 1.7) * 26} ${-24 - i * 28}) rotate(${i * 70 + wave(t, 2, i * 0.1) * 12}) scale(${i > 9 ? gw : 1})`}><path d="M0 0Q26 -26 44 0Q26 22 0 0Z" fill={i % 2 ? '#66b04a' : '#3f8433'} /></g>)}</g>
        <Gr g={G1} k={0.5} a={9} />
        <g transform="translate(470 930) rotate(-5)"><path d="M-30 -40L-230 -230h-60" stroke="#8a4a30" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M-120 -30Q-110 -96 -40 -100H110Q160 -96 164 -30Z" fill="#c2563a" /><path d="M-120 -30Q-110 -96 -40 -100H20Q-60 -80 -80 -30Z" fill="#e0785a" /><path d="M20 -60l40 -12l24 22l-44 10zM110 -80l26 14l-20 12z" fill="#7a3420" /><rect x={-20} y={-142} width={100} height={48} rx={8} fill="#4a4a55" /><rect x={-4} y={-156} width={40} height={18} fill="#6b6b78" />{[-90, 130].map((x) => <g key={x}><circle cx={x} cy={-14} r={40} fill="#33333c" /><circle cx={x} cy={-14} r={19} fill="#8a5a3a" /></g>)}</g>
        <Gr g={G2} k={0.55} a={18} />
        {FL.map((f, i) => { const h = f.h * (0.85 + gw * 0.35), b = wave(t, 2, -f.x / 1700 + f.p * 0.12) * 20, bl = 0.5 + gw * 0.5; return <g key={i}><path d={`M${f.x} 1090Q${f.x} ${1090 - h * 0.5} ${f.x + b} ${1090 - h}`} stroke="#3f8433" strokeWidth={6} fill="none" /><g transform={`translate(${f.x + b} ${1090 - h}) rotate(${b}) scale(${f.s * bl})`}>{seq(6).map((q) => <ellipse key={q} cy={-19} rx={10} ry={19} transform={`rotate(${q * 60})`} fill={f.c} />)}<circle r={11} fill={f.c === '#ffd23c' ? '#c9762a' : '#ffd23c'} /></g></g>; })}
        <Gr g={G3} k={0.35} a={26} />
        {BT.map((b, i) => { const x = b.x + Math.sin(TAU * (t * b.k + b.p)) * 160, y = b.y + Math.sin(TAU * (t * 2 + b.p)) * 60, f = Math.abs(wave(t, 14, b.p)); return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.cos(TAU * (t * b.k + b.p)) * 24})`}>{[-1, 1].map((s) => <g key={s} transform={`scale(${s * (0.25 + f * 0.75)} 1)`}><path d="M0 0C10 -40 50 -44 46 -14C44 2 20 6 0 0C22 4 38 20 24 32C12 38 2 20 0 0Z" fill={b.c} stroke="#5a3a2a" strokeWidth={3} /></g>)}<path d="M0 -14V20" stroke="#3a2a20" strokeWidth={5} strokeLinecap="round" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
