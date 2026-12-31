import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mudhif buluh paya Iraq: berkas buluh tegak dilentur satu demi satu menjadi gerbang balai, cetakan kayu dua warna. */
const N = 8, INK = '#3b2413', STRAW = '#e2b45c', PAPER = '#f3e4c0';
const e = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * k * (k * (6 * k - 15) + 10); };
const rd = mulberry32(21);
const REEDS = Array.from({length: 150}, (_, i) => { const L = i % 2 === 0; return {x: L ? rd() * 520 - 30 : 1500 + rd() * 460, y: 900 + rd() * 170, h: 150 + rd() * 210, l: (rd() - 0.5) * 40, p: rd(), k: rd()}; }).sort((a, b) => a.y - b.y);
const RIP = Array.from({length: 44}, () => ({x: rd() * W, y: 850 + rd() * 220, w: 60 + rd() * 170, p: rd()}));
type Pt = [number, number];
const fr = (i: number) => { const k = i / (N - 1); return {x: 760 + k * 560, y: 830 - k * 118, s: 1 - k * 0.42}; }; // kedudukan gerbang dari depan ke belakang
const arch = (i: number, b: number): {l: Pt[]; r: Pt[]} => { // b 0 tegak condong ke luar, 1 melengkung bertemu
  const f = fr(i), hw = 330 * f.s, HH = 470 * f.s, out: {l: Pt[]; r: Pt[]} = {l: [], r: []};
  for (let j = 0; j <= 16; j++) { const v = j / 16, a = v * Math.PI / 2, cx = hw * Math.cos(a) ** 0.86, cy = HH * Math.sin(a), sx = hw * (1 + 0.16 * v), sy = HH * 1.32 * v, x = sx + (cx - sx) * b, y = sy + (cy - sy) * b; out.l.push([f.x - x, f.y - y]); out.r.push([f.x + x, f.y - y]); }
  return out;
};
const thick = (p: Pt[], w0: number, w1: number) => { const a: string[] = [], b: string[] = []; p.forEach((q, i) => { const m = p[Math.max(0, i - 1)], n = p[Math.min(p.length - 1, i + 1)], dx = n[0] - m[0], dy = n[1] - m[1], L = Math.hypot(dx, dy) || 1, w = w0 + ((w1 - w0) * i) / (p.length - 1); a.push(`${(q[0] - (dy / L) * w).toFixed(1)} ${(q[1] + (dx / L) * w).toFixed(1)}`); b.unshift(`${(q[0] + (dy / L) * w).toFixed(1)} ${(q[1] - (dx / L) * w).toFixed(1)}`); }); return 'M' + a.concat(b).join('L') + 'Z'; };

export const M113ReedMudhif: React.FC = () => {
  const t = useT();
  const bend = (i: number) => { const q = (N - 1 - i) * 0.042; return e((t - 0.03 - q) / 0.16) - e((t - 0.68 - (0.3 - q) * 0.45) / 0.16); };
  const B = Array.from({length: N}, (_, i) => bend(i));
  const mat = e((t - 0.42) / 0.12) - e((t - 0.62) / 0.1); // tikar menutup rangka
  const tie = (p: Pt[], i: number) => p.filter((_, j) => j % 2 === 1).map((q, j) => <circle key={j} cx={q[0]} cy={q[1]} r={(13 - j * 0.9) * fr(i).s} fill={INK} />);
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6ead0" /><stop offset="0.55" stopColor="#f3dcae" /><stop offset="1" stopColor="#e6ae6a" /></linearGradient>
          <pattern id="gr" width="180" height="22" patternUnits="userSpaceOnUse"><path d="M0 5Q50 0 100 6T180 5M0 15Q60 20 120 14T180 16" fill="none" stroke="#8a5a2c" strokeWidth="1.6" opacity="0.2" /></pattern>
          <pattern id="wv" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)"><rect width="24" height="24" fill="#d9a548" /><path d="M0 3H12M0 7H12M12 15H24M12 19H24M15 0V12M19 0V12M3 12V24M7 12V24" stroke={INK} strokeWidth="1.7" opacity="0.65" /></pattern>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8b478" /><stop offset="1" stopColor="#5f6d4a" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b2413" /><stop offset="1" stopColor="#a8642c" /></linearGradient>
        </defs>
        <rect width={W} height={860} fill="url(#sk)" />
        <circle cx={420} cy={640} r={92} fill="#c4502b" /><path d="M300 612H540M306 634H534M316 656H524M330 678H510" stroke={PAPER} strokeWidth={5} opacity={0.75} />
        {[[110, 250, 1], [420, 170, 1.25], [1560, 210, 1.1], [1760, 330, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i / 4) * 22} ${y}) scale(${s})`} d="M-120 0H60M-90 -16H110M-50 -31H70M-70 15H30" stroke="#a96b35" strokeWidth={6} strokeLinecap="round" opacity={0.42} fill="none" />)}
        {/* burung */}
        {Array.from({length: 7}, (_, i) => { const f = wave(t, 6, i * 0.17) * 11; return <path key={i} d={`M-26 ${-f}Q-12 -12 0 0Q12 -12 26 ${-f}`} transform={`translate(${1050 + (i < 4 ? i * 58 : 340 - (i - 3) * 58) * 1 + wave(t, 1) * 34} ${150 + Math.abs(i - 3) * 26 + wave(t, 1, 0.2) * 10}) scale(0.9)`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
        <path d="M0 800Q200 770 420 792T900 782T1400 776T1920 790V880H0Z" fill="#8b8a52" /><path d={Array.from({length: 150}, (_, i) => `M${i * 13} 800l${(i % 5) - 2} ${-26 - (i * 37) % 34}`).join('')} stroke="#5d6338" strokeWidth={5} />
        <rect y={818} width={W} height={262} fill="url(#wt)" />
        {RIP.map((q, i) => <path key={i} d={`M${q.x - q.w / 2 + wave(t, 1, q.p) * 26} ${q.y}h${q.w * (0.7 + 0.3 * wave(t, 2, q.p))}`} stroke={i % 3 ? PAPER : INK} strokeWidth={4} strokeLinecap="round" opacity={0.4} />)}
        {/* pulau buluh */}
        <path d="M330 868Q420 800 760 800L1300 692Q1560 690 1620 730Q1700 800 1500 850Q1200 916 820 914Q420 914 330 868Z" fill="#8a5b2c" stroke={INK} strokeWidth={6} /><path d="M366 860Q440 812 770 812L1300 706Q1550 704 1600 738Q1660 796 1480 838Q1190 896 820 896Q440 896 366 860Z" fill="#c9974c" /><path d={Array.from({length: 60}, (_, i) => `M${420 + i * 19} ${886 - i * 2.2 + (i % 3) * 3}l${20 + (i % 4) * 6} -4`).join('')} stroke={INK} strokeWidth={3} opacity={0.5} />
        {/* dalam balai: tikar */}
        {mat > 0.01 && (() => { const a = arch(0, 1), z = arch(N - 1, 1), pts = [...a.r.map((q) => q), ...z.r.slice().reverse()]; const pl = [...a.l, ...[...a.r].reverse()]; return <g opacity={mat}><path d={'M' + pl.map((q) => q.join(' ')).join('L') + 'Z'} fill="url(#in)" /><path d={'M' + [...z.l, ...[...z.r].reverse()].map((q) => q.join(' ')).join('L') + 'Z'} fill="#ffdf9a" opacity={0.9} /><path d={'M' + pts.map((q) => q.join(' ')).join('L') + 'Z'} fill="url(#wv)" stroke={INK} strokeWidth={4} /></g>; })()}
        {Array.from({length: N}, (_, k) => N - 1 - k).map((i) => { const a = arch(i, B[i]), f = fr(i); return (
          <g key={i}>
            {i < N - 1 && [3, 6, 9, 12, 15].map((j) => { const q = arch(i + 1, B[i + 1]); return <g key={j} opacity={Math.min(B[i], B[i + 1]) ** 3}><path d={`M${a.r[j].join(' ')}L${q.r[j].join(' ')}M${a.l[j].join(' ')}L${q.l[j].join(' ')}`} stroke={INK} strokeWidth={9 * f.s} /><path d={`M${a.r[j].join(' ')}L${q.r[j].join(' ')}M${a.l[j].join(' ')}L${q.l[j].join(' ')}`} stroke={STRAW} strokeWidth={5 * f.s} /></g>; })}
            {[a.l, a.r].map((p, s) => <g key={s}><path d={thick(p, 27 * f.s, 9 * f.s)} fill={INK} /><path d={thick(p, 21 * f.s, 5 * f.s)} fill={s ? '#c98f3c' : STRAW} /><path d={'M' + p.map((q) => `${q[0] + (s ? -5 : 5) * f.s} ${q[1]}`).join('L')} stroke={INK} strokeWidth={1.8} fill="none" opacity={0.6} /><path d={'M' + p.map((q) => `${q[0] - 6 * f.s} ${q[1]}`).join('L')} stroke="#fff0c2" strokeWidth={2.4} fill="none" opacity={0.7} />{tie(p, i)}
              {[-1, 0, 1].map((h) => <path key={h} d={`M${p[16][0]} ${p[16][1]}q${h * 10 * f.s} ${-26 * f.s} ${(h * 18 + wave(t, 3, i * 0.1 + h * 0.2) * 6) * f.s} ${-54 * f.s}`} stroke={INK} strokeWidth={4 * f.s} fill="none" opacity={1 - B[i]} />)}</g>)}
          </g>); })}
        {/* sampan mashoof */}
        {(() => { const x = 1010 + wave(t, 1) * 110, y = 985 + wave(t, 2, 0.1) * 5; return <g transform={`translate(${x} ${y}) rotate(${wave(t, 2) * 1.2})`}><path d="M-250 -34C-190 14 180 18 262 -52C214 34 -170 46 -250 -34Z" fill={INK} /><path d="M-226 -22C-160 12 160 12 234 -30C180 14 -150 24 -226 -22Z" fill="#a8642c" />{[-110, -70, -30, 10, 50, 90].map((q, i) => <path key={q} d={`M${q} 0q-20 -${46 + (i % 2) * 14} ${40 + i * 6} -${58 + (i % 3) * 8}`} stroke={i % 2 ? STRAW : '#c98f3c'} strokeWidth={13} strokeLinecap="round" fill="none" />)}<path d="M-120 -10Q0 -34 124 -14" stroke={INK} strokeWidth={5} fill="none" /><path d="M-230 40H250" stroke={PAPER} strokeWidth={5} opacity={0.55} strokeDasharray="70 24" /></g>; })()}
        {REEDS.map((q, i) => { const s = (wave(t, 1, -q.x / 1900 + q.p * 0.1) * 26 + wave(t, 3, q.p) * 5) * (q.h / 300) + q.l; return <g key={i}><path d={`M${q.x - 5} ${q.y}Q${q.x + s * 0.2} ${q.y - q.h * 0.6} ${q.x + s} ${q.y - q.h}Q${q.x + s * 0.3 + 6} ${q.y - q.h * 0.55} ${q.x + 5} ${q.y}Z`} fill={q.k > 0.5 ? '#4f5a2e' : '#36401f'} />{q.k > 0.66 && <path d={`M${q.x + s} ${q.y - q.h}q${s * 0.2 + 5} -26 ${s * 0.4 + 14} -46q-24 14 -28 46Z`} fill="#8a4f27" />}</g>; })}
        <rect width={W} height={H} fill="url(#gr)" /><rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke={PAPER} strokeWidth={36} /><rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke={INK} strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};
