import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Permainan gelang lempar: gelang berputar masuk ke tiang berbentuk menara, bertindih, kemudian terangkat pergi. */
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const st = (R: number, q: number, n: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const PEG = [{x: 720, y: 720, s: 0.82, c: 0}, {x: 1080, y: 690, s: 0.8, c: 1}, {x: 1440, y: 720, s: 0.82, c: 2}, {x: 890, y: 880, s: 1.06, c: 3}, {x: 1300, y: 884, s: 1.08, c: 4}];
const PC = [['#f7ead0', '#d3b48a', '#1f8a86'], ['#f7ead0', '#d3b48a', '#d9542f'], ['#f7ead0', '#d3b48a', '#e2a02e'], ['#fff3dc', '#dcbf95', '#c23a4a'], ['#fff3dc', '#dcbf95', '#1f8a86']];
const RC = [['#ff7a3c', '#b8431a'], ['#ffd04a', '#b8860f'], ['#ff5f7a', '#ab2a48'], ['#fff1d8', '#c9a87a'], ['#6fd0c0', '#2a857a']];
const RG = [[3, 0], [1, 1], [4, 2], [0, 3], [2, 4], [3, 1], [4, 0], [1, 2], [3, 3], [2, 0], [4, 4], [0, 2]].map(([p, c], i, a) => ({p, c, t0: 0.02 + i * 0.05, lv: a.slice(0, i).filter((q) => q[0] === p).length, i}));
const SPOT = (() => { const r = mulberry32(3); return Array.from({length: 400}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 3.4})); })();

export const M464RingToss: React.FC = () => {
  const t = (useT() + 0.34) % 1;
  const ring = (r: (typeof RG)[0]) => {
    const P = PEG[r.p], q = (t - r.t0) / 0.095, out = (t - 0.74 - (11 - r.i) * 0.0135) / 0.1; if (q <= 0 || out >= 1) return null;
    const ry = P.y - (22 + r.lv * 27) * P.s, top = P.y - 330 * P.s; let x = P.x, y = ry, a = 0, sq = 0.3;
    if (q < 1) { if (q < 0.72) { const e = q / 0.72; x = 2050 + (P.x - 2050) * e; y = 1000 + (top - 40 - 1000) * e - 4 * e * (1 - e) * 330; a = (1 - e) * (r.i % 2 ? 430 : -430); sq = 0.3 + 0.55 * Math.sin(Math.PI * e); } else { const e = (q - 0.72) / 0.28; y = top - 40 + (ry - top + 40) * e * e; a = 9 * Math.sin(e * 14) * (1 - e); } }
    else { const v = (q - 1) * 3; a = 7 * Math.exp(-v * 3) * Math.sin(v * 16); }
    if (out > 0) { const e = out * out; y = ry - e * 1250; a += e * 260 * (r.i % 2 ? 1 : -1); sq = 0.3 + 0.4 * sm(out); }
    return {...r, x, y, a, sq, s: P.s, on: q > 0.8 && out < 0.32};
  };
  const RS = RG.map(ring).filter(Boolean) as NonNullable<ReturnType<typeof ring>>[];
  const half = (r: (typeof RS)[0], f: boolean) => { const R = 88 * r.s, b = R * r.sq, d = `M${-R} 0A${R} ${b} 0 0 ${f ? 0 : 1} ${R} 0`; return <g key={`${f}${r.i}`} transform={`translate(${r.x} ${r.y}) rotate(${r.a})`} fill="none" strokeLinecap="butt"><path d={d} transform="translate(0 7)" stroke={RC[r.c][1]} strokeWidth={24 * r.s} /><path d={d} stroke={RC[r.c][0]} strokeWidth={22 * r.s} /><path d={d} transform="translate(0 -5)" stroke="#fff" strokeWidth={4.5 * r.s} opacity={0.55} strokeDasharray={f ? '40 16' : undefined} /></g>; };
  const peg = (i: number) => { const p = PEG[i], [a, b, c] = PC[i], sh = 1.4 * wave(t, 6, i * 0.2) * Math.min(1, RS.filter((r) => r.p === i && r.on).length); return <g transform={`translate(${p.x} ${p.y}) scale(${p.s}) rotate(${sh * 0.3})`}><path d="M-22 0V-236H22V0Z" fill={a} /><path d="M4 0V-236H22V0Z" fill={b} /><path d="M-32 -190H32V-174H-32ZM-34 -246H34V-228H-34Z" fill={c} /><path d="M-20 -246V-276H20V-246Z" fill={a} /><path d="M-28 -276C-36 -318 -6 -330 0 -372C6 -330 36 -318 28 -276Z" fill={c} /><path d="M-18 -288C-20 -308 -10 -318 -4 -330" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} /><circle cy={-380} r={9} fill="#ffd04a" /><path d="M-9 -100V-134Q-9 -146 0 -152Q9 -146 9 -134V-100Z" fill={c} opacity={0.8} /></g>; };
  return (
    <AbsoluteFill style={{background: '#14747c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2a9aa0" /><stop offset=".6" stopColor="#14737c" /><stop offset="1" stopColor="#0b4a58" /></linearGradient><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8894a" /><stop offset="1" stopColor="#c4562a" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(1080 470)">{Array.from({length: 20}, (_, i) => i % 2 ? <path key={i} transform={`rotate(${i * 18 + 36 * t})`} d="M0 0L-150 -1400H150Z" fill="#49b3b0" opacity={0.28} /> : null)}</g>
        {/* tali lampu */}
        {[0, 1].map((k) => <g key={k}><path d={`M${-40 + k * 980} 60Q${480 + k * 980} ${210 + 8 * wave(t, 1, k * 0.3)} ${1000 + k * 980} 60`} stroke="#0b4a58" strokeWidth={6} fill="none" />{Array.from({length: 9}, (_, i) => { const q = (i + 0.5) / 9, x = -40 + k * 980 + q * 1040, y = 60 + 4 * q * (1 - q) * (75 + 4 * wave(t, 1, k * 0.3)); return <g key={i} transform={`translate(${x} ${y}) rotate(${8 * wave(t, 2, i * 0.13)})`}><path d="M-30 0H30L0 58Z" fill={RC[(i + k) % 5][0]} /><path d="M0 0H30L0 58Z" fill={RC[(i + k) % 5][1]} opacity={0.35} /></g>; })}</g>)}
        {/* meja */}
        <path d="M500 640H1660L1880 1010H280Z" fill="#0b3a46" opacity={0.4} transform="translate(16 34)" /><path d="M280 1000H1880V1056H280Z" fill="#8f3a1a" /><path d="M500 630H1660L1880 1000H280Z" fill="url(#tb)" /><path d="M534 652H1626L1812 976H348Z" fill="none" stroke="#ffd9a0" strokeWidth={6} />
        {PEG.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s} ${p.s * 0.36})`}><path d={st(152, 0.8, 8)} fill="#ffe3b0" /><path d={st(124, 0.8, 8)} fill={PC[i][2]} /><circle r={78} fill="#ffe3b0" /></g>)}
        {RS.map((r) => { const P = PEG[r.p]; return r.on ? <ellipse key={r.i} cx={P.x + 12} cy={P.y + 8} rx={100 * P.s} ry={32 * P.s} fill="#6b2208" opacity={0.13} /> : null; })}
        {[0, 1, 2, 3, 4].map((i) => { const m = RS.filter((r) => r.p === i && r.on).sort((a, b) => b.y - a.y); return <g key={i}><ellipse cx={PEG[i].x + 60 * PEG[i].s} cy={PEG[i].y + 6} rx={90 * PEG[i].s} ry={12 * PEG[i].s} fill="#6b2208" opacity={0.25} />{m.map((r) => half(r, false))}{peg(i)}{m.map((r) => half(r, true))}</g>; })}
        {RS.filter((r) => !r.on).map((r) => <g key={r.i}>{half(r, false)}{half(r, true)}</g>)}
        {RG.map((r) => { const q = (t - r.t0 - 0.093) / 0.07; if (q <= 0 || q >= 1) return null; const P = PEG[r.p]; return <g key={r.i}>{Array.from({length: 7}, (_, k) => { const a = -Math.PI * ((k + 0.5) / 7), d = (100 + 110 * (1 - (1 - q) ** 2)) * P.s; return <path key={k} d={st(17, 0.45, 5)} transform={`translate(${P.x + Math.cos(a) * d} ${P.y - 60 + Math.sin(a) * d * 0.7}) rotate(${q * 200}) scale(${(1 - q) * 1.3})`} fill="#ffe07a" />; })}</g>; })}
        <g fill="#fff">{SPOT.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} opacity={i % 2 ? 0.07 : 0.045} />)}</g>
        <rect x={1850} y={1056} width={70} height={24} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};
