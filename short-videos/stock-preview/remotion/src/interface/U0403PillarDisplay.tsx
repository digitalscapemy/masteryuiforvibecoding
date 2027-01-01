// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** papan pemuka kereta selebar kabin | tolok menyapu, peta jalan bergerak | kabin malam | pemandu | render licin | biru ais, ambar | atas */
export const U0403PillarDisplay: React.FC = () => {
  const t = useT();
  const sp = 0.5 + 0.32 * wave(t, 1) + 0.1 * wave(t, 2, 0.2), g = (k) => 140 + 260 * k;
  const rd = (y) => 960 + 70 * Math.sin(y / 90 + 1.1) * ((y - 470) / 260);
  const arc = (cx, cy, r, a, b) => { const q = (d) => [cx + r * Math.cos(d * TAU / 360), cy + r * Math.sin(d * TAU / 360)]; return `M${q(a).join(' ')}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${q(b).join(' ')}`; };
  return (
    <AbsoluteFill style={{background: '#05070d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sky" c="#070b18,#121a33,#2b2f55,#05070d" /><LG id="ds" c="#22252e,#0c0e14,#06070b" /><LG id="scr" h c="#0b1630,#101d3d,#0e1a36,#151531" /><LG id="g1" h c="#58d7ff,#3a7bff" /><LG id="am" h c="#ffb454,#ff6e5a" /><RG id="gw" c="#3fb6ff66,#3fb6ff00" /></defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {A(46, (i) => { const r = mulberry32(i + 3), x = r() * W, y = 190 + r() * 150; return <circle key={i} cx={fr(x / W - t * (i % 2 ? 1 : 2) * (x > 960 ? -1 : 1)) * W} cy={y} r={3 + r() * 7} fill={['#ffb454', '#ff6e5a', '#8fd0ff'][i % 3]} opacity={0.35 * Math.min(1, 5 * Math.sin(Math.PI * fr(x / W - t * (i % 2 ? 1 : 2) * (x > 960 ? -1 : 1))))} />; })}
        <path d="M-20 400Q960 300 1940 400V1080H-20Z" fill="url(#ds)" /><path d="M-20 402Q960 302 1940 402" fill="none" stroke="#58d7ff" strokeWidth={4} opacity={0.55 + 0.2 * wave(t, 1)} />
        <path d="M90 480Q960 400 1830 480Q1850 482 1850 502V740Q1850 760 1830 762Q960 810 90 762Q70 760 70 740V502Q70 482 90 480Z" fill="url(#scr)" stroke="#3b4460" strokeWidth={5} />
        <clipPath id="ck"><path d="M90 480Q960 400 1830 480Q1850 482 1850 502V740Q1850 760 1830 762Q960 810 90 762Q70 760 70 740V502Q70 482 90 480Z" /></clipPath>
        <g clipPath="url(#ck)">
          {[[330, sp, 'url(#g1)'], [1590, 1 - sp * 0.7, 'url(#am)']].map(([x, k, f], j) => <g key={j}><circle cx={x} cy={628} r={150} fill="url(#gw)" opacity={0.5} /><path d={arc(x, 634, 116, 140, 400)} fill="none" stroke="#22305a" strokeWidth={18} strokeLinecap="round" /><path d={arc(x, 634, 116, 140, Math.max(142, g(k)))} fill="none" stroke={f} strokeWidth={18} strokeLinecap="round" />
            {A(27, (i) => <rect key={i} x={x - 1.5} y={634 - 96} width={3} height={i % 5 ? 8 : 16} fill="#9fb4e6" opacity={0.7} transform={`rotate(${230 + i * 10} ${x} 634)`} />)}<path d={`M${x - 6} 634L${x} 556L${x + 6} 634Z`} fill="#fff" transform={`rotate(${g(k) + 90} ${x} 634)`} /><circle cx={x} cy={634} r={22} fill="#182447" stroke="#9fb4e6" strokeWidth={3} /></g>)}
          <g><path d={pts([...A(14, (i) => [rd(470 + i * 24) - 8 - i * 9, 470 + i * 24]), ...A(14, (i) => [rd(782 - i * 24) + 8 + (13 - i) * 9, 782 - i * 24])])} fill="#263a6e" />
            {A(9, (i) => { const k = fr(i / 9 + t * 3), y = 470 + k * k * 312; return <rect key={i} x={rd(y) - 1 - k * 4} y={y} width={2 + k * 8} height={6 + k * 24} rx={2} fill="#58d7ff" opacity={Math.min(1, k * 4)} />; })}
            <path d="M960 700L992 764L960 748L928 764Z" fill="#fff" /><path d="M960 700L992 764L960 748Z" fill="#a9c7ff" />
            {A(10, (i) => { const k = fr(i / 10 + t * 3 / 2 * 2), s = i % 2 ? 1 : -1, y = 470 + k * k * 300; return <rect key={i} x={rd(y) + s * (70 + k * 190) - 30 * k} y={y - 60 * k} width={60 * k + 4} height={60 * k + 4} rx={6 * k} fill="#1c2c58" stroke="#3a5596" strokeWidth={2} opacity={Math.min(1, k * 3, (1 - k) * 6)} />; })}</g>
          <g><rect x={1210} y={540} width={210} height={176} rx={22} fill="#1f2a55" /><rect x={1230} y={560} width={78} height={78} rx={14} fill="url(#am)" />{A(9, (i) => { const h = 12 + 40 * Math.abs(wave(t, 2, i * 0.13)); return <rect key={i} x={1326 + i * 9} y={600 - h / 2} width={5} height={h} rx={2} fill="#ffc88a" />; })}<rect x={1230} y={660} width={170} height={8} rx={4} fill="#37457d" /><rect x={1230} y={660} width={170 * (0.5 + 0.45 * wave(t, 1, 0.7))} height={8} rx={4} fill="#fff" />{[0, 1, 2].map((i) => <circle key={i} cx={1265 + i * 50} cy={692} r={9} fill="#9fb4e6" />)}</g>
          <g><rect x={520} y={540} width={190} height={176} rx={22} fill="#16264d" /><path d="M560 660C560 620 600 600 615 560C640 600 668 622 668 660A54 46 0 0 1 560 660Z" fill="#58d7ff" opacity={0.25} /><rect x={600} y={570} width={30} height={12} rx={4} fill="#8ff0c4" /><rect x={580} y={582} width={70} height={110} rx={12} fill="none" stroke="#8ff0c4" strokeWidth={6} /><rect x={588} y={684 - 88 * (0.55 + 0.35 * wave(t, 1, 0.1))} width={54} height={88 * (0.55 + 0.35 * wave(t, 1, 0.1))} rx={6} fill="#8ff0c4" /></g>
        </g>
        <g transform={`rotate(${wave(t, 1) * 9} 520 1130)`}><circle cx={520} cy={1130} r={330} fill="none" stroke="#11131a" strokeWidth={64} /><circle cx={520} cy={1130} r={346} fill="none" stroke="#3a3f4f" strokeWidth={6} /><path d="M210 1090H400Q520 1010 640 1090H830V1160H210Z" fill="#171a23" /><rect x={290} y={1070} width={70} height={26} rx={13} fill="#58d7ff" opacity={0.6} /><rect x={680} y={1070} width={70} height={26} rx={13} fill="#ffb454" opacity={0.6} /></g>
      </svg>
    </AbsoluteFill>
  );
};
