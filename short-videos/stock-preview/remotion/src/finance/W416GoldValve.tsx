import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan rentas: roda injap dibuka, emas cair mengalir ke paip bawah kota dan lampu bangunan menyala. */
const S = (x: number) => 1 / (1 + Math.exp(-x));
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
type P = [number, number][];
const len = (p: P) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
const MAIN: P = [[560, 760], [960, 760]], BR: P[] = [[[960, 760], [1190, 760], [1190, 560]], [[960, 760], [1450, 760], [1450, 560]], [[960, 760], [1720, 760], [1720, 560]], [[960, 760], [960, 930], [1850, 930], [1850, 560]]];
const d = (p: P) => 'M' + p.map((q) => q.join(' ')).join('L');
const ROCK = (() => { const r = mulberry32(3); return Array.from({length: 60}, () => [r() * W, 600 + r() * 470, 10 + r() * 34, r() * 180, r()]); })();
const BLD = [[1110, 190, 160], [1360, 290, 180], [1630, 230, 170], [1810, 160, 110]];
export const W416GoldValve: React.FC = () => {
  const t = useT(), op = S((t - 0.18) * 40) * (1 - S((t - 0.86) * 50)), rot = 300 * ez((t - 0.06) / 0.2) - 300 * ez((t - 0.8) / 0.16);
  const fill = (a: number, b: number) => ez((t - a) / (b - a)) , dr = (a: number) => ez((t - a) / 0.1);
  const seg = (p: P, a: number, b: number, w: number, k: string) => { const L = len(p), f = fill(a, b), o = 0.85 < t ? dr(0.87) : 0; return f > 0.001 && o < 0.999 ? <g key={k} fill="none" strokeLinejoin="round"><path d={d(p)} stroke="url(#gold)" strokeWidth={w} strokeDasharray={`${L * (f - o)} ${L * 2}`} strokeDashoffset={-L * o} /><path d={d(p)} stroke="#fff3b8" strokeWidth={w * 0.16} strokeDasharray={f > 0.99 && o < 0.01 ? '46 74' : `0 ${L * 2}`} strokeDashoffset={-120 * 12 * t} opacity={0.75} transform={`translate(0 ${-w * 0.2})`} /></g> : null; };
  const lvl = 0.86 - 0.3 * fill(0.24, 0.6) + 0.3 * ez((t - 0.84) / 0.15);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f2a3d" /><stop offset="1" stopColor="#4a5468" /></linearGradient><linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b3537" /><stop offset="0.5" stopColor="#2a2529" /><stop offset="1" stopColor="#171417" /></linearGradient>
        <linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="0" y1="560" x2="0" y2="960"><stop offset="0" stopColor="#ffd35a" /><stop offset="1" stopColor="#e2951f" /></linearGradient><linearGradient id="tank" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8b95a5" /><stop offset="0.3" stopColor="#dfe6ee" /><stop offset="1" stopColor="#525c6d" /></linearGradient><radialGradient id="wh" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#ff7a5c" /><stop offset="1" stopColor="#a8231d" /></radialGradient><radialGradient id="gw"><stop offset="0" stopColor="#ffcf57" stopOpacity="0.55" /><stop offset="1" stopColor="#ffcf57" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={560} fill="url(#sky)" />{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 131) % 380} r={1.6 + (i % 3)} fill="#dbe6ff" opacity={0.25 + 0.35 * (0.5 + 0.5 * wave(t, 1 + (i % 3), i * 0.17))} />)}
      <path d="M0 540V470H90V420H170V480H260V400H330V540ZM420 540V450H520V390H600V540Z" fill="#2c374b" />
      <rect y={556} width={W} height={530} fill="url(#soil)" /><path d="M0 700C300 670 700 730 1100 690S1700 720 1920 680V760C1600 800 1200 760 900 790S300 740 0 780Z" fill="#4a3f3c" opacity={0.6} /><path d="M0 900C400 870 800 940 1200 900S1700 910 1920 890V960C1500 990 900 940 0 980Z" fill="#0f0d10" opacity={0.5} />
      {ROCK.map(([x, y, s, a, p], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${a})`} d={`M${-s} 0L${-s * 0.4} ${-s * 0.6}L${s * 0.5} ${-s * 0.5}L${s} ${s * 0.1}L${s * 0.3} ${s * 0.6}L${-s * 0.6} ${s * 0.5}Z`} fill={p > 0.5 ? '#5a4f50' : '#1c181c'} opacity={0.7} />)}
      {/* paip */}
      <g fill="none" strokeLinejoin="round">{[MAIN, ...BR].map((p, i) => <path key={i} d={d(p)} stroke="#0e0c10" strokeWidth={i ? 74 : 112} />)}{[MAIN, ...BR].map((p, i) => <path key={i} d={d(p)} stroke="#7f8a9b" strokeWidth={i ? 64 : 102} />)}{[MAIN, ...BR].map((p, i) => <path key={i} d={d(p)} stroke="#1e2028" strokeWidth={i ? 44 : 78} />)}</g>
      <circle cx={1300} cy={760} r={400} fill="url(#gw)" opacity={op * 0.8} />
      {seg([[740, 760], [980, 760]], 0.2, 0.3, 78, 'm')}{BR.map((p, i) => seg(p, 0.28 + (i === 3 ? 0 : 0.02), 0.44 + i * 0.05, 44, 'b' + i))}
      <path d="M560 760H700" stroke="url(#gold)" strokeWidth={78} />
      {[[1190, 640], [1450, 640], [1720, 640], [1850, 740], [1320, 760], [1580, 760], [1300, 930], [1600, 930]].map(([x, y], i) => <rect key={i} x={x - (i > 3 ? 11 : 41)} y={y - (i > 3 ? 41 : 11)} width={i > 3 ? 22 : 82} height={i > 3 ? 82 : 22} rx={5} fill="#aeb8c6" stroke="#0e0c10" strokeWidth={4} />)}
      {/* tangki */}
      <g><rect x={150} y={616} width={420} height={352} rx={46} fill="url(#tank)" stroke="#0e0c10" strokeWidth={8} /><rect x={182} y={648} width={356} height={288} rx={26} fill="#1e2028" /><clipPath id="tk"><rect x={182} y={648} width={356} height={288} rx={26} /></clipPath><g clipPath="url(#tk)"><path d={'M182 940' + Array.from({length: 24}, (_, i) => `L${182 + i * 15.6} ${936 - 288 * lvl + 7 * wave(t, 2, -i / 12)}`).join('') + 'V940Z'} fill="url(#gold)" />{Array.from({length: 9}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.21) % 1; return <circle key={i} cx={210 + i * 36} cy={930 - u * 288 * lvl * 0.9} r={4 + (i % 4) * 2.4} fill="#fff3b8" opacity={0.6 * Math.sin(Math.PI * u)} />; })}</g><path d="M204 672V900" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.25} /><path d="M700 712V808" stroke="#0e0c10" strokeWidth={6} opacity={0} /></g>
      {/* injap */}
      <g transform="translate(720 760)"><path d="M-66 -66L66 66V-66L-66 66Z" fill="#aeb8c6" stroke="#0e0c10" strokeWidth={8} strokeLinejoin="round" /><rect x={-84} y={-72} width={24} height={144} rx={6} fill="#dfe6ee" stroke="#0e0c10" strokeWidth={6} /><rect x={60} y={-72} width={24} height={144} rx={6} fill="#dfe6ee" stroke="#0e0c10" strokeWidth={6} />
        <rect x={-15} y={-330 - 20 * op} width={30} height={330 + 20 * op} fill="#dfe6ee" stroke="#0e0c10" strokeWidth={6} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M-15 ${-84 - i * 22 - 20 * op}l30 -8`} stroke="#6b7687" strokeWidth={4} />)}<circle r={24} fill="#dfe6ee" stroke="#0e0c10" strokeWidth={6} />
        <g transform={`translate(0 ${-352 - 20 * op})`}><g transform={`rotate(${rot})`}><circle r={104} fill="none" stroke="#0e0c10" strokeWidth={44} /><circle r={104} fill="none" stroke="url(#wh)" strokeWidth={30} />{[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M-94 0H94" stroke="#0e0c10" strokeWidth={26} /><path d="M-94 0H94" stroke="#c93328" strokeWidth={14} /></g>)}{Array.from({length: 6}, (_, i) => <circle key={i} cx={Math.cos(i * 1.047 + 0.52) * 104} cy={Math.sin(i * 1.047 + 0.52) * 104} r={9} fill="#ffb09a" />)}</g><circle r={32} fill="url(#wh)" stroke="#0e0c10" strokeWidth={7} /><circle r={11} fill="#dfe6ee" /></g></g>
      {/* bangunan */}
      {BLD.map(([x, h, w], i) => { const on = ez((t - 0.44 - i * 0.05) / 0.05) * (1 - ez((t - 0.89) / 0.06)); return <g key={i}><rect x={x} y={560 - h} width={w} height={h} fill={i % 2 ? '#5d6a80' : '#6e7b92'} /><rect x={x + w * 0.72} y={560 - h} width={w * 0.28} height={h} fill="#000" opacity={0.2} />{Array.from({length: Math.floor((h - 30) / 38) * Math.floor((w - 24) / 34)}, (_, k) => { const c = Math.floor((w - 24) / 34); return <rect key={k} x={x + 18 + (k % c) * 34} y={582 - h + Math.floor(k / c) * 38} width={20} height={24} fill={on > 0.03 + ((k * 7) % 9) / 10 ? '#ffd35a' : '#2a3346'} />; })}<path d={`M${x - 10} 556H${x + w + 10}`} stroke="#ffd35a" strokeWidth={6} opacity={on} /></g>; })}
      <rect y={552} width={W} height={12} fill="#7d8a72" />
    </svg></AbsoluteFill>
  );
};
