import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Origami: falkon berlegar di tempat, sayap kertas bergetar, kepala terkunci, padang segi beralih di bawah. */
export const G0127KestrelHover: React.FC = () => {
  const t = useT(), f = wave(t, 20), g = wave(t, 20, -0.08), by = wave(t, 2) * 13, bx = wave(t, 1) * 16, D = 1000;
  const T = (p: number[][], c: string, q: number, k: number) => <path key={k} d={'M' + p.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z'} fill={q > 0 ? mix(c, '#ffffff', q) : mix(c, '#3a140a', -q)} stroke={mix(c, '#3a140a', 0.3)} strokeWidth={1.6} strokeLinejoin="round" />;
  const RU = '#c9622f', SL = '#6f8fb5', CR = '#fbeed8', DK = '#2a2430';
  const wing = (s: number, far: boolean) => { const u = far ? g : f, e = s, a = -40 - u * 60, tip = -250 - u * 190, c = far ? '#a54c22' : RU; return <g>{T([[10, -30], [-90 * 1, -36], [-70, -180 + a * 0.3], [40 * e, -170 + a * 0.3]], c, 0.16, 1)}{T([[40 * e, -170 + a * 0.3], [-70, -180 + a * 0.3], [-140, tip], [-40, tip - 30]], c, 0, 2)}{T([[40 * e, -170 + a * 0.3], [-40, tip - 30], [0, -220 + a * 0.5]], c, 0.36, 3)}{T([[-70, -180 + a * 0.3], [-140, tip], [-210, tip - 60], [-160, -180 + a * 0.3]], DK, 0.1, 4)}{T([[-90, -36], [-70, -180 + a * 0.3], [-160, -180 + a * 0.3]], DK, 0.24, 5)}{T([[-140, tip], [-40, tip - 30], [-180, tip - 120]], DK, 0.05, 6)}</g>; };
  const fld = (sp: number, y0: number, y1: number, cs: string[], sl: number, k: number) => { const d = D * sp, Q = d; const n = cs.length, w0 = Q / n; return <g key={k} transform={`translate(${-((t * d) % Q)} 0)`}>{Array.from({length: Math.ceil((W + Math.abs(sl)) / w0) + n * 2}, (_, i) => { const x = (i - 2) * w0; return <g key={i}><path d={`M${x + sl * 0.3} ${y0}H${x + w0 + sl * 0.3}L${x + w0} ${y1}H${x}Z`} fill={cs[i % n]} /><path d={`M${x + sl * 0.3} ${y0}L${x + w0} ${y1}H${x}Z`} fill="#000" opacity={0.07} /></g>; })}</g>; };
  return (
    <AbsoluteFill style={{background: '#a9d3e8'}}><Svg>
      <defs>{lg('s', [[0, '#7fbde0'], [1, '#eaf5f2']])}</defs><rect width={W} height={H} fill="url(#s)" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${W + 260 - ((t + i / 3) % 1) * (W + 560)} ${140 + i * 120}) scale(${1 - i * 0.15})`}><path d="M-170 30L-100 -44L-20 -14L50 -80L140 -16L190 30Z" fill="#fff" /><path d="M-100 -44L-20 -14L-60 30ZM50 -80L140 -16L70 30Z" fill="#d6e8f2" /></g>)}
      <path d="M0 720L260 640L520 700L800 610L1120 700L1420 630L1700 690L1920 640V800H0Z" fill="#8fb9c9" /><path d="M260 640L520 700L360 760ZM800 610L1120 700L900 770ZM1420 630L1700 690L1500 770Z" fill="#76a5b8" />
      {fld(0.5, 760, 850, ['#a9c66a', '#8fb556', '#d9c76a'], 200, 1)}{fld(1, 850, 960, ['#7fa84a', '#c9b455', '#94bb58', '#b5c96a'], 300, 2)}{fld(2, 960, 1090, ['#6b9640', '#86ad4e', '#c9a84a', '#9cbf5e', '#5f8a3a'], 460, 3)}
      <path d={`M${1180 + bx} 1010l60 -14l70 10l-50 18z`} fill="#3f5f2a" opacity={0.35} />
      <g transform={`translate(${1240 + bx} ${440 + by}) scale(1.35)`}><g transform="rotate(-24)">{wing(0.7, true)}
        {T([[-120, 10], [-260, 60 + f * 5], [-290, 110 + f * 8], [-130, 50]], SL, 0.2, 10)}{T([[-130, 50], [-290, 110 + f * 8], [-240, 150 + f * 8], [-100, 66]], SL, -0.1, 11)}{T([[-290, 110 + f * 8], [-240, 150 + f * 8], [-286, 156 + f * 9]], DK, 0.1, 12)}{T([[-260, 60 + f * 5], [-290, 110 + f * 8], [-312, 92 + f * 7]], DK, 0.2, 13)}
        {T([[-130, 14], [-20, -40], [30, 30], [-100, 66]], RU, 0.3, 14)}{T([[-20, -40], [90, -44], [110, 10], [30, 30]], RU, 0.1, 15)}{T([[-100, 66], [30, 30], [110, 10], [60, 66], [-20, 84]], CR, 0, 16)}{T([[30, 30], [110, 10], [60, 66]], CR, 0.5, 17)}{[[-60, 30], [-10, 0], [30, -16], [-20, 46], [40, 20]].map(([x, y], i) => <path key={i} d={`M${x} ${y}l9 9l-9 9l-9 -9z`} fill={DK} />)}{T([[-20, 80], [0, 70], [14, 118], [-6, 122]], '#f2b93a', 0, 18)}{T([[14, 74], [34, 64], [52, 108], [34, 114]], '#f2b93a', -0.1, 19)}{wing(1, false)}</g>
        <g transform={`translate(${-bx / 1.35} ${-by / 1.35})`}>{T([[70, -76], [100, -140], [160, -146], [150, -70], [110, -50]], SL, 0.25, 20)}{T([[100, -140], [160, -146], [134, -100]], SL, 0.5, 21)}{T([[160, -146], [206, -110], [186, -76], [150, -70]], CR, 0.2, 22)}{T([[206, -110], [236, -84], [214, -70], [186, -76]], '#f2b93a', 0, 23)}{T([[236, -84], [214, -70], [230, -56]], DK, 0, 24)}{T([[166, -90], [180, -92], [172, -52], [158, -56]], DK, 0, 25)}<circle cx={172} cy={-106} r={10} fill={DK} /><circle cx={175} cy={-109} r={3.4} fill="#fff" /></g></g>
      {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <path key={i} d={`M${1900 - u * 1900} ${260 + i * 130}l120 -8l-90 20z`} fill="#fff" opacity={0.7 * Math.sin(u * Math.PI)} />; })}
    </Svg></AbsoluteFill>
  );
};
