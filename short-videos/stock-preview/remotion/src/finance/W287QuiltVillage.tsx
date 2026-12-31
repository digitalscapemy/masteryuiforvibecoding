import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Selimut tampal rumah dari atas: jahitan dibuka, sudut tampalan menggulung dan benang ditarik jarum, kemudian dijahit semula. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const S = 270, CC = ['#b8584f', '#f0e2c6', '#4f6f93', '#d9a066', '#6f9480', '#9a6a86'], NX = 7, NY = 4, OX = 15, OY = 0;
const SC: React.FC<{i: number; j: number}> = ({i, j}) => { const r = mulberry32(i * 31 + j * 77 + 5), a = CC[Math.floor(r() * 6)], q = (i + j) % 2; let b = CC[Math.floor(r() * 6)]; if (b === a) b = CC[(CC.indexOf(a) + 2) % 6]; let c = CC[Math.floor(r() * 6)]; if (c === a || c === b) c = CC[(CC.indexOf(b) + 1) % 6]; if (c === a) c = '#fff6e4'; const h = S / 2;
  return q ? <g><rect x={-h} y={-h} width={S} height={S} fill={a} /><path d="M-90 104V-6H90V104Z" fill={b} /><path d="M-112 -2L0 -98L112 -2Z" fill={c} /><rect x={-24} y={34} width={48} height={70} fill={c} /><rect x={-70} y={18} width={34} height={34} fill="#fff6e4" /><rect x={36} y={18} width={34} height={34} fill="#fff6e4" /><path d="M-90 104V-6H90V104ZM-112 -2L0 -98L112 -2ZM-24 104V34H24V104" fill="none" stroke="#fff6e4" strokeWidth={3} strokeDasharray="9 6" transform="scale(.95)" /></g>
    : <g><rect x={-h} y={-h} width={S} height={S} fill={a} />{Math.floor(r() * 3) === 0 ? seq(8).map((k) => <path key={k} transform={`rotate(${k * 45})`} d="M0 0L26 -52L0 -112L-26 -52Z" fill={k % 2 ? b : c} />) : r() > 0.5 ? seq(4).map((k) => <path key={k} transform={`rotate(${k * 90})`} d={`M0 0H${h - 20}L0 ${-h + 20}Z`} fill={k % 2 ? b : c} />) : seq(9).map((k) => k % 2 ? null : <rect key={k} x={-105 + (k % 3) * 70} y={-105 + Math.floor(k / 3) * 70} width={70} height={70} fill={k === 4 ? c : b} />)}<circle r={16} fill="#fff6e4" /><path d={`M${-h + 14} ${-h + 14}H${h - 14}V${h - 14}H${-h + 14}Z`} fill="none" stroke="#fff6e4" strokeWidth={3} strokeDasharray="9 6" opacity={0.8} /></g>; };
const PEEL = [{i: 3, j: 1, d: 0}, {i: 4, j: 2, d: 0.07}, {i: 2, j: 2, d: 0.13}];
const Quilt = React.memo(() => <g>{seq(NY).map((j) => seq(NX).map((i) => <g key={`${i}${j}`} transform={`translate(${OX + S * i + S / 2} ${OY + S * j + S / 2})`}><SC i={i} j={j} /></g>))}</g>);
const FT = many(9, 700, (r) => ({x: r() * W, y: r() * H, l: 4 + r() * 9, a: r() * 360, k: r()}));

export const W287QuiltVillage: React.FC = () => {
  const t = useT();
  const pl = (d: number) => ss(0.08 + d, 0.36 + d, t) - ss(0.6 + d * 0.6, 0.86 + d * 0.5, t);
  const nx = OX + S * 4 + 40 + wave(t, 1) * 260, ny = 560 + wave(t, 2) * 190;
  return (
    <AbsoluteFill style={{background: '#b8584f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('fd', 2, '#fff6e4', '#d9c49a .5', '#b89c6c')}{G('vg', '#2a1810 .5 0', '#2a1810 1 .5')}{PEEL.map((p, k) => { const u = pl(p.d) * S * 1.36; return <clipPath key={k} id={`q${k}`}><path d={`M${-S / 2} ${-S / 2}H${S / 2}V${S / 2}H${-S / 2}Z`} clipRule="evenodd" /><path d={`M0 0`} />{void u}</clipPath>; })}
        </defs>
        <rect width={W} height={H} fill="#7a4a3a" /><Quilt />
        {seq(NX + 1).map((i) => <g key={i}><path d={`M${OX + S * i} 0V1080`} stroke="#2a1810" strokeWidth={9} opacity={0.22} /><path d={`M${OX + S * i - 5} 0V1080M${OX + S * i + 5} 0V1080`} stroke="#fff6e4" strokeWidth={2.6} strokeDasharray="11 8" opacity={0.75} /></g>)}{seq(NY + 1).map((i) => <g key={i}><path d={`M0 ${S * i}H1920`} stroke="#2a1810" strokeWidth={9} opacity={0.22} /><path d={`M0 ${S * i - 5}H1920M0 ${S * i + 5}H1920`} stroke="#fff6e4" strokeWidth={2.6} strokeDasharray="11 8" opacity={0.75} /></g>)}
        {PEEL.map((p, k) => { const u = pl(p.d) * S * 0.98, x0 = OX + S * p.i, y0 = S * p.j, x1 = x0 + S, y1 = y0 + S; if (u < 2) return null; const a = [x1 - u, y1], b = [x1, y1 - u], tip = [x1 - u + wave(t, 2, k * 0.3) * 6, y1 - u + wave(t, 2, k * 0.3 + 0.2) * 6], cv = u * 0.13;
          return <g key={k}><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${x1} ${y1}Z`} fill="#e6d8bc" /><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${x1} ${y1}Z`} fill="#7a5a3a" opacity={0.22} />{seq(7).map((i) => <path key={i} d={`M${x1 - u * (i + 1) / 8} ${y1 - 6}v-13M${x1 - 6} ${y1 - u * (i + 1) / 8}h-13`} stroke="#b8584f" strokeWidth={4} strokeLinecap="round" />)}
            <path d={`M${a[0]} ${a[1]}Q${tip[0] + u * 0.32 + 14} ${tip[1] + u * 0.62 + 18} ${tip[0] + 16} ${tip[1] + 20}Q${tip[0] + u * 0.62 + 18} ${tip[1] + u * 0.32 + 14} ${b[0]} ${b[1]}Z`} fill="#2a1810" opacity={0.35} transform="translate(9 12)" /><path d={`M${a[0]} ${a[1]}Q${a[0] - cv} ${(a[1] + tip[1]) / 2} ${tip[0]} ${tip[1]}Q${(b[0] + tip[0]) / 2} ${b[1] - cv} ${b[0]} ${b[1]}Q${(a[0] + b[0]) / 2 + cv} ${(a[1] + b[1]) / 2 + cv} ${a[0]} ${a[1]}Z`} fill="url(#fd)" /><path d={`M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2 + cv} ${(a[1] + b[1]) / 2 + cv} ${b[0]} ${b[1]}`} stroke="#fffdf4" strokeWidth={6} fill="none" opacity={0.8} />
            <path d={`M${tip[0]} ${tip[1]}q-40 ${10 + wave(t, 3, k * 0.2) * 14} -52 ${46 + wave(t, 2, k * 0.2) * 12}t-46 26`} stroke="#c9352b" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
        {(() => { const d = `M${OX + S * 5} ${S * 2}C${OX + S * 5.4} ${S * 1.4 + wave(t, 2) * 30} ${nx + 220} ${ny - 170} ${nx + 180} ${ny - 10}S${nx + 70} ${ny + 90 + wave(t, 3) * 14} ${nx} ${ny}`; return <g fill="none" strokeLinecap="round"><path d={d} stroke="#2a1810" strokeWidth={8} opacity={0.3} transform="translate(9 14)" /><path d={d} stroke="#c9352b" strokeWidth={6} /><path d={d} stroke="#fff" strokeWidth={6} strokeDasharray="3 9" opacity={0.3} /></g>; })()}
        <g transform={`translate(${nx} ${ny}) rotate(${150 + wave(t, 2, 0.25) * 16})`}><path d="M-10 -5L190 0L-10 5Z" fill="#2a1810" opacity={0.35} transform="translate(-12 -14)" /><path d="M-14 -8Q-20 0 -14 8L70 6L200 0L70 -6Z" fill="#b8c0c8" /><path d="M-12 -6Q-16 -2 -12 1L70 -1L200 0L70 -6Z" fill="#fff" /><rect x={-4} y={-3} width={28} height={6} rx={3} fill="#5a4030" /></g>
        {FT.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0h${f.l}`} stroke={f.k > 0.5 ? '#fff' : '#2a1810'} strokeWidth={1.8} opacity={0.17} />)}<rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
