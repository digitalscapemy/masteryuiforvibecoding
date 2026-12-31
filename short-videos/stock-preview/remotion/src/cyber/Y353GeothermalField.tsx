import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan bumi loji geoterma: air sejuk turun, wap panas naik dari kebuk magma; satu telaga dipaksa melampau tekanan dan menjadi merah. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const layer = (y: number, s: number, a = 14) => { const r = mulberry32(s), p1 = r() * 6, p2 = r() * 6; let d = `M0 1080V${y}`; for (let i = 0; i <= 48; i++) d += `L${i * 40} ${(y + a * Math.sin(i * 0.23 + p1) + a * 0.5 * Math.sin(i * 0.61 + p2)).toFixed(1)}`; return `${d}V1080Z`; };
const LY = [[520, 1, '#8a5a3a'], [610, 2, '#74462f'], [710, 3, '#5d3428'], [810, 4, '#472622']] as const;
const ROCK = (() => { const r = mulberry32(12); return Array.from({length: 90}, () => { const x = r() * W, y = 560 + r() * 330, s = 7 + r() * 20; return {d: `M${x} ${y}l${s} ${-s * 0.7}l${s} ${s * 0.4}l${-s * 0.4} ${s * 0.8}l${-s * 1.1} ${s * 0.1}Z`, o: 0.12 + r() * 0.22}; }); })();
const WELL = [{x: 520, y: 890, hot: 0}, {x: 860, y: 905, hot: 1}, {x: 1190, y: 900, hot: 0}];
const BUB = (() => { const r = mulberry32(9); return Array.from({length: 26}, () => ({x: 80 + r() * 1760, p: r(), k: 1 + Math.floor(r() * 3), s: 7 + r() * 16})); })();
const mag = (y: number, a: number, k: number, t: number, sp: number, p: number) => { let d = `M0 1080V${y}`; for (let i = 0; i <= 48; i++) d += `L${i * 40} ${(y + a * Math.sin(6.283 * ((k * i) / 48 - sp * t + p)) + a * 0.5 * Math.sin(6.283 * ((k * 2 * i) / 48 + sp * t))).toFixed(1)}`; return `${d}V1080Z`; };
export const Y353GeothermalField: React.FC = () => {
  const t = useT(), al = ss(0.28, 0.42, t) * (1 - ss(0.7, 0.86, t)), pu = 0.6 + 0.4 * wave(t, 8);
  return (
    <AbsoluteFill style={{background: '#bfe0ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fb2cf" /><stop offset="0.5" stopColor="#e9f3ea" /></linearGradient><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd65a" /><stop offset="1" stopColor="#f2541b" /></linearGradient><radialGradient id="g"><stop offset="0" stopColor="#ff8a2a" stopOpacity="0.75" /><stop offset="1" stopColor="#ff8a2a" stopOpacity="0" /></radialGradient><radialGradient id="r"><stop offset="0" stopColor="#ff3b2a" stopOpacity="0.75" /><stop offset="1" stopColor="#ff3b2a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />
        <path d="M-20 520L330 300L470 372L640 250L700 250L980 470L1250 380L1560 210L1620 210L1940 440V600H-20Z" fill="#8fb3bd" /><path d="M640 250L700 250L770 306L716 330L676 306L630 336L574 296ZM1560 210L1620 210L1700 268L1640 290L1596 268L1540 300L1478 266Z" fill="#f6fbfa" /><path d="M-20 520Q480 420 960 490T1940 470V600H-20Z" fill="#7fa36a" />
        {/* wap menara */}
        {[[1430, 356, 0], [1560, 356, 1], [1690, 356, 0]].map(([x, y], j) => Array.from({length: 7}, (_, i) => { const k = (t * 2 + i / 7 + j * 0.31) % 1; return <circle key={`${j}${i}`} cx={x - k * 130 + 12 * Math.sin(k * 9 + i)} cy={y - k * 250} r={22 + k * 62} fill="#fff" opacity={0.8 * Math.sin(Math.PI * k)} />; }))}
        {/* lapisan bumi */}
        <path d={layer(506, 1)} fill="#5f8f4e" />{LY.map(([y, s, c]) => <g key={y}><path d={layer(y, s)} fill={c} /><path d={layer(y, s)} fill="none" stroke="#fff" strokeOpacity={0.13} strokeWidth={6} /></g>)}{ROCK.map((q, i) => <path key={i} d={q.d} fill="#f3d2a8" opacity={q.o} />)}
        {/* magma */}
        <ellipse cx={860} cy={1000} rx={1200} ry={230} fill="url(#g)" opacity={0.75 + 0.2 * wave(t, 2)} /><path d={mag(950, 15, 3, t, 1, 0)} fill="#a82c14" /><path d={mag(978, 15, 3, t, 2, 0.4)} fill="url(#m)" /><path d={mag(1024, 12, 4, t, 1, 0.7)} fill="#ffe27a" opacity={0.8} />{BUB.map((b, i) => { const k = (t * b.k + b.p) % 1; return <circle key={i} cx={b.x} cy={1080 - k * 110} r={b.s * Math.sin(Math.PI * k)} fill="#fff0b0" opacity={0.85} />; })}
        {/* retakan panas */}
        {[[300, 940], [690, 935], [1040, 940], [1500, 945], [1760, 935]].map(([x, y], i) => <path key={i} d={`M${x} ${y}l-16 -46l24 -30l-14 -44l18 -34`} stroke="#ff8a2a" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.5 + 0.4 * wave(t, 3, i * 0.21)} />)}
        {/* telaga */}
        <ellipse cx={860} cy={760} rx={190} ry={340} fill="url(#r)" opacity={al * pu * 0.9} />
        {WELL.map(({x, y, hot}, i) => { const h = hot * al, st = h > 0.4 ? '#ff4a36' : '#ffb27a'; return <g key={x}><path d={`M${x} 470V${y}`} stroke="#22303a" strokeWidth={62} /><path d={`M${x} 470V${y - 6}`} stroke="#d9e2e6" strokeWidth={50} /><path d={`M${x - 13} 470V${y - 10}`} stroke="#2f7fb5" strokeWidth={17} /><path d={`M${x + 13} 470V${y - 10}`} stroke={st} strokeWidth={17} /><path d={`M${x - 13} 470V${y - 12}`} stroke="#c9ecff" strokeWidth={8} strokeDasharray="20 28" strokeDashoffset={-t * 48 * 16} strokeLinecap="round" /><path d={`M${x + 13} ${y - 12}V470`} stroke="#fff5dc" strokeWidth={8} strokeDasharray="12 36" strokeDashoffset={-t * 48 * (22 + 4 * i)} strokeLinecap="round" />{[560, 660, 760, 860].map((q) => <rect key={q} x={x - 37} y={q} width={74} height={14} rx={4} fill="#22303a" />)}
          <g transform={`translate(${x + 5 * h * wave(t, 40)} 470)`}><rect x={-60} y={-18} width={120} height={26} rx={6} fill="#22303a" /><rect x={-26} y={-104} width={52} height={90} rx={7} fill={h > 0.4 ? '#d8321f' : '#e8b23a'} stroke="#22303a" strokeWidth={6} />{[-84, -44].map((q) => <rect key={q} x={-42} y={q} width={84} height={15} rx={5} fill="#22303a" />)}<g transform={`translate(0 -126) rotate(${t * 360 * (hot ? 4 : 1)})`}><circle r={29} fill="none" stroke="#c23a2a" strokeWidth={10} /><path d="M-29 0H29M0 -29V29" stroke="#c23a2a" strokeWidth={7} /><circle r={8} fill="#22303a" /></g></g>
          {hot > 0 && Array.from({length: 10}, (_, k) => { const q = (t * 6 + k / 10) % 1, sd = k % 2 ? 1 : -1; return <circle key={k} cx={x + sd * (34 + q * 150)} cy={410 - q * 130 + 20 * Math.sin(k)} r={11 + q * 40} fill={k % 3 ? '#fff' : '#ffb7a6'} opacity={al * 0.85 * (1 - q)} />; })}</g>; })}
        {/* paip ke loji */}
        <path d="M520 402H1330V440M860 402V390M1190 402V390" stroke="#22303a" strokeWidth={30} fill="none" strokeLinejoin="round" /><path d="M520 402H1330V440" stroke="#dfe7ea" strokeWidth={19} fill="none" strokeLinejoin="round" /><path d="M520 402H1330V440" stroke={al > 0.4 ? '#ff4a36' : '#ff9a4a'} strokeWidth={8} fill="none" strokeDasharray="22 26" strokeDashoffset={-t * 48 * 18} strokeLinecap="round" strokeLinejoin="round" />
        {/* loji */}
        <path d="M1290 520V436H1800V520Z" fill="#e7edf0" stroke="#22303a" strokeWidth={6} /><path d="M1290 436H1800V462H1290Z" fill="#2f7fb5" />{[1430, 1560, 1690].map((x) => <g key={x}><path d={`M${x - 52} 438L${x - 38} 362H${x + 38}L${x + 52} 438Z`} fill="#c5d2d8" stroke="#22303a" strokeWidth={6} strokeLinejoin="round" /><ellipse cx={x} cy={362} rx={38} ry={9} fill="#22303a" /><path d={`M${x - 30 * Math.cos(t * 6.283 * 12)} 361H${x + 30 * Math.cos(t * 6.283 * 12)}`} stroke="#fff" strokeWidth={6} /></g>)}{Array.from({length: 8}, (_, i) => <rect key={i} x={1316 + i * 60} y={476} width={34} height={26} rx={3} fill={al > 0.3 && (i + Math.floor(t * 30)) % 3 === 0 ? '#ff4a36' : '#ffd97a'} />)}
      </svg>
    </AbsoluteFill>
  );
};
