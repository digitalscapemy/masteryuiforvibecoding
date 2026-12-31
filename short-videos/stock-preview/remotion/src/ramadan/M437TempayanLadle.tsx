import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Cetak blok ukiyo-e: tempayan di kaki tangga rumah kayu; gayung tempurung mencedok dan menyiram batu pembasuh kaki. */
const INK = '#1b2440', IND = '#2b4a7d', CR = '#f3e4c3', BRK = '#b5482f', OCH = '#d99b45', AQ = '#7fb0b4';
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
type K = [number, number, number, number]; // t, x, y, sudut
const KEY: K[] = [[0, 640, 560, 0], [0.12, 600, 520, -4], [0.22, 560, 640, 14], [0.3, 560, 650, 4], [0.42, 610, 430, 0], [0.54, 850, 430, 0], [0.62, 880, 440, 62], [0.76, 884, 446, 76], [0.86, 850, 420, 20], [1, 640, 560, 0]];
const at = (t: number) => { let i = 0; while (i < KEY.length - 2 && t >= KEY[i + 1][0]) i++; const a = KEY[i], b = KEY[i + 1], u = ss((t - a[0]) / (b[0] - a[0])); return [1, 2, 3].map((k) => a[k] + (b[k] - a[k]) * u); };
const cloud = (x: number, y: number, w: number, s: number) => `M${x} ${y}h${w}a${22 * s} ${22 * s} 0 0 1 0 ${44 * s}h${-w * 0.25}a${16 * s} ${16 * s} 0 0 0 0 ${32 * s}h${w * 0.4}a${20 * s} ${20 * s} 0 0 1 0 ${40 * s}h${-w * 0.8}a${20 * s} ${20 * s} 0 0 1 0 ${-40 * s}h${w * 0.1}a${16 * s} ${16 * s} 0 0 0 0 ${-32 * s}h${-w * 0.45}a${22 * s} ${22 * s} 0 0 1 0 ${-44 * s}Z`;
export const M437TempayanLadle: React.FC = () => {
  const t = (useT() + 0.66) % 1, [lx, ly, la] = at(t);
  const h = ss((t - 0.6) / 0.04), tl = ss((t - 0.78) / 0.05), rl = (la * Math.PI) / 180, px = lx + 64 * Math.cos(rl) + 4, py = ly + 64 * Math.sin(rl) - 4, gy = 905, sp = h * (1 - tl);
  const filled = t > 0.26 && t < 0.79;
  const stream = (o: number, w: number, w2: number) => { const n = 14, l: string[] = [], r: string[] = []; for (let i = 0; i <= n; i++) { const u = tl + (h - tl) * (i / n), y = py + (gy - py) * (0.3 * u + 0.7 * u * u), x = px + 46 * Math.sqrt(u) + o + 3 * Math.sin(u * 20 - t * 60 * 6.283), ww = w + (w2 - w) * u; l.push(`${(x - ww).toFixed(1)} ${y.toFixed(1)}`); r.unshift(`${(x + ww).toFixed(1)} ${y.toFixed(1)}`); } return `M${l.join('L')}L${r.join('L')}Z`; };
  const li = {stroke: INK, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24406f" /><stop offset="0.16" stopColor="#6d92ab" /><stop offset="0.4" stopColor="#efe0bd" /><stop offset="0.68" stopColor="#f2cfa0" /><stop offset="0.8" stopColor="#e39c70" /></linearGradient>
          <linearGradient id="jr" x1="0" x2="1"><stop offset="0" stopColor="#c65a38" /><stop offset="0.55" stopColor="#b5482f" /><stop offset="1" stopColor="#7c2b22" /></linearGradient>
          <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fa36a" /><stop offset="1" stopColor="#4e6d56" /></linearGradient>
          <pattern id="gn" width={9} height={46} patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><path d="M3 0C6 12 1 26 4 46" stroke={INK} strokeWidth={1.1} fill="none" opacity={0.13} /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <circle cx={1500} cy={330} r={116} fill="#c8442c" />
        {/* gunung + sawah */}
        <path d="M900 760L1230 470L1296 528L1350 486L1720 760Z" fill="#5d7f97" {...li} strokeWidth={5} /><path d="M1230 470L1296 528L1350 486L1398 522L1360 560L1330 536L1296 580L1262 540L1220 566L1180 514Z" fill={CR} {...li} strokeWidth={4} />
        <path d={`M700 770C960 700 1300 760 1500 722C1680 690 1840 730 ${W} 712V${H}H700Z`} fill="#a9b67c" {...li} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M700 ${800 + i * 22}C1000 ${742 + i * 24} 1340 ${794 + i * 20} ${W} ${748 + i * 26}`} stroke={i % 2 ? AQ : INK} strokeWidth={i % 2 ? 11 : 3} fill="none" opacity={0.75} />)}
        {[[1030, 742, 0.5, 0], [1700, 716, 0.72, 0.4], [1810, 724, 0.55, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-6 10C-2 -80 -12 -150 8 -230L18 -228C4 -150 10 -80 10 10Z" fill="#7a5236" {...li} />{[-168, -140, -100, -62, -30, 0, 170].map((a, k) => <path key={a} d="M0 0C36 -30 92 -26 124 20C80 0 40 2 0 12Z" fill={k % 2 ? '#4e6d56' : '#68855c'} {...li} strokeWidth={4} transform={`translate(14 -230) rotate(${a + wave(t, 1, p + k * 0.06) * 4})`} />)}</g>)}
        {/* awan berjalur */}
        {[[980, 170, 420, 1, 0], [1420, 96, 360, 0.8, 0.4]].map(([x, y, w, s, p], i) => <path key={i} d={cloud(x + 30 * wave(t, 1, p), y, w, s)} fill={CR} {...li} strokeWidth={4} />)}
        {/* tanah */}
        <path d={`M0 850C400 830 900 862 1200 850C1500 838 1700 862 ${W} 850V${H}H0Z`} fill="url(#gr)" {...li} strokeWidth={5} /><path d={Array.from({length: 34}, (_, i) => { const x = (i * 397) % W, y = 890 + ((i * 71) % 170); return `M${x} ${y}l-6 -22M${x + 8} ${y}l2 -28M${x + 16} ${y}l10 -20`; }).join('')} stroke={INK} strokeWidth={3.4} strokeLinecap="round" opacity={0.65} />
        {/* rumah: dinding, tiang, tangga */}
        <g><path d="M-10 -10H372V560H-10Z" fill="#a8683e" {...li} /><path d={Array.from({length: 9}, (_, i) => `M${i * 42} 0V556`).join('')} stroke={INK} strokeWidth={3.4} opacity={0.75} /><path d="M40 120H250V430H40Z" fill={IND} {...li} strokeWidth={8} /><path d={Array.from({length: 6}, (_, i) => `M${70 + i * 32} 124V426`).join('')} stroke={OCH} strokeWidth={11} /><path d="M20 430H270V462H20ZM20 92H270V122H20Z" fill={OCH} {...li} />
          <path d="M-10 556H420V600H-10Z" fill="#7a4428" {...li} /><path d="M40 600V880H82V600ZM330 600V880H368V600Z" fill="#7a4428" {...li} /><path d="M-10 -40L470 -40L400 44H-10Z" fill="#6b3a2a" {...li} /><path d={Array.from({length: 11}, (_, i) => `M${20 + i * 42} -30l-14 70`).join('')} stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${120 + i * 26} ${618 + i * 64}H${350 + i * 26}V${642 + i * 64}H${120 + i * 26}Z`} fill={i % 2 ? '#c88a52' : OCH} {...li} />)}<path d="M108 598L222 876H254L140 598ZM336 598L450 876H482L368 598Z" fill="#935330" {...li} /></g>
        {/* tempayan */}
        <ellipse cx={612} cy={935} rx={215} ry={24} fill={INK} opacity={0.4} />
        <path d="M480 600C400 660 392 800 470 894C500 926 718 926 748 894C826 800 818 660 738 600Z" fill="url(#jr)" {...li} strokeWidth={8} />
        <path d="M426 716C500 744 720 744 792 716L796 752C720 784 500 784 424 752Z" fill={CR} {...li} strokeWidth={4} /><path d={Array.from({length: 9}, (_, i) => `M${446 + i * 38} ${742 + 11 * Math.sin((i / 8) * Math.PI)}q10 -16 20 0t20 0`).join('')} stroke={IND} strokeWidth={6} fill="none" /><path d="M440 810C520 838 700 838 780 810" stroke={INK} strokeWidth={4} fill="none" opacity={0.8} /><path d="M452 640C430 690 424 720 428 700" stroke="#ef9a74" strokeWidth={12} fill="none" strokeLinecap="round" />
        <ellipse cx={609} cy={598} rx={146} ry={34} fill="#5e2019" {...li} strokeWidth={8} /><ellipse cx={609} cy={606} rx={122} ry={22} fill={IND} />{[0, 1].map((i) => { const p = (t * 3 + i / 2) % 1; return <ellipse key={i} cx={575} cy={606} rx={16 + p * 84} ry={3 + p * 15} fill="none" stroke={CR} strokeWidth={4} opacity={(1 - p) * (0.35 + 0.65 * (t > 0.2 && t < 0.5 ? 1 : 0))} />; })}
        {/* batu basuh kaki */}
        <path d="M800 900C830 868 1040 864 1090 896C1120 926 1060 958 940 960C840 960 780 936 800 900Z" fill="#94a3a6" {...li} strokeWidth={7} /><path d="M830 898C870 882 1010 880 1060 900" stroke={CR} strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" /><path d="M840 932l60 10M960 946l60 -8M1030 926l30 -6" stroke={INK} strokeWidth={4} opacity={0.6} />
        {/* air */}
        {h > 0.01 && tl < 0.99 && <g><path d={stream(0, 19, 15)} fill={AQ} {...li} strokeWidth={5} /><path d={stream(-3, 4, 3)} fill={CR} /></g>}
        {sp > 0.1 && Array.from({length: 11}, (_, i) => { const p = (t * 16 + i * 0.618) % 1, d = (i % 2 ? 1 : -1) * (26 + ((i * 37) % 90)); return <circle key={i} cx={px + 48 + d * p * 1.3} cy={gy - 6 - 260 * p * (1 - p) * (0.5 + (i % 3) * 0.25)} r={10 * (1 - p) + 2} fill={CR} stroke={INK} strokeWidth={3.4} opacity={sp} />; })}
        {/* gayung tempurung */}
        <g transform={`translate(${lx} ${ly}) rotate(${la})`}>
          <path d="M-30 6C-130 -60 -220 -110 -330 -150" stroke={INK} strokeWidth={27} fill="none" strokeLinecap="round" /><path d="M-30 6C-130 -60 -220 -110 -330 -150" stroke={OCH} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-300 -140L-286 -116M-280 -132L-266 -108" stroke={INK} strokeWidth={4} />
          <path d="M-62 -6C-64 74 66 78 66 -6Z" fill="#5a3724" {...li} strokeWidth={7} /><path d="M-40 26C-30 50 0 58 24 52" stroke="#a8764e" strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={2} cy={-6} rx={64} ry={17} fill={filled ? AQ : '#33201a'} {...li} strokeWidth={6} />{filled && <path d="M-34 -8C-10 -16 20 -14 40 -6" stroke={CR} strokeWidth={5} fill="none" strokeLinecap="round" />}
        </g>
        {t > 0.4 && t < 0.62 && Array.from({length: 4}, (_, i) => { const p = (t * 20 + i / 4) % 1; return <path key={i} d={`M${lx - 26 + i * 20} ${ly + 66 + p * p * 170}q-7 14 0 19q7 -5 0 -19Z`} fill={AQ} stroke={INK} strokeWidth={3} opacity={Math.min(1, (t - 0.4) * 30, (0.62 - t) * 30) * (1 - p)} />; })}
        <rect width={W} height={H} fill="url(#gn)" /><rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke={INK} strokeWidth={7} />
      </svg>
    </AbsoluteFill>
  );
};
