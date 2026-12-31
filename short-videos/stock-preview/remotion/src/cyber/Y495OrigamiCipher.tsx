import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Origami: lapan modul kertas merah berlipat dari jalur lurus berkod menjadi bintang lapan bucu, berputar 45 darjah dan terbuka semula. */
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); }, CX = 720, CY = 540, r0 = mulberry32(15);
const FB = Array.from({length: 90}, () => ({x: r0() * W, y: r0() * H, l: 14 + r0() * 34, a: r0() * 180}));
type P = [number, number]; const lerp = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
export const Y495OrigamiCipher: React.FC = () => {
  const t = (useT() + 0.4) % 1, sp = 45 * sm((t - 0.36) / 0.22), fo = (i: number) => sm((t - 0.05 - i * 0.018) / 0.24) * (1 - sm((t - 0.66 - i * 0.018) / 0.2)), all = sm((t - 0.3) / 0.1) * (1 - sm((t - 0.62) / 0.08));
  const mod = (i: number) => { const f = fo(i), g = Math.sin(Math.PI * f), a = i * 45 + sp, ox = -420 + i * 120;
    // rata: jalur menegak; siap: layang-layang berlipat dua dari pusat
    const flatA: P[] = [[-46, 300], [46, 300], [46, 0], [-46, 0], [46, -300], [-46, -300]], star: P[] = [[0, 0], [0, 0], [96, -150], [-96, -150], [0, -372], [0, -372]]; const q = flatA.map((p, k) => lerp(p, star[k], f)), M: P[] = [lerp([0, 300], [0, 0], f), lerp([0, 0], [0, -196 + 30 * g], f), lerp([0, -300], [0, -372], f)];
    const px = ox * (1 - f), rt = a * f; return {i, f, q, M, tr: `translate(${CX + px} ${CY}) rotate(${rt}) scale(${1 + 0.05 * g})`, g}; };
  const Ms = Array.from({length: 8}, (_, i) => mod(i)), pl = (...p: P[]) => 'M' + p.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f2e6cf'}}>
      <defs><radialGradient id="bg" cx="0.4" cy="0.4" r="0.85"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.6" stopColor="#f3e7d0" /><stop offset="1" stopColor="#d6bf96" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffcf8a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb06a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />{FB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}h${f.l}`} stroke="#b59a68" strokeWidth={1.8} opacity={0.3} transform={`rotate(${f.a} ${f.x} ${f.y})`} />)}
      {/* pelan lipatan pudar */}
      <g transform={`translate(${CX} ${CY}) rotate(${sp})`} stroke="#c9ae7c" strokeWidth={3} fill="none" opacity={0.65}>{[...Array(8)].map((_, i) => <path key={i} d="M0 0V-430M0 -372L96 -150M0 -372L-96 -150" strokeDasharray="12 10" transform={`rotate(${i * 45})`} />)}<circle r={430} strokeDasharray="4 12" /></g>
      <circle cx={CX} cy={CY} r={470} fill="url(#gl)" opacity={0.7 * all} />
      {Ms.map((m) => <g key={`s${m.i}`} transform={m.tr}><path d={pl(m.q[0], m.q[1], m.q[2], m.q[4], m.q[5], m.q[3])} fill="#5a2a14" opacity={0.26} transform={`translate(${12 + 14 * m.g} ${17 + 22 * m.g})`} /></g>)}
      {Ms.map((m) => { const [a, b, r, l, tr, tl] = m.q, [mb, mm, mt] = m.M, dk = 0.12 + 0.88 * m.f, li = (v: number) => `rgb(${Math.round(222 * v)},${Math.round(66 * v)},${Math.round(50 * v)})`; return <g key={m.i} transform={m.tr} strokeLinejoin="round">
        <path d={pl(mb, b, r, mm)} fill={li(1 - 0.28 * dk)} stroke={li(1 - 0.28 * dk)} /><path d={pl(a, mb, mm, l)} fill={li(1 + 0.1 * dk)} stroke={li(1 + 0.1 * dk)} /><path d={pl(mm, r, tr, mt)} fill={li(1 - 0.15 * dk)} stroke={li(1 - 0.15 * dk)} /><path d={pl(l, mm, mt, tl)} fill={li(1 + 0.14 * dk)} stroke={li(1 + 0.14 * dk)} />
        <path d={`M${mb}L${mm}L${mt}M${l}L${mm}L${r}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={2.4} fill="none" />
        {/* tanda kod: berada atas jalur; bila dilipat ia menghimpit di garis tengah */}
        {[0, 1, 2, 3, 4, 5, 6].map((k) => { const u = (k + 0.7) / 7.6, up = u > 0.5, v = up ? (u - 0.5) * 2 : u * 2, c0 = up ? lerp(mm, mt, v * 0.82 + 0.05) : lerp(mb, mm, v * 0.9 + 0.05), w = 26 * (1 - 0.55 * m.f), t0 = (m.i * 5 + k * 3) % 4, o = up ? 1 : 1 - m.f; return o > 0.03 && <g key={k} transform={`translate(${c0[0]} ${c0[1]})`} opacity={o} stroke="#fff3dc" fill="#fff3dc" strokeWidth={9 * (1 - 0.3 * m.f)} strokeLinecap="round">{t0 === 0 ? <circle r={8} stroke="none" /> : t0 === 1 ? <path d={`M${-w} 0H${w}`} /> : t0 === 2 ? <><circle cx={-w * 0.55} r={7} stroke="none" /><circle cx={w * 0.55} r={7} stroke="none" /></> : <path d={`M${-w} 0H0`} />}</g>; })}
      </g>; })}
      {all > 0 && <g transform={`translate(${CX} ${CY}) rotate(${sp}) scale(${all})`}><path d={'M' + Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, r = i % 2 ? 30 : 62; return `${r * Math.sin(a)} ${-r * Math.cos(a)}`; }).join('L') + 'Z'} fill="#fff3dc" /><circle r={17} fill="#d9432f" /></g>}
      {/* burung origami kecil hiasan kanan */}
      {[[1560, 250, 1, 0], [1730, 470, 0.7, 0.3], [1500, 560, 0.55, 0.6]].map(([x, y, s, p], i) => { const w = 26 * wave(t, 3, p); return <g key={i} transform={`translate(${x} ${y + 14 * wave(t, 1, p)}) scale(${s})`}><path d={`M-10 0L-60 ${-96 - w}L56 -8Z`} fill="#e8604a" /><path d={`M-10 0L30 ${-110 - w}L56 -8Z`} fill="#b5301f" /><path d="M-10 0L56 -8L116 -52L92 -10L40 40Z" fill="#d9432f" /><path d="M-10 0L40 40L-90 26Z" fill="#8f2416" /><path d="M116 -52L140 -40L104 -30Z" fill="#8f2416" /></g>; })}
    </svg>
  );
};
