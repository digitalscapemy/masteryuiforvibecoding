import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: katak pokok atas daun keladi, dagu berdenyut, titis hujan bergolek menuruni daun dan jatuh. */
const r = mulberry32(447);
const blot = (n: number, x0: number, y0: number, w: number, h: number, s0: number, s1: number, cs: string[]) => Array.from({length: n}, () => { const s = s0 + r() * (s1 - s0), k = Array.from({length: 11}, () => 0.8 + r() * 0.4), x = x0 + r() * w, y = y0 + r() * h; const P = k.map((q, i) => [Math.cos((i / 11) * TAU) * s * q, Math.sin((i / 11) * TAU) * s * q * 0.85]); let d = ''; P.forEach((p, i) => { const q = P[(i + 1) % 11], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; d += i ? `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }); return {d: d + `Q${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)} ${((P[0][0] + P[1][0]) / 2).toFixed(1)} ${((P[0][1] + P[1][1]) / 2).toFixed(1)}`, x, y, c: cs[Math.floor(r() * cs.length)], o: 0.1 + r() * 0.2, p: r()}; });
const BG = blot(40, 0, -60, W, 1150, 110, 300, ['#a9d9c9', '#cfe8b8', '#8fc7c2', '#e8efc0', '#b9e0d8', '#f6e6b0']);
const LEAFTX = blot(60, 520, 560, 1400, 470, 40, 150, ['#3f9a5c', '#7cc25a', '#2a7a5e', '#a9d864', '#1f6a56']);
const splat = Array.from({length: 90}, () => [r() * W, r() * H, 1 + r() * r() * 9, r()]);
const rain = Array.from({length: 54}, () => ({x: r() * W, p: r(), l: 40 + r() * 60, k: 5 + Math.floor(r() * 4), w: 2 + r() * 3}));
const LEAF = 'M560 700C640 560 900 520 1160 560C1420 520 1760 540 1990 640V1000C1760 1040 1500 1010 1300 960C1140 1010 980 1010 860 960C720 930 600 860 480 850C470 790 510 740 560 700Z';
// laluan titis di atas daun: turun ke hujung kiri
const PATHS = [[[1040, 640], [860, 700], [700, 760], [500, 838]], [[1560, 905], [1300, 890], [900, 860], [520, 846]], [[860, 610], [760, 660], [640, 740], [496, 836]]];
const bz = (p: number[][], u: number) => { const v = 1 - u; return [0, 1].map((k) => v ** 3 * p[0][k] + 3 * v * v * u * p[1][k] + 3 * v * u * u * p[2][k] + u ** 3 * p[3][k]); };

export const F447TreeFrogRain: React.FC = () => {
  const t = useT(), th = 0.5 + 0.5 * Math.sin(TAU * 7 * t), br = wave(t, 3) * 4, blink = Math.max(0, 1 - Math.abs(((t * 2 + 0.3) % 1) - 0.5) / 0.022), dip = 7 * wave(t, 3, 0.15);
  const drop = (s: number) => <g><ellipse cx={s * 0.3} cy={s * 0.55} rx={s * 1.1} ry={s * 0.6} fill="#0f4a40" opacity={0.3} /><ellipse rx={s} ry={s * 0.82} fill="url(#dp)" stroke="#e9fff6" strokeOpacity={0.7} strokeWidth={2} /><ellipse cx={-s * 0.34} cy={-s * 0.3} rx={s * 0.26} ry={s * 0.17} fill="#fff" /><path d={`M${-s * 0.4} ${s * 0.48}Q${s * 0.2} ${s * 0.72} ${s * 0.72} ${s * 0.18}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={s * 0.12} fill="none" strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="lf" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#a7dc72" /><stop offset="0.5" stopColor="#4fae62" /><stop offset="1" stopColor="#1f7a5c" /></linearGradient>
          <radialGradient id="fg" cx="0.42" cy="0.2" r="0.9"><stop offset="0" stopColor="#d9f57a" /><stop offset="0.4" stopColor="#86cf46" /><stop offset="1" stopColor="#3a9440" /></radialGradient>
          <radialGradient id="tr" cx="0.45" cy="0.3" r="0.75"><stop offset="0" stopColor="#fffbe6" /><stop offset="0.7" stopColor="#f6e9b4" /><stop offset="1" stopColor="#d9bf78" /></radialGradient>
          <radialGradient id="ey" cx="0.4" cy="0.35"><stop offset="0" stopColor="#ffd05a" /><stop offset="0.6" stopColor="#f08a24" /><stop offset="1" stopColor="#b9480f" /></radialGradient>
          <linearGradient id="dp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f8a74" stopOpacity="0.45" /><stop offset="1" stopColor="#e6fff0" stopOpacity="0.85" /></linearGradient>
          <clipPath id="lc"><path d={LEAF} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#f7f8ea" />{BG.map((b, i) => <path key={i} transform={`translate(${b.x + 14 * wave(t, 1, b.p)} ${b.y})`} d={b.d} fill={b.c} opacity={b.o * (b.x < 620 ? 0.75 : 1.25)} stroke={b.c} strokeWidth={5} strokeOpacity={0.5} />)}
        {[[1500, -40, 1.5, 150], [1880, 120, 1.7, 200], [1130, -70, 1.1, 170], [60, 1120, 1.3, -20]].map(([x, y, s, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 2.4 * wave(t, 2, i * 0.2)}) scale(${s})`} opacity={0.42}><path d="M0 0C-90 -50 -150 -160 -110 -270C-60 -330 -20 -360 0 -400C20 -360 60 -330 110 -270C150 -160 90 -50 0 0Z" fill={i % 2 ? '#5fae84' : '#7dbf7a'} stroke="#2f7f66" strokeOpacity={0.4} strokeWidth={5} /><path d="M0 0V-380M0 -90L-90 -190M0 -90L90 -190M0 -180L-80 -270M0 -180L80 -270" stroke="#e6f5c8" strokeOpacity={0.7} strokeWidth={5} fill="none" /></g>)}
        {rain.map((d, i) => { const p = (t * d.k + d.p) % 1; return <path key={i} d={`M${d.x - p * 90} ${-80 + p * 1240}l${-d.l * 0.07} ${d.l}`} stroke="#6fb0bd" strokeOpacity={0.42} strokeWidth={d.w} strokeLinecap="round" />; })}
        <g transform={`rotate(${0.55 * wave(t, 3, 0.15)} 1920 800) translate(0 ${dip * 0.4})`}>
          <path d={LEAF} fill="#1d5a4e" opacity={0.2} transform="translate(-10 40)" /><path d={LEAF} fill="url(#lf)" /><g clipPath="url(#lc)">{LEAFTX.map((b, i) => <path key={i} transform={`translate(${b.x} ${b.y})`} d={b.d} fill={b.c} opacity={b.o * 1.3} stroke={b.c} strokeOpacity={0.6} strokeWidth={3} />)}
            <path d="M1990 800C1600 770 1100 770 480 848" stroke="#d9f59a" strokeWidth={15} fill="none" strokeLinecap="round" />{[620, 780, 960, 1150, 1350, 1560, 1770].map((x, i) => <path key={x} d={`M${x} ${832 - i * 9}C${x + 40} ${760 - i * 6} ${x + 110} 660 ${x + 230} 560M${x} ${832 - i * 9}C${x + 70} ${880 - i * 4} ${x + 160} 950 ${x + 300} 1010`} stroke="#cdee8e" strokeOpacity={0.8} strokeWidth={6.4} fill="none" />)}</g>
          <path d={LEAF} fill="none" stroke="#14594a" strokeOpacity={0.55} strokeWidth={6} />
          {[[720, 720, 15], [1660, 690, 20], [1770, 860, 26], [1010, 930, 18], [1480, 640, 12], [1840, 720, 13], [640, 800, 9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.05 * wave(t, 3, i * 0.2)} ${1 - 0.05 * wave(t, 3, i * 0.2)})`}>{drop(s)}</g>)}
          {/* katak */}
          <g transform="translate(1290 640)">
            <ellipse cx={10} cy={120} rx={350} ry={52} fill="#0f4a40" opacity={0.36} />
            <path d="M130 -60C240 -120 330 -60 330 30C330 90 270 120 190 118C230 80 220 20 130 -20Z" fill="#5fb344" stroke="#22693a" strokeOpacity={0.5} strokeWidth={5} /><path d="M180 116C260 126 330 118 368 130M210 112C280 106 340 92 380 96" stroke="#f49a4a" strokeWidth={22} strokeLinecap="round" fill="none" /><circle cx={376} cy={131} r={17} fill="#f7ad62" /><circle cx={388} cy={95} r={17} fill="#f7ad62" />
            <g transform={`translate(0 ${br * 0.6})`}>
              <path d={`M-236 -20C-250 -120 -170 -176 -80 -176C20 -196 170 -150 210 -40C236 40 190 110 90 118H-120C-200 112 -232 60 -236 -20Z`} fill="url(#fg)" stroke="#22693a" strokeOpacity={0.5} strokeWidth={5} />
              <path d="M-150 110C-60 60 60 60 150 104C120 122 60 122 0 122C-60 122 -120 122 -150 110Z" fill="#f9edb8" opacity={0.9} />
              {[[40, -110, 24], [110, -70, 17], [140, -10, 22], [20, -50, 13], [84, 10, 12]].map(([x, y, s], i) => <ellipse key={i} cx={x} cy={y} rx={s} ry={s * 0.7} fill="#3f9a3f" opacity={0.42} />)}
              <path d={`M-232 -4C${-250 - 26 * th} ${50 + 20 * th} ${-200 - 24 * th} ${108 + 30 * th} -130 ${98 + 26 * th}C-70 ${92 + 20 * th} -44 40 -40 6C-90 24 -170 20 -232 -4Z`} fill="url(#tr)" stroke="#a98d48" strokeOpacity={0.45} strokeWidth={4} />
              <path d="M-240 -14C-190 24 -90 26 -24 -8" stroke="#1d5a34" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-40 -14C40 -10 120 -30 176 -70" stroke="#f5ef9a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />
              <circle cx={-222} cy={-64} r={4.6} fill="#22693a" /><circle cx={-204} cy={-72} r={4.6} fill="#22693a" />
              {[[-172, -152, 44], [-46, -164, 52]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={s + 9} fill="#8fd44c" stroke="#22693a" strokeOpacity={0.5} strokeWidth={5} /><circle r={s * 0.84} fill="url(#ey)" /><ellipse rx={s * 0.5} ry={s * 0.3} fill="#1a1210" /><circle cx={-s * 0.24} cy={-s * 0.3} r={s * 0.17} fill="#fff" />{blink > 0.05 && <path d={`M${-s * 0.86} ${-s * 0.1}A${s * 0.86} ${s * 0.86} 0 0 1 ${s * 0.86} ${-s * 0.1}Q0 ${s * (1.9 * blink - 0.3)} ${-s * 0.86} ${-s * 0.1}Z`} fill="#a9df5c" />}</g>)}
            </g>
            <path d="M-120 60C-150 100 -190 110 -230 122M-40 70C-40 100 -60 116 -84 130" stroke="#5fb344" strokeWidth={40} strokeLinecap="round" fill="none" />{[[-230, 122], [-84, 130]].map(([x, y], i) => <g key={i}>{[[-46, 14], [-34, 30], [-8, 36], [16, 26]].map(([a, b], k) => <g key={k}><path d={`M${x} ${y}L${x + a} ${y + b}`} stroke="#f49a4a" strokeWidth={13} strokeLinecap="round" /><circle cx={x + a} cy={y + b} r={13} fill="#f7ad62" stroke="#b9602a" strokeOpacity={0.4} strokeWidth={3} /></g>)}</g>)}
          </g>
          {PATHS.map((p, i) => [0, 0.5].map((o) => { const q = (t * 2 + i / 3 + o) % 1; if (q < 0.74) { const u = q / 0.74, e = u * u * (0.4 + 0.6 * u), [x, y] = bz(p, e), s = (15 + i * 3) * Math.min(1, u * 5); return <g key={`${i}${o}`} transform={`translate(${x} ${y}) rotate(-22) scale(1.12 0.95)`}>{drop(s)}</g>; } const u = (q - 0.74) / 0.26; return <g key={`${i}${o}`} transform={`translate(${494 - 8 * u} ${846 + u * u * 330})`}><path d="M0 -26C10 -8 16 2 16 11A16 16 0 0 1 -16 11C-16 2 -10 -8 0 -26Z" fill="url(#dp)" stroke="#6fb0a4" strokeWidth={2} /><ellipse cx={-5} cy={6} rx={3.4} ry={6} fill="#fff" /></g>; }))}
        </g>
        {splat.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill={['#4fae8a', '#e8b04a', '#7cc25a'][i % 3]} opacity={0.2} />)}
      </svg>
    </AbsoluteFill>
  );
};
