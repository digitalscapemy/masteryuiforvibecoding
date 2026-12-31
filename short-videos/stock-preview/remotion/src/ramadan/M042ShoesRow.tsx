import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Barisan selipar di tangga masjid: pasangan paling kiri melompat berpusing ke hujung kanan, yang lain anjak setapak. 7 lompatan = satu loop. */
const K = '#27304f', N = 7, X0 = 330, GAP = 212, FY = 800;
const KIND = [['#ff5f57', '#ffd1cc', 0], ['#2fb6a8', '#c9f3ea', 1], ['#ffb52e', '#fff0c4', 2], ['#8a63d2', '#e3d6fb', 0], ['#4a8fe0', '#d2e6ff', 3], ['#ff7fab', '#ffdfea', 1], ['#7a5136', '#e2b98f', 2]] as [string, string, number][];
const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const SPK = (() => { const r = mulberry32(3); return Array.from({length: 120}, () => [r() * W, r() * 1080, 2 + r() * 4, r()]); })();

// sebelah kasut dilihat 3/4 dari depan, asal di tumit bawah
const Shoe: React.FC<{c: string; l: string; k: number}> = ({c, l, k}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-34 0C-46 -34 -40 -66 -32 -92C-26 -124 26 -124 32 -92C40 -66 46 -34 34 0C26 20 -26 20 -34 0Z" transform="translate(0 13)" fill={K} />
    <path d="M-34 0C-46 -34 -40 -66 -32 -92C-26 -124 26 -124 32 -92C40 -66 46 -34 34 0C26 20 -26 20 -34 0Z" fill={k === 2 ? '#c98f5a' : l} stroke={K} strokeWidth={7} />
    {k === 0 && <><path d="M0 -92C-6 -70 -32 -58 -37 -34M0 -92C6 -70 32 -58 37 -34" stroke={K} strokeWidth={21} fill="none" /><path d="M0 -92C-6 -70 -32 -58 -37 -34M0 -92C6 -70 32 -58 37 -34" stroke={c} strokeWidth={11} fill="none" /><circle cy={-93} r={6} fill={K} /></>}
    {k === 1 && <><path d="M-40 -34C-44 -66 -34 -84 0 -84C34 -84 44 -66 40 -34C20 -46 -20 -46 -40 -34Z" fill={c} stroke={K} strokeWidth={7} /><path d="M0 -74L4 -65L14 -64L7 -57L9 -48L0 -53L-9 -48L-7 -57L-14 -64L-4 -65Z" fill="#fff" /></>}
    {k === 2 && <><path d="M-39 -66C-20 -80 20 -80 39 -66L41 -48C20 -62 -20 -62 -41 -48Z" fill={c} stroke={K} strokeWidth={6} /><path d="M-41 -30C-20 -42 20 -42 41 -30L40 -14C20 -26 -20 -26 -40 -14Z" fill={c} stroke={K} strokeWidth={6} /><circle cx={24} cy={-68} r={5} fill="#ffe08a" stroke={K} strokeWidth={3} /></>}
    {k === 3 && <><path d="M-34 0C-46 -34 -40 -66 -32 -92C-26 -124 26 -124 32 -92C40 -66 46 -34 34 0C28 14 20 -26 0 -28C-20 -26 -28 14 -34 0Z" fill={c} stroke={K} strokeWidth={7} /><path d="M-17 -84L17 -72M17 -84L-17 -72M-17 -66L17 -54M17 -66L-17 -54" stroke="#fff" strokeWidth={5} /><path d="M-26 -94C-20 -110 20 -110 26 -94" stroke="#fff" strokeWidth={9} fill="none" /></>}
  </g>
);

export const M042ShoesRow: React.FC = () => {
  const t = useT(), f = t * N + 0.45, h = Math.floor(f), u = f - h;
  const pairs = KIND.map((q, i) => {
    const pos = (((i - h) % N) + N) % N; // slot sebelum lompatan semasa
    if (pos === 0) { // melompat
      const v = ease((u - 0.12) / 0.6), up = Math.sin(Math.PI * v), land = u > 0.72 ? Math.exp(-(u - 0.72) * 14) * Math.sin((u - 0.72) * 40) * 0.2 : 0, pre = u < 0.12 ? 0.16 * Math.sin(Math.PI * u / 0.12) : 0;
      return {i, x: X0 + v * (N - 1) * GAP, y: -up * 520, r: v * 720, sq: 1 - pre - land, z: 1, up};
    }
    const w = ease((u - 0.3 - pos * 0.035) / 0.3), hop = Math.sin(Math.PI * Math.max(0, Math.min(1, (u - 0.3 - pos * 0.035) / 0.3)));
    return {i, x: X0 + (pos - w) * GAP, y: -hop * 34, r: -hop * 7, sq: 1 + hop * 0.05, z: 0, up: hop * 0.07};
  }).sort((a, b) => a.z - b.z);
  return (
    <AbsoluteFill style={{background: '#8fd8f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#fff3d6" />
        {/* dinding + gerbang pintu */}
        <path d="M0 0H1920V560H0Z" fill="#fff3d6" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240 - 60} 470L${i * 240 + 60} 410L${i * 240 + 180} 470L${i * 240 + 60} 530Z`} fill={i % 2 ? '#ffe0a8' : '#ffd0b0'} />)}<path d="M0 396H1920V410H0ZM0 530H1920V544H0Z" fill="#2fb6a8" />
        {[250, 1670].map((x, i) => <g key={x}><path d={`M${x - 120} 560V190C${x - 120} 80 ${x - 40} 70 ${x} 10C${x + 40} 70 ${x + 120} 80 ${x + 120} 190V560Z`} fill="#fff" stroke={K} strokeWidth={8} /><path d={`M${x - 92} 560V200C${x - 92} 110 ${x - 30} 100 ${x} 54C${x + 30} 100 ${x + 92} 110 ${x + 92} 200V560Z`} fill="#2a7f8e" stroke={K} strokeWidth={7} /><path d={`M${x} 60V560M${x - 90} 330H${x + 90}`} stroke={K} strokeWidth={7} />{[-46, 46].map((d) => [250, 430].map((y) => <path key={d + '' + y} d={`M${x + d} ${y - 46}L${x + d + 26} ${y}L${x + d} ${y + 46}L${x + d - 26} ${y}Z`} fill="#ffb52e" stroke={K} strokeWidth={5} />))}</g>)}
        {/* tangga */}
        {[['#e8f1f2', 560, 90], ['#d5e6ea', 650, 230], ['#c1d8de', 880, 210]].map(([c, y, hh], i) => <g key={i}><rect y={y as number} width={W} height={hh as number} fill={c as string} /><rect y={y as number} width={W} height={i === 1 ? 170 : 26} fill={i === 1 ? '#f3f9f8' : '#fff'} /><path d={`M0 ${y}H1920`} stroke={K} strokeWidth={8} />{i === 1 && <path d="M0 820H1920" stroke={K} strokeWidth={7} />}</g>)}
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160 + 40} 654L${(i * 160 + 40 - 960) * 1.12 + 960} 816`} stroke="#b9d3d8" strokeWidth={5} />)}
        <path d="M0 846H1920V868H0Z" fill="#ffb52e" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 84} 868L${i * 84 + 42} 846L${i * 84 + 84} 868Z`} fill="#ff5f57" />)}<path d="M0 868H1920" stroke={K} strokeWidth={6} />
        {SPK.map((s, i) => s[1] > 880 && <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#9cbcc5" opacity={0.6} />)}
        {/* kucing tidur di hujung tangga bawah */}
        <g transform="translate(1610 1010)" stroke={K} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round"><path d={`M132 -10C190 -10 196 ${-70 + 10 * wave(t, 2)} 160 ${-76 + 12 * wave(t, 2)}`} fill="none" stroke={K} strokeWidth={36} /><path d={`M132 -10C190 -10 196 ${-70 + 10 * wave(t, 2)} 160 ${-76 + 12 * wave(t, 2)}`} fill="none" stroke="#ff9d4a" strokeWidth={21} /><path d={`M-120 22C-150 -50 -60 ${-108 - 8 * wave(t, 3)} 30 ${-104 - 8 * wave(t, 3)}C120 -100 160 -40 146 22Z`} fill="#ff9d4a" /><path d="M10 -100C6 -80 14 -66 12 -56M50 -100C48 -80 56 -66 52 -58M88 -88C86 -72 94 -60 90 -52" stroke="#c9641e" fill="none" /><path d="M-146 20C-176 -16 -160 -50 -152 -78L-128 -58C-116 -62 -100 -62 -90 -58L-64 -76C-58 -48 -44 -14 -78 20Z" fill="#ffb76b" /><path d="M-132 -20q9 9 18 0M-100 -20q9 9 18 0" fill="none" strokeWidth={6} /><path d="M-112 -4L-106 2L-100 -4Z" fill="#ff7fab" strokeWidth={4} /></g>
        {/* selipar */}
        {pairs.map((p) => <ellipse key={'s' + p.i} cx={p.x + 6} cy={FY + 8} rx={88 - p.up * 46} ry={13 - p.up * 6} fill={K} opacity={0.24 - p.up * 0.12} />)}
        {pairs.map((p) => { const [c, l, k] = KIND[p.i]; return <g key={p.i} transform={`translate(${p.x} ${FY + p.y})`}><g transform={`translate(0 ${-50 * (p.z ? 1 : 0)}) rotate(${p.r}) translate(0 ${50 * (p.z ? 1 : 0)}) scale(${2 - p.sq} ${p.sq})`}><g transform="translate(-43 0) rotate(-5)"><Shoe c={c} l={l} k={k} /></g><g transform="translate(43 0) rotate(5) scale(-1 1)"><Shoe c={c} l={l} k={k} /></g></g></g>; })}
        {/* garis laju lompatan */}
        {u > 0.16 && u < 0.72 && [0.07, 0.12, 0.17].map((d, i) => { const v = ease((u - d * 0.6 - 0.12) / 0.6), v2 = ease((u - d * 0.6 - 0.17) / 0.6), q = (z: number) => `${X0 + z * (N - 1) * GAP} ${FY - 60 - Math.sin(Math.PI * z) * 520 + (i - 1) * 46}`; return <path key={i} d={`M${q(v2)}L${q(v)}`} stroke={K} strokeWidth={7} strokeLinecap="round" opacity={Math.sin(Math.PI * (u - 0.16) / 0.56) * 0.7} />; })}
        {u > 0.72 && Array.from({length: 7}, (_, i) => { const v = (u - 0.72) / 0.28, a = Math.PI * (1.08 + i * 0.14), x = X0 + (N - 1) * GAP; return <path key={i} d={`M${x + Math.cos(a) * (96 + v * 40)} ${FY + 6 + Math.sin(a) * (30 + v * 30)}l${Math.cos(a) * 26 * (1 - v)} ${Math.sin(a) * 20 * (1 - v)}`} stroke={K} strokeWidth={7} strokeLinecap="round" opacity={1 - v} />; })}
      </svg>
    </AbsoluteFill>
  );
};
