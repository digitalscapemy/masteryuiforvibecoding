import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Jam kayu alpine: pintu terbuka, lembu Simmental keluar di atas roda gear, bandul berayun. */
const gear = (n: number, r: number, d: number) => { let s = ''; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, q = TAU / n; [[a, r], [a + q * 0.18, r + d], [a + q * 0.42, r + d], [a + q * 0.6, r]].forEach(([b, R0], j) => { s += `${i || j ? 'L' : 'M'}${Math.cos(b) * R0} ${Math.sin(b) * R0}`; }); } return s + 'Z'; };
const GRAIN = R(4, 70, (r) => [r() * W, r() * H, 200 + r() * 500, r()]);
const SH = R(8, 7, (_, i) => i);
export const G0006SimmentalClock: React.FC = () => {
  const t = useT(), o = gate(t, 0.06, 0.16, 0.8, 0.92), out = gate(t, 0.14, 0.34, 0.64, 0.82), nod = out * wave(t, 6) * 5, pend = wave(t, 5) * 13, bell = out * wave(t, 10) * 14;
  const door = (s: number) => { const c = Math.cos(o * 1.9), x0 = s * 168, x1 = x0 - s * 168 * c, k = s * 0 + Math.sin(o * 1.9) * 26; return <g key={s}><path d={`M${x0} -170L${x1} ${-170 - k * 0.4}V${170 + k}L${x0} 170Z`} fill={o > 0.8 ? '#8d3a22' : '#a84a2b'} stroke="#4d1f12" strokeWidth={5} /><path d={`M${x0 - s * 22 * c} -140L${x1 + s * 22 * c} ${-140 - k * 0.3}V${-20 + k * 0.3}L${x0 - s * 22 * c} -20Z`} fill="#c96a3e" /><path transform={`translate(${(x0 + x1) / 2} 70) scale(${Math.abs(c)} 1)`} d="M0 34C-60 -8 -36 -48 0 -20C36 -48 60 -8 0 34Z" fill="#f5ddb0" /></g>; };
  return (
    <AbsoluteFill style={{background: '#2f5d50'}}><Svg>
      <defs>{lg('wl', [[0, '#3c7263'], [1, '#234a40']])}{lg('rf', [[0, '#7b4528'], [1, '#4f2916']])}{lg('br', [[0, '#ffe9a8'], [0.5, '#d9a441'], [1, '#8a5a1a']])}{rg('sh', [[0, '#000', 0.5], [1, '#000', 0]])}{rg('in', [[0, '#4a2a1a'], [1, '#1b0e08']])}</defs>
      <rect width={W} height={H} fill="url(#wl)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240} 0V1080`} stroke="#17362e" strokeWidth={6} opacity={0.6} />)}
      <path d={GRAIN.map(([x, y, l, q]) => `M${x} ${y}q${q * 12 - 6} ${l / 2} 0 ${l}`).join('')} stroke="#1b3d34" strokeWidth={3} fill="none" opacity={0.45} />
      <ellipse cx={1330} cy={600} rx={560} ry={470} fill="url(#sh)" />
      <g transform={`translate(1290 760) rotate(${pend})`}><path d="M-7 0H7V210H-7Z" fill="#c98f45" /><circle cy={238} r={62} fill="url(#br)" stroke="#7a4c16" strokeWidth={6} /><path d="M0 214l9 17 19 3 -14 13 4 19 -18 -9 -18 9 4 -19 -14 -13 19 -3Z" fill="#a8641f" /></g>
      {[-150, 150].map((x, i) => <g key={i} transform={`translate(${1290 + x} ${820 + (i ? 1 : -1) * wave(t, 1) * 50})`}><path d={`M0 -300V0`} stroke="#d8b46a" strokeWidth={5} strokeDasharray="10 6" /><path d="M0 -10C26 10 34 90 20 130C8 146 -8 146 -20 130C-34 90 -26 10 0 -10Z" fill="#6b4327" /><path d="M-16 20l32 20M-22 50l44 24M-22 84l42 22" stroke="#a2713f" strokeWidth={5} /></g>)}
      <g transform="translate(1290 470)">
        <path d="M-330 -60H330V330H-330Z" fill="#9c5b33" /><path d="M-330 -60H330V-20H-330Z" fill="#3b1e10" opacity={0.5} />{[-250, -125, 0, 125, 250].map((x) => <path key={x} d={`M${x} -60V330`} stroke="#6f3c1f" strokeWidth={4} />)}
        <path d="M0 -360L470 0L420 46L0 -268L-420 46L-470 0Z" fill="url(#rf)" stroke="#331a0d" strokeWidth={6} /><path d="M0 -268L330 -20H-330Z" fill="#b36c3f" /><path d={SH.map((i) => `M${-440 + i * 72} ${-22 - i * 54}l50 38M${440 - i * 72} ${-22 - i * 54}l-50 38`).join('')} stroke="#2f170b" strokeWidth={6} />
        <path d={SH.map((i) => `M${-450 + i * 74} ${-30 - i * 56}q20 -34 56 -24`).join('') + SH.map((i) => `M${450 - i * 74} ${-30 - i * 56}q-20 -34 -56 -24`).join('')} stroke="#f7f4ea" strokeWidth={22} strokeLinecap="round" fill="none" />
        <circle cy={-130} r={62} fill="#f6e7c2" stroke="#5d2f16" strokeWidth={10} />{Array.from({length: 12}, (_, i) => <circle key={i} cx={Math.sin(i * TAU / 12) * 46} cy={-130 - Math.cos(i * TAU / 12) * 46} r={i % 3 ? 3 : 6} fill="#7a3b1c" />)}<path transform={`rotate(${t * 360} 0 -130)`} d="M-4 -118L0 -176L4 -118Z" fill="#9c2e1c" /><path transform={`rotate(${t * 720 + 90} 0 -130)`} d="M-5 -120L0 -164L5 -120Z" fill="#3b1e10" /><circle cy={-130} r={7} fill="#3b1e10" />
        <g transform="translate(0 130)"><rect x={-172} y={-174} width={344} height={348} rx={8} fill="url(#in)" stroke="#4d1f12" strokeWidth={10} />
          <g opacity={0.9}><path d={gear(14, 70, 16)} transform={`translate(-96 -90) rotate(${t * 360})`} fill="#8a6a35" /><circle cx={-96} cy={-90} r={24} fill="#1b0e08" /><path d={gear(10, 48, 15)} transform={`translate(22 -96) rotate(${-t * 504 - 5})`} fill="#a5803f" /><circle cx={22} cy={-96} r={15} fill="#1b0e08" /></g>
          <g transform={`translate(0 ${18 + out * 40}) scale(${0.62 + out * 0.62})`}>
            <ellipse cy={152} rx={230} ry={18} fill="#000" opacity={0.3} /><path d="M-210 130H210L190 158H-190Z" fill="#5f8a3c" stroke="#2f4f1e" strokeWidth={5} />
            {[-116, -74, 74, 116].map((x, i) => <path key={i} d={`M${x - 15} 20H${x + 15}L${x + 11} 132H${x - 11}Z`} fill={i % 3 ? '#e9d8b8' : '#fff3da'} stroke="#3b1e10" strokeWidth={4} />)}
            <path d={tube([-146, -60, -176, 0, -166 + bell, 70], [10, 7, 14])} fill="#fff3da" stroke="#3b1e10" strokeWidth={4} />
            <path d={sm([-150, -70, -60, -92, 60, -86, 130, -96, 152, -30, 120, 40, 0, 56, -110, 48, -156, 0])} fill="#fff3da" stroke="#3b1e10" strokeWidth={5} /><path d={sm([-146, -64, -70, -84, -50, -20, -80, 40, -140, 20])} fill="#c9682f" /><path d={sm([10, -82, 90, -86, 110, -20, 60, 30, 10, -10])} fill="#c9682f" />
            <g transform={`rotate(${nod} 130 -70)`}><path d={tube([146, -138, 120, -170, 128, -196], [11, 8, 3])} fill="#f2dfae" stroke="#3b1e10" strokeWidth={3} /><path d={tube([196, -138, 222, -170, 214, -196], [11, 8, 3])} fill="#f2dfae" stroke="#3b1e10" strokeWidth={3} />
              <path d={sm([124, -126, 84, -130, 80, -106, 122, -100])} fill="#c9682f" stroke="#3b1e10" strokeWidth={4} /><path d={sm([218, -126, 258, -130, 262, -106, 220, -100])} fill="#c9682f" stroke="#3b1e10" strokeWidth={4} />
              <path d={sym([0, -152, 40, -142, 54, -100, 42, -40, 44, -8, 0, 12], 171)} fill="#fff3da" stroke="#3b1e10" strokeWidth={5} /><path d={sm([122, -136, 150, -146, 154, -96, 140, -60, 122, -84])} fill="#c9682f" /><path d={sm([220, -136, 192, -146, 188, -96, 202, -60, 220, -84])} fill="#c9682f" /><circle cx={146} cy={-88} r={8} fill="#22110a" /><circle cx={196} cy={-88} r={8} fill="#22110a" /><ellipse cx={171} cy={-14} rx={38} ry={22} fill="#eaa58d" /><circle cx={157} cy={-16} r={5} fill="#7c3d30" /><circle cx={185} cy={-16} r={5} fill="#7c3d30" /></g>
            <path d="M116 10Q171 60 222 6" stroke="#a3232a" strokeWidth={14} fill="none" /><g transform={`rotate(${bell} 171 36)`}><path d="M150 40H192L206 86H136Z" fill="url(#br)" stroke="#6b4210" strokeWidth={4} /><circle cx={171} cy={92} r={8} fill="#8a5a1a" /></g>
          </g>{door(-1)}{door(1)}</g>
        <path d="M-370 322H370V356H-370Z" fill="#5a2f18" />{[-300, -200, 200, 300].map((x, i) => <g key={i}><path d={`M${x - 46} 322q46 -60 92 0Z`} fill="#3f7a3a" />{[-26, 0, 26].map((d, j) => <circle key={j} cx={x + d} cy={300 - (j % 2) * 18 + wave(t, 2, j / 3 + i / 4) * 2} r={13} fill={j % 2 ? '#fff' : '#e0382f'} />)}</g>)}
      </g>
    </Svg></AbsoluteFill>
  );
};
