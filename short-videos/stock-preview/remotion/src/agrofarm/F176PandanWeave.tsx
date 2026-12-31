import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Anyaman pandan: empat jalur melintang diselit setiap loop, tikar bergerak ke bawah tepat empat baris. */
const C = 84, NX = 15, ROW = 4, FR = 5; // FR = baris barisan hadapan dari atas
const WC = ['#3f8f4a', '#e9dcae', '#5fa85a', '#e9dcae'], VC = ['#f1e6bf', '#2f7a43', '#f1e6bf', '#8dbb62'];
const vein = (() => { const r = mulberry32(7); return Array.from({length: 9}, (_, i) => ({k: 0.1 + i * 0.1 + (r() - 0.5) * 0.03, o: 0.08 + r() * 0.16, w: 1 + r() * 1.6, l: r() > 0.5})); })();
const shade = (h: string, k: number) => '#' + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
/** Satu petak jalur; v = menegak. Bayang di dua hujung bila jalur menyelam. */
const Seg: React.FC<{x: number; y: number; w: number; h: number; c: string; v?: boolean; flat?: boolean}> = ({x, y, w, h, c, v, flat}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} fill={c} />
    {vein.map((q, i) => <path key={i} d={v ? `M${w * q.k} 0V${h}` : `M0 ${h * q.k}H${w}`} stroke={q.l ? '#fff' : '#17361a'} strokeWidth={q.w} opacity={q.o} />)}
    <rect width={w} height={h} fill={v ? 'url(#lv)' : 'url(#lh)'} />
    {!flat && <rect width={w} height={h} fill={v ? 'url(#sv)' : 'url(#sh)'} />}
    <path d={v ? `M1.5 0V${h}M${w - 1.5} 0V${h}` : `M0 1.5H${w}M0 ${h - 1.5}H${w}`} stroke={shade(c, 0.55)} strokeWidth={3} opacity={0.7} />
  </g>
);

export const F176PandanWeave: React.FC = () => {
  const t = useT(), s = t * ROW, G = 6, S = C - G;
  const rows = Array.from({length: 28}, (_, i) => i - 22); // baris dunia n: ditenun ketika s melalui n..n+1
  const y = (n: number) => (FR - n + s) * C; // n besar = lebih baru = lebih atas
  const m4 = (n: number) => ((n % 4) + 4) % 4;
  const ins = (n: number) => { const u = Math.max(0, Math.min(1, s - n)); return 1 - Math.pow(1 - u, 2.4); };
  return (
    <AbsoluteFill style={{background: '#143a2c', perspective: 1900, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 72% 30%, #2c6b50 0%, #1a4a37 45%, #0c241b 100%)'}} />
      <div style={{position: 'absolute', left: -260, top: -330, width: 2300, height: 1950, transform: 'rotateX(38deg) rotateZ(-14deg)', transformOrigin: '50% 50%'}}>
        <svg viewBox="0 0 2300 1950" width={2300} height={1950}>
          <defs>
            <linearGradient id="lv" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.06" /><stop offset="1" stopColor="#0b2412" stopOpacity="0.32" /></linearGradient>
            <linearGradient id="lh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.06" /><stop offset="1" stopColor="#0b2412" stopOpacity="0.32" /></linearGradient>
            <linearGradient id="sv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#08200f" stopOpacity="0.62" /><stop offset="0.24" stopColor="#08200f" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.76" stopColor="#08200f" stopOpacity="0" /><stop offset="1" stopColor="#08200f" stopOpacity="0.62" /></linearGradient>
            <linearGradient id="sh" x1="0" x2="1"><stop offset="0" stopColor="#08200f" stopOpacity="0.62" /><stop offset="0.24" stopColor="#08200f" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.76" stopColor="#08200f" stopOpacity="0" /><stop offset="1" stopColor="#08200f" stopOpacity="0.62" /></linearGradient>
          </defs>
          <rect x={30} y={0} width={NX * C + 24} height={1950} fill="#061a11" opacity={0.55} />
          {/* jalur menegak penuh */}
          {Array.from({length: NX}, (_, i) => <Seg key={i} x={i * C + G / 2} y={-40} w={S} h={2030} c={VC[i % 4]} v flat />)}
          {/* jalur melintang + jalur menegak yang menindih */}
          {rows.map((n) => {
            const p = ins(n); if (p <= 0 || y(n) > 1990) return null; const Y = y(n) + G / 2, c = WC[m4(n)], off = (1 - p) * 1750, L = NX * C, tail = 26 + m4(n * 3 + 1) * 30;
            return (
              <g key={n}>
                <path d={`M${off - 30} ${Y + 12}H${L + tail + off + 20}V${Y + S + 14}H${off - 30}Z`} fill="#04150b" opacity={0.35} />
                {Array.from({length: NX}, (_, i) => <Seg key={i} x={i * C + off} y={Y} w={C + 1} h={S} c={c} flat={p < 1 && p < 0.98} />)}
                <g transform={`translate(${L + off} ${Y})`}><Seg x={0} y={0} w={tail} h={S} c={c} flat /><path d={`M${tail - 1} 0L${tail + 150} ${S * 0.46}L${tail - 1} ${S}Z`} fill={c} /><path d={`M${tail - 1} ${S * 0.5}L${tail + 150} ${S * 0.46}L${tail - 1} ${S}Z`} fill={shade(c, 0.78)} /></g>
                {off > 1 && <path d={`M${off + 1} ${Y}L${off - 74} ${Y + S * 0.5}L${off + 1} ${Y + S}Z`} fill={shade(c, 0.95)} />}
                {Array.from({length: NX}, (_, i) => (i + m4(n)) % 2 === 0 ? <Seg key={i} x={i * C + G / 2} y={Y - G / 2} w={S} h={C} c={VC[i % 4]} v /> : null)}
              </g>
            );
          })}
          {/* jalur menegak terangkat di hadapan tenunan */}
          {Array.from({length: NX}, (_, i) => { const nn = Math.floor(s), u = s - nn, on = (i + nn) % 2 === 0, l = on ? Math.sin(Math.PI * Math.min(1, u * 1.25)) : 0, yy = y(nn) + C; return l > 0.02 ? (
            <g key={i}><path d={`M${i * C + 26 * l} ${yy}h${S}V-40h${-S}Z`} fill="#04150b" opacity={0.3 * l} transform={`translate(${34 * l} ${10 * l})`} /><g transform={`translate(${i * C + G / 2 + S / 2} ${yy}) scale(${1 + 0.07 * l} 1)`}><Seg x={-S / 2} y={-yy - 40} w={S} h={yy + 40} c={VC[i % 4]} v flat /><rect x={-S / 2} y={-yy - 40} width={S} height={yy + 40} fill="#fff" opacity={0.16 * l} /></g></g>
          ) : null; })}
        </svg>
      </div>
      <AbsoluteFill style={{background: 'linear-gradient(100deg, rgba(255,250,215,.16) 0%, rgba(255,255,255,0) 40%, rgba(6,24,16,.5) 100%)'}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 5}, (_, i) => <path key={i} transform={`translate(${1660 + i * 52} ${-30}) rotate(${22 - i * 13 + wave(t, 1, i * 0.12) * 3})`} d="M-16 0C-30 170 -14 380 6 540C24 380 34 170 16 0Z" fill={i % 2 ? '#2f7a43' : '#4c9a4f'} opacity={0.95} />)}{Array.from({length: 5}, (_, i) => <path key={i} transform={`translate(${1660 + i * 52} ${-30}) rotate(${22 - i * 13 + wave(t, 1, i * 0.12) * 3})`} d="M0 0C-4 170 0 380 6 520" stroke="#b7dc8a" strokeWidth={4} fill="none" opacity={0.7} />)}</svg>
    </AbsoluteFill>
  );
};
