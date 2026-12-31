import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bordir: carta alir tindak balas dijahit atas denim; jarum bergerak sepanjang laluan. */
const PTS: [number, number][] = [[660, 210], [980, 210], [980, 430], [1330, 430], [1330, 210], [1660, 210], [1660, 540], [1330, 640], [980, 640], [980, 870], [1330, 870], [1660, 870]];
const SEG = PTS.slice(1).map((b, i) => ({a: PTS[i], b, l: Math.hypot(b[0] - PTS[i][0], b[1] - PTS[i][1])})), TOT = SEG.reduce((s, q) => s + q.l, 0);
const at = (d: number) => { let r = Math.max(0, Math.min(TOT - 0.01, d)); for (const s of SEG) { if (r <= s.l) return {x: s.a[0] + ((s.b[0] - s.a[0]) * r) / s.l, y: s.a[1] + ((s.b[1] - s.a[1]) * r) / s.l, a: (Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0]) * 180) / Math.PI}; r -= s.l; } return {x: 0, y: 0, a: 0}; };
const NODES = [{i: 0, k: 'c', c: '#ff7f4f'}, {i: 1, k: 'r', c: '#ffd98a'}, {i: 3, k: 'd', c: '#ff7f4f'}, {i: 5, k: 'r', c: '#8fd6c8'}, {i: 7, k: 'd', c: '#ffd98a'}, {i: 8, k: 'r', c: '#8fd6c8'}, {i: 11, k: 'c', c: '#a6e07a'}];
const cum = (i: number) => SEG.slice(0, i).reduce((s, q) => s + q.l, 0);
/** Isian satin: garis condong dipotong bentuk. */
const satin = (k: string, s: number) => { let d = ''; for (let x = -92; x <= 92; x += 7) { const h = k === 'c' ? Math.sqrt(Math.max(0, 80 * 80 - Math.min(80, Math.abs(x)) ** 2)) : k === 'd' ? 92 - Math.abs(x) : 62; if (k === 'c' && Math.abs(x) > 80) continue; if (h > 4) d += `M${x - 3} ${-h * s}L${x + 3} ${h * s}`; } return d; };
const WV = (() => { const r = mulberry32(2); return Array.from({length: 230}, () => ({x: r() * W, y: r() * H, l: 14 + r() * 40, o: r()})); })();
export const Y438PlaybookThread: React.FC = () => {
  const t = (useT() + 0.62) % 1, d = Math.min(1, t / 0.76) * TOT, out = Math.max(0, Math.min(1, (t - 0.84) / 0.14)), p = at(d), ST = 38, n = Math.floor(d / ST), f = d / ST - n, act = t < 0.76, na = at(n * ST + ST * 0.5);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#2f4d78'}}>
      <defs>
        <pattern id="dn" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#34557f" /><path d="M-3 3L3 -3M0 12L12 0M9 15L15 9" stroke="#46699a" strokeWidth="3.4" /><path d="M-3 9L9 -3M3 15L15 3" stroke="#274368" strokeWidth="2" /></pattern>
        <radialGradient id="lt" cx="0.6" cy="0.35" r="0.85"><stop offset="0" stopColor="#dbe9ff" stopOpacity="0.28" /><stop offset="0.55" stopColor="#dbe9ff" stopOpacity="0" /><stop offset="1" stopColor="#0a1426" stopOpacity="0.55" /></radialGradient>
        <linearGradient id="nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#c3ccd6" /><stop offset="1" stopColor="#6c7783" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#dn)" />{WV.map((q, i) => <path key={i} d={`M${q.x} ${q.y}l${q.l} ${-q.l}`} stroke={q.o > 0.5 ? '#6f92c2' : '#1f3757'} strokeWidth={2.4} opacity={0.35} />)}
      {/* kelim berganda kiri */}
      <path d="M470 -10V1090" stroke="#1f3757" strokeWidth={15} opacity={0.5} />{[440, 500].map((x) => <g key={x}><path d={`M${x + 3} -20V1100`} stroke="#13233c" strokeWidth={9} strokeDasharray="30 14" opacity={0.5} transform="translate(0 4)" /><path d={`M${x} -20V1100`} stroke="#e8963f" strokeWidth={9} strokeDasharray="30 14" strokeLinecap="round" /></g>)}
      {/* garis panduan kapur */}
      <path d={'M' + PTS.map((q) => q.join(' ')).join('L')} stroke="#dbe6f5" strokeWidth={4} strokeDasharray="5 13" fill="none" opacity={0.4} />
      {NODES.map((q, i) => <g key={i} transform={`translate(${PTS[q.i][0]} ${PTS[q.i][1]})`}>{q.k === 'c' ? <circle r={92} fill="url(#dn)" stroke="#dbe6f5" strokeWidth={4} strokeDasharray="5 13" /> : q.k === 'd' ? <path d="M0 -106L106 0L0 106L-106 0Z" fill="url(#dn)" stroke="#dbe6f5" strokeWidth={4} strokeDasharray="5 13" /> : <rect x={-104} y={-76} width={208} height={152} fill="url(#dn)" stroke="#dbe6f5" strokeWidth={4} strokeDasharray="5 13" />}</g>)}
      <g opacity={1 - out}>
        {/* jahitan siap */}
        {Array.from({length: Math.floor(TOT / ST)}, (_, i) => { const a = at(i * ST + 5), b = at(i * ST + ST - 6), done = i < n || !act; return done && <g key={i}><path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke="#0f1d33" strokeWidth={13} strokeLinecap="round" opacity={0.5} transform="translate(4 7)" /><path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke="#ff9a4a" strokeWidth={13} strokeLinecap="round" /><path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke="#ffe0b8" strokeWidth={4} strokeLinecap="round" strokeDasharray="6 6" /></g>; })}
        {NODES.map((q, i) => { const k = Math.max(0, Math.min(1, (d - cum(q.i) + (i ? 60 : 0)) / 150)), s = Math.max(0, k); return s > 0 && <g key={i} transform={`translate(${PTS[q.i][0]} ${PTS[q.i][1]})`}>
          <path d={satin(q.k, s)} stroke="#0f1d33" strokeWidth={9} opacity={0.4} transform="translate(5 8)" strokeLinecap="round" /><path d={satin(q.k, s)} stroke={q.c} strokeWidth={8.4} strokeLinecap="round" /><path d={satin(q.k, s * 0.94)} stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.45} />
          <g stroke="#23395c" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.max(0, (k - 0.7) / 0.3)}>{[<path key="a" d="M4 -42L-20 6H18L-4 44" />, <path key="b" d="M-52 -22H52M-52 4H26M-52 30H42" />, <path key="c" d="M-26 -14Q-24 -34 0 -34T24 -12T0 12M0 34V35" />, <path key="d" d="M-38 0L-12 26L40 -28" />, <path key="e" d="M0 -40V8M0 34V35" />, <g key="f"><circle r={20} /><path d="M0 -20V-42M0 20V42M-20 0H-42M20 0H42" /></g>, <path key="g" d="M-34 2L-10 26L36 -26" />][i === 2 ? 4 : i === 4 ? 5 : i]}</g></g>; })}
      </g>
      {/* jarum + benang longgar */}
      {(() => { const o = act ? 1 : Math.max(0, 1 - (t - 0.76) / 0.05) + Math.max(0, (t - 0.97) / 0.03), x = act ? na.x : p.x, y = act ? na.y : p.y, z = 70 * Math.abs(Math.cos(Math.PI * f)), ang = 32; return <g opacity={o}><path d={`M${at(n * ST).x} ${at(n * ST).y}C${x - 120} ${y + 120 + 20 * wave(t, 3)} ${x + 40} ${y + 240} ${x + 260} ${y - 60 + z * -1}`} stroke="#0f1d33" strokeWidth={9} fill="none" opacity={0.35} transform="translate(14 22)" /><path d={`M${at(n * ST).x} ${at(n * ST).y}C${x - 120} ${y + 120 + 20 * wave(t, 3)} ${x + 40} ${y + 240} ${x + 226} ${y - 168 - z * 0.8}`} stroke="#ff9a4a" strokeWidth={9} fill="none" /><g transform={`translate(${x} ${y - z * 0.9}) rotate(${ang})`}><path d="M0 0L-9 -60V-262C-9 -292 9 -292 9 -262V-60Z" fill="#0f1d33" opacity={0.35} transform="translate(26 14)" /><path d="M0 0L-10 -60V-262C-10 -294 10 -294 10 -262V-60Z" fill="url(#nd)" stroke="#59636e" strokeWidth={2} /><ellipse cy={-256} rx={4} ry={17} fill="#23395c" /></g></g>; })()}
      <rect width={W} height={H} fill="url(#lt)" />
    </svg>
  );
};
