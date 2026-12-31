import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Visual data: lengkung S PCR naik serentak dilukis dari kiri; di bawah blok suhu berkitar panas-sejuk dan titik DNA berganda. */
const r = mulberry32(374), X0 = 760, X1 = 1810, Y0 = 760, YH = 600;
const CV = Array.from({length: 11}, (_, i) => ({ct: 0.24 + i * 0.056 + r() * 0.012, h: 0.98 - i * 0.045 + r() * 0.05, k: 20 + r() * 5, c: `hsl(${168 + i * 17} 88% ${66 - (i % 2) * 6}%)`}));
const CY = 20; // 20 kitar suhu
const temp = (u: number) => { const f = (((u * CY) % 1) + 1) % 1; const S = (a: number) => { const c = Math.max(0, Math.min(1, a)); return c * c * (3 - 2 * c); }; return 0.18 + 0.82 * (S(f / 0.18) - S((f - 0.36) / 0.2)) + 0.3 * (S((f - 0.66) / 0.1) - S((f - 0.9) / 0.1)); };

export const D374PcrCurves: React.FC = () => {
  const t = (useT() + 0.62) % 1, u = Math.min(1, t / 0.8), fade = 1 - Math.max(0, (t - 0.88) / 0.12), xh = X0 + u * (X1 - X0);
  const f = (c: typeof CV[0], q: number) => c.h / (1 + Math.exp(-(q - c.ct - 0.12) * c.k)) + 0.012 * Math.sin(q * 90 + c.ct * 60) * 0.6;
  const T = temp(t);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#10172b" /><stop offset="1" stopColor="#1f1440" /></linearGradient><radialGradient id="g"><stop offset="0" stopColor="#6a5cff" stopOpacity="0.4" /><stop offset="1" stopColor="#6a5cff" stopOpacity="0" /></radialGradient><linearGradient id="hd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity="0.16" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#a)" /><ellipse cx={1350} cy={480} rx={900} ry={560} fill="url(#g)" />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${X0 + i * 105} ${Y0}V${Y0 - YH}`} stroke="#8f9bd8" strokeWidth={2} opacity={0.16} />)}{Array.from({length: 7}, (_, i) => <path key={i} d={`M${X0} ${Y0 - i * 100}H${X1}`} stroke="#8f9bd8" strokeWidth={2} opacity={0.16} />)}
      <path d={`M${X0} ${Y0 - YH - 20}V${Y0}H${X1 + 30}`} stroke="#c9d2ff" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d={`M${X0} ${Y0 - 130}H${X1}`} stroke="#ff7fa8" strokeWidth={4} strokeDasharray="16 14" strokeDashoffset={-t * 30 * 5} />
      <g opacity={fade}><rect x={Math.max(X0, xh - 150)} y={Y0 - YH} width={Math.min(150, xh - X0)} height={YH} fill="url(#hd)" />
        {CV.map((c, i) => { let d = ''; const n = Math.max(2, Math.floor(u * 130)); for (let k = 0; k <= n; k++) { const q = (k / n) * u; d += `${k ? 'L' : 'M'}${(X0 + q * (X1 - X0)).toFixed(1)} ${(Y0 - 10 - f(c, q) * (YH - 40)).toFixed(1)}`; } const y = Y0 - 10 - f(c, u) * (YH - 40), th = c.ct + 0.12 - Math.log(c.h / (120 / (YH - 40)) - 1) / c.k; return <g key={i}><path d={d} stroke={c.c} strokeWidth={15} opacity={0.16} fill="none" strokeLinejoin="round" /><path d={d} stroke={c.c} strokeWidth={5.5} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={xh} cy={y} r={10} fill="#fff" /><circle cx={xh} cy={y} r={17} fill={c.c} opacity={0.35} />{u > th && <g transform={`translate(${X0 + th * (X1 - X0)} ${Y0 - 130})`}><circle r={11} fill="#10172b" stroke={c.c} strokeWidth={5} />{u - th < 0.07 && <circle r={12 + (u - th) * 600} fill="none" stroke={c.c} strokeWidth={4} opacity={1 - (u - th) / 0.07} />}</g>}</g>; })}</g>
      {/* profil suhu berkitar */}
      <g transform="translate(0 0)"><clipPath id="tc"><rect x={X0} y={810} width={X1 - X0} height={200} /></clipPath><g clipPath="url(#tc)">{(() => { let d = ''; for (let x = 0; x <= 1060; x += 5) { const q = t + (x - 900) / 1050 * 0.36; d += `${x ? 'L' : 'M'}${X0 + x} ${(985 - 140 * temp(q)).toFixed(1)}`; } return <><path d={d + `L${X0 + 1060} 1010H${X0}Z`} fill="#ff9f5a" opacity={0.14} /><path d={d} stroke="#ffb46b" strokeWidth={6} fill="none" strokeLinejoin="round" /></>; })()}</g><path d={`M${X0 + 900} 830V1005`} stroke="#fff" strokeWidth={3} opacity={0.5} /><circle cx={X0 + 900} cy={985 - 140 * T} r={13} fill="#fff" /></g>
      {/* blok suhu isometrik di kiri */}
      <g transform="translate(360 720)">{(() => { const hot = Math.max(0, Math.min(1, (T - 0.2) / 0.8)), c = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * hot)).join(',')})`; return <g strokeLinejoin="round"><path d="M-250 60L0 185L250 60V130L0 255L-250 130Z" fill="#0b1022" /><path d="M-250 40L0 165L250 40L0 -85Z" fill={c([70, 120, 230], [255, 120, 80])} /><path d="M-250 40L0 165V235L-250 110Z" fill={c([44, 78, 170], [206, 70, 52])} /><path d="M250 40L0 165V235L250 110Z" fill={c([32, 58, 134], [160, 44, 44])} />
        {Array.from({length: 24}, (_, i) => { const a = i % 6, b = Math.floor(i / 6), x = (a - 2.5) * 36 - (b - 1.5) * 44 + 0, y = 40 + ((a - 2.5) * 18 + (b - 1.5) * 22), col = CV[i % 11].c, l = Math.max(0.12, Math.min(1, f(CV[i % 11], u))) * fade + 0.12 * (1 - fade); return <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={18} ry={10} fill="#0b1022" /><path d="M-13 -34L-6 2Q0 8 6 2L13 -34Z" fill="#e6ecff" opacity={0.28} /><path d={`M${-6 - 6 * l} ${2 - 30 * l}L-6 2Q0 8 6 2L${6 + 6 * l} ${2 - 30 * l}Z`} fill={col} opacity={0.35 + 0.65 * l} /><ellipse cy={-35} rx={15} ry={7} fill="#f2f5ff" /></g>; })}
        {[0, 1, 2].map((k) => { const q = (t * 5 + k / 3) % 1; return <path key={k} d={`M${-90 + k * 90} ${-120 - q * 80}q16 -18 0 -36t0 -36`} stroke="#ffb46b" strokeWidth={8} fill="none" strokeLinecap="round" opacity={hot * Math.sin(Math.PI * q) * 0.8} />; })}</g>; })()}</g>
      {/* penggandaan: 1,2,4,8,16 titik */}
      <g transform="translate(150 190)">{[0, 1, 2, 3, 4].map((g) => { const n = 2 ** g, v = Math.max(0, Math.min(1, (u - g * 0.17) / 0.1)) * fade; return <g key={g} opacity={v}>{Array.from({length: n}, (_, j) => <g key={j}>{g > 0 && <path d={`M${(g - 1) * 105 + 12} ${((Math.floor(j / 2) + 0.5) / (n / 2)) * 260 - 0}L${g * 105 - 12} ${((j + 0.5) / n) * 260}`} stroke="#8f9bd8" strokeWidth={2.5} opacity={0.5} />}<circle cx={g * 105} cy={((j + 0.5) / n) * 260} r={(g > 3 ? 7 : 12) * v} fill={CV[(g * 2) % 11].c} /></g>)}</g>; })}</g>
    </svg>
  );
};
void TAU;
