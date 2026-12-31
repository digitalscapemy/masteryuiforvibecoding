import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kait benang: virus mainan bergolek perlahan ulang-alik atas meja, tarikan benang memutar bebola wul. */
const r = mulberry32(330), R = 235;
const fib = (n: number) => Array.from({length: n}, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n, a = i * 2.39996, q = Math.sqrt(1 - y * y); return [Math.cos(a) * q, y, Math.sin(a) * q]; });
const ROW = Array.from({length: 17}, (_, j) => { const la = ((j + 0.5) / 17 - 0.5) * Math.PI, n = Math.max(5, Math.round(40 * Math.cos(la))); return Array.from({length: n}, (_, i) => { const lo = ((i + (j % 2) / 2) / n) * TAU; return [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)]; }); }).flat();
const SP = fib(20);
const PL = Array.from({length: 7}, (_, i) => ({y: i * 165 - 40, s: r() * 9}));
const GR = Array.from({length: 60}, () => [r() * W, r() * H, 100 + r() * 300, r()]);
const mx = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, u)))).join(',')})`;
const Ball: React.FC<{s: number; a: number; c: number[]; d: number[]}> = ({s, a, c, d}) => (<g><ellipse cx={s * 0.16} cy={s * 0.86} rx={s * 1.1} ry={s * 0.3} fill="#3d2313" opacity={0.35} /><circle r={s} fill={mx(d, c, 0.35)} />{[0, 55, 118].map((o, k) => <g key={k} transform={`rotate(${o + a})`}>{Array.from({length: 11}, (_, i) => { const y = ((i + 0.5) / 11 - 0.5) * 2 * s * (k ? 0.72 : 1), w = Math.sqrt(Math.max(0, s * s - y * y)) * (k ? 0.8 : 1); return <g key={i}><path d={`M${-w} ${y}Q0 ${y + s * 0.2} ${w} ${y}`} stroke={mx(d, c, 0.1)} strokeWidth={s * 0.15} fill="none" strokeLinecap="round" /><path d={`M${-w} ${y - 1.5}Q0 ${y + s * 0.2 - 1.5} ${w} ${y - 1.5}`} stroke={mx(d, c, 0.55 + 0.4 * (1 - i / 11))} strokeWidth={s * 0.1} fill="none" strokeLinecap="round" /></g>; })}</g>)}<circle r={s} fill="url(#bs)" /></g>);

export const D330CrochetGerm: React.FC = () => {
  const t = useT(), ro = 1.15 * wave(t, 1), X = 1220 + 190 * wave(t, 1), Y = 590, cr = Math.cos(ro), sr = Math.sin(ro);
  const rot = (p: number[]) => { const x = p[0] * cr - p[1] * sr, y = p[0] * sr + p[1] * cr; const c = Math.cos(0.5), s = Math.sin(0.5); return [x, y * c - p[2] * s, y * s + p[2] * c]; };
  const sp = SP.map((p, i) => ({q: rot(p), i})).sort((a, b) => a.q[2] - b.q[2]);
  const spk = ({q, i}: {q: number[]; i: number}) => { const k = 1 + q[2] * 0.12, x = q[0] * R * 1.42 * k, y = q[1] * R * 1.42 * k, l = 0.55 - 0.3 * q[1] - 0.2 * q[0] + 0.25 * q[2], m = Math.hypot(q[0], q[1]); return <g key={i}><path d={`M${q[0] * R * 0.93} ${q[1] * R * 0.93}L${x} ${y}`} stroke={mx([120, 60, 10], [250, 185, 60], l - 0.2)} strokeWidth={34} strokeLinecap="round" /><path d={`M${q[0] * R * 0.93} ${q[1] * R * 0.93}L${x} ${y}`} stroke={mx([160, 90, 20], [255, 215, 110], l)} strokeWidth={24} strokeDasharray="7 7" /><g transform={`translate(${x} ${y})`}><circle r={39 * k} fill={mx([120, 60, 10], [240, 170, 45], l)} />{[0, 1, 2].map((j) => <circle key={j} r={(33 - j * 11) * k} fill="none" stroke={mx([170, 95, 20], [255, 220, 125], l + 0.12 * j)} strokeWidth={8} strokeDasharray="10 5" />)}<circle r={5} fill={mx([170, 95, 20], [255, 225, 140], l)} /></g>{m > 2 ? <path /> : null}</g>; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="tb" cx="0.55" cy="0.35" r="0.9"><stop offset="0" stopColor="#fff2dc" stopOpacity="0.45" /><stop offset="1" stopColor="#4a2a16" stopOpacity="0.4" /></radialGradient><radialGradient id="bs" cx="0.35" cy="0.28" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1c1208" stopOpacity="0.45" /></radialGradient><radialGradient id="sh"><stop offset="0.3" stopColor="#2f1a0d" stopOpacity="0.55" /><stop offset="1" stopColor="#2f1a0d" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="#c99b6b" />{PL.map((p, i) => <g key={i}><rect y={p.y} width={W} height={162} fill={i % 2 ? '#d3a777' : '#c4935f'} /><path d={`M0 ${p.y + 50}Q480 ${p.y + 50 + 34 * Math.sin(p.s)} 960 ${p.y + 70}T${W} ${p.y + 60}M0 ${p.y + 104}Q500 ${p.y + 104 - 24 * Math.sin(p.s)} 1000 ${p.y + 116}T${W} ${p.y + 98}`} stroke="#9a6b3e" strokeWidth={3} fill="none" opacity={0.5} /><path d={`M0 ${p.y + 162}H${W}`} stroke="#7d5330" strokeWidth={5} /></g>)}
      {GR.map(([x, y, l, o], i) => <path key={i} d={`M${x} ${y}h${l}`} stroke={o < 0.5 ? '#fff' : '#6d4423'} strokeWidth={2} opacity={0.12} />)}
      <rect width={W} height={H} fill="url(#tb)" />
      {/* benang menghubung */}
      <path d={`M${X - 60} ${Y + 170}C${X - 260} ${Y + 330} ${620} 1010 480 930S250 700 330 640`} stroke="#5a3010" strokeWidth={15} fill="none" opacity={0.3} transform="translate(6 12)" /><path d={`M${X - 60} ${Y + 170}C${X - 260} ${Y + 330} ${620} 1010 480 930S250 700 330 640`} stroke="#2f7f62" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${X - 60} ${Y + 170}C${X - 260} ${Y + 330} ${620} 1010 480 930S250 700 330 640`} stroke="#8fdcb6" strokeWidth={6} fill="none" strokeDasharray="9 9" strokeDashoffset={-ro * 90} />
      <g transform="translate(330 560)"><Ball s={140} a={-ro * 80} c={[126, 214, 172]} d={[30, 92, 70]} /></g><g transform="translate(130 900)"><Ball s={96} a={ro * 14} c={[255, 210, 110]} d={[150, 82, 16]} /></g><g transform="translate(1790 180)"><Ball s={104} a={-ro * 12} c={[255, 190, 170]} d={[170, 70, 60]} /></g>
      {/* jarum kait */}
      <g transform="translate(680 200) rotate(-24)"><rect x={-230} y={-7} width={470} height={34} rx={17} fill="#2f1a0d" opacity={0.28} transform="translate(8 12)" /><path d="M-230 -14H190Q214 -14 222 -4Q206 -2 206 8Q224 20 190 18H-230Q-246 2 -230 -14Z" fill="#e8dccb" /><path d="M-222 -8H180" stroke="#fff" strokeWidth={6} strokeLinecap="round" /><rect x={-90} y={-17} width={110} height={38} rx={12} fill="#2f7f62" /></g>
      {/* virus */}
      <ellipse cx={X + 30} cy={Y + 292} rx={360} ry={84} fill="url(#sh)" />
      <g transform={`translate(${X} ${Y})`}>{sp.filter((s) => s.q[2] < 0.05).map(spk)}<circle r={R} fill="#1f6b50" />
        {ROW.map((p, i) => { const q = rot(p); if (q[2] < 0.02) return null; const l = 0.5 - 0.35 * q[1] - 0.25 * q[0] + 0.25 * q[2], a = Math.atan2(q[1], q[0]) * 57.3 + 90, w = 16 * (0.4 + 0.6 * q[2]); return <g key={i} transform={`translate(${q[0] * R * 0.985} ${q[1] * R * 0.985}) rotate(${a}) scale(1 ${0.45 + 0.55 * q[2]})`}><path d="M-15 -12Q0 16 15 -12" transform={`scale(${0.55 + 0.45 * q[2]} 1)`} stroke={mx([16, 70, 52], [150, 235, 190], l)} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" /></g>; })}
        <circle r={R} fill="url(#bs)" />{sp.filter((s) => s.q[2] >= 0.05).map(spk)}</g>
    </svg>
  );
};
