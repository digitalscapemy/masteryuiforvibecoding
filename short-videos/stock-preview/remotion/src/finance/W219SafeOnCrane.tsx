import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Line art: kren menara menurunkan peti besi, troli bergerak, tali berayun dan garis arsir halus. */
const fr = (x: number) => ((x % 1) + 1) % 1;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const TR = (n: number, x0: number, y0: number, w: number, h: number, horiz: boolean) => { let s = ''; for (let i = 0; i < n; i++) { if (horiz) { const x = x0 + i * w; s += `M${x} ${y0}L${x + w / 2} ${y0 + h}L${x + w} ${y0}`; } else { const y = y0 + i * h; s += i % 2 ? `M${x0} ${y}L${x0 + w} ${y + h}M${x0} ${y}H${x0 + w}` : `M${x0 + w} ${y}L${x0} ${y + h}M${x0} ${y}H${x0 + w}`; } } return s; };
const CB = 'M0 0c-46 0-50-44-10-48c4-42 62-50 80-16c30-26 80-10 74 26c34 2 34 38 0 38Z';

export const W219SafeOnCrane: React.FC = () => {
  const t = useT();
  const e = 0.5 - 0.5 * Math.cos(TAU * t), tx = 1010 - e * 330, len = 130 + (0.5 - 0.5 * Math.cos(TAU * t * 1 + 0.9)) * 165, sw = wave(t, 2) * 3.2 * (0.4 + 0.6 * Math.abs(wave(t, 1))), k = '#1d1b22';
  return (
    <AbsoluteFill style={{background: '#f7f2e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ht" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V11" stroke="#1d1b22" strokeWidth={2.2} /></pattern><pattern id="ht2" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0 0V18" stroke="#1d1b22" strokeWidth={1.6} opacity={0.6} /></pattern>
        </defs>
        <rect width={W} height={H} fill="#f7f2e6" />
        <circle cx={420} cy={330} r={150} fill="#e8402a" />
        <g stroke={k} strokeWidth={4} fill="#f7f2e6" strokeLinejoin="round">{[[0.05, 230, 1.5], [0.42, 420, 1], [0.7, 130, 1.1]].map(([p, y, s], i) => <path key={i} transform={`translate(${-260 + fr(p + t) * 2440} ${y}) scale(${s})`} d={CB} />)}</g>
        <g stroke={k} strokeWidth={4} fill="#f7f2e6">
          {[[60, 210, 0], [230, 330, 1], [400, 170, 2], [560, 270, 1], [980, 210, 0], [1130, 300, 2], [1290, 190, 1]].map(([x, h, s], i) => <g key={i}><path d={`M${x} 960V${960 - h}${s === 1 ? `L${x + 70} ${920 - h}L${x + 140} ${960 - h}` : s === 2 ? `H${x + 40}V${930 - h}H${x + 100}V${960 - h}H${x + 140}` : `H${x + 140}`}V960Z`} /><path d={`M${x + 96} 960V${966 - h}H${x + 138}V960Z`} fill="url(#ht2)" stroke="none" />{seq(Math.floor(h / 56)).map((q) => <path key={q} d={`M${x + 18} ${1000 - h + q * 50}h22v22h-22zM${x + 58} ${1000 - h + q * 50}h22v22h-22z`} />)}</g>)}
        </g>
        <path d="M0 960H1920" stroke={k} strokeWidth={8} />{seq(48).map((i) => <path key={i} d={`M${i * 42} 966l-22 26`} stroke={k} strokeWidth={3} />)}
        <g stroke={k} strokeWidth={6} fill="none" strokeLinejoin="round">
          <path d="M1500 960V200M1584 960V200" strokeWidth={8} /><path d={TR(9, 1500, 200, 84, 84, false)} strokeWidth={4.5} /><path d="M1430 960V912H1654V960Z" fill="url(#ht)" />
          <path d="M1500 200L1542 60L1584 200" strokeWidth={8} /><path d="M1542 62L560 196M1542 62L1840 196" strokeWidth={4} />
          <path d="M480 200H1860M480 200L504 246H1860" strokeWidth={8} /><path d={TR(28, 500, 200, 49, 46, true)} strokeWidth={4} /><rect x={1730} y={246} width={120} height={96} fill="url(#ht)" strokeWidth={7} />
          <rect x={1488} y={250} width={110} height={92} fill="#f7f2e6" strokeWidth={7} /><path d="M1500 262H1560V306H1500Z" fill="#e8402a" />
        </g>
        <g transform={`translate(${tx} 250)`}>
          <rect x={-46} y={-8} width={92} height={26} fill="#e8402a" stroke={k} strokeWidth={6} />{[-26, 26].map((x) => <g key={x} transform={`translate(${x} 0) rotate(${-tx * 3})`}><circle r={13} fill="#f7f2e6" stroke={k} strokeWidth={5} /><path d="M-13 0H13" stroke={k} strokeWidth={4} /></g>)}
          <g transform={`rotate(${sw} 0 18)`}>
            <path d={`M-14 18V${len - 70}M14 18V${len - 70}`} stroke={k} strokeWidth={4} /><rect x={-24} y={len - 74} width={48} height={38} fill="#f7f2e6" stroke={k} strokeWidth={6} /><path d={`M0 ${len - 36}v14q-20 6 -14 22t26 2`} stroke={k} strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M0 ${len}L-140 ${len + 84}M0 ${len}L140 ${len + 84}`} stroke={k} strokeWidth={5} />
            <g transform={`translate(0 ${len + 84})`}><rect x={-160} y={0} width={320} height={300} rx={16} fill="#f7f2e6" stroke={k} strokeWidth={9} /><path d="M96 6H146Q154 8 154 18V282Q154 294 144 294H96Z" fill="url(#ht)" /><rect x={-132} y={28} width={222} height={244} rx={8} fill="#f7f2e6" stroke={k} strokeWidth={6} /><circle cx={-20} cy={150} r={62} fill="#e8402a" stroke={k} strokeWidth={7} /><g transform={`rotate(${t * 360} -20 150)`}>{seq(3).map((i) => <path key={i} d="M-20 88V212" transform={`rotate(${i * 60} -20 150)`} stroke={k} strokeWidth={7} />)}</g><circle cx={-20} cy={150} r={20} fill="#f7f2e6" stroke={k} strokeWidth={6} /><path d="M108 70v44M108 186v44" stroke={k} strokeWidth={13} strokeLinecap="round" /><path d="M-130 300v22h50v-22M80 300v22h50v-22" fill={k} stroke={k} strokeWidth={6} /></g>
          </g>
        </g>
        <g transform={`translate(${tx} 966)`} opacity={0.9}><ellipse rx={150 + (len - 130) * 0.14} ry={12} fill="url(#ht)" /></g>
      </svg>
    </AbsoluteFill>
  );
};
