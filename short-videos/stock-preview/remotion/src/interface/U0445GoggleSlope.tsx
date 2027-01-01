// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** gogal ski dengan paparan cerun | cerun bergerak dalam pantulan kanta | salji | makro | render licin | jingga, biru ais | atas */
export const U0445GoggleSlope: React.FC = () => {
  const t = useT();
  const L = 'M-620 -120Q-610 -250 -470 -262Q0 -300 470 -262Q610 -250 620 -120Q630 60 540 150Q450 230 250 210Q140 196 80 110Q40 60 0 60Q-40 60 -80 110Q-140 196 -250 210Q-450 230 -540 150Q-630 60 -620 -120Z';
  const hz = -60, sway = 60 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#cfe7f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#e9f5fc,#b9d9ec,#8fbfdc" /><LG id="sk" c="#ff6a2a,#ff9a3d,#ffd58a" /><LG id="sn" c="#ffcf96,#ff9d5a,#c8502a" /><clipPath id="c"><path d={L} /></clipPath><LG id="fr" c="#f8fbfd,#c3d3de,#7f97a8" /><LG id="st" h c="#1d3a56,#2f6188,#1d3a56" /><LG id="ir" d c="#ff3fa055,#ffd23c11,#3fe0ff66" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 760L300 560L520 720L820 520L1160 740L1500 540L1920 760V1080H0Z" fill="#a9cde2" /><path d="M0 900Q480 800 960 900T1920 880V1080H0Z" fill="#f4fafd" />
        <g transform={`translate(960 ${590 + 5 * wave(t, 2)})`}>
          <path d="M-600 -130L-1000 -170V40L-610 70ZM600 -130L1000 -170V40L610 70Z" fill="url(#st)" />{[-1, 1].map((s) => A(4, (i) => <path key={`${s}${i}`} d={`M${s * 620} ${-90 + i * 40}L${s * 1000} ${-118 + i * 44}`} stroke="#ff7a3d" strokeWidth={9} opacity={i % 2 ? 1 : 0.35} />))}
          <path d={L} fill="#38505f" opacity={0.35} transform="translate(0 34) scale(1.05)" /><path d={L} fill="url(#fr)" stroke="url(#fr)" strokeWidth={76} strokeLinejoin="round" /><path d={L} fill="none" stroke="#2b3d4a" strokeWidth={22} />
          <g clipPath="url(#c)"><rect x={-700} y={-320} width={1400} height={600} fill="url(#sk)" /><circle cx={260 + sway * 0.3} cy={-170} r={46} fill="#fff6dc" /><g transform={`translate(${sway * 0.5} 0)`}><path d="M-760 -40L-520 -190L-400 -110L-210 -230L-20 -90L160 -200L330 -100L520 -210L760 -40Z" fill="#b8452a" /><path d="M-210 -230L-270 -180L-220 -170L-190 -190L-150 -180ZM160 -200L110 -160L160 -150L200 -165ZM520 -210L460 -160L520 -155L560 -170Z" fill="#ffe7c7" /></g>
            <g transform={`translate(${sway} 0)`}><path d={`M-900 ${hz}H900V300H-900Z`} fill="url(#sn)" />{A(26, (i) => { const r = mulberry32(i + 4), k = fr(r() + t * 2), z = k * k, s = (i % 2 ? 1 : -1) * (0.5 + r() * 1.6), x = s * (90 + 800 * z), y = hz + 4 + 330 * z, h = 16 + 260 * z; return {y, e: <path key={i} d={`M${x} ${y - h}L${x + h * 0.28} ${y - h * 0.5}H${x + h * 0.16}L${x + h * 0.36} ${y}H${x - h * 0.36}L${x - h * 0.16} ${y - h * 0.5}H${x - h * 0.28}Z`} fill={col('#a5401f', '#5c1f14', z)} opacity={Math.min(1, k * 6)} />}; }).sort((a, b) => a.y - b.y).map((q) => q.e)}
              {A(14, (i) => { const k = fr(i / 14 + t * 4), z = k * k, x = 40 * Math.sin(i * 2.4) * (1 + 6 * z); return <path key={i} d={`M${x} ${hz + 4 + 330 * z}l${-4 - x * 0.05} ${4 + 34 * z}`} stroke="#fff" strokeWidth={1 + 7 * z} opacity={0.5 * Math.min(1, k * 5)} />; })}</g>
            <path d={L} fill="url(#ir)" /><path d="M-560 -250L-250 -290L-420 230L-600 200Z" fill="#fff" opacity={0.13} /><path d="M-180 -290H-110L-290 230H-350Z" fill="#fff" opacity={0.1} />
            <g stroke="#d8fbff" fill="none" strokeWidth={6}><path d="M380 30A78 78 0 1 1 490 30" opacity={0.35} /><path d="M380 30A78 78 0 1 1 490 30" pathLength={100} strokeDasharray={`${55 + 35 * wave(t, 1)} 200`} /></g><path d="M435 -56L452 0L435 -10L418 0Z" fill="#d8fbff" transform={`rotate(${36 * wave(t, 1, 0.25)} 435 -24)`} />{A(5, (i) => <rect key={i} x={396 + i * 17} y={66 - i * 4} width={10} height={12 + i * 4} fill="#d8fbff" opacity={0.6 + 0.4 * wave(t, 2, -i / 5)} />)}</g>
          <path d="M-560 -190Q-540 -232 -440 -238Q-200 -262 40 -264" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} /></g>
        {A(34, (i) => { const r = mulberry32(i + 70), u = fr(r() + t * (1 + (i % 2))); return <circle key={i} cx={r() * W + 60 * Math.sin(TAU * (u + r()))} cy={-20 + u * 1120} r={4 + r() * 9} fill="#fff" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
