import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, lerp, seq, Sv} from './P0601StartCorral';

const Gear = ({x, y, R, n, a, c}: {x: number; y: number; R: number; n: number; a: number; c: string}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={'M' + seq(n, (i) => { const q = (i / n) * TAU, s = TAU / n; return [[q - s * 0.3, R - 20], [q - s * 0.17, R], [q + s * 0.17, R], [q + s * 0.3, R - 20]].map(([b, p]) => `${(Math.cos(b) * p).toFixed(1)} ${(Math.sin(b) * p).toFixed(1)}`).join('L'); }).join('L') + 'Z'} fill={c} /><circle r={R * 0.62} fill="#1a2733" />{seq(5, (i) => <rect key={i} x={-11} y={-R * 0.66} width={22} height={R * 0.66} fill={c} transform={`rotate(${i * 72})`} />)}<circle r={R * 0.24} fill="#e8b04a" /><circle r={R * 0.1} fill="#1a2733" /></g>;
/** Mesin tempa pingat, keratan sisi: engkol, acuan, tali suapan. */
export const P0703MedalMint: React.FC = () => {
  const t = useT(), N = 5, k = fr(t * N), press = k < 0.5 ? 0 : Math.sin(Math.PI * clamp((k - 0.5) / 0.42)) ** 1.4, mv = ease(clamp(k / 0.42)), cx = 1030, y = lerp(0, 168, press), hit = Math.exp(-(((k - 0.71) / 0.05) ** 2)), sh = hit * 5 * Math.sin(k * 300), GAP = 250, crank = k < 0.5 ? 0 : clamp((k - 0.5) / 0.42);
  const Coin = ({x, st}: {x: number; st: boolean}) => <g transform={`translate(${x} 748)`}><path d="M-78 0V18A78 17 0 0 0 78 18V0Z" fill={st ? '#a8601f' : '#8a5a34'} /><ellipse rx={78} ry={17} fill={st ? '#f2b25a' : '#c98a58'} /><ellipse rx={63} ry={12.5} fill="none" stroke={st ? '#a8601f' : '#a9703f'} strokeWidth={4} opacity={st ? 1 : 0.4} />{st && <path d="M0 -9L12 -2L34 -1L16 3L22 9L0 5L-22 9L-16 3L-34 -1L-12 -2Z" fill="#fff0c0" />}</g>;
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#33475a'], [1, '#18232e']]} /><G id="st" a={[0, 0, 1, 0]} s={[[0, '#55687a'], [0.3, '#c3d0db'], [0.6, '#8598a9'], [1, '#3f4f5e']]} /><G id="bd" a={[0, 0, 1, 0]} s={[[0, '#1f8f86'], [0.5, '#2fb0a4'], [1, '#156a64']]} /><G id="hot" r s={[[0, '#fff2c2', 0.95], [0.4, '#ff9a3c', 0.5], [1, '#ff7a1c', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(13, (i) => <path key={i} d={`M${i * 160} 0V${H}`} stroke="#3f5569" strokeWidth={3} opacity={0.4} />)}{seq(7, (i) => <path key={i} d={`M0 ${i * 160 + 20}H${W}`} stroke="#3f5569" strokeWidth={3} opacity={0.4} />)}
      <rect y={960} width={W} height={120} fill="#101921" /><path d="M0 960H1920" stroke="#e8b04a" strokeWidth={9} strokeDasharray="40 30" />
      <g transform={`translate(${sh} ${Math.abs(sh) * 0.5})`}>
        {/* rangka C dipotong */}
        <path d="M740 180H1420V330H1330V700H1420V960H700V820H1180V330H740Z" fill="url(#bd)" opacity={0} />
        <path d="M1180 130H1500V960H1180Z" fill="url(#bd)" /><path d="M720 130H1500V330H720Z" fill="url(#bd)" /><path d="M1210 360H1470V930H1210Z" fill="#12312f" />{seq(12, (i) => <path key={i} d={`M1210 ${380 + i * 48}l60 -40`} stroke="#2fb0a4" strokeWidth={3} opacity={0.35} />)}
        <Gear x={1340} y={500} R={104} n={14} a={-360 * t * N * (14 / 14)} c="#c9853a" /><Gear x={1340} y={720} R={120} n={16} a={360 * t * N * (14 / 16) * (16 / 14) + 11} c="#8fa3b5" />
        <path d="M750 160H1170V300H750Z" fill="#12312f" /><circle cx={cx} cy={232} r={60} fill="#8fa3b5" /><g transform={`rotate(${crank * 360} ${cx} 232)`}><circle cx={cx} cy={192} r={25} fill="#e8b04a" /><path d={`M${cx} 232V192`} stroke="#33475a" strokeWidth={16} /></g>
        {/* omboh */}
        <path d={`M${cx - 15} ${232 - 40 * Math.cos(crank * TAU)}L${cx - 22} ${400 + y}H${cx + 22}L${cx + 15} ${232 - 40 * Math.cos(crank * TAU)}Z`} fill="#c3d0db" /><rect x={cx - 104} y={330} width={44} height={250} fill="#3f4f5e" /><rect x={cx + 60} y={330} width={44} height={250} fill="#3f4f5e" /><rect x={cx - 60} y={384 + y} width={120} height={150} fill="url(#st)" /><path d={`M${cx - 92} ${530 + y}H${cx + 92}V${568 + y}H${cx + 82}V${580 + y}H${cx - 82}V${568 + y}H${cx - 92}Z`} fill="url(#st)" /><path d={`M${cx - 30} ${580 + y}l10 -10h40l10 10Z`} fill="#33475a" />
        {/* acuan bawah */}
        <rect x={cx - 118} y={800} width={236} height={160} fill="url(#st)" /><rect x={cx - 150} y={900} width={300} height={60} fill="#55687a" />
      </g>
      {/* tali suapan */}
      <rect x={-20} y={766} width={930} height={22} fill="#55687a" /><rect x={1152} y={766} width={800} height={22} fill="#55687a" /><rect x={908} y={770} width={246} height={26} fill="#8598a9" />{seq(20, (i) => { const x = ((i * 100 + (t * N * GAP * 4) / 10) % 2000) - 40; return Math.abs(x - cx) > 150 ? <circle key={i} cx={x} cy={800} r={20} fill="#2c3b49" stroke="#8598a9" strokeWidth={5} /> : null; })}
      {seq(10, (i) => { const x = cx - GAP * 5 + (i + mv) * GAP; return <Coin key={i} x={x} st={x > cx + 1 || (Math.abs(x - cx) <= 1 && (k > 0.71 || k < 0.1))} />; })}
      <path d="M1180 690H1500V796H1180Z" fill="url(#bd)" opacity={0.96} />{[1230, 1290, 1350].map((x, i) => <circle key={x} cx={x} cy={742} r={13} fill={i === Math.floor(k * 3) ? '#ffd36b' : '#12312f'} />)}
      <circle cx={cx} cy={752} r={230} fill="url(#hot)" opacity={hit} />{k > 0.7 && seq(18, (i) => { const u = clamp((k - 0.71) / 0.28), a = -Math.PI * (0.04 + (i / 17) * 0.92), v = 190 + 160 * fr(i * 0.618); return <path key={i} d={`M${cx + Math.cos(a) * v * u * 1.5} ${752 + Math.sin(a) * v * u + 200 * u * u}l${Math.cos(a) * 22} ${Math.sin(a) * 22}`} stroke="#ffd27a" strokeWidth={6 * (1 - u)} strokeLinecap="round" />; })}
      {/* tolok tekanan */}
      <g transform="translate(330 330)"><circle r={130} fill="#c3d0db" /><circle r={112} fill="#f4f7f9" />{seq(13, (i) => { const a = Math.PI * 0.75 + (i / 12) * Math.PI * 1.5; return <path key={i} d={`M${Math.cos(a) * 100} ${Math.sin(a) * 100}L${Math.cos(a) * 84} ${Math.sin(a) * 84}`} stroke={i > 9 ? '#e2563c' : '#33475a'} strokeWidth={6} />; })}<g transform={`rotate(${135 + 235 * press + 4 * wave(t, 10)})`}><path d="M-20 -6L78 0L-20 6Z" fill="#e2563c" /></g><circle r={13} fill="#33475a" /></g><path d="M330 462V560H700" stroke="#55687a" strokeWidth={18} fill="none" opacity={0.7} /><path d="M700 560H912V450" stroke="#55687a" strokeWidth={18} fill="none" opacity={0.7} />
    </Sv>
  );
};
