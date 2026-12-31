import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro batang getah: susu getah mengalir sepanjang torehan serong, menitis dari pancur ke mangkuk seramik. */
const TX0 = 140, TX1 = 1120;
const BARK = (() => { const r = mulberry32(42), o: {d: string; w: number; c: number; o: number}[] = []; for (let i = 0; i < 520; i++) { let x = TX0 + r() * (TX1 - TX0), y = r() * 1140 - 30; let d = `M${x.toFixed(1)} ${y.toFixed(1)}`; const n = 3 + Math.floor(r() * 5); for (let k = 0; k < n; k++) { x += (r() - 0.5) * 20; y += 14 + r() * 34; d += `L${x.toFixed(1)} ${y.toFixed(1)}`; } o.push({d, w: 1.5 + r() ** 2 * 8, c: Math.floor(r() * 5), o: 0.22 + r() * 0.5}); } return o; })();
const LICH = (() => { const r = mulberry32(43); return Array.from({length: 34}, () => { const x = TX0 + r() * (TX1 - TX0), y = r() * H, s = 14 + r() * 58; return {x, y, c: r() > 0.5 ? '#b9c7a2' : '#8fa58a', p: 'M' + Array.from({length: 13}, (_, i) => { const a = (i / 13) * TAU, q = s * (0.66 + r() * 0.5); return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * 0.8 * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z', o: 0.16 + r() * 0.24}; }); })();
const BOK = (() => { const r = mulberry32(44); return Array.from({length: 30}, () => ({x: 1100 + r() * 860, y: r() * 1000, r: 26 + r() * 90, c: ['#b9d67a', '#8fbf6a', '#e9efb0', '#6fa85c'][Math.floor(r() * 4)], p: r()})); })();
/** Torehan: garis serong dari kiri atas ke kanan bawah. */
const CUT = (u: number): [number, number] => [250 + 640 * u, 250 + 300 * u + 26 * Math.sin(u * Math.PI)];
const cutD = (dy: number, a = 0, b = 1) => 'M' + Array.from({length: 31}, (_, i) => { const [x, y] = CUT(a + ((b - a) * i) / 30); return `${x.toFixed(1)} ${(y + dy).toFixed(1)}`; }).join('L');
const SPX = 902, SPY = 640, CUPY = 860;

export const F042RubberTap: React.FC = () => {
  const t = useT(), DP = 5;
  const drops = [0, 1].map((k) => (DP * t + k * 0 + k) % 1).slice(0, 1), u = drops[0]; // 0..0.45 membesar, 0.45..0.75 jatuh, kemudian riak
  const gr = Math.min(1, u / 0.45), fall = Math.min(1, Math.max(0, (u - 0.45) / 0.27)), fy = SPY + 46 + (CUPY - SPY - 66) * fall * fall, rip = u > 0.72 ? (u - 0.72) / 0.28 : u < 0.4 ? 0.28 / 0.68 * 0 + (u + 0.28) / 0.68 : -1, rq = u > 0.72 ? (u - 0.72) / 0.68 : (u + 0.28) / 0.68;
  void rip;
  return (
    <AbsoluteFill style={{background: '#4f7a4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f42b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9e6a0" /><stop offset="0.4" stopColor="#7fae66" /><stop offset="1" stopColor="#28503a" /></linearGradient>
          <linearGradient id="f42t"><stop offset="0" stopColor="#3f352c" /><stop offset="0.2" stopColor="#7a6a5a" /><stop offset="0.55" stopColor="#b3a28c" /><stop offset="0.8" stopColor="#8f7f6c" /><stop offset="1" stopColor="#4a3f34" /></linearGradient>
          <linearGradient id="f42w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d69a62" /><stop offset="1" stopColor="#a5683a" /></linearGradient>
          <radialGradient id="f42c" cx="0.35" cy="0.25" r="0.95"><stop offset="0" stopColor="#d98b5a" /><stop offset="0.5" stopColor="#a3502c" /><stop offset="1" stopColor="#4f2112" /></radialGradient>
          <radialGradient id="f42m" cx="0.4" cy="0.3"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#f6f3e6" /><stop offset="1" stopColor="#d2ccb4" /></radialGradient>
          <linearGradient id="f42r"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#f3ffc4" stopOpacity="0.5" /></linearGradient>
          <linearGradient id="f42d"><stop offset="0" stopColor="#c9c2aa" /><stop offset="0.35" stopColor="#ffffff" /><stop offset="1" stopColor="#dcd6c0" /></linearGradient>
          <clipPath id="f42k"><path d={`M${TX0} -10C${TX0 - 22} 300 ${TX0 + 16} 700 ${TX0 - 30} ${H + 10}H${TX1 + 46}C${TX1 - 10} 740 ${TX1 + 20} 320 ${TX1 - 6} -10Z`} /></clipPath>
          <filter id="f42bl"><feGaussianBlur stdDeviation="8" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#f42b)" />
        {/* barisan pokok jauh, kabur */}
        <g filter="url(#f42bl)">{[[1300, 60, '#5a6f4c'], [1440, 40, '#6a8058'], [1545, 28, '#7d9468'], [1625, 20, '#8fa678'], [1760, 74, '#4d6243'], [40, 60, '#4d6243']].map(([x, w, c], i) => <g key={i}><rect x={x as number} y={-20} width={w as number} height={960 - (w as number) * -1.2} fill={c as string} /><path d={`M${x} ${430 + i * 14}l${w} ${(w as number) * 0.5}`} stroke="#f3f0de" strokeWidth={(w as number) * 0.13} /></g>)}<path d="M1100 930C1400 900 1700 920 1940 890V1100H1100Z" fill="#3b6340" /></g>
        {BOK.map((b, i) => <circle key={i} cx={b.x + 16 * wave(t, 1, b.p)} cy={b.y + 12 * wave(t, 1, b.p + 0.3)} r={b.r} fill={b.c} opacity={0.17 + 0.09 * wave(t, 2, b.p)} />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M${1950 - i * 130} -40h110L${1240 - i * 60 + 30 * wave(t, 1, i / 3)} 1100h-190Z`} fill="#fbffd0" opacity={0.11 + 0.05 * wave(t, 1, i * 0.3)} />)}
        {/* batang */}
        <g clipPath="url(#f42k)"><rect x={60} y={-20} width={1200} height={H + 40} fill="url(#f42t)" />
          {LICH.map((l, i) => <path key={i} d={l.p} fill={l.c} opacity={l.o} />)}
          {BARK.map((b, i) => <g key={i}><path d={b.d} stroke={['#2e241c', '#443629', '#5b4a3a', '#221a14', '#d9c8ac'][b.c]} strokeWidth={b.w} fill="none" opacity={b.o} strokeLinecap="round" strokeLinejoin="round" />{b.w > 4 && b.c < 4 ? <path d={b.d} stroke="#e9dabd" strokeWidth={b.w * 0.35} fill="none" opacity={b.o * 0.6} transform="translate(-4 -1)" strokeLinecap="round" /> : null}</g>)}
          {/* panel torehan */}
          <path d={cutD(-210) + 'L' + cutD(12).slice(1).split('L').reverse().join('L') + 'Z'} fill="#8f6a48" /><path d={cutD(-200) + 'L' + cutD(6).slice(1).split('L').reverse().join('L') + 'Z'} fill="#b08258" />{Array.from({length: 12}, (_, i) => <path key={i} d={cutD(-190 + i * 16)} stroke={i % 2 ? '#7a5638' : '#d3a878'} strokeWidth={3.500} fill="none" opacity={0.6} />)}
          <path d={cutD(2)} stroke="#4a2a16" strokeWidth={42} fill="none" strokeLinecap="round" /><path d={cutD(-7)} stroke="url(#f42w)" strokeWidth={30} fill="none" strokeLinecap="round" />
          <path d={`M${CUT(1)[0]} ${CUT(1)[1]}L${SPX - 14} ${SPY - 14}`} stroke="#4a2a16" strokeWidth={36} strokeLinecap="round" /><path d={`M${CUT(1)[0]} ${CUT(1)[1] - 4}L${SPX - 14} ${SPY - 16}`} stroke="#b57848" strokeWidth={25} strokeLinecap="round" />
          {/* aliran susu getah */}
          <path d={cutD(6)} stroke="#b9b096" strokeWidth={19} fill="none" strokeLinecap="round" /><path d={cutD(3)} stroke="#fffef8" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${CUT(1)[0]} ${CUT(1)[1] + 3}L${SPX - 14} ${SPY - 8}`} stroke="#fffef8" strokeWidth={14} strokeLinecap="round" />
          {Array.from({length: 11}, (_, i) => { const v = (3 * t + i / 11) % 1, [x, y] = CUT(v), [x2, y2] = CUT(Math.min(1, v + 0.02)), a = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI || 26; return <g key={i} transform={`translate(${x} ${y + 3}) rotate(${a})`} opacity={Math.min(1, v * 10, (1 - v) * 10)}><ellipse rx={30} ry={11.500} fill="#fff" /><ellipse cx={-3} cy={6} rx={24} ry={4} fill="#d6cfb8" /><ellipse cx={-6} cy={-4} rx={14} ry={3} fill="#fff" /></g>; })}
          {/* lelehan kecil dari torehan atas */}
          {[0.18, 0.46, 0.7].map((q, i) => { const [x, y] = CUT(q), l = 26 + 12 * wave(t, 1, i / 3); return <path key={i} d={`M${x - 8} ${y + 8}C${x - 6} ${y + 20} ${x - 7} ${y + l} ${x} ${y + l + 6}C${x + 7} ${y + l} ${x + 6} ${y + 20} ${x + 8} ${y + 8}Z`} fill="#fbf9ee" />; })}
          <rect x={60} y={-20} width={1200} height={H + 40} fill="url(#f42r)" opacity={0.4 + 0.12 * wave(t, 1)} />
          {/* bayang mangkuk */}
          <ellipse cx={870} cy={960} rx={230} ry={150} fill="#1a110a" opacity={0.45} filter="url(#f42bl)" /></g>
        {/* dawai + pancur */}
        <path d={`M150 846C400 890 640 900 780 880M1010 880C1060 872 1100 860 1128 846`} stroke="#2e2a28" strokeWidth={8} fill="none" /><path d={`M150 843C400 887 640 897 780 877`} stroke="#b7b2ac" strokeWidth={2.600} fill="none" />
        <path d={`M${SPX - 44} ${SPY - 36}L${SPX + 26} ${SPY + 4}L${SPX + 14} ${SPY + 36}L${SPX - 58} ${SPY + 2}Z`} fill="#6f7478" stroke="#33383b" strokeWidth={4} /><path d={`M${SPX - 42} ${SPY - 32}L${SPX + 22} ${SPY + 4}`} stroke="#dfe5e8" strokeWidth={6} strokeLinecap="round" /><path d={`M${SPX - 44} ${SPY - 18}L${SPX + 12} ${SPY + 16}`} stroke="#fffef8" strokeWidth={13} strokeLinecap="round" />
        {/* titisan */}
        {u < 0.45 ? <path transform={`translate(${SPX + 13} ${SPY + 22})`} d={`M-9 0C-9 ${10 * gr} ${-7 - 9 * gr} ${20 * gr} ${-6 - 11 * gr} ${30 * gr}C${-6 - 11 * gr} ${46 * gr + 4} ${6 + 11 * gr} ${46 * gr + 4} ${6 + 11 * gr} ${30 * gr}C${7 + 9 * gr} ${20 * gr} 9 ${10 * gr} 9 0Z`} fill="url(#f42d)" /> : fall < 1 ? <g transform={`translate(${SPX + 13} ${fy})`}><path d={`M0 ${-26 - 12 * (1 - fall)}C9 -10 17 2 17 12A17 17 0 0 1 -17 12C-17 2 -9 -10 0 ${-26 - 12 * (1 - fall)}Z`} fill="url(#f42d)" /><ellipse cx={-6} cy={8} rx={4} ry={7} fill="#fff" /></g> : null}
        {/* mangkuk */}
        <g transform={`translate(895 ${CUPY})`}><path d="M-172 -8C-168 100 -116 186 0 190C116 186 168 100 172 -8Z" fill="url(#f42c)" /><path d="M-140 60C-124 120 -80 160 -30 172" stroke="#f0b88a" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.75} /><path d="M-168 26C-90 70 90 70 168 26" stroke="#5f2a16" strokeWidth={5} fill="none" opacity={0.7} /><ellipse cy={-8} rx={176} ry={48} fill="#c9764a" /><ellipse cy={-5} rx={160} ry={40} fill="#5f2a16" /><ellipse cy={6} rx={150} ry={33} fill="url(#f42m)" />
          {rq > 0 && rq < 1 ? [0, 0.16].map((d) => { const q = rq - d; return q > 0 && q < 1 ? <ellipse key={d} cx={18} cy={4} rx={12 + 116 * q} ry={(12 + 116 * q) * 0.22} fill="none" stroke="#c9c1a6" strokeWidth={6 * (1 - q)} opacity={1 - q} /> : null; }) : null}
          {u > 0.72 && u < 0.95 ? [-1, 0, 1].map((d) => { const q = (u - 0.72) / 0.23; return <circle key={d} cx={18 + d * 34 * q} cy={2 - (70 - Math.abs(d) * 20) * q * (1 - q) * 2} r={(d ? 5 : 7) * (1 - q * 0.4)} fill="#fff" />; }) : null}
          <ellipse cx={-70} cy={0} rx={44} ry={7} fill="#fff" opacity={0.9} /><path d="M-174 -8A176 48 0 0 0 174 -8" stroke="#f0b88a" strokeWidth={5} fill="none" opacity={0.7} /></g>
        {/* semut kecil berjalan di kulit */}
        {[0, 1, 2].map((i) => { const v = (t + i * 0.05) % 1, x = 420 + 16 * Math.sin(v * 14), y = 1100 - 1200 * v; return <g key={i} transform={`translate(${x} ${y}) rotate(${-90 + 30 * Math.cos(v * 14)})`}><path d={`M-6 -3l${-4 + 3 * wave(t, 40, i * 0.3)} -9M2 -3l${3 * wave(t, 40, 0.5)} -9M-6 3l${-4 + 3 * wave(t, 40, 0.5)} 9M2 3l${3 * wave(t, 40, i * 0.3)} 9`} stroke="#1c100a" strokeWidth={2} /><ellipse cx={-10} rx={9} ry={5.500} fill="#2e160c" /><ellipse rx={5} ry={4} fill="#2e160c" /><circle cx={9} r={5} fill="#2e160c" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
