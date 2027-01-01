import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Tanah liat: ayam Serama dada tegak di pentas mini yang berputar, sayap bergetar bangga. */
const Cl: React.FC<{d: string; c: string; o?: number}> = ({d, c, o = 10}) => <g><path d={d} fill="#5a2208" opacity={0.2} transform={`translate(${o} ${o * 1.4})`} /><path d={d} fill={c} /><path d={d} fill="url(#hl)" /></g>;
export const G0055SeramaPose: React.FC = () => {
  const t = useT(), fl = gate(t * 2, 0.5, 0.58, 0.72, 0.84), vib = wave(t, 30) * 9 * fl, st = wave(t, 4) * 0.5 + 0.5, lean = -fl * 7 + wave(t, 2) * 2, bl = Math.max(0, 1 - Math.abs(((t * 3) % 1) - 0.2) / 0.03);
  return (
    <AbsoluteFill style={{background: '#ffc64a'}}><Svg>
      <defs>{rg('hl', [[0, '#fff', 0.45], [0.5, '#fff', 0.05], [1, '#3a0c00', 0.24]], 0.36, 0.22, 0.85)}{rg('b', [[0, '#ffe08a'], [1, '#f5a623']], 0.36, 0.4, 0.8)}{rg('s', [[0, '#8a3a00', 0.5], [1, '#8a3a00', 0]])}</defs>
      <rect width={W} height={H} fill="url(#b)" />{Array.from({length: 12}, (_, i) => <path key={i} transform={`translate(700 560) rotate(${i * 30 + t * 30})`} d="M-50 -300L0 -1500L50 -300Z" fill="#fff" opacity={0.16} />)}
      {[-1, 1].map((s) => <g key={s}>{[0, 1, 2].map((i) => <Cl key={i} d={tube([700 + s * (560 - i * 64), -60, 700 + s * (540 - i * 66), 360, 700 + s * (600 - i * 30), 760], [60, 48, 40])} c={i % 2 ? '#c9262e' : '#e0353a'} />)}</g>)}
      <ellipse cx={700} cy={1010} rx={480} ry={60} fill="url(#s)" /><Cl d="M330 900H1070V980A370 62 0 0 1 330 980Z" c="#a5262e" /><ellipse cx={700} cy={900} rx={370} ry={62} fill="#e0353a" /><ellipse cx={700} cy={900} rx={330} ry={52} fill="#ffdf8f" />{Array.from({length: 16}, (_, i) => { const a = (i / 16 + t / 4) * TAU, z = Math.sin(a); return z > -0.15 ? <circle key={i} cx={700 + Math.cos(a) * 366} cy={952 + z * 50} r={17} fill={(i % 4) ? '#ffe7a8' : '#fff'} stroke="#8a1a22" strokeWidth={4} /> : null; })}
      <g transform={`translate(700 890) rotate(${lean}) scale(${1 + fl * 0.03})`}>
        {[[-34, 0], [44, 1]].map(([x, i]) => <g key={x} transform={`translate(0 ${i ? -Math.max(0, st - 0.7) * 30 : 0})`}><Cl o={4} d={tube([x, -150, x + 4, -70, x + 2, -14], [13, 11, 12])} c="#f2a22b" />{[-34, 6, 40].map((d) => <Cl key={d} o={3} d={tube([x, -12, x + d * 0.6, -6, x + d, 2], [12, 11, 6])} c="#f2a22b" />)}</g>)}
        {[0, 1, 2, 3, 4, 5].map((i) => <Cl key={i} o={6} d={tube([-60, -260, -170 + i * 20, -380 - i * 6, -230 + i * 42 + vib * 0.3, -560 - i * 18, -190 + i * 56, -660 - i * 10], [20, 34, 32, 7])} c={['#1f4f4a', '#2b7a6b', '#173a3f', '#2f8f7a', '#1f4f4a', '#37a58a'][i]} />)}
        <Cl d={sm([-110, -230, -70, -330, 10, -400, 60, -520, 130, -560, 200, -490, 216, -380, 190, -260, 110, -170, 0, -140, -80, -170])} c="#f0742b" /><Cl o={0} d={sm([70, -500, 130, -540, 190, -480, 208, -380, 180, -280, 120, -260, 80, -340])} c="#ff9a3d" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${104 + i * 10} ${-430 + i * 66}q24 26 54 4`} stroke="#c94f12" strokeWidth={8} fill="none" strokeLinecap="round" />)}
        <g transform={`rotate(${vib} 0 -330)`}><Cl o={8} d={sm([-40, -330, 40, -340, 70, -280, 40, -170, -10, -90 + fl * 20, -50, -120, -66, -230])} c="#8a2f1a" />{[0, 1, 2].map((i) => <path key={i} d={`M${-36 + i * 26} -210q6 50 ${-2 + i * 4} ${86 - i * 10}`} stroke="#5a1a0c" strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>
        <g transform={`rotate(${wave(t, 4, 0.1) * 4} 110 -540)`}><Cl o={6} d={sm([70, -540, 80, -620, 130, -660, 190, -640, 204, -580, 160, -520, 100, -510])} c="#ff9a3d" />
          <Cl o={4} d={sm([86, -640, 78, -706, 110, -690, 122, -740, 150, -700, 182, -730, 184, -670, 196, -640, 140, -630])} c="#e0262e" /><Cl o={4} d={tube([196, -600, 236, -604, 262, -588], [19, 14, 4])} c="#ffc42b" /><Cl o={4} d={sm([170, -560, 206, -566, 216, -510, 196, -480, 170, -510])} c="#e0262e" /><circle cx={162} cy={-606} r={22} fill="#fff" /><circle cx={168} cy={-604} r={12} fill="#1a0c08" /><circle cx={163} cy={-610} r={4} fill="#fff" />{bl > 0.05 && <ellipse cx={162} cy={-606} rx={23} ry={23 * bl} fill="#ff9a3d" />}<path d="M138 -636q20 -12 42 0" stroke="#a5380c" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
        <g transform={`rotate(${vib * 0.4} 150 -360)`}><Cl o={3} d={sm([120, -340, 150, -366, 180, -340, 150, -310])} c="#ffe07a" /><path d="M140 -316L124 -250L146 -268L162 -248L160 -316Z" fill="#2f6fd0" /><circle cx={150} cy={-340} r={13} fill="#fff4c9" /></g>
      </g>
    </Svg></AbsoluteFill>
  );
};
