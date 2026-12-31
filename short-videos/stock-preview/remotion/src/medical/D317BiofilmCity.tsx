import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro: menara cendawan biofilem sebagai bandar, tingkap = bakteria, air membawa sel penjelajah. */
const r = mulberry32(317);
const T = [[250, 250, 150, 0], [620, 400, 210, 1], [1060, 300, 170, 2], [1450, 430, 240, 1], [1790, 250, 150, 0]].map(([x, h, w, c], i) => ({x, h, w, c, i, bug: Array.from({length: 60}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 0.84; return {x: Math.cos(a) * d, y: Math.sin(a) * d, a: r() * 180, p: r(), c: Math.floor(r() * 3)}; })}));
const BACK = Array.from({length: 9}, (_, i) => ({x: 60 + i * 225 + r() * 60, h: 240 + r() * 260, w: 80 + r() * 60}));
const SW = Array.from({length: 15}, () => ({y: 130 + r() * 420, p: r(), k: 1 + Math.floor(r() * 2), s: 0.5 + r() * 0.5}));
const COL = ['#f2703c', '#e8502f', '#f7a03e'], LT = ['#ffa06b', '#ff8154', '#ffc877'];
const G = 930;
const Rod: React.FC<{c: string}> = ({c}) => <><rect x={-17} y={-8} width={34} height={16} rx={8} fill={c} /><rect x={-12} y={-5} width={16} height={4} rx={2} fill="#fff" opacity={0.5} /></>;

export const D317BiofilmCity: React.FC = () => {
  const t = useT();
  const shape = (w: number, h: number, sw: number) => `M${-w * 0.34} 20C${-w * 0.28} ${-h * 0.4} ${-w * 0.36 + sw * 0.4} ${-h * 0.62} ${-w + sw} ${-h * 0.72}C${-w * 1.18 + sw} ${-h * 1.12} ${-w * 0.5 + sw} ${-h * 1.34} ${sw} ${-h * 1.3}C${w * 0.6 + sw} ${-h * 1.34} ${w * 1.16 + sw} ${-h * 1.08} ${w + sw} ${-h * 0.72}C${w * 0.36 + sw * 0.4} ${-h * 0.62} ${w * 0.28} ${-h * 0.4} ${w * 0.34} 20Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf0cf" /><stop offset="0.5" stopColor="#9fdcd0" /><stop offset="1" stopColor="#2f9aa0" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />
      {Array.from({length: 18}, (_, i) => <path key={i} d={`M960 1000L${960 + Math.cos(Math.PI + (i / 17) * Math.PI) * 1700} ${1000 + Math.sin(Math.PI + (i / 17) * Math.PI) * 1700}L${960 + Math.cos(Math.PI + ((i + 0.5) / 17) * Math.PI) * 1700} ${1000 + Math.sin(Math.PI + ((i + 0.5) / 17) * Math.PI) * 1700}Z`} fill="#fff" opacity={0.13} />)}
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M-240 ${170 + k * 110}${'q60 -34 120 0t120 0'.repeat(10)}`} transform={`translate(${(t * (k % 2 ? 1 : 2) * 240) % 240} 0)`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.34} strokeLinecap="round" />)}
      {BACK.map((b, i) => <g key={i} transform={`translate(${b.x} ${G})`}><path d={shape(b.w, b.h, 10 * wave(t, 1, i * 0.13))} fill="#5fbab4" /></g>)}
      {SW.map((s, i) => { const q = (t * s.k + s.p) % 1; return <g key={i} transform={`translate(${-80 + q * (W + 160)} ${s.y + 26 * wave(t, 3, s.p)}) rotate(${14 * wave(t, 3, s.p + 0.25)}) scale(${s.s * 1.6})`}><path d={`M-17 0q-14 ${10 * wave(t, 10, s.p)} -28 0t-28 0`} stroke="#0f5a66" strokeWidth={4} fill="none" strokeLinecap="round" /><Rod c="#0f5a66" /></g>; })}
      {T.map((b) => {
        const sw = 16 * wave(t, 1, b.i * 0.21), br = 1 + 0.025 * wave(t, 2, b.i * 0.3);
        return (
          <g key={b.i} transform={`translate(${b.x} ${G}) scale(${br} ${2 - br})`}>
            <path d={shape(b.w, b.h * 1.0, sw)} fill="#0f5a66" transform="translate(16 6)" opacity={0.35} />
            <path d={shape(b.w, b.h, sw)} fill={COL[b.c]} /><path d={shape(b.w * 0.86, b.h * 0.96, sw)} fill={LT[b.c]} opacity={0.75} transform="translate(-8 -10)" />
            <g transform={`translate(${sw} ${-b.h * 1.0})`}>{b.bug.map((q, k) => <g key={k} transform={`translate(${q.x * b.w * 0.92} ${q.y * b.h * 0.26}) rotate(${q.a + 10 * wave(t, 1, q.p)}) scale(${0.95 + 0.15 * wave(t, 2, q.p)})`}><Rod c={['#8f2424', '#fff1cf', '#17808a'][q.c]} /></g>)}</g>
            {/* saluran nutrien menaiki batang */}
            {[0, 1, 2, 3, 4].map((k) => { const q = (t * 3 + k / 5) % 1; return <circle key={k} cx={sw * 0.5 * q} cy={-q * b.h * 0.72} r={11 * Math.sin(Math.PI * q)} fill="#fff1cf" />; })}
          </g>
        );
      })}
      <path d={`M0 ${G - 6}Q480 ${G - 34} 960 ${G - 8}T${W} ${G - 14}V${H}H0Z`} fill="#b93b26" /><path d={`M0 ${G + 40}Q480 ${G + 20} 960 ${G + 42}T${W} ${G + 34}V${H}H0Z`} fill="#0f5a66" />
      {Array.from({length: 26}, (_, i) => <g key={i} transform={`translate(${40 + i * 75} ${G + 14 + 9 * Math.sin(i)}) rotate(${i * 47})`}><Rod c={i % 3 ? '#ffc877' : '#fff1cf'} /></g>)}
      {Array.from({length: 13}, (_, i) => <rect key={i} x={i * 160 + 20} y={G + 80} width={110} height={16} rx={8} fill="#2f9aa0" />)}
    </svg>
  );
};
