import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Topeng muka lipat 3/4 terapung: kain mengembang ikut nafas, zarah dari kanan membelok balik di hadapan kain. */
const r = mulberry32(309);
const PT = Array.from({length: 46}, () => ({y: (r() - 0.5) * 760, p: r(), s: 9 + r() * 20, k: 1 + Math.floor(r() * 2), d: r()}));
const CLOUD = [[260, 880, 1.2], [1500, 960, 1.5], [900, 1010, 1.1], [1750, 160, 0.8]];

export const D309MaskBreath: React.FC = () => {
  const t = useT(), b = wave(t, 2), puff = 34 * b, X = 1010, Y = 540, fl = 14 * wave(t, 1);
  // permukaan topeng: lebar -330..330, tinggi -230..230, lengkung ke hadapan
  const row = (v: number) => { const y = v * 232, c = Math.cos((v * Math.PI) / 2.3), bul = (64 + puff) * c; return {y, c, bul}; };
  const line = (v: number, dy = 0) => { const q = row(v); return `M-330 ${q.y * 0.86 + dy}C-190 ${q.y + dy + v * 26 + q.bul * 0.28} 110 ${q.y + dy + v * 40 + q.bul * 0.4} 330 ${q.y * 0.8 + dy}`; };
  const band = (a: number, c: number) => { const p = row(a), q = row(c); return `M-330 ${p.y * 0.86}C-190 ${p.y + a * 26 + p.bul * 0.28} 110 ${p.y + a * 40 + p.bul * 0.4} 330 ${p.y * 0.8}L330 ${q.y * 0.8}C110 ${q.y + c * 40 + q.bul * 0.4} -190 ${q.y + c * 26 + q.bul * 0.28} -330 ${q.y * 0.86}Z`; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3fbff" /><stop offset="0.5" stopColor="#c5e6fb" /><stop offset="1" stopColor="#7fb8ea" /></linearGradient>
        <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3fb" /><stop offset="1" stopColor="#6fb0e6" /></linearGradient>
        <linearGradient id="m2"><stop offset="0" stopColor="#1f5f9f" stopOpacity="0.45" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.12" /><stop offset="0.6" stopColor="#fff" stopOpacity="0.38" /><stop offset="1" stopColor="#1f5f9f" stopOpacity="0.28" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#2c6aa5" stopOpacity="0.4" /><stop offset="1" stopColor="#2c6aa5" stopOpacity="0" /></radialGradient>
        <radialGradient id="pt" cx="0.35" cy="0.3"><stop offset="0" stopColor="#ffd0c4" /><stop offset="0.6" stopColor="#f0705f" /><stop offset="1" stopColor="#b93a45" /></radialGradient>
        <radialGradient id="cl"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      {CLOUD.map(([x, y, s], i) => <g key={i} transform={`translate(${x + 24 * wave(t, 1, i * 0.27)} ${y}) scale(${s})`}><ellipse rx={300} ry={90} fill="url(#cl)" /><ellipse cx={90} cy={-40} rx={180} ry={90} fill="url(#cl)" /><ellipse cx={-110} cy={-24} rx={150} ry={74} fill="url(#cl)" /></g>)}
      <ellipse cx={X} cy={965} rx={400 + 12 * b} ry={52} fill="url(#sh)" />
      {/* udara bersih keluar di sebelah kiri */}
      {[-150, -50, 50, 150].map((y, i) => <path key={i} d={`M${X - 380} ${Y + fl + y}q-70 ${-30 + 60 * (i % 2)} -140 0t-140 0t-140 0`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeDasharray="90 330" strokeDashoffset={-((t * 2 + i * 0.23) % 1) * 420 + 0} opacity={0.75} transform={`translate(${X - 380} 0) translate(${-(X - 380)} 0)`} />)}
      <g transform={`translate(${X} ${Y + fl}) rotate(${-5 + 2 * wave(t, 1, 0.25)})`}>
        {/* tali telinga */}
        {[[-318, -190, -318, 190, -250], [322, -178, 322, 178, 236]].map(([x1, y1, x2, y2, d], i) => <g key={i}><path d={`M${x1} ${y1}C${x1 + d} ${y1 - 30 + 10 * b} ${x2 + d} ${y2 + 30 + 10 * b} ${x2} ${y2}`} fill="none" stroke="#2c6aa5" strokeOpacity={0.3} strokeWidth={15} transform="translate(8 14)" /><path d={`M${x1} ${y1}C${x1 + d} ${y1 - 30 + 10 * b} ${x2 + d} ${y2 + 30 + 10 * b} ${x2} ${y2}`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" /><path d={`M${x1} ${y1}C${x1 + d} ${y1 - 30 + 10 * b} ${x2 + d} ${y2 + 30 + 10 * b} ${x2} ${y2}`} fill="none" stroke="#b9d6ec" strokeWidth={4} strokeDasharray="6 7" /></g>)}
        <path d={band(-1, 1)} fill="#1f5f9f" opacity={0.25} transform="translate(14 22)" />
        <path d={band(-1, 1)} fill="url(#m1)" />
        {[-0.45, 0.05, 0.5].map((v, i) => <g key={i}><path d={band(v, v + 0.13)} fill="#2f79ba" opacity={0.5} /><path d={line(v)} fill="none" stroke="#e8f6ff" strokeWidth={6} /><path d={line(v + 0.13)} fill="none" stroke="#3d86c6" strokeWidth={2.5} opacity={0.6} /></g>)}
        <path d={band(-1, -0.86)} fill="#eaf6fe" /><path d={band(0.86, 1)} fill="#eaf6fe" />
        <path d={line(-0.93)} fill="none" stroke="#7fb2dc" strokeWidth={3} strokeDasharray="12 9" /><path d={line(0.93)} fill="none" stroke="#7fb2dc" strokeWidth={3} strokeDasharray="12 9" />
        <path d={band(-1, 1)} fill="url(#m2)" />
        <path d="M-330 -200Q-346 0 -330 200H-300Q-314 0 -300 -200ZM330 -186Q346 0 330 186H300Q314 0 300 -186Z" fill="#eaf6fe" stroke="#7fb2dc" strokeWidth={2.5} />
        <path d={`M-120 -196C-40 ${-186 + puff * 0.1} 60 ${-184 + puff * 0.1} 130 -200`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.9} />
      </g>
      {/* zarah datang dari kanan, melantun di hadapan kain */}
      {PT.map((p, i) => {
        const q = (t * p.k + p.p) % 1, hit = 0.55, wall = X + 330 + 40 * Math.cos(p.y / 200) + puff * 0.4;
        const x = q < hit ? W + 60 - ((W + 60 - wall) * q) / hit : wall + (q - hit) * 620, y = Y + p.y * (q < hit ? 1 - 0.45 * (q / hit) : 0.55 + (q - hit) * 1.7);
        return <g key={i} transform={`translate(${x} ${y})`} opacity={Math.min(1, q * 8) * Math.min(1, (1 - q) * 5)}>{i % 3 === 0 && [0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d={`M0 0L0 ${-p.s * 1.45}`} transform={`rotate(${a + q * 200})`} stroke="#c94a4e" strokeWidth={4} strokeLinecap="round" />)}<circle r={p.s} fill="url(#pt)" /></g>;
      })}
      {PT.slice(0, 9).map((p, i) => { const q = (t * p.k + p.p + 0.42) % 1; return q < 0.22 ? <circle key={i} cx={X + 352} cy={Y + p.y * 0.55} r={14 + q * 260} fill="none" stroke="#fff" strokeWidth={6 * (1 - q / 0.22)} opacity={0.8 * Math.sin((q / 0.22) * Math.PI)} /> : null; })}
    </svg>
  );
};
