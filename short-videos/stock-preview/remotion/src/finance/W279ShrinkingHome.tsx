import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Pita ukur ditarik masuk sambil rumah mengecut dalam garis asalnya, kemudian mengembang semula di meja arkitek. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const SH: React.FC = () => <g><ellipse cy={4} rx={330} ry={20} fill="#1a2028" opacity={0.18} /><rect x={-260} y={-300} width={520} height={300} fill="#fff" /><rect x={120} y={-300} width={140} height={300} fill="#dfe5ea" /><path d="M-310 -290L0 -520L310 -290Z" fill="#2c3642" /><path d="M0 -520L310 -290H120Z" fill="#1c242e" /><rect x={-190} y={-500} width={62} height={130} fill="#8a96a3" /><rect x={-200} y={-512} width={82} height={20} fill="#2c3642" />{[[-200, -220], [150, -220]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={i ? 80 : 110} height={90} fill="#ffc72c" /><path d={`M${x + (i ? 40 : 55)} ${y}v90M${x} ${y + 45}h${i ? 80 : 110}`} stroke="#2c3642" strokeWidth={8} /><rect x={x} y={y} width={i ? 80 : 110} height={90} fill="none" stroke="#2c3642" strokeWidth={9} /></g>)}<path d="M-46 0V-190H50V0Z" fill="#ffc72c" stroke="#2c3642" strokeWidth={9} /><circle cx={32} cy={-92} r={8} fill="#2c3642" /><path d="M-260 0H260" stroke="#2c3642" strokeWidth={9} /></g>;

export const W279ShrinkingHome: React.FC = () => {
  const t = useT();
  const s = ss(0.1, 0.46, t) - ss(0.62, 0.9, t), k = 1 - s * 0.56 + (t > 0.44 && t < 0.56 ? wave(t, 14) * 0.012 * (1 - ss(0.46, 0.56, t)) : 0), X = 360, L0 = 1130, len = L0 * k, bx = X + len, HX = X + 130 * 0 + len / 2;
  return (
    <AbsoluteFill style={{background: '#e9edf0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#f7f9fa', '#d9dfe4')}{L('yl', 1, '#ffe07a', '#ffc72c .35', '#e0a010')}{L('bd', 1, '#3a4654', '#1c242e')}<pattern id="gd" width={60} height={60} patternUnits="userSpaceOnUse"><path d="M60 0H0V60" stroke="#c2cbd3" strokeWidth={2} fill="none" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={760} fill="url(#gd)" opacity={0.75} /><path d="M0 760H1920V1080H0Z" fill="#c2cbd3" /><path d="M0 760H1920V772H0Z" fill="#fff" />
        <g fill="none" stroke="#8a96a3" strokeWidth={5} strokeDasharray="18 13"><path d={`M${X + L0 / 2 - 494} 760V190M${X + L0 / 2 + 494} 760V190M${X + L0 / 2 - 494} 190H${X + L0 / 2 + 494}`} opacity={0} /><g transform={`translate(${X + L0 / 2} 758) scale(1.42 1.22)`}><path d="M-260 0V-292L-310 -290L0 -520L310 -290L260 -292V0Z" /></g></g>
        <g opacity={Math.min(1, s * 3)}>{[-1, 1].map((q) => [0, 1].map((i) => { const u = fr(t * 4 + i / 2), x = X + L0 / 2 + q * (L0 * k * 0.44 + 60 + (1 - u) * 70); return <path key={`${q}${i}`} transform={`translate(${s > 0.99 || t < 0.5 ? x + 0 : x} 520) scale(${-q} 1)`} d="M-18 -30L14 0L-18 30" stroke="#ff5a3c" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(u * Math.PI) * (t < 0.56 ? 1 : 0)} />; }))}</g>
        <g transform={`translate(${X + L0 / 2} 758) scale(${1.42 * k} ${1.22 * k})`}><SH /></g>
        <ellipse cx={X + len / 2} cy={916} rx={len / 2 + 60} ry={15} fill="#1a2028" opacity={0.2} />
        <g><rect x={X} y={846} width={len} height={56} fill="url(#yl)" />{seq(57).map((i) => { const x = X + 10 + i * 20; return x < bx - 6 ? <path key={i} d={`M${x} 846v${i % 5 ? 18 : 34}`} stroke="#1c242e" strokeWidth={i % 5 ? 3.4 : 6} /> : null; })}{seq(12).map((i) => { const x = X + 60 + i * 100; return x < bx - 30 ? <circle key={i} cx={x + 50 - 40} cy={888} r={5} fill={i % 3 === 2 ? '#ff5a3c' : '#1c242e'} /> : null; })}<rect x={X - 16} y={838} width={22} height={84} rx={4} fill="#8a96a3" /><rect x={X - 16} y={838} width={8} height={84} rx={4} fill="#dfe5ea" /></g>
        <g transform={`translate(${bx} 0)`}><path d="M-10 740Q-10 716 20 716H170Q236 716 236 790V880Q236 916 200 916H20Q-10 916 -10 890Z" fill="url(#bd)" /><path d="M-10 740Q-10 716 20 716H170Q200 716 218 738H-10Z" fill="#5a6876" /><circle cx={112} cy={816} r={76} fill="#ffc72c" /><circle cx={112} cy={816} r={62} fill="#1c242e" /><g transform={`rotate(${k * 1500} 112 816)`}>{seq(6).map((i) => <path key={i} transform={`rotate(${i * 60} 112 816)`} d="M105 762H119L115 800H109Z" fill="#ffc72c" />)}</g><circle cx={112} cy={816} r={17} fill="#ffc72c" /><rect x={-22} y={836} width={22} height={72} rx={5} fill="#5a6876" /><rect x={30} y={698} width={62} height={24} rx={8} fill="#ff5a3c" /></g>
        <g transform="translate(150 1000) rotate(-7)"><path d="M0 0H250L290 14L250 28H0Z" fill="#ff5a3c" /><path d="M250 0L290 14L250 28Z" fill="#f3d9b8" /><path d="M278 10L290 14L278 18Z" fill="#1c242e" /><path d="M0 9H250" stroke="#fff" strokeWidth={5} opacity={0.4} /></g><g transform="translate(1560 990)"><path d="M0 40L190 -60V40Z" fill="none" stroke="#5aa0c4" strokeWidth={20} strokeLinejoin="round" opacity={0.75} /></g>
      </svg>
    </AbsoluteFill>
  );
};
