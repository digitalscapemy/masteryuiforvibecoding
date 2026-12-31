import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pastel krayon: gulungan jerami di bukit keemasan; bayang awan meluncur melintasi ladang satu lebar jubin setiap loop. */
const PER = 2400;
type St = {x: number; y: number; l: number; a: number; c: string; w: number; o: number};
const hill1 = (x: number) => 560 - 70 * Math.sin((x + 200) / 420) - 26 * Math.sin(x / 170), hill2 = (x: number) => 660 - 80 * Math.sin((x - 700) / 520) + 20 * Math.sin(x / 210), hill3 = (x: number) => 800 + 60 * Math.sin((x + 300) / 560);
const mk = (seed: number, n: number, f: (x: number) => number, dep: number, cs: string[], w: number): St[] => { const r = mulberry32(seed); return Array.from({length: n}, () => { const x = r() * (W + 80) - 40, q = r(), y = f(x) + 6 + q * dep; const sl = (f(x + 20) - f(x - 20)) / 40; return {x, y, l: (26 + r() * 60) * (0.6 + q * 0.7), a: (Math.atan(sl) * 180) / Math.PI * (1 - q * 0.6) + (r() - 0.5) * 8, c: cs[Math.floor(r() * cs.length)], w: w * (0.6 + r() * 0.8), o: 0.4 + r() * 0.5}; }); };
const S0 = (() => { const r = mulberry32(480); return Array.from({length: 520}, () => { const y = r() * 600; const c = y < 180 ? ['#6fa8d6', '#8abce0', '#5f98cc'] : y < 380 ? ['#a4d0e6', '#bfdfe6', '#8fc4e2'] : ['#f3e0b8', '#f8d0a8', '#dce8d4']; return {x: r() * W, y, l: 60 + r() * 150, a: -14 + r() * 8, c: c[Math.floor(r() * 3)], w: 5 + r() * 9, o: 0.35 + r() * 0.5}; }); })();
const S1 = mk(1, 420, hill1, 170, ['#9cc27a', '#7fae6c', '#b9d08a', '#8aba84'], 7), S2 = mk(2, 620, hill2, 240, ['#e6bc58', '#d9a642', '#f3d37a', '#c9953a'], 8), S3 = mk(3, 760, hill3, 330, ['#f0c65a', '#d99e34', '#ffe08a', '#c4872c', '#e9b24a'], 11);
const Strokes: React.FC<{d: St[]}> = ({d}) => <g strokeLinecap="round" fill="none">{d.map((s, i) => <path key={i} d={`M${-s.l / 2} 0Q0 ${-s.w * 0.4} ${s.l / 2} 0`} transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.a.toFixed(1)})`} stroke={s.c} strokeWidth={s.w} opacity={s.o} />)}</g>;
const poly = (f: (x: number) => number) => 'M-20 1100' + Array.from({length: 50}, (_, i) => `L${-20 + i * 40} ${f(-20 + i * 40).toFixed(1)}`).join('') + 'V1100Z';
const BALE = [[300, 742, 0.42, 0], [520, 716, 0.36, 0], [1180, 712, 0.44, 0], [1420, 756, 0.5, 0], [1700, 742, 0.4, 0], [880, 760, 0.46, 0], [420, 930, 1, 1], [1010, 900, 0.8, 1], [1560, 960, 1.250, 1]].map(([x, y, s, k], i) => ({x, y, s, k, i}));
const CLOUD = 'M-210 40C-250 30 -240 -26 -186 -20C-176 -78 -80 -92 -52 -44C-20 -96 90 -92 104 -30C160 -52 226 -10 200 36C120 54 -140 56 -210 40Z';

const Bale: React.FC<{i: number}> = ({i}) => { const r = mulberry32(90 + i); return <g>
  <path d="M-10 -120C70 -124 150 -118 176 -110C220 -80 222 60 178 104C150 114 60 116 -10 112Z" fill="#c98f34" /><g strokeLinecap="round" fill="none">{Array.from({length: 46}, (_, q) => { const y = -112 + (q / 46) * 220, w = 176 + 34 * Math.sqrt(Math.max(0, 1 - ((y + 4) / 112) ** 2)); return <path key={q} d={`M${20 + r() * 40} ${y}Q100 ${y - 5 + r() * 8} ${w - 8 - r() * 30} ${y + r() * 5}`} stroke={y < -50 ? ['#ffe596', '#f3cb62', '#fff0b8'][q % 3] : y < 30 ? ['#e6b048', '#d49a36', '#f3cb62'][q % 3] : ['#a86f26', '#8c5a20', '#c4862e'][q % 3]} strokeWidth={5 + r() * 5} opacity={0.85} />; })}{[62, 120].map((x) => <path key={x} d={`M${x} -118C${x + 46} -70 ${x + 46} 60 ${x} 112`} stroke="#8c5a20" strokeWidth={5} opacity={0.6} />)}</g>
  <ellipse cy={-4} rx={104} ry={118} fill="#e9b850" /><g fill="none" strokeLinecap="round">{Array.from({length: 7}, (_, q) => <path key={q} d={`M${(14 + q * 13.500)} -4A${14 + q * 13.500} ${(14 + q * 13.500) * 1.130} 0 1 1 ${(14 + q * 13.500) * 0.9} ${-4 - (14 + q * 13.500) * 0.5}`} stroke={q % 2 ? '#a86f26' : '#fff0b8'} strokeWidth={6} opacity={0.75} strokeDasharray={`${40 + q * 8} 9`} />)}{Array.from({length: 40}, (_, q) => { const a = r() * TAU, d = 20 + r() * 82; return <path key={q} d={`M${d * Math.cos(a)} ${-4 + d * 1.13 * Math.sin(a)}l${-14 * Math.sin(a) + r() * 6} ${14 * Math.cos(a)}`} stroke={['#8c5a20', '#ffe596', '#c4862e'][q % 3]} strokeWidth={4} opacity={0.8} />; })}</g></g>; };

export const F048HayBales: React.FC = () => {
  const t = useT(), sh = PER * t;
  const clouds: [number, number, number][] = [[200, 150, 1.1], [980, 250, 0.8], [1700, 120, 1.3]];
  const shadow = (f: number, sc: number, y0: number, sy: number, o: number) => <g fill="#3a4a7a" opacity={o}>{clouds.flatMap(([x, , s], i) => [0].map(() => { const xx = ((x * 1 + sh * f + i * 60) % PER + PER) % PER - 300; return <path key={i} transform={`translate(${xx} ${y0 + (i % 2) * 34}) scale(${s * sc} ${s * sy}) rotate(-2)`} d={CLOUD} />; }))}</g>;
  return (
    <AbsoluteFill style={{background: '#bfdfe6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="f48a"><path d={poly(hill1)} /></clipPath><clipPath id="f48b"><path d={poly(hill2)} /></clipPath><clipPath id="f48c"><path d={poly(hill3)} /></clipPath>
          <pattern id="f48g" width={120} height={120} patternUnits="userSpaceOnUse">{Array.from({length: 100}, (_, i) => <path key={i} d={`M${(i * 47 + i * i) % 120} ${(i * 31 + i * i * 7) % 120}l${1 + (i % 4)} ${(i % 3) - 1}`} stroke={i % 3 ? '#fffaf0' : '#7a5a30'} strokeWidth={1.500 + (i % 3) * 0.5} opacity={i % 3 ? 0.42 : 0.16} strokeLinecap="round" />)}</pattern></defs>
        <rect width={W} height={H} fill="#b4d8e6" /><Strokes d={S0} />
        {/* awan krayon */}
        {clouds.map(([x, y, s], i) => { const xx = ((x + sh + i * 60) % PER + PER) % PER - 300; return <g key={i} transform={`translate(${xx} ${y}) scale(${s})`}><path d={CLOUD} fill="#fffaf0" /><g strokeLinecap="round" fill="none">{Array.from({length: 26}, (_, q) => { const px = -180 + ((q * 67) % 350), py = -40 + ((q * 23) % 74); return <path key={q} d={`M${px} ${py}q18 -12 38 -2`} stroke={py > 8 ? '#c9c4dc' : py > -14 ? '#f7dcd0' : '#ffffff'} strokeWidth={10} opacity={0.75} />; })}<path d="M-206 40C-140 54 120 54 196 38" stroke="#b4b4d4" strokeWidth={9} opacity={0.7} /></g></g>; })}
        {/* bukit 1 + pokok */}
        <path d={poly(hill1)} fill="#96be7c" /><Strokes d={S1} />{Array.from({length: 17}, (_, i) => { const x = 40 + i * 118 + (i * 37) % 50, y = hill1(x) + 6; return <g key={i} transform={`translate(${x} ${y}) scale(${0.7 + (i % 3) * 0.18}) rotate(${1.500 * wave(t, 2, i * 0.11)})`} strokeLinecap="round"><path d="M0 6V-22" stroke="#6b4a34" strokeWidth={7} /><ellipse cy={-44} rx={24} ry={32} fill="#4f8a5a" /><path d="M-14 -50q8 -16 18 -18M-10 -34q10 -12 24 -12M-6 -20q8 -6 18 -5" stroke="#8fbe7a" strokeWidth={7} fill="none" /><path d="M14 -30q6 -10 5 -20" stroke="#2f6248" strokeWidth={6} fill="none" /></g>; })}
        <g clipPath="url(#f48a)">{shadow(1, 0.7, 640, 0.42, 0.24)}</g>
        <path d={poly(hill2)} fill="#e0b350" /><Strokes d={S2} />{Array.from({length: 9}, (_, i) => <path key={i} d={'M' + Array.from({length: 25}, (_, k) => `${k * 80} ${(hill2(k * 80) + 24 + i * 24 + i * i * 1.6).toFixed(1)}`).join('L')} stroke="#b88430" strokeWidth={4 + i * 0.5} fill="none" opacity={0.42} strokeDasharray="70 16 30 12" strokeLinecap="round" />)}
        <g clipPath="url(#f48b)">{shadow(1, 1.050, 770, 0.6, 0.28)}</g>
        {BALE.filter((b) => !b.k).map((b) => <g key={b.i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`}><path d="M-90 106C-40 150 240 150 330 108C240 84 0 84 -90 106Z" fill="#7a5a78" opacity={0.42} /><Bale i={b.i} /></g>)}
        <path d={poly(hill3)} fill="#ebbd52" /><Strokes d={S3} />{Array.from({length: 8}, (_, i) => <path key={i} d={'M' + Array.from({length: 25}, (_, k) => `${k * 80} ${(hill3(k * 80) + 22 + i * 32 + i * i * 2.4).toFixed(1)}`).join('L')} stroke="#a8702a" strokeWidth={6 + i * 0.8} fill="none" opacity={0.36} strokeDasharray="90 20 40 16" strokeLinecap="round" />)}
        <g clipPath="url(#f48c)">{shadow(1, 1.500, 960, 0.9, 0.27)}</g>
        {BALE.filter((b) => b.k).map((b) => { const lit = Math.max(...clouds.map(([x, , s], i) => { const xx = ((x + sh + i * 60) % PER + PER) % PER - 300; return Math.exp(-(((xx - b.x - 60) / (230 * s)) ** 4)); })); return <g key={b.i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`}><path d="M-90 106C-40 150 240 154 350 108C250 80 0 80 -90 106Z" fill="#6a4a6a" opacity={0.46} /><Bale i={b.i} /><g opacity={0.26 * lit} fill="#3a4a7a"><path d="M-10 -120C70 -124 150 -118 176 -110C220 -80 222 60 178 104C150 114 60 116 -10 112Z" /><ellipse cy={-4} rx={104} ry={118} /></g></g>; })}
        {/* burung layang-layang */}
        {[0, 1, 2, 3].map((i) => { const a = TAU * (t + i * 0.24), x = 960 + (620 - i * 60) * Math.cos(a), y = 380 + 90 * Math.sin(2 * a + i) - i * 16, d = Math.sin(a) > 0 ? -1 : 1, f = 10 * wave(t, 12, i * 0.3); return <path key={i} transform={`translate(${x} ${y}) scale(${d} 1) rotate(${12 * Math.cos(2 * a)})`} d={`M34 0C16 -8 4 -8 -2 -4L-34 ${-26 - f}L-12 2L-46 14L-14 8C0 10 20 8 34 0Z`} fill="#3a4a6a" />; })}
        {/* rumput depan */}
        {Array.from({length: 54}, (_, i) => { const x = i * 37 + (i * 13) % 20, h = 60 + ((i * 41) % 70), w = 12 * wave(t, 2, -x / 900); return <path key={i} d={`M${x} 1090Q${x + 4 + w * 0.3} ${1090 - h * 0.6} ${x + 8 + w} ${1090 - h}`} stroke={['#b98030', '#ffe596', '#8c6428', '#e6b048'][i % 4]} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9} />; })}
        <rect width={W} height={H} fill="url(#f48g)" />
      </svg>
    </AbsoluteFill>
  );
};
