import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Penekan gergasi: kepala turun menghentak cakera kosong jadi pingat timbul; tali sawat berkala, pingat jatuh ke dulang. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const Med: React.FC<{x: number; y: number; r: number; d: number; a?: number}> = ({x, y, r, d, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><circle r={r} fill="#8a5a14" cx={4} cy={5} /><circle r={r} fill="#f0b93a" /><circle r={r * 0.86} fill="none" stroke="#8a5a14" strokeWidth={r * 0.05} />{d > 0 && <g opacity={d}><path d={`M${-r * 0.3} ${r * 0.56}V${-r * 0.6}`} stroke="#8a5a14" strokeWidth={r * 0.09} /><path d={`M${-r * 0.26} ${-r * 0.6}L${r * 0.5} ${-r * 0.34}L${-r * 0.26} ${-r * 0.06}Z`} fill="#8a5a14" /><circle cx={r * 0.24} cy={r * 0.34} r={r * 0.2} fill="#8a5a14" /><circle cx={r * 0.2} cy={r * 0.3} r={r * 0.15} fill="#fff0b4" /></g>}<path d={`M${-r * 0.7} ${-r * 0.3}A${r * 0.76} ${r * 0.76} 0 0 1 ${-r * 0.1} ${-r * 0.75}`} stroke="#fff3c4" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" /></g>;
const Ge: React.FC<{x: number; y: number; r: number; n: number; a: number; c: string}> = ({x, y, r, n, a, c}) => <g transform={`translate(${x} ${y}) rotate(${a})`}>{A(n, (i) => <path key={i} d={`M${-r * 0.1} ${-r * 0.9}L${-r * 0.07} ${-r * 1.14}H${r * 0.07}L${r * 0.1} ${-r * 0.9}Z`} fill={c} transform={`rotate(${(i * 360) / n})`} />)}<circle r={r * 0.96} fill={c} /><circle r={r * 0.62} fill="#f2e6cf" />{A(5, (i) => <path key={i} d={`M${-r * 0.09} 0V${-r * 0.7}H${r * 0.09}V0Z`} fill={c} transform={`rotate(${i * 72})`} />)}<circle r={r * 0.22} fill={c} /><circle r={r * 0.1} fill="#f2e6cf" /></g>;

export const P0145MedalPress: React.FC = () => {
  const t = useT();
  const n = 5, f = fr(t * n), mv = ss(0.45, 0.95, f), dn = ss(0.02, 0.16, f) * (1 - ss(0.24, 0.44, f)), hit = pulse(f, 0.17, 0.05), sx = 320, SH = 4 * hit * wave(t, 90);
  return (
    <AbsoluteFill style={{background: '#f2e6cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#f2e6cf" /><path d="M0 0L1500 0L420 1080H0Z" fill="#d9382c" />{A(9, (i) => <path key={i} d={`M${1500 - i * 52} ${0}L${420 - i * 52} 1080H${400 - i * 52}L${1480 - i * 52} 0Z`} fill="#f2e6cf" opacity={0.16} />)}<circle cx={1130} cy={470} r={400} fill="#1f2a3c" /><circle cx={1130} cy={470} r={400} fill="none" stroke="#f0b93a" strokeWidth={9} strokeDasharray="4 26" strokeLinecap="round" strokeDashoffset={-t * 30 * 8} />
        <Ge x={300} y={250} r={150} n={15} a={t * 144} c="#1f2a3c" /><Ge x={532} y={376} r={104} n={10} a={-t * 216 + 8} c="#f0b93a" /><Ge x={1690} y={220} r={120} n={10} a={-t * 72} c="#d9382c" />
        <g transform={`translate(0 ${SH})`}><path d="M850 130H1410V250H850Z" fill="#d9382c" /><path d="M850 130H1410V156H850Z" fill="#f0705a" /><path d="M870 250H950V800H870ZM1310 250H1390V800H1310Z" fill="#a82c24" /><path d="M870 250H890V800H870ZM1310 250H1330V800H1310Z" fill="#f0705a" />{[900, 1000, 1260, 1360].map((x) => <circle key={x} cx={x} cy={200} r={13} fill="#f2e6cf" />)}<path d={`M1090 250H1170V${440 + 130 * dn}H1090Z`} fill="#c9d0d6" /><path d={`M1090 250H1112V${440 + 130 * dn}H1090Z`} fill="#fff" /><path d={`M1000 ${420 + 130 * dn}H1260V${500 + 130 * dn}H1000Z`} fill="#f0b93a" /><path d={`M1000 ${420 + 130 * dn}H1260V${440 + 130 * dn}H1000Z`} fill="#fff0b4" /><path d={`M1040 ${500 + 130 * dn}H1220L1200 ${560 + 130 * dn}H1060Z`} fill="#8f9aa4" />{A(4, (i) => <path key={i} d={`M${1020 + i * 64} ${456 + 130 * dn}l34 30`} stroke="#1f2a3c" strokeWidth={14} />)}</g>
        <path d="M-20 800H1560V880H-20Z" fill="#1f2a3c" /><path d="M-20 800H1560V816H-20Z" fill="#4a5a74" />{A(18, (i) => <g key={i} transform={`translate(${40 + i * 88} 848) rotate(${(i + mv + Math.floor(t * n)) * 0 + (Math.floor(fr(t) * n) + mv) * 72})`}><circle r={25} fill="#f0b93a" /><path d="M-18 0H18M0 -18V18" stroke="#1f2a3c" strokeWidth={7} /></g>)}{[200, 760, 1400].map((x) => <path key={x} d={`M${x} 880h60l20 200h-100Z`} fill="#1f2a3c" />)}<path d="M1020 756H1240V800H1020Z" fill="#8f9aa4" /><path d="M1020 756H1240V768H1020Z" fill="#dfe6ea" />
        {A(6, (i) => { const x = 1130 + (i - 4 + mv) * sx, at = i >= 4; if (x > 1560) return null; return <g key={i} transform={`translate(${x} 752) scale(1 ${i === 4 ? 0.34 : 0.34})`}><Med x={0} y={0} r={92} d={at ? (i === 4 ? ss(0.16, 0.18, f) : 1) : 0} /></g>; })}
        {hit > 0.03 && <g>{A(16, (i) => { const s = i % 2 ? 1 : -1, k = 1 - hit; return <path key={i} d={`M${1130 + s * (130 + k * 110)} ${740 - (i % 5) * 16}l${s * 60} ${-16 - (i % 4) * 14}`} stroke={i % 3 ? '#f0b93a' : '#fff'} strokeWidth={9} strokeLinecap="round" opacity={hit} />; })}</g>}
        {(() => { const k = cl((f - 0.62) / 0.38), k2 = f < 0.2 ? f / 0.2 : 2; return <g>{k > 0 && <Med x={lp(1540, 1700, k)} y={lp(740, 1003, k * k) - 60 * Math.sin(Math.PI * k)} r={74} d={1} a={k * 160} />}{k2 < 1 && null}</g>; })()}<path d="M1560 900H1880L1850 1060H1590Z" fill="#d9382c" />{A(9, (i) => <Med key={i} x={1610 + (i % 5) * 54} y={896 - Math.floor(i / 5) * 32} r={50} d={1} a={i * 47} />)}<path d="M1560 920H1880L1850 1060H1590Z" fill="#d9382c" /><path d="M1560 920H1880L1876 944H1564Z" fill="#f0705a" />
      </svg>
    </AbsoluteFill>
  );
};
