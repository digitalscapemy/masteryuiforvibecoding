import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const BK = '#1a100c', TC = '#d9743a', LT = '#f0a868', r = mulberry32(195), CX = 960;
const CRK = Array.from({length: 16}, () => { let x = r() * W, y = r() * H, d = `M${x} ${y}`; for (let i = 0; i < 6; i++) { x += (r() - 0.5) * 130; y += 20 + r() * 60; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return d; });
const GRA = Array.from({length: 260}, () => [r() * W, r() * H, 1 + r() * 3.4, r()]);
const HD = [-1, -0.7, -0.4, -0.13, 0.13, 0.4, 0.7, 1];
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Hydra pada pasu Greek: lapan leher melambai, satu kepala mengecut hilang lalu dua lidah kepala baru tumbuh; meander mengalir. */
export const Y095HydraVase: React.FC = () => {
  const t = useT();
  const neck = (q: number, i: number) => {
    const cut = i === 2 || i === 5 ? ss(0.12, 0.2, (t + (i === 5 ? 0.5 : 0)) % 1) - ss(0.3, 0.52, (t + (i === 5 ? 0.5 : 0)) % 1) : 0, L = 1 - 0.62 * cut, s = Math.sign(q), n = 34, w0 = 40;
    const P = (u: number): [number, number] => { const v = u * L, x = CX + q * 120 + q * 470 * v ** 0.9 + Math.sin(v * 5 + i) * 34 * v + wave(t, 2, i * 0.17 - v * 0.5) * 36 * v, y = 690 - (430 - Math.abs(q) * 150) * Math.sin(v * 1.62) ** 0.9 * 1.02 + Math.abs(q) ** 3 * 60 * v + wave(t, 2, i * 0.17 + 0.25 - v * 0.5) * 14 * v; return [x, y]; };
    const A: string[] = [], B: string[] = [], Sc: React.ReactNode[] = []; for (let k = 0; k <= n; k++) { const u = k / n, [x, y] = P(u), [x2, y2] = P(u + 0.015), l = Math.hypot(x2 - x, y2 - y) || 1, w = w0 - 20 * u; A.push(`${(x - ((y2 - y) / l) * w).toFixed(1)} ${(y + ((x2 - x) / l) * w).toFixed(1)}`); B.unshift(`${(x + ((y2 - y) / l) * w).toFixed(1)} ${(y - ((x2 - x) / l) * w).toFixed(1)}`); if (k % 2 === 1 && k < n - 1) Sc.push(<path key={k} d={`M${x - ((y2 - y) / l) * w * 0.72} ${y + ((x2 - x) / l) * w * 0.72}Q${x - ((x2 - x) / l) * 17} ${y - ((y2 - y) / l) * 17} ${x + ((y2 - y) / l) * w * 0.72} ${y - ((x2 - x) / l) * w * 0.72}`} stroke={TC} strokeWidth={4.5} fill="none" />); }
    const [hx, hy] = P(1), an = 14 * wave(t, 2, i * 0.17 + 0.1), jw = 9 + 9 * wave(t, 4, i * 0.23), hs = (1 - cut) * (Math.abs(q) > 0.5 ? 1.02 : 0.94);
    return <g key={i} strokeLinejoin="round"><path d={`M${A.join('L')}L${B.join('L')}Z`} fill={BK} stroke={TC} strokeWidth={3} />{Sc}
      {cut > 0.02 && <circle cx={hx} cy={hy} r={24 + 8 * cut} fill={BK} stroke={TC} strokeWidth={5} />}
      {hs > 0.02 && <g transform={`translate(${hx} ${hy}) scale(${(s || 1) * hs} ${hs}) rotate(${an})`}><path d={`M96 ${20 + jw}l34 ${8 + 6 * wave(t, 8, i * 0.2)}l22 -12M130 ${28 + jw + 6 * wave(t, 8, i * 0.2)}l24 10`} stroke="#8a1f16" strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M-30 -10C0 -4 60 4 100 ${14 + jw * 1.3}C104 ${28 + jw * 1.3} 84 ${38 + jw} 56 ${36 + jw * 0.7}C20 34 -16 26 -30 16Z`} fill={BK} stroke={TC} strokeWidth={4} /><path d={`M36 ${12 + jw * 0.3}l7 -15l9 16l8 -13l9 15`} fill={LT} /><path d={`M-34 6C-40 -34 -6 -56 30 -50C70 -46 104 -26 116 ${-6 - jw * 0.3}C116 6 100 8 84 4C50 0 10 6 -34 12Z`} fill={BK} stroke={TC} strokeWidth={4} /><path d="M52 2l6 15l9 -14l7 13l8 -13" fill={LT} /><circle cx={34} cy={-24} r={10} fill={LT} /><circle cx={36} cy={-23} r={4.5} fill={BK} /><path d="M-14 -40l-26 -24l8 34M8 -50l-10 -32l26 30M-30 -18l-32 -6l24 22" fill={BK} stroke={TC} strokeWidth={4} /><path d="M90 -16h9" stroke={TC} strokeWidth={5} strokeLinecap="round" /></g>}</g>;
  };
  const M = 92, meander = (y: number, dir: number) => { const sh = (((t * dir * M * 2) % M) + M) % M; return <g transform={`translate(${sh - M} ${y})`}>{Array.from({length: 23}, (_, i) => <path key={i} d={`M${i * M} 62V0H${i * M + 70}V46H${i * M + 28}V24H${i * M + 48}M${i * M} 62H${i * M + M}`} fill="none" stroke={BK} strokeWidth={11} strokeLinejoin="miter" />)}</g>; };
  return (
    <AbsoluteFill style={{background: TC}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="cv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b2a10" stopOpacity="0.75" /><stop offset="0.22" stopColor="#8a3a16" stopOpacity="0.15" /><stop offset="0.36" stopColor="#ffd9a8" stopOpacity="0.34" /><stop offset="0.55" stopColor="#ffd9a8" stopOpacity="0" /><stop offset="1" stopColor="#4a1a08" stopOpacity="0.8" /></linearGradient></defs>
        <rect width={W} height={H} fill="#dd7a3e" />
        <rect width={W} height={26} fill={BK} />{meander(50, 1)}<rect y={134} width={W} height={13} fill={BK} />
        <rect y={920} width={W} height={13} fill={BK} />{meander(950, -1)}<rect y={1036} width={W} height={50} fill={BK} />
        {/* palmet tepi */}
        {[150, 1770].map((x, j) => <g key={x} transform={`translate(${x} 800)`}><path d="M0 110V10" stroke={BK} strokeWidth={13} />{[-72, -48, -24, 0, 24, 48, 72].map((a, i) => <path key={a} d={`M0 0C-22 -44 -20 -100 0 ${-130 + Math.abs(a) * 0.4}C20 -100 22 -44 0 0Z`} fill={BK} transform={`rotate(${a + wave(t, 1, i * 0.1 + j * 0.5) * 2.4})`} />)}<path d="M0 30C-50 30 -70 70 -44 92C-24 104 -6 84 -22 70M0 30C50 30 70 70 44 92C24 104 6 84 22 70" fill="none" stroke={BK} strokeWidth={10} strokeLinecap="round" /></g>)}
        {Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${[300, 1620, 420, 1500, 640, 1280, 220, 1700, 960][i]} ${[250, 250, 420, 420, 220, 220, 520, 520, 200][i]}) rotate(${t * 90 * (i % 2 ? 1 : -1)})`} opacity={i === 8 ? 0 : 0.9}>{[0, 90, 180, 270].map((a) => <path key={a} d="M0 -5L9 -21L0 -28L-9 -21Z" fill={BK} transform={`rotate(${a})`} />)}<circle r={5} fill={BK} /></g>)}
        {/* leher belakang ke depan */}
        {HD.map((q, i) => ({q, i})).sort((a, b) => Math.abs(b.q) - Math.abs(a.q)).map(({q, i}) => neck(q, i))}
        {/* badan */}
        <g strokeLinejoin="round"><path d={`M${CX + 190} 800C${CX + 330} 820 ${CX + 430} 780 ${CX + 440} ${710 + 8 * wave(t, 2)}C${CX + 446} 660 ${CX + 380} 650 ${CX + 372} ${696 + 6 * wave(t, 2)}C${CX + 372} 730 ${CX + 410} 730 ${CX + 408} ${704 + 6 * wave(t, 2)}`} fill="none" stroke={TC} strokeWidth={48} strokeLinecap="round" /><path d={`M${CX + 190} 800C${CX + 330} 820 ${CX + 430} 780 ${CX + 440} ${710 + 8 * wave(t, 2)}C${CX + 446} 660 ${CX + 380} 650 ${CX + 372} ${696 + 6 * wave(t, 2)}C${CX + 372} 730 ${CX + 410} 730 ${CX + 408} ${704 + 6 * wave(t, 2)}`} fill="none" stroke={BK} strokeWidth={40} strokeLinecap="round" />
          <path d={`M${CX - 210} 700C${CX - 170} 630 ${CX + 170} 630 ${CX + 210} 700C${CX + 270} 790 ${CX + 210} 900 ${CX + 120} 906H${CX - 120}C${CX - 210} 900 ${CX - 270} 790 ${CX - 210} 700Z`} fill={BK} stroke={TC} strokeWidth={5} />
          {[0, 1, 2, 3].map((j) => Array.from({length: 7}, (_, i) => <path key={`${i}${j}`} d={`M${CX - 168 + i * 48 + (j % 2) * 24} ${718 + j * 40}q24 34 48 0`} fill="none" stroke={TC} strokeWidth={5.5} />))}
          {[-1, 1].map((s) => <g key={s}><path d={`M${CX + s * 130} 850C${CX + s * 190} 840 ${CX + s * 220} 880 ${CX + s * 206} 920H${CX + s * 90}Z`} fill={BK} stroke={TC} strokeWidth={5} />{[0, 1, 2].map((k) => <path key={k} d={`M${CX + s * (120 + k * 34)} 918l${s * 16} -16`} stroke={TC} strokeWidth={6} strokeLinecap="round" />)}</g>)}</g>
        {CRK.map((d, i) => <path key={i} d={d} stroke="#5e2410" strokeWidth={2.6} fill="none" opacity={0.42} />)}{GRA.map(([x, y, s, o], i) => <circle key={i} cx={x} cy={y} r={s} fill={o > 0.5 ? '#ffd0a0' : '#5e2410'} opacity={0.24} />)}
        <rect width={W} height={H} fill="url(#cv)" /><path d={`M${520 + 60 * wave(t, 1)} 0H${590 + 60 * wave(t, 1)}L${560 + 60 * wave(t, 1)} ${H}H${500 + 60 * wave(t, 1)}Z`} fill="#fff" opacity={0.1} /><path d="" strokeWidth={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
