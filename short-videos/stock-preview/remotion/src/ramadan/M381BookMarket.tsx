import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bazar buku lama, garis pena + warna air: buku besar terbuka, helaian kosong diselak angin satu demi satu. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const INK = '#33261f';
const r = mulberry32(381);
const COV = ['#7a2f2a', '#2f5548', '#b8803a', '#31486b', '#8a5a3c', '#5b3a5a', '#a8483a', '#4f6a3a'];
/** garis pena berketar sedikit */
const jl = (x0: number, y0: number, x1: number, y1: number, q = mulberry32(Math.round(x0 * 7 + y1 * 13 + x1))) => { const n = 5; return N(n + 1, (i) => { const u = i / n; return `${i ? 'L' : 'M'}${(x0 + (x1 - x0) * u + (q() - 0.5) * 2.6).toFixed(1)} ${(y0 + (y1 - y0) * u + (q() - 0.5) * 2.6).toFixed(1)}`; }).join(''); };
const Pen: React.FC<{d: string; w?: number; o?: number}> = ({d, w = 3.6, o = 1}) => <path d={d} stroke={INK} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
const Spine: React.FC<{x: number; y: number; w: number; h: number; c: string; k: number}> = ({x, y, w, h, c, k}) => <g transform={`translate(${x} ${y})`}><rect x={3} y={-h + 3} width={w} height={h} fill={c} opacity={0.92} /><rect x={w * 0.62} y={-h + 3} width={w * 0.38} height={h} fill={INK} opacity={0.2} /><Pen d={jl(0, 0, 0, -h) + jl(0, -h, w, -h) + jl(w, -h, w, 0)} />{k % 3 !== 2 && <g><rect x={3} y={-h * 0.86} width={w - 3} height={7} fill="#e8c27a" /><rect x={3} y={-h * 0.16} width={w - 3} height={7} fill="#e8c27a" /></g>}{k % 3 === 0 && <path transform={`translate(${w / 2 + 1} ${-h * 0.52})`} d={`M0 ${-w * 0.36}L${w * 0.28} 0L0 ${w * 0.36}L${-w * 0.28} 0Z`} fill="#e8c27a" stroke={INK} strokeWidth={2} />}</g>;
const Flat: React.FC<{x: number; y: number; w: number; h: number; c: string}> = ({x, y, w, h, c}) => <g transform={`translate(${x} ${y})`}><path d={`M0 0H${w}V${-h}H0Z`} fill={c} /><path d={`M8 ${-h + 7}H${w - 4}V-7H8Z`} fill="#f2e3c2" />{N(Math.floor(h / 8), (i) => <path key={i} d={`M12 ${-h + 12 + i * 7}H${w - 8}`} stroke="#b89a6c" strokeWidth={1.8} />)}<Pen d={jl(0, 0, w, 0) + jl(0, -h, w, -h) + `M0 0Q-9 ${-h / 2} 0 ${-h}M${w} ${-h}V${-h + 7}M${w} 0V-7`} /></g>;
const SHELF = N(4, (row) => { let x = 1130; const o: {x: number; w: number; h: number; c: string; k: number}[] = []; let i = 0; while (x < 1900) { const w = 26 + r() * 30; o.push({x, w, h: 104 + r() * 44, c: COV[Math.floor(r() * 8)], k: i++}); x += w + 2 + (r() > 0.9 ? 26 : 0); } return {y: 176 + row * 176, o}; });

export const M381BookMarket: React.FC = () => {
  const t = useT();
  // helaian: sudut 0 (kanan) -> PI (kiri), 8 helai bergilir
  const BX = 610, BY = 740, PW = 372, PH = 196;
  const sheet = (u: number, i: number) => { const e = u * u * (3 - 2 * u), a = Math.PI * e, bend = Math.sin(a) * 0.55; const pt = (q: number, v: number): [number, number] => { const L = PW * q, th = a - bend * (q - 0.5) * 1.5 * (1 - e * 0.4), sx = Math.cos(th) * L, sz = Math.sin(th) * L * 0.86 + Math.sin(q * Math.PI) * 16 * (1 - Math.sin(a)); return [BX + sx + v * -64, BY - sz - PH + v * PH * 1.0 + 8]; }; const q = N(9, (k) => k / 8); const top = q.map((k) => pt(k, 0)), bot = q.map((k) => pt(k, 1)); const s = (p: [number, number][]) => p.map((z) => `${z[0].toFixed(1)} ${z[1].toFixed(1)}`).join('L'); const lit = 0.5 + 0.5 * Math.cos(a - 0.9); return <g key={i}><path d={`M${s(top)}L${s([...bot].reverse())}Z`} fill={`rgb(${212 + 40 * lit | 0},${190 + 50 * lit | 0},${150 + 62 * lit | 0})`} stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d={`M${s(q.slice(1, 8).map((k) => pt(k, 0.1)))}L${s(q.slice(1, 8).reverse().map((k) => pt(k, 0.9)))}Z`} fill="none" stroke="#c0894a" strokeWidth={3} opacity={0.75} />{[0.5].map((k) => { const p = pt(k, 0.5), dx = pt(k + 0.1, 0.5), dy = pt(k, 0.72); return <path key={k} d={`M${p[0] * 2 - dx[0]} ${p[1] * 2 - dx[1]}L${dy[0]} ${dy[1]}L${dx[0]} ${dx[1]}L${p[0] * 2 - dy[0]} ${p[1] * 2 - dy[1]}Z`} fill="#c0594a" opacity={0.55} stroke={INK} strokeWidth={2} />; })}</g>; };
  const SH = N(8, (i) => ({i, u: (t * 2 + i / 8) % 1})).map((q) => ({...q, v: Math.min(1, Math.max(0, (q.u - 0.12) / 0.76))}));
  const lamp = wave(t, 2) * 5;
  return (
    <AbsoluteFill style={{background: '#f3e4c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="g"><stop offset="0" stopColor="#ffd889" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd889" stopOpacity="0" /></radialGradient><linearGradient id="bg" x1="0" x2="1"><stop offset="0" stopColor="#f8ecd2" /><stop offset="1" stopColor="#e6cfa2" /></linearGradient><linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f5f52" /><stop offset="1" stopColor="#1d3f38" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{N(120, (i) => <path key={i} d={`M${(i * 311) % W} ${(i * 173) % 800}q14 -5 30 0`} stroke="#c9a56c" strokeWidth={2} fill="none" opacity={0.22} />)}
        {/* lengkung bazar jauh di kiri + bulan */}
        <g opacity={0.9}><path d="M60 700V300C60 180 170 160 260 60C350 160 460 180 460 300V700Z" fill="#9fb8b0" opacity={0.55} /><Pen d="M60 700V300C60 180 170 160 260 60C350 160 460 180 460 300V700" w={4.6} /><Pen d="M92 700V310C92 206 184 186 260 104C336 186 428 206 428 310V700" w={2.6} /><path transform="translate(262 260) scale(0.6) rotate(-22)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff3d0" stroke={INK} strokeWidth={5} /><path d="M100 700V560H150V500C140 460 190 450 200 416C210 450 260 460 250 500V560H300V480H296V470H304L312 410L320 470H328V480H324V700Z" fill="#6f938c" stroke={INK} strokeWidth={3.4} />{N(7, (i) => <path key={i} transform={`translate(${[130, 180, 340, 390, 370, 120, 310][i]} ${[340, 210, 220, 330, 440, 440, 180][i]}) scale(${0.7 + 0.35 * wave(t, 2, i * 0.3)})`} d="M0 -13L3 -3L13 0L3 3L0 13L-3 3L-13 0L-3 -3Z" fill="#fff3d0" stroke={INK} strokeWidth={2} />)}</g>
        {/* rak buku kanan */}
        <rect x={1100} y={20} width={840} height={760} fill="#a8703c" opacity={0.7} /><Pen d={jl(1100, 20, 1100, 790) + jl(1118, 20, 1118, 790)} w={4.6} />
        {SHELF.map((s, i) => <g key={i}><rect x={1118} y={s.y - 158} width={820} height={160} fill="#5a3822" opacity={0.78} />{s.o.map((b, k) => <Spine key={k} x={b.x} y={s.y} w={b.w} h={b.h} c={b.c} k={b.k + i} />)}<rect x={1104} y={s.y} width={840} height={17} fill="#c98f50" /><Pen d={jl(1104, s.y, 1930, s.y) + jl(1104, s.y + 17, 1930, s.y + 17)} w={4} /></g>)}
        {/* awning kain */}
        {N(16, (i) => { const x = 480 + i * 92, f = wave(t, 2, i * 0.09) * 6; return <g key={i}><path d={`M${x} -10H${x + 92}V${66 + f}Q${x + 46} ${112 + f} ${x} ${66 + f}Z`} fill={i % 2 ? '#f3dfb4' : '#a8483a'} /><Pen d={`M${x} -10V${66 + f}Q${x + 46} ${112 + f} ${x + 92} ${66 + f}`} /></g>; })}
        {/* lampu gantung */}
        {[[880, 120, 1], [1420, 100, 0.8]].map(([x, l, s], i) => <g key={i} transform={`translate(${x} 60) rotate(${lamp * (i ? -0.8 : 1)})`}><Pen d={`M0 0V${l}`} w={4} /><g transform={`translate(0 ${l}) scale(${s})`}><circle cy={60} r={210} fill="url(#g)" opacity={0.75 + 0.12 * wave(t, 3, i * 0.4)} /><path d="M-26 0H26L50 62L30 124H-30L-50 62Z" fill="#ffe2a0" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-30 0L0 -30L30 0ZM-22 124H22L12 142H-12Z" fill="#b8803a" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><Pen d="M-12 2L-18 62L-10 122M12 2L18 62L10 122M-50 62H50" w={3.4} /></g></g>)}
        {/* meja berkain */}
        <path d="M-20 800H1940V1100H-20Z" fill="url(#cl)" /><Pen d={jl(0, 800, 1920, 800)} w={6} />{N(25, (i) => { const f = wave(t, 1, i * 0.07) * 6; return <g key={i}><path d={`M${i * 80} 806C${i * 80 + 12 + f} 900 ${i * 80 - 8 + f} 990 ${i * 80 + 10} 1080`} stroke={INK} strokeWidth={3} fill="none" opacity={0.5} /><path d={`M${i * 80 + 40} 872l15 19l-15 19l-15 -19z`} fill="#e8c27a" opacity={0.85} /></g>; })}<path d="M0 836H1920" stroke="#e8c27a" strokeWidth={5} opacity={0.8} />
        {/* timbunan kiri dan kanan */}
        <Flat x={40} y={800} w={200} h={48} c="#31486b" /><Flat x={56} y={752} w={176} h={40} c="#a8483a" /><Flat x={34} y={712} w={190} h={34} c="#b8803a" /><g transform={`translate(0 ${-1.5 + wave(t, 2) * 1.2})`}><Flat x={62} y={678} w={150} h={30} c="#4f6a3a" /></g>
        <Flat x={1130} y={800} w={240} h={56} c="#5b3a5a" /><Flat x={1150} y={744} w={210} h={42} c="#2f5548" /><Flat x={1124} y={702} w={226} h={36} c="#8a5a3c" />
        {[[1450, '#7a2f2a', -8], [1540, '#b8803a', -4], [1636, '#31486b', 3], [1730, '#4f6a3a', 9]].map(([x, c, a], i) => <g key={i} transform={`translate(${x} 800) rotate(${a})`}><rect width={74} height={168} y={-168} fill={c as string} /><rect x={50} width={24} height={168} y={-168} fill={INK} opacity={0.18} /><Pen d={jl(0, 0, 0, -168) + jl(0, -168, 74, -168) + jl(74, -168, 74, 0)} w={4} /><path d="M37 -128L56 -84L37 -40L18 -84Z" fill="#e8c27a" stroke={INK} strokeWidth={3} /><path d="M12 -156H62V-12H12Z" fill="none" stroke="#e8c27a" strokeWidth={3} /></g>)}
        {/* buku terbuka */}
        <ellipse cx={BX - 30} cy={812} rx={470} ry={24} fill={INK} opacity={0.32} />
        <path d={`M${BX - 400} ${BY - 176}H${BX + 390}L${BX + 334} ${BY + 46}H${BX - 456}Z`} fill="#7a2f2a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {N(5, (i) => <g key={i}><path d={`M${BX} ${BY - PH + 14 - i * 3}Q${BX + 170} ${BY - PH - 26 - i * 3} ${BX + 376 - i * 2} ${BY - PH + 6 - i * 3}L${BX + 312 - i * 2} ${BY + 14 - i * 3}Q${BX + 110} ${BY - 20 - i * 3} ${BX - 64} ${BY + 24 - i * 3}Z`} fill="#f8ebcd" stroke={INK} strokeWidth={2.4} /><path d={`M${BX} ${BY - PH + 14 - i * 3}Q${BX - 170} ${BY - PH - 26 - i * 3} ${BX - 374 + i * 2} ${BY - PH + 6 - i * 3}L${BX - 438 + i * 2} ${BY + 14 - i * 3}Q${BX - 236} ${BY - 20 - i * 3} ${BX - 64} ${BY + 24 - i * 3}Z`} fill="#f3e2bd" stroke={INK} strokeWidth={2.4} /></g>)}
        {SH.filter((q) => q.v <= 0.5).sort((a, b) => a.v - b.v).map((q) => sheet(q.v, q.i))}{SH.filter((q) => q.v > 0.5).sort((a, b) => b.v - a.v).map((q) => sheet(q.v, q.i))}
        <Pen d={`M${BX} ${BY - PH + 8}L${BX - 64} ${BY + 16}`} w={5} /><path d={`M${BX - 40} ${BY - 20}C${BX - 50} ${BY + 60} ${BX - 90 + wave(t, 2) * 14} ${BY + 100} ${BX - 66 + wave(t, 2) * 22} ${BY + 190}l-14 -10l-12 16C${BX - 116 + wave(t, 2) * 14} ${BY + 110} ${BX - 70} ${BY + 60} ${BX - 60} ${BY - 10}Z`} fill="#c0392b" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* habuk/daun ditiup */}
        {N(12, (i) => { const u = (t + i / 12) % 1, x = -80 + u * 2080, y = 420 + ((i * 131) % 300) + Math.sin(u * 9 + i) * 60; return <path key={i} transform={`translate(${x} ${y}) rotate(${u * 540 + i * 40})`} d="M0 0C10 -14 28 -14 36 0C26 10 10 10 0 0Z" fill={i % 2 ? '#c98f50' : '#6f8a4a'} stroke={INK} strokeWidth={2.4} opacity={Math.min(1, Math.sin(u * Math.PI) * 4)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
