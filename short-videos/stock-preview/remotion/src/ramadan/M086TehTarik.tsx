import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gaya batik canting: teh ditarik antara dua koleh, garis lilin putih, bunga raya dan awan larat. */
const WAX = '#fff3dc', NAVY = '#12315c', TEA = '#d9863a', TEAD = '#a9541f', FOAM = '#ffe9c4';
const DOTS = (() => { const r = mulberry32(21), o: {x: number; y: number; s: number; ph: number}[] = []; for (let j = 0; j < 19; j++) for (let i = 0; i < 33; i++) o.push({x: i * 60 + (j % 2) * 30 + r() * 10, y: j * 60 + r() * 10, s: 2.4 + r() * 2.6, ph: (i + j) / 13}); return o; })();
const CRACK = (() => { const r = mulberry32(77); return Array.from({length: 26}, () => { let x = r() * W, y = r() * H, a = r() * TAU, d = `M${x} ${y}`; for (let k = 0; k < 7; k++) { a += (r() - 0.5) * 1.1; x += Math.cos(a) * 52; y += Math.sin(a) * 52; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return d; }).join(''); })();
const FOAMB = (() => { const r = mulberry32(9); return Array.from({length: 46}, () => ({x: (r() - 0.5) * 210, y: r(), s: 9 + r() * 17, k: 1 + Math.floor(r() * 2), ph: r()})); })();
const DROP = (() => { const r = mulberry32(31); return Array.from({length: 16}, () => ({v: (r() - 0.5) * 300, u: 120 + r() * 170, s: 5 + r() * 8, k: 2 + Math.floor(r() * 2), ph: r()})); })();
const Hib: React.FC<{x: number; y: number; s: number; r: number; c: string; c2: string}> = ({x, y, s, r, c, c2}) => (<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  {[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 0C-70 -40 -92 -130 -40 -168C-20 -182 -8 -160 0 -170C8 -160 20 -182 40 -168C92 -130 70 -40 0 0Z" fill={c} stroke={WAX} strokeWidth={7} strokeLinejoin="round" /><path d="M0 -20C-10 -70 -14 -100 -8 -136M0 -20C10 -70 14 -100 8 -136M-6 -24C-36 -64 -46 -96 -42 -126M6 -24C36 -64 46 -96 42 -126" stroke={c2} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
  <circle r={26} fill={c2} stroke={WAX} strokeWidth={5} /><path d="M0 0Q40 -40 96 -52" stroke={WAX} strokeWidth={11} fill="none" strokeLinecap="round" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={62 + i * 11} cy={-50 - (i % 2) * 14 + 4} r={7} fill="#f8c23c" />)}</g>);
const Leaf: React.FC<{x: number; y: number; s: number; r: number; c: string}> = ({x, y, s, r, c}) => (<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C-74 -50 -66 -170 0 -240C66 -170 74 -50 0 0Z" fill={c} stroke={WAX} strokeWidth={6} /><path d={`M0 30V-216${[0, 1, 2, 3, 4].map((i) => `M0 ${-36 - i * 34}Q-24 ${-50 - i * 34} ${-46 + i * 5} ${-78 - i * 30}M0 ${-36 - i * 34}Q24 ${-50 - i * 34} ${46 - i * 5} ${-78 - i * 30}`).join('')}`} stroke={WAX} strokeWidth={4.4} fill="none" strokeLinecap="round" /></g>);
const Mug: React.FC<{children?: React.ReactNode; hs: number}> = ({children, hs}) => (<g>
  <path d={`M${hs * 116} -78C${hs * 226} -92 ${hs * 226} 84 ${hs * 108} 70`} stroke={WAX} strokeWidth={42} fill="none" strokeLinecap="round" /><path d={`M${hs * 116} -78C${hs * 226} -92 ${hs * 226} 84 ${hs * 108} 70`} stroke="#8fb3c4" strokeWidth={26} fill="none" strokeLinecap="round" />
  <ellipse cy={-130} rx={126} ry={34} fill="#5b8196" stroke={WAX} strokeWidth={8} />{children}
  <path d="M-126 -130C-122 -30 -118 60 -108 128Q0 164 108 128C118 60 122 -30 126 -130A126 34 0 0 1 -126 -130Z" fill="#a9c9d6" stroke={WAX} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-92 -84C-88 0 -86 60 -80 112" stroke="#e8f5f6" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M84 -84C82 0 78 60 72 112" stroke="#6f9bb0" strokeWidth={22} fill="none" strokeLinecap="round" />
  <path d="M-118 -34Q0 6 118 -34M-112 82Q0 120 112 82" stroke={NAVY} strokeWidth={6} fill="none" />{[-2, -1, 0, 1, 2].map((i) => <path key={i} transform={`translate(${i * 42} ${42 - i * i * 4})`} d="M0 -22C12 -8 12 8 0 22C-12 8 -12 -8 0 -22Z" fill={i % 2 ? '#e2503f' : NAVY} />)}</g>);

export const M086TehTarik: React.FC = () => {
  const t = useT(), pull = wave(t, 1), rot = 66 + wave(t, 1, 0.2) * 3, a = (rot * Math.PI) / 180;
  const ux = 400 + wave(t, 1, 0.25) * 10, uy = 290 - pull * 38, lx = 912, ly = 800 + pull * 34;
  const sx = ux + 96 * Math.cos(a) + 132 * Math.sin(a), sy = uy + 96 * Math.sin(a) - 132 * Math.cos(a);
  const ex = lx + 6, ey = ly - 150;
  const at = (s: number) => ({x: sx + (ex - sx) * (1 - (1 - s) ** 1.7), y: sy + (ey - sy) * (0.12 * s + 0.88 * s * s)});
  const pt = Array.from({length: 61}, (_, i) => { const s = i / 60, p = at(s), q = at(Math.min(1, s + 0.01)), o = at(Math.max(0, s - 0.01)), l = Math.hypot(q.x - o.x, q.y - o.y) || 1, w = (40 - 20 * s) * Math.sin(Math.min(1, 0.3 + s * 7) * TAU / 4) + 3.6 * Math.sin(TAU * (3 * s - 6 * t)) * s; return {...p, nx: -(q.y - o.y) / l, ny: (q.x - o.x) / l, w}; });
  const side = (k: number) => pt.map((p) => `${(p.x + p.nx * p.w * k).toFixed(1)} ${(p.y + p.ny * p.w * k).toFixed(1)}`);
  const band = `M${side(1).join('L')}L${side(-1).reverse().join('L')}Z`, line = (k: number) => `M${side(k).join('L')}`;
  return (
    <AbsoluteFill style={{background: '#1d6f8a'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1b4f86" /><stop offset="0.5" stopColor="#1f8197" /><stop offset="1" stopColor="#16456f" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={`M-40 ${H}C200 900 420 1010 620 930C880 830 1180 1010 1460 930C1660 880 1800 930 1960 880V1120H-40Z`} fill={NAVY} stroke={WAX} strokeWidth={8} />
        {DOTS.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s * (1 + 0.45 * wave(t, 2, d.ph))} fill={WAX} opacity={d.x > 1180 ? 0.2 : 0.42} />)}
        <path d={CRACK} stroke="#0f2c50" strokeWidth={2.6} fill="none" opacity={0.5} />
        {/* lingkaran awan larat di belakang koleh */}
        {[0, 1, 2].map((i) => <circle key={i} cx={690} cy={530} r={330 + i * 54} fill="none" stroke={['#f8c23c', WAX, '#f2866b'][i]} strokeWidth={i === 1 ? 6 : 13} strokeDasharray={i === 1 ? '2 22' : undefined} strokeLinecap="round" pathLength={i === 1 ? 2400 : undefined} strokeDashoffset={i === 1 ? -t * 24 * 6 : 0} opacity={0.9} />)}
        <circle cx={690} cy={530} r={318} fill="#173d6d" />
        {/* flora */}
        <Leaf x={70} y={1010} s={1.15} r={22 + wave(t, 1, 0.1) * 3} c="#2fa58a" /><Leaf x={250} y={1080} s={1.1} r={-14 + wave(t, 1, 0.3) * 3} c="#1f7f78" /><Leaf x={420} y={1100} s={0.95} r={34 + wave(t, 1, 0.5) * 3} c="#2fa58a" />
        <Hib x={170} y={880} s={0.98} r={wave(t, 1, 0.2) * 5} c="#e2503f" c2="#8f1f34" /><Hib x={430} y={985} s={0.66} r={30 + wave(t, 1, 0.6) * 5} c="#f2866b" c2="#b83348" />
        <Leaf x={1920} y={40} s={1.05} r={-112 + wave(t, 1, 0.4) * 3} c="#1f7f78" /><Leaf x={1880} y={-10} s={1} r={-160 + wave(t, 1, 0.7) * 3} c="#2fa58a" /><Hib x={1840} y={70} s={0.8} r={20 + wave(t, 1, 0.8) * 5} c="#f2866b" c2="#b83348" />
        <Leaf x={1800} y={1100} s={0.9} r={-24 + wave(t, 1, 0.15) * 3} c="#2fa58a" /><Hib x={1880} y={1010} s={0.7} r={wave(t, 1, 0.45) * 5} c="#e2503f" c2="#8f1f34" />
        {/* koleh atas */}
        <g transform={`translate(${ux} ${uy}) rotate(${rot})`}><Mug hs={-1}><path d="M-60 -124Q30 -164 118 -132Q60 -104 -20 -106Z" fill={TEA} /></Mug></g>
        {/* koleh bawah: buih di belakang bibir */}
        <g transform={`translate(${lx} ${ly}) rotate(-7)`}><Mug hs={1}><ellipse cy={-128} rx={112} ry={27} fill={FOAM} />{FOAMB.map((b, i) => { const p = (t * b.k + b.ph) % 1; return <circle key={i} cx={b.x} cy={-126 - b.y * 46 * (1 - (b.x / 118) ** 2)} r={b.s * Math.sin(p * Math.PI)} fill={FOAM} stroke={TEA} strokeWidth={3} />; })}</Mug></g>
        {/* aliran teh */}
        <path d={band} fill={TEA} stroke={WAX} strokeWidth={8} strokeLinejoin="round" />
        <path d={line(-0.5)} stroke={TEAD} strokeWidth={8} fill="none" pathLength={100} strokeDasharray="13 7" strokeDashoffset={-t * 20 * 8} strokeLinecap="round" /><path d={line(0.42)} stroke="#ffd590" strokeWidth={9} fill="none" pathLength={100} strokeDasharray="8 12" strokeDashoffset={-t * 20 * 8 - 9} strokeLinecap="round" /><path d={line(0)} stroke="#f0a95a" strokeWidth={6} fill="none" pathLength={100} strokeDasharray="4 16" strokeDashoffset={-t * 20 * 9 - 4} strokeLinecap="round" />
        {/* percikan */}
        <g transform={`translate(${ex} ${ey})`}>{[-62, -30, 4, 36, 66].map((x, i) => <circle key={i} cx={x} cy={8 - Math.abs(wave(t, 5, i * 0.21)) * 9} r={27 - Math.abs(x) * 0.12} fill={FOAM} stroke={TEA} strokeWidth={4} />)}
          {DROP.map((d, i) => { const p = (t * d.k + d.ph) % 1; return <circle key={i} cx={d.v * p} cy={-d.u * 4 * p * (1 - p) * 0.7} r={d.s * Math.sin(p * Math.PI)} fill={TEA} stroke={WAX} strokeWidth={3} />; })}</g>
        {/* wap */}
        {[0, 1, 2].map((i) => { const p = (t + i / 3) % 1; return <path key={i} transform={`translate(${1000 + i * 34} ${ly - 190 - p * 170})`} d="M0 0C-34 -34 34 -64 0 -104C-22 -132 10 -150 14 -164" stroke={WAX} strokeWidth={9} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI) * 0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
