import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetak blok: ubi yam diikat pada rak tegak, pelita minyak berayun dan melontar bayang. */
const K = '#1f1410', OC = '#e2a33b', RD = '#b23a22', CR = '#f4e2b8', BR = '#7a4022';
const rough = (pts: number[][], seed: number, amp = 3.5, step = 20) => { const r = mulberry32(seed); let d = ''; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / step)); for (let k = 0; k < n; k++) { const u = k / n; d += `${d ? 'L' : 'M'}${(p[0] + (q[0] - p[0]) * u + (r() - 0.5) * amp).toFixed(1)} ${(p[1] + (q[1] - p[1]) * u + (r() - 0.5) * amp).toFixed(1)}`; } }); return d + 'Z'; };
const yamPts = (l: number, w: number, s: number) => { const r = mulberry32(s), n = 26; return Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, x = Math.cos(a), y = Math.sin(a), k = 1 + 0.07 * Math.sin(3 * a + r() * 0.6 + s) + 0.04 * Math.sin(5 * a + s); return [Math.sign(x) * Math.pow(Math.abs(x), 0.72) * w * k, Math.sign(y) * Math.pow(Math.abs(y), 0.8) * l * k]; }); };
const YAMS = (() => { const r = mulberry32(42), o: {x: number; y: number; l: number; w: number; a: number; s: number; c: number}[] = []; for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) o.push({x: 96 + i * 134 + (r() - 0.5) * 16, y: 268 + row * 278 + (r() - 0.5) * 16, l: 104 + r() * 26, w: 44 + r() * 15, a: (r() - 0.5) * 16, s: row * 20 + i + 1, c: r() > 0.72 ? 1 : 0}); return o; })();
const cutsY = YAMS.map((y) => { const r = mulberry32(y.s + 500); return Array.from({length: 26}, () => ({u: (r() - 0.35) * 1.5, v: (r() - 0.5) * 1.6, l: 10 + r() * 20, w: 2 + r() * 3.4})).filter((c) => c.u ** 2 * 0.8 + c.v ** 2 < 0.8); });
const PTS = YAMS.map((y) => rough(yamPts(y.l, y.w, y.s), y.s, 3, 14));

export const F188YamBarn: React.FC = () => {
  const t = useT(), th = wave(t, 2) * 15, LX = 1500, r0 = 330, a = (th * Math.PI) / 180, fx = LX - Math.sin(a) * r0, fy = Math.cos(a) * r0 + 60, fl = 1 + 0.07 * wave(t, 7) + 0.05 * wave(t, 11, 0.3);
  return (
    <AbsoluteFill style={{background: OC}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="wd" width="170" height="52" patternUnits="userSpaceOnUse"><path d="M0 12Q50 6 90 12T170 11M20 34Q70 28 120 35T190 33M-10 46Q40 42 80 47" stroke={BR} strokeWidth="3" fill="none" opacity="0.5" /><path d="M10 22h34M110 24h26M60 44h22" stroke={CR} strokeWidth="2.4" opacity="0.5" /></pattern><radialGradient id="lg"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffdf8a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd06a" stopOpacity="0" /></radialGradient><radialGradient id="dk" cx="0.5" cy="0.5" r="0.5"><stop offset="0.3" stopColor={K} stopOpacity="0" /><stop offset="1" stopColor={K} stopOpacity="0.62" /></radialGradient></defs>
        <rect width={W} height={H} fill="#c98328" /><rect width={W} height={H} fill="url(#wd)" />
        <circle cx={fx} cy={fy + 60} r={640 * fl} fill="url(#lg)" />
        {/* bayang rak ikut pelita */}
        <g opacity={0.5}>{YAMS.map((y, i) => { const dx = (y.x - fx) * 0.055, dy = (y.y - fy) * 0.055; return <path key={i} d={PTS[i]} transform={`translate(${y.x + dx * 1.3} ${y.y + dy * 1.3}) rotate(${y.a}) scale(1.05)`} fill={K} />; })}{[30, 296, 564, 832, 1100, 1290].map((x, i) => <rect key={i} x={x - 13 + (x - fx) * 0.06} y={100} width={26} height={900} fill={K} />)}</g>
        {/* tiang + palang */}
        {[30, 296, 564, 832, 1100, 1290].map((x, i) => <g key={i}><path d={rough([[x - 15, 90], [x + 15, 90], [x + 17, 1000], [x - 17, 1000]], i + 90, 5)} fill={K} /><path d={rough([[x - 8, 100], [x - 1, 100], [x, 990], [x - 7, 990]], i + 190, 4)} fill={BR} /></g>)}
        {[134, 412, 690].map((y, i) => <g key={i}><path d={rough([[-20, y - 11], [1330, y - 15], [1330, y + 13], [-20, y + 11]], i + 70, 5)} fill={K} /><path d={rough([[-20, y - 5], [1322, y - 8], [1322, y - 1], [-20, y + 1]], i + 77, 3)} fill={OC} /></g>)}
        {YAMS.map((y, i) => {
          const sw = wave(t, 2, y.x / 1600 + 0.06) * 1.6, lit = Math.sign(fx - y.x) * Math.min(1, Math.abs(fx - y.x) / 300);
          return (
            <g key={i} transform={`translate(${y.x} ${y.y - y.l}) rotate(${y.a + sw}) translate(0 ${y.l})`}>
              <path d={PTS[i]} fill={K} transform="scale(1.09 1.05)" /><path d={PTS[i]} fill={y.c ? RD : BR} /><clipPath id={`y${i}`}><path d={PTS[i]} /></clipPath>
              <g clipPath={`url(#y${i})`}><path d={PTS[i]} fill={y.c ? '#d9603a' : '#b06a34'} transform={`translate(${lit * 17} -3)`} /><path d={PTS[i]} fill={CR} opacity={0.4 * fl} transform={`translate(${lit * y.w * 1.35} -4)`} />
                {cutsY[i].map((c, k) => <path key={k} d={`M${c.u * y.w} ${c.v * y.l}q${c.l * 0.5} ${4} ${c.l} 0`} stroke={k % 3 ? K : CR} strokeWidth={c.w} strokeLinecap="round" fill="none" opacity={0.85} />)}</g>
              {[-0.62, 0.05].map((v, k) => <g key={k}><path d={`M${-y.w * 1.12} ${v * y.l - 4}Q0 ${v * y.l + 12} ${y.w * 1.12} ${v * y.l - 4}`} stroke={K} strokeWidth={15} fill="none" /><path d={`M${-y.w * 1.12} ${v * y.l - 4}Q0 ${v * y.l + 12} ${y.w * 1.12} ${v * y.l - 4}`} stroke={CR} strokeWidth={7} strokeDasharray="13 5" fill="none" /></g>)}
              <path d={`M0 ${-y.l - 6}V${-y.l * 0.62}`} stroke={K} strokeWidth={9} /><path d={`M${-10} ${-y.l * 0.62}L10 ${-y.l * 0.62 + 12}M10 ${-y.l * 0.62}L-10 ${-y.l * 0.62 + 12}`} stroke={K} strokeWidth={6} />
            </g>
          );
        })}
        <path d={rough([[-20, 1000], [1940, 992], [1940, 1100], [-20, 1100]], 5, 7)} fill={K} />{Array.from({length: 17}, (_, i) => <g key={i} transform={`translate(${i * 118 + 18} 1040)`}><path d="M0 26L30 -22L60 26Z" fill={i % 2 ? RD : OC} /><path d="M17 26L30 4L43 26Z" fill={K} /><path d="M78 -20L98 2L78 26L62 2Z" fill={CR} /></g>)}
        <path d={rough([[-20, -20], [1940, -20], [1940, 62], [-20, 70]], 8, 7)} fill={K} />{Array.from({length: 34}, (_, i) => <path key={i} d={rough([[i * 58 + 4, 14], [i * 58 + 34, 14], [i * 58 + 22, 46], [i * 58 - 8, 46]], i + 300, 3)} fill={i % 3 ? OC : RD} />)}
        {/* pelita */}
        <g transform={`translate(${LX} 60) rotate(${th})`}>
          <path d={`M0 -10V${r0 - 120}`} stroke={K} strokeWidth={9} /><path d={`M-62 ${r0 + 40}C-74 ${r0 - 110} 74 ${r0 - 110} 62 ${r0 + 40}`} stroke={K} strokeWidth={9} fill="none" />
          <path d={rough([[-58, r0 - 70], [58, r0 - 70], [34, r0 - 112], [-34, r0 - 112]], 401, 3)} fill={K} /><path d={rough([[-46, r0 - 68], [46, r0 - 68], [56, r0 + 40], [-56, r0 + 40]], 402, 3)} fill={CR} stroke={K} strokeWidth={9} />
          <g transform={`translate(0 ${r0 + 30}) scale(${fl} ${fl * 1.05}) rotate(${-th * 0.7})`}><path d="M0 -84C24 -46 30 -26 18 -8C10 4 -10 4 -18 -8C-30 -26 -18 -46 0 -84Z" fill={RD} /><path d="M0 -58C14 -34 16 -20 9 -8C4 0 -4 0 -9 -8C-16 -20 -10 -34 0 -58Z" fill={OC} /></g>
          <path d={rough([[-68, r0 + 40], [68, r0 + 40], [84, r0 + 112], [-84, r0 + 112]], 403, 3)} fill={RD} stroke={K} strokeWidth={9} /><path d={rough([[-62, r0 + 62], [62, r0 + 62], [66, r0 + 80], [-66, r0 + 80]], 404, 3)} fill={CR} /><path d="M-16 -66V22M20 -66V22" transform={`translate(0 ${r0})`} stroke={K} strokeWidth={5} opacity={0.6} />
        </g>
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="url(#dk)" />
      </svg>
    </AbsoluteFill>
  );
};
