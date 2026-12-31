import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lebuh raya subuh berkabus; papan amaran bergambar sampul muncul di tepi jalan. */
const VX = 760, VY = 520;
const pr = (x: number, z: number): [number, number] => [VX + (x * 620) / z, VY + 330 / z];
const r0 = mulberry32(143);
const TR = Array.from({length: 11}, (_, i) => ({x: 1050 + i * 92, h: 90 + r0() * 130, p: r0()})), TL = Array.from({length: 9}, (_, i) => ({x: -20 + i * 70, h: 60 + r0() * 100, p: r0()}));

export const Y143FogRoadSign: React.FC = () => {
  const t = useT();
  const amb = Math.max(0, wave(t, 5)) ** 0.5;
  const pine = (x: number, y: number, h: number, c: string, k: number) => <path key={k} d={`M${x} ${y - h}L${x + h * 0.16} ${y - h * 0.66}H${x + h * 0.08}L${x + h * 0.25} ${y - h * 0.33}H${x + h * 0.12}L${x + h * 0.32} ${y}H${x - h * 0.32}L${x - h * 0.12} ${y - h * 0.33}H${x - h * 0.25}L${x - h * 0.08} ${y - h * 0.66}H${x - h * 0.16}Z`} fill={c} />;
  const N = 10;
  return (
    <AbsoluteFill style={{background: '#b9c3c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f909b" /><stop offset=".45" stopColor="#c6cdcf" /><stop offset=".6" stopColor="#e6e0d3" /></linearGradient><linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9bfc0" /><stop offset=".3" stopColor="#6d7478" /><stop offset="1" stopColor="#2f353a" /></linearGradient><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bcc4c0" /><stop offset="1" stopColor="#4c5a4e" /></linearGradient>
          <radialGradient id="fg"><stop offset="0" stopColor="#eef0ee" stopOpacity=".85" /><stop offset="1" stopColor="#eef0ee" stopOpacity="0" /></radialGradient><linearGradient id="yl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd94a" /><stop offset="1" stopColor="#f0a814" /></linearGradient><radialGradient id="am"><stop offset="0" stopColor="#ffbf3a" stopOpacity=".9" /><stop offset="1" stopColor="#ff9f1a" stopOpacity="0" /></radialGradient><linearGradient id="ps" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d777e" /><stop offset=".4" stopColor="#d5dde1" /><stop offset="1" stopColor="#525b61" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <path d="M0 500C160 430 300 470 420 490C560 440 700 500 900 480C1100 430 1300 480 1500 440C1700 410 1820 450 1920 430V560H0Z" fill="#a9b4b8" opacity={0.7} />
        {TR.map((q, i) => pine(q.x, 548, q.h, '#93a09f', i))}{TL.map((q, i) => pine(q.x, 544, q.h, '#9ba7a7', i))}
        <path d={`M0 ${VY + 14}H${W}V${H}H0Z`} fill="url(#gs)" />
        <path d={`M${pr(-1.05, 30).join(' ')}L${pr(1.05, 30).join(' ')}L${pr(1.05, 0.5).join(' ')}L${pr(-1.05, 0.5).join(' ')}Z`} fill="url(#rd)" />
        {[-0.94, 0.94].map((x) => <path key={x} d={`M${pr(x - 0.025, 30).join(' ')}L${pr(x + 0.025, 30).join(' ')}L${pr(x + 0.025, 0.5).join(' ')}L${pr(x - 0.025, 0.5).join(' ')}Z`} fill="#eceee8" opacity={0.8} />)}
        {Array.from({length: N}, (_, i) => { const z = 0.55 + (((i - t * 6) % N) + N) % N, a = z + 0.42; return <path key={i} d={`M${pr(-0.03, a).join(' ')}L${pr(0.03, a).join(' ')}L${pr(0.03, z).join(' ')}L${pr(-0.03, z).join(' ')}Z`} fill="#fff" opacity={Math.min(0.9, (N - z) * 0.3)} />; }).reverse()}
        {/* tiang penanda tepi */}
        {Array.from({length: N * 2}, (_, i) => { const s = i % 2 ? 1 : -1, j = Math.floor(i / 2), z = 0.55 + (((j - t * 6) % N) + N) % N, [x, y] = pr(1.22 * s, z), h = 150 / z, w = 17 / z; return <g key={i} opacity={Math.min(1, (N - z) * 0.2)}><rect x={x - w / 2} y={y - h} width={w} height={h} fill="#e9ecea" /><rect x={x - w / 2} y={y - h * 0.86} width={w} height={h * 0.2} fill="#e0493a" /></g>; })}
        {/* kabus jauh */}
        {Array.from({length: 7}, (_, i) => { const x = (((i * 420 + t * 840) % 2940) + 2940) % 2940 - 500; return <ellipse key={i} cx={x} cy={530 + (i % 2) * 26} rx={430} ry={92} fill="url(#fg)" opacity={0.9} />; })}
        {/* papan amaran */}
        <g transform={`rotate(${wave(t, 1) * 0.7} 1420 1080)`}>
          <ellipse cx={1440} cy={1050} rx={190} ry={26} fill="#20282a" opacity={0.4} /><rect x={1398} y={560} width={44} height={500} fill="url(#ps)" />
          <g transform="translate(1420 390)"><circle r={470} fill="url(#am)" opacity={amb * 0.4} /><path d="M-262 -232H262" stroke="#59646b" strokeWidth={24} strokeLinecap="round" />
            <g transform="rotate(45)"><rect x={-232} y={-232} width={464} height={464} rx={46} fill="#1f2a30" opacity={0.3} transform="translate(26 4)" /><rect x={-232} y={-232} width={464} height={464} rx={46} fill="url(#yl)" /><rect x={-212} y={-212} width={424} height={424} rx={34} fill="none" stroke="#20252a" strokeWidth={13} /></g>
            <g transform="translate(0 16)"><rect x={-146} y={-84} width={292} height={190} rx={16} fill="#20252a" /><path d="M-128 -62L0 36L128 -62M-128 86L-44 14M128 86L44 14" stroke="#ffcb30" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g><path d="M0 -206L52 -116H-52Z" fill="#20252a" stroke="#20252a" strokeWidth={12} strokeLinejoin="round" /><path d="M0 -176V-146" stroke="#ffcb30" strokeWidth={11} strokeLinecap="round" /><circle cy={-128} r={5.5} fill="#ffcb30" />
            {[-1, 1].map((s) => { const o = s > 0 ? amb : Math.max(0, -wave(t, 5)) ** 0.5; return <g key={s} transform={`translate(${s * 262} -232)`}><circle r={150} fill="url(#am)" opacity={o} /><circle r={48} fill="#2a3136" /><circle r={38} fill={o > 0.2 ? '#ffb52e' : '#8a6420'} /><circle cx={-12} cy={-13} r={10} fill="#fff" opacity={0.3 + o * 0.6} /></g>; })}
            </g>
        </g>
        {/* kabus dekat */}
        {Array.from({length: 6}, (_, i) => { const x = (((i * 620 - t * 1240) % 3720) + 3720) % 3720 - 900; return <ellipse key={i} cx={x} cy={900 + (i % 2) * 90} rx={640} ry={150} fill="url(#fg)" opacity={0.5} />; })}
        {Array.from({length: 24}, (_, i) => { const a = (i * 0.618) % 1; return <circle key={i} cx={a * W} cy={400 + ((i * 97) % 600) + Math.sin(TAU * (t + a)) * 20} r={2 + (i % 3)} fill="#fff" opacity={0.35} />; })}
      </svg>
    </AbsoluteFill>
  );
};
