import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran lino: jengkaut roda baldi gergasi mencedok tebing lombong, sawat mengangkut arang; isyarat jingga dari langit. */
const K = '#17120f', P = '#f3e6cc', O = '#ea6a1f';
const go = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a); return `M${x.toFixed(0)} ${y.toFixed(0)}Q${(x + c * l / 2 - s * w).toFixed(0)} ${(y + s * l / 2 + c * w).toFixed(0)} ${(x + c * l).toFixed(0)} ${(y + s * l).toFixed(0)}Q${(x + c * l / 2 + s * w).toFixed(0)} ${(y + s * l / 2 - c * w).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)}Z`; };
const SKY = (() => { const r = mulberry32(3); return Array.from({length: 190}, () => { const a = r() * TAU, d = 230 + r() * 1500; return go(480 + Math.cos(a) * d, 300 + Math.sin(a) * d, a, 40 + r() * 130, 3 + r() * 5); }).join(''); })();
const GND = (() => { const r = mulberry32(12); return Array.from({length: 190}, () => go(r() * W, 902 + r() * 178, (r() - 0.5) * 0.12, 50 + r() * 190, 2 + r() * 4)).join(''); })();
const CLF = (() => { const r = mulberry32(27); return Array.from({length: 210}, () => { const x = 1490 + r() * 440, y = 330 + r() * 560; return go(x, y, 0.35 + (r() - 0.5) * 0.3 + Math.floor((y - 330) / 140) * 0.05, 26 + r() * 90, 3 + r() * 5); }).join(''); })();
const RX = 1330, RY = 610, RR = 205;

export const Y379BucketWheel: React.FC = () => {
  const t = useT(), N = 10, rot = t * 360 * 2, jit = wave(t, 18) * 2;
  const belt = `M${RX - 60} ${RY - 40}L700 470`, belt2 = 'M640 500L190 700';
  return (
    <AbsoluteFill style={{background: P}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={P} /><circle cx={480} cy={300} r={196} fill={O} /><path d={Array.from({length: 13}, (_, i) => go(330 + (i % 3) * 30, 190 + i * 18, 0, 230 - Math.abs(i - 6) * 18, 4)).join('')} fill={P} /><path d={SKY} fill={K} transform={`rotate(${1.4 * wave(t, 1)} 480 300)`} />
        {/* gelombang isyarat jingga */}
        {[0, 1, 2, 3].map((i) => { const k = (t * 3 + i / 4) % 1, r = 40 + k * 260; return <path key={i} d={`M${690 + Math.cos(-2.5) * r} ${300 + Math.sin(-2.5) * r}A${r} ${r} 0 0 1 ${690 + Math.cos(-0.65) * r} ${300 + Math.sin(-0.65) * r}`} fill="none" stroke={O} strokeWidth={17 * Math.sin(Math.PI * k) + 0.01} strokeLinecap="round" />; })}
        {/* tebing */}
        <path d="M1940 250C1800 240 1700 270 1620 300L1590 420L1560 440L1530 580L1490 610L1480 760L1440 800L1430 910H1940Z" fill={K} /><path d={CLF} fill={P} />{[0, 1, 2].map((i) => <path key={i} d={`M${1600 - i * 46} ${430 + i * 170}Q1760 ${470 + i * 160} 1940 ${450 + i * 170}`} stroke={O} strokeWidth={15} fill="none" />)}
        <path d="M-20 890C400 876 900 900 1940 886V1100H-20Z" fill={K} /><path d={GND} fill={P} />
        {/* mesin */}
        <g transform={`translate(${jit} ${jit * 0.4})`}>
          {/* trek */}
          {[560, 800].map((x) => <g key={x}><rect x={x - 118} y={838} width={236} height={76} rx={38} fill={K} stroke={P} strokeWidth={7} />{Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${x - 84 + i * 42} 876) rotate(${t * 360 * 2})`}><circle r={16} fill={P} /><path d="M-11 0H11M0 -11V11" stroke={K} strokeWidth={5} /></g>)}<rect x={x - 118} y={838} width={236} height={76} rx={38} fill="none" stroke={P} strokeWidth={8} strokeDasharray="9 13" strokeDashoffset={-t * 22 * 14} /></g>)}
          <path d="M540 840L600 700H760L820 840Z" fill={K} stroke={P} strokeWidth={8} /><path d={[0, 1, 2, 3, 4].map((i) => go(590 + i * 6, 730 + i * 22, 0, 170 + i * 14, 4)).join('')} fill={O} />
          {/* tiang + kabel */}
          <path d="M650 700L690 210M740 700L690 210" stroke={P} strokeWidth={34} /><path d="M650 700L690 210M740 700L690 210" stroke={K} strokeWidth={22} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${655 + i * 5.6} ${650 - i * 70}L${727 - i * 6} ${610 - i * 70}`} stroke={K} strokeWidth={12} />)}<path d={`M690 220L${RX - 40} ${RY - 40}M690 220L960 520M690 220L190 640M690 220L380 590`} stroke={P} strokeWidth={14} /><path d={`M690 220L${RX - 40} ${RY - 40}M690 220L960 520M690 220L190 640M690 220L380 590`} stroke={K} strokeWidth={7} />
          <circle cx={690} cy={212} r={21} fill={O} stroke={K} strokeWidth={8} />
          {/* lengan */}
          <path d={`M640 560L700 470L${RX} ${RY - 60}L${RX} ${RY + 30}L720 600Z`} fill={K} stroke={P} strokeWidth={8} strokeLinejoin="round" /><path d={Array.from({length: 9}, (_, i) => `M${730 + i * 62} ${488 + i * 7}L${762 + i * 62} ${588 - i * 1}L${792 + i * 62} ${495 + i * 7}`).join('')} stroke={P} strokeWidth={8} fill="none" strokeLinejoin="round" />
          <path d="M640 500L150 660L170 730L660 600Z" fill={K} stroke={P} strokeWidth={8} strokeLinejoin="round" /><rect x={130} y={620} width={150} height={120} fill={K} stroke={P} strokeWidth={8} /><path d={[0, 1, 2, 3].map((i) => go(148, 648 + i * 24, 0, 112, 5)).join('')} fill={O} />
          {/* sawat + arang */}
          {[belt, belt2].map((d, i) => <g key={i}><path d={d} stroke={P} strokeWidth={24} /><path d={d} stroke={O} strokeWidth={15} /><path d={d} stroke={K} strokeWidth={27} strokeDasharray="19 21" strokeDashoffset={-t * 40 * 12} strokeLinecap="round" transform="translate(0 -9)" /></g>)}
          <path d="M600 420H790V560H600Z" fill={K} stroke={P} strokeWidth={8} /><path d="M624 444H700V500H624Z" fill={O} /><path d="M662 444V500" stroke={K} strokeWidth={7} /><path d={[0, 1, 2, 3].map((i) => go(716, 452 + i * 24, 0, 60, 4)).join('')} fill={P} />
          {/* roda baldi */}
          <g transform={`translate(${RX} ${RY})`}><circle r={RR + 20} fill={P} /><g transform={`rotate(${rot})`}>{Array.from({length: N}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / N}) translate(0 ${-RR})`}><path d="M-44 16L-52 -40Q-50 -66 -22 -62L34 -54L40 16Z" fill={K} stroke={P} strokeWidth={7} strokeLinejoin="round" /><path d="M-54 -30L-74 -40L-51 -48L-60 -66L-36 -60L-34 -80L-14 -60Z" fill={K} stroke={P} strokeWidth={4} strokeLinejoin="round" /><path d={go(-32, -34, 0.1, 58, 5) + go(-30, -14, 0.1, 56, 5)} fill={O} /></g>)}<circle r={RR} fill={K} stroke={P} strokeWidth={8} /><circle r={RR - 38} fill="none" stroke={P} strokeWidth={8} />{Array.from({length: N}, (_, i) => <path key={i} d={`M0 -48L-28 ${-RR + 44}H28Z`} fill={i % 2 ? O : P} transform={`rotate(${(i * 360) / N + 18})`} />)}</g><circle r={54} fill={K} stroke={P} strokeWidth={8} /><circle r={23} fill={O} /></g>
        </g>
        {/* ketulan jatuh */}
        {Array.from({length: 22}, (_, i) => { const k = (t * 5 + i * 0.618) % 1, x = 1500 - (i % 6) * 14 - k * (50 + (i % 5) * 26), y = 560 + ((i * 41) % 200) + k * k * 300, s = (9 + (i % 4) * 6) * Math.min(1, k * 7); return y < 900 ? <path key={i} d={`M${x - s} ${y}l${s * 0.6} ${-s}l${s * 1.1} ${s * 0.3}l${s * 0.3} ${s * 0.9}l${-s * 1.1} ${s * 0.7}Z`} fill={i % 4 ? K : O} stroke={P} strokeWidth={4} transform={`rotate(${k * 200} ${x} ${y})`} /> : null; })}
        <path d="M0 0H1920V1080H0ZM34 40L1882 30L1890 1046L28 1052Z" fill={P} fillRule="evenodd" /><path d="M34 40L1882 30L1890 1046L28 1052Z" fill="none" stroke={K} strokeWidth={8} />
      </svg>
    </AbsoluteFill>
  );
};
