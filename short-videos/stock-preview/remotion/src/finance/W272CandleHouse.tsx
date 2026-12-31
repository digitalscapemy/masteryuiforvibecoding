import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lilin berbentuk rumah meleleh di meja gelap: api di cerobong menari, titisan lilin mengalir dan lopak lilin melebar. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const DP = many(5, 13, (r, i) => ({x: -190 + i * 32 + r() * 14, p: r(), l: 60 + r() * 210, w: 9 + r() * 9, k: 1}));
const SM = seq(5);

export const W272CandleHouse: React.FC = () => {
  const t = useT();
  const mt = 0.5 - 0.5 * Math.cos(TAU * t), f1 = wave(t, 9) * 7 + wave(t, 14, 0.2) * 4, f2 = wave(t, 7, 0.4) * 10 + wave(t, 12) * 5, gl = 0.86 + 0.08 * wave(t, 8) + 0.05 * wave(t, 13), sq = 1 - mt * 0.13, CX = 620, B = 890;
  const top = B - 520 * sq;
  return (
    <AbsoluteFill style={{background: '#140d0b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('bg', '#5a3018', '#2c1810 .45', '#120b0a')}{L('tb', 1, '#4a2c1a', '#1c100a')}{L('wx', 1, '#ffdf9a', '#ffc87a .3', '#f3b070 .7', '#d98f58')}{L('rf', 1, '#ffc46a', '#f59a50 .5', '#e07a40')}{G('in', '#fff0b0 0 .95', '#ffcf70 .4 .55', '#ffb050 1 0')}{G('gl', '#ffb84a 0 .7', '#ff9a3a .4 .22', '#ff8a2a 1 0')}{L('fl', 1, '#ffffff 0 0', '#ffe38a .25', '#ffb02e .7', '#ff7a1c')}{L('fc', 1, '#fffbe6', '#fff0b0 .7', '#8fb4ff')}{L('pd', 1, '#ffd08a', '#d98f58')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={CX + 60} cy={top - 120} r={760} fill="url(#gl)" opacity={gl * 0.75} />
        <rect y={850} width={W} height={240} fill="url(#tb)" />{seq(8).map((i) => <path key={i} d={`M-20 ${876 + i * 27}Q${360 + i * 130} ${866 + i * 28} 1940 ${880 + i * 26}`} stroke="#0c0605" strokeWidth={3} fill="none" opacity={0.45} />)}<ellipse cx={CX} cy={920} rx={620} ry={84} fill="url(#gl)" opacity={gl * 0.8} />
        <path d={(() => { const n = 22, p = seq(n).map((i) => { const a = i / n * TAU, k = 1 + 0.13 * Math.sin(i * 2.3) + 0.05 * wave(t, 1, i * 0.13), R = 300 + mt * 70; return [CX + Math.cos(a) * R * k, 898 + Math.sin(a) * (44 + mt * 9) * k]; }); let s = ''; p.forEach((q, i) => { const w = p[(i + 1) % n], m = [(q[0] + w[0]) / 2, (q[1] + w[1]) / 2]; s += i ? `Q${q[0]} ${q[1]} ${m[0]} ${m[1]}` : `M${m[0]} ${m[1]}`; }); return s + `Q${p[0][0]} ${p[0][1]} ${(p[0][0] + p[1][0]) / 2} ${(p[0][1] + p[1][1]) / 2}Z`; })()} fill="url(#pd)" stroke="#ffe3b0" strokeWidth={5} />
        <g transform={`translate(${CX} ${B}) scale(${1 + mt * 0.04} ${sq})`}>
          <path d="M96 -430V-560Q98 -574 114 -574H150Q166 -574 168 -560V-380Z" fill="url(#wx)" />
          <path d="M-214 6Q-226 -120 -214 -300Q-120 -322 0 -316Q130 -322 214 -300Q226 -130 216 6Q100 26 0 20Q-120 26 -214 6Z" fill="url(#wx)" /><ellipse cx={0} cy={-170} rx={250} ry={200} fill="url(#in)" opacity={0.75 * gl} />
          <path d={`M-268 -290Q-284 -304 -262 -318Q-150 -400 -22 -502Q0 -518 24 -502Q160 -400 262 -318Q284 -302 268 -288Q240 -270 214 -282Q190 -250 160 -280Q120 -256 96 -282Q60 -240 24 -280Q-10 -262 -40 -282Q-80 -246 -110 -282Q-150 -262 -176 -282Q-214 -256 -230 -284Q-250 -278 -268 -290Z`} fill="url(#rf)" /><path d="M-200 -350Q-90 -430 -14 -488" stroke="#fff0c8" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} />{[0, 1, 2].map((i) => <path key={i} d={`M${-190 + i * 58} ${-326 - i * 46}q30 18 58 0t58 0t58 0${i < 2 ? 't58 0' : ''}${i < 1 ? 't58 0t58 0' : ''}`} stroke="#c9622e" strokeWidth={6} fill="none" opacity={0.5} />)}
          {[-150, 66].map((x) => <g key={x}><rect x={x} y={-230} width={86} height={86} rx={13} fill="#7a3a18" /><rect x={x + 7} y={-223} width={72} height={72} rx={9} fill="#fff0b0" opacity={0.75 + 0.2 * gl} /><path d={`M${x + 43} -226v78M${x + 6} -187h74`} stroke="#c9763a" strokeWidth={9} /></g>)}<path d="M-42 14V-112Q-42 -152 0 -152Q42 -152 42 -112V14Q0 20 -42 14Z" fill="#b8602c" /><path d="M-30 12V-108Q-30 -138 0 -138" stroke="#e8935a" strokeWidth={6} fill="none" /><circle cx={24} cy={-60} r={7} fill="#fff0b0" />
          {DP.map((d, i) => { const u = fr(d.p + t), l = d.l * ss(0, 0.8, u) * (1 - ss(0.88, 1, u)), y0 = -286; return Math.abs(d.x) < 212 ? <g key={i} opacity={0.95}><path d={`M${d.x - d.w} ${y0}Q${d.x - d.w * 0.6} ${y0 + l * 0.5} ${d.x - d.w * 0.8} ${y0 + l}A${d.w * 0.9} ${d.w} 0 0 0 ${d.x + d.w * 0.8} ${y0 + l}Q${d.x + d.w * 0.6} ${y0 + l * 0.5} ${d.x + d.w} ${y0}Z`} fill="#ffcf86" /><path d={`M${d.x - d.w * 0.3} ${y0 + 6}V${y0 + l}`} stroke="#fff3d6" strokeWidth={4} strokeLinecap="round" opacity={0.7} /></g> : null; })}
          <path d="M86 -556Q84 -584 104 -584H160Q180 -584 178 -554Q176 -520 166 -526Q160 -500 148 -530Q138 -512 128 -534Q116 -494 104 -530Q90 -526 86 -556Z" fill="#ffd894" /><ellipse cx={132} cy={-578} rx={38} ry={9} fill="#fff3c8" />
        </g>
        {(() => { const x = CX + 132 * (1 + mt * 0.04), y = B - 578 * sq; return <g><path d={`M${x} ${y + 6}q3 -16 -2 -30`} stroke="#2a1208" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={x} cy={y - 80} r={250} fill="url(#gl)" opacity={gl} /><path d={`M${x + f2} ${y - 200 + f1}Q${x + 50 + f1 * 0.4} ${y - 92} ${x + 34} ${y - 40}Q${x + 20} ${y - 8} ${x} ${y - 8}Q${x - 20} ${y - 8} ${x - 34} ${y - 40}Q${x - 50 + f1 * 0.4} ${y - 92} ${x + f2} ${y - 200 + f1}Z`} fill="url(#fl)" /><path d={`M${x + f2 * 0.5} ${y - 126 + f1 * 0.6}Q${x + 24} ${y - 62} ${x + 17} ${y - 34}Q${x + 10} ${y - 14} ${x} ${y - 14}Q${x - 10} ${y - 14} ${x - 17} ${y - 34}Q${x - 24} ${y - 62} ${x + f2 * 0.5} ${y - 126 + f1 * 0.6}Z`} fill="url(#fc)" />{SM.map((i) => { const u = fr(t * 2 + i / 5); return <circle key={i} cx={x + wave(t, 2, i * 0.2 + u) * 14 * u + u * 30} cy={y - 210 - u * 170} r={5 + u * 18} fill="#cbb4a4" opacity={(1 - u) * 0.12} />; })}</g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
