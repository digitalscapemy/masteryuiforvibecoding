import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Aerial: robot pemotong rumput menyimpang dari jalur kemas dan memotong corak pepijat di laman. */
const CX = 700, CY = 540;
// laluan tertutup: garis luar pepijat (kepala, badan, enam kaki) sebagai satu lengkung
const RAW: [number, number][] = (() => {
  const R: [number, number][] = [[0, -300], [46, -290], [70, -250], [58, -205], [110, -170]];
  const leg = (a: [number, number], b: [number, number], c: [number, number], d: [number, number]): [number, number][] => [a, b, c, d];
  R.push(...leg([128, -110], [250, -210], [266, -190], [146, -70]), ...leg([156, 0], [300, -20], [300, 14], [156, 40]), ...leg([146, 110], [262, 200], [240, 220], [120, 170]));
  R.push([80, 240], [0, 270]); const l = [...R].slice(1, -1).reverse().map(([x, y]) => [-x, y] as [number, number]); return [...R, ...l];
})();
const LENS = (() => { const o = [0]; RAW.forEach((p, i) => { const q = RAW[(i + 1) % RAW.length]; o.push(o[i] + Math.hypot(q[0] - p[0], q[1] - p[1])); }); return o; })();
const TOT = LENS[LENS.length - 1];
const at = (u: number): [number, number] => { const s = (((u % 1) + 1) % 1) * TOT; let i = 0; while (i < RAW.length - 1 && LENS[i + 1] < s) i++; const p = RAW[i], q = RAW[(i + 1) % RAW.length], f = (s - LENS[i]) / (LENS[i + 1] - LENS[i]); return [CX + (p[0] + (q[0] - p[0]) * f) * 1.35, CY + (p[1] + (q[1] - p[1]) * f) * 1.35 + 14]; };
const smooth = (u: number): [number, number] => { let x = 0, y = 0; for (let k = -3; k <= 3; k++) { const [a, b] = at(u + k * 0.0022); x += a / 7; y += b / 7; } return [x, y]; };
const D = 'M' + Array.from({length: 420}, (_, i) => smooth(i / 420).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const TUFT = (() => { const r = mulberry32(6); return [0, 1, 2].map((c) => Array.from({length: 520}, () => { const x = r() * W, y = r() * H, a = (r() - 0.5) * 8; return `M${x.toFixed(0)} ${y.toFixed(0)}l${a.toFixed(1)} -${(7 + r() * 9).toFixed(1)}`; }).join('')); })();
const FLW = (() => { const r = mulberry32(31); return Array.from({length: 60}, () => ({x: 1290 + r() * 600, y: r() * H, c: ['#fff', '#ffd84d', '#ff9ec4'][Math.floor(r() * 3)], s: 5 + r() * 6, p: r()})); })();
const CLIP = (() => { const r = mulberry32(41); return Array.from({length: 26}, () => ({p: r(), a: (r() - 0.5) * 2.4, v: 60 + r() * 110})); })();
const Bush: React.FC<{x: number; y: number; r: number; t: number; p: number}> = ({x, y, r, t, p}) => <g transform={`translate(${x} ${y}) scale(${1 + 0.015 * wave(t, 2, p)})`}><circle cx={r * 0.22} cy={r * 0.3} r={r} fill="#143d1c" opacity={0.4} />{Array.from({length: 11}, (_, i) => { const a = (i / 11) * 6.283 + p * 5; return <circle key={i} cx={Math.cos(a) * r * 0.62} cy={Math.sin(a) * r * 0.62} r={r * 0.42} fill={i % 2 ? '#2c7a35' : '#358a3d'} />; })}<circle r={r * 0.62} fill="#3f9a46" /><circle cx={-r * 0.2} cy={-r * 0.24} r={r * 0.36} fill="#63b95a" /></g>;

export const Y339MowerCropGlitch: React.FC = () => {
  const t = useT(), [x, y] = smooth(t), [x2, y2] = smooth(t + 0.004), a = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI;
  return (
    <AbsoluteFill style={{background: '#4f9e3a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#62b245" /><stop offset="1" stopColor="#58a53f" /></linearGradient><linearGradient id="s2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4b9838" /><stop offset="1" stopColor="#458f35" /></linearGradient><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb13d" /><stop offset="1" stopColor="#e8741c" /></linearGradient><radialGradient id="rg"><stop offset="0" stopColor="#ff3041" stopOpacity="0.8" /><stop offset="1" stopColor="#ff3041" stopOpacity="0" /></radialGradient><linearGradient id="sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff8c0" stopOpacity="0.3" /><stop offset="0.6" stopColor="#fff8c0" stopOpacity="0" /></linearGradient></defs>
        {Array.from({length: 16}, (_, i) => <rect key={i} x={i * 120} y={0} width={121} height={H} fill={i % 2 ? 'url(#s1)' : 'url(#s2)'} />)}
        {TUFT.map((d, i) => <path key={i} d={d} stroke={['#7cc859', '#2f7a2a', '#a4dd74'][i]} strokeWidth={2.6} strokeLinecap="round" opacity={0.5} transform={`translate(${2.4 * wave(t, 2, i * 0.3)} 0)`} />)}
        {/* jalur dipotong */}
        <path d={D} fill="#3c8430" opacity={0.35} /><path d={D} fill="none" stroke="#2e6d27" strokeWidth={76} strokeLinejoin="round" opacity={0.55} transform="translate(3 6)" /><path d={D} fill="none" stroke="#a5dc6c" strokeWidth={68} strokeLinejoin="round" /><path d={D} fill="none" stroke="#c0ec88" strokeWidth={30} strokeLinejoin="round" opacity={0.6} /><path d={D} fill="none" stroke="#7fbf4e" strokeWidth={68} strokeLinejoin="round" strokeDasharray="3 17" opacity={0.5} />
        {/* bahagian baru dipotong lebih cerah, memudar */}
        {Array.from({length: 60}, (_, i) => { const k = i / 60, [a1, b1] = smooth(t - k * 0.5), [a2, b2] = smooth(t - k * 0.5 - 0.0095); return <path key={i} d={`M${a1} ${b1}L${a2} ${b2}`} stroke="#e4ffae" strokeWidth={64} strokeLinecap="round" opacity={0.2 * (1 - k)} />; })}
        {/* laluan batu, kolam, bangku */}
        <path d="M1260 -20C1220 200 1330 380 1290 560S1240 900 1300 1100H1410C1360 900 1400 740 1430 560S1340 200 1390 -20Z" fill="#cdbf9f" /><path d="M1260 -20C1220 200 1330 380 1290 560S1240 900 1300 1100" stroke="#8f8262" strokeWidth={6} fill="none" />{Array.from({length: 13}, (_, i) => <ellipse key={i} cx={1330 + 36 * Math.sin(i * 1.1 + 0.6)} cy={i * 88 + 14} rx={44} ry={30} fill={i % 2 ? '#e8dec5' : '#ddd1b3'} stroke="#a89a78" strokeWidth={4} transform={`rotate(${i * 23} ${1330 + 36 * Math.sin(i * 1.1 + 0.6)} ${i * 88 + 14})`} />)}
        {FLW.filter((f) => f.x > 1450).map((f, i) => <g key={i} transform={`translate(${f.x + 3 * wave(t, 2, f.p)} ${f.y})`}>{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} cy={-f.s} rx={f.s * 0.6} ry={f.s} fill={f.c} transform={`rotate(${q})`} />)}<circle r={f.s * 0.5} fill="#e8961c" /></g>)}
        <Bush x={1840} y={90} r={130} t={t} p={0.1} /><Bush x={1880} y={330} r={100} t={t} p={0.4} /><Bush x={1800} y={1000} r={140} t={t} p={0.7} /><Bush x={1580} y={1060} r={90} t={t} p={0.9} /><Bush x={40} y={60} r={110} t={t} p={0.2} /><Bush x={30} y={1040} r={120} t={t} p={0.55} />
        {/* serpihan rumput */}
        {CLIP.map((c, i) => { const k = (t * 12 + c.p) % 1, b = ((a + 180) * Math.PI) / 180 + c.a * 0.6, d = 50 + k * c.v; return <path key={i} d={`M${x + Math.cos(b) * d} ${y + Math.sin(b) * d}l${10 * Math.cos(i)} ${10 * Math.sin(i)}`} stroke={i % 2 ? '#dcf79c' : '#5fae3a'} strokeWidth={5} strokeLinecap="round" opacity={1 - k} />; })}
        {/* robot */}
        <g transform={`translate(${x} ${y}) rotate(${a}) scale(1.15)`}>
          <rect x={-58} y={-44} width={124} height={100} rx={40} fill="#143d1c" opacity={0.5} transform="translate(8 8)" />{[-1, 1].map((s) => <g key={s}><rect x={-56} y={s * 46 - 13} width={56} height={26} rx={8} fill="#22262e" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-52 + ((i * 13 + t * 13 * 60) % 52)} ${s * 46 - 11}v22`} stroke="#596070" strokeWidth={4} />)}</g>)}
          <path d="M-60 -34Q-60 -48 -44 -48H26Q68 -44 68 0Q68 44 26 48H-44Q-60 48 -60 34Z" fill="url(#bd)" /><path d="M-52 -34Q-50 -42 -42 -42H24Q52 -40 60 -14" fill="none" stroke="#ffe0a0" strokeWidth={5} strokeLinecap="round" /><path d="M10 -36Q48 -34 48 0Q48 34 10 36Z" fill="#22262e" /><rect x={-42} y={-24} width={42} height={48} rx={12} fill="#3a404c" />
          <circle cx={-21} r={50} fill="url(#rg)" opacity={0.6 + 0.35 * wave(t, 8)} /><circle cx={-21} r={11} fill="#ff3041" /><circle cx={-24} cy={-4} r={3.5} fill="#fff" />{[-16, 16].map((q) => <circle key={q} cx={34} cy={q} r={6} fill="#8fe9ff" />)}
        </g>
        <rect width={W} height={H} fill="url(#sun)" />
      </svg>
    </AbsoluteFill>
  );
};
