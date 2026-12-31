import React, {useMemo} from 'react';
import {f1, H, Lg, mod, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Gurisan dakwat: kampung batu bertingkat di rabung gunung; lautan awan bergulung di bawah, tingkap berkelip. */
const I = '#20242c', rg = (x: number) => 640 - 300 * Math.exp(-(((x - 1240) / 330) ** 2)) - 80 * Math.exp(-(((x - 700) / 240) ** 2)) + 60 * Math.sin(x / 240 + 1) + 16 * Math.sin(x / 63);
const HS = (() => { const r = mulberry32(27), o: {x: number; y: number; w: number; h: number; t: boolean}[] = []; for (let k = 0; k < 6; k++) for (let x = 760 + k * 16; x < 1720 - k * 20; ) { const w = 46 + r() * 40, y = rg(x + w / 2) + 4 + k * 40, h = 44 + r() * 26; if (r() > 0.1 + k * 0.04) o.push({x, y: y - h, w, h, t: false}); x += w + (r() > 0.7 ? 18 : 2); } [[1240, 176], [1080, 130], [1420, 126], [900, 100]].forEach(([x, h]) => o.push({x: x - 22, y: rg(x) - h + 18, w: 44, h, t: true})); return o.sort((a, b) => a.y + a.h - b.y - b.h); })();
export const K477DagestanRidge: React.FC = () => {
  const t = useT();
  const hs = useMemo(() => { const r = mulberry32(9), o = ['', '', '']; for (let i = 0; i < 1500; i++) { const x = r() * W, y = rg(x) + 10 + r() ** 1.2 * 520, s = (rg(x + 6) - rg(x - 6)) / 12, l = 14 + r() * 34, k = Math.min(2, Math.floor(r() * 3)); o[k] += `M${f1(x)} ${f1(y)}l${f1(-l * 0.5 * (s > 0 ? -1 : 1))} ${f1(l)}`; } return o; }, []);
  const far = useMemo(() => times(3, (k) => { const r = mulberry32(k + 40), f = (x: number) => 420 + k * 70 - (110 - k * 16) * Math.abs(Math.sin(x / (210 + k * 40) + k * 2)) - 30 * Math.sin(x / 70 + k); let h = ''; for (let i = 0; i < 260; i++) { const x = r() * W, y = f(x) + 4 + r() * 90; h += `M${f1(x)} ${f1(y)}l${f1(8 + r() * 8)} ${f1(14 + r() * 26)}`; } return {d: 'M' + times(97, (i) => `${i * 20} ${f1(f(i * 20))}`).join('L'), h}; }), []);
  const cloud = (y: number, k: number, s: number, o: number) => <g opacity={o}>{times(7, (i) => { const p = 2660, x = mod(i * (p / 7) + (k % 2 ? 1 : -1) * t * p, p) - 370, yy = y + ((i * 47) % 40) + 10 * wave(t, 1, i * 0.19 + k * 0.3); return <g key={i} transform={`translate(${f1(x)} ${f1(yy)}) scale(${s})`}><path d="M-300 60C-330 10 -270 -20 -230 -6C-220 -60 -140 -76 -100 -40C-70 -96 20 -100 50 -48C90 -84 170 -70 184 -16C240 -34 300 0 290 60V200H-300Z" fill="#f7f4ec" /><path d="M-300 60C-330 10 -270 -20 -230 -6C-220 -60 -140 -76 -100 -40C-70 -96 20 -100 50 -48C90 -84 170 -70 184 -16C240 -34 300 0 290 60" fill="none" stroke={I} strokeWidth={4 / s} strokeOpacity={0.75} strokeLinecap="round" /><path d="M-210 24C-190 0 -160 2 -144 20M-80 0C-60 -26 -24 -26 -6 -4M70 10C96 -14 126 -10 140 12M-250 50h40M190 34C206 20 230 22 240 36M-40 44h60M100 52h50" fill="none" stroke={I} strokeWidth={3 / s} strokeOpacity={0.4} strokeLinecap="round" /></g>; })}</g>;
  return (
    <Svg bg="#efeadf">
      <defs><Lg id="sk" s={[[0, '#c9ccce'], [0.4, '#ece8dc'], [0.7, '#fbf0d8']]} /><Rg id="wn" s={[[0, '#ffd98a', 0.9], [1, '#ff9f3a', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {times(12, (i) => <path key={i} d={`M-20 ${30 + i * 21}` + times(10, (k) => `q50 ${f1(-6 + ((i * 5 + k * 3) % 7) * 2)} 100 0t100 0`).join('')} stroke={I} strokeOpacity={0.13} strokeWidth={3} fill="none" strokeDasharray={`${180 + i * 20} ${90 + i * 10}`} strokeDashoffset={f1(-t * (270 + i * 30))} />)}
      {far.map((q, k) => <g key={k} opacity={0.4 + k * 0.16}><path d={`${q.d}L${W} ${H}H0Z`} fill={['#dcdcd8', '#cfd0ce', '#bfc2c2'][k]} /><path d={q.h} stroke={I} strokeOpacity={0.4} strokeWidth={2.4} strokeLinecap="round" /><path d={q.d} fill="none" stroke={I} strokeWidth={3.4} /></g>)}
      {cloud(560, 0, 0.8, 0.95)}
      <path d={`M0 ${H}` + times(97, (i) => `L${i * 20} ${f1(rg(i * 20))}`).join('') + `V${H}Z`} fill="#a9aba6" />{hs.map((d, i) => <path key={i} d={d} stroke={i === 2 ? '#f7f4ec' : I} strokeOpacity={[0.62, 0.42, 0.6][i]} strokeWidth={[3.4, 2.4, 3][i]} strokeLinecap="round" />)}<path d={'M' + times(97, (i) => `${i * 20} ${f1(rg(i * 20))}`).join('L')} fill="none" stroke={I} strokeWidth={5} />
      {HS.map((q, i) => { const r = mulberry32(i + 60), n = q.t ? 1 : Math.max(1, Math.floor(q.w / 26)); return (
        <g key={i} transform={`translate(${f1(q.x)} ${f1(q.y)})`}>
          {q.t ? <path d={`M-4 ${q.h}L2 0H${q.w - 2}L${q.w + 4} ${q.h}Z`} fill="#d5d2c6" stroke={I} strokeWidth={4} /> : <rect width={f1(q.w)} height={f1(q.h)} fill={['#dedbd0', '#cfccc1', '#ebe8dd'][i % 3]} stroke={I} strokeWidth={3.6} />}
          <path d={times(Math.floor(q.h / 11), (k) => `M${f1(q.w * 0.62 + r() * 6)} ${k * 11 + 6}H${f1(q.w - 3)}`).join('') + times(9, () => { const x = r() * q.w * 0.6, y = r() * q.h; return `M${f1(x)} ${f1(y)}h${f1(5 + r() * 8)}`; }).join('')} stroke={I} strokeOpacity={0.55} strokeWidth={2.2} />
          {q.t ? <path d={`M-8 0H${q.w + 8}V-10H-8ZM-2 -10L${q.w / 2} -40L${q.w + 2} -10Z`} fill="#6f716e" stroke={I} strokeWidth={3.6} strokeLinejoin="round" /> : <path d={`M-5 0H${f1(q.w + 5)}V-7H-5Z`} fill="#8b8d88" stroke={I} strokeWidth={3} />}
          {times(q.t ? 3 : 1, (m) => times(n, (k) => { const x = q.t ? q.w / 2 - 6 : 9 + k * 25, y = 14 + m * 40, g = 0.5 + 0.5 * wave(t, 1 + (i % 2), i * 0.137 + k * 0.31), on = (i * 7 + k * 3 + m) % 3 === 0; return <g key={`${m}${k}`}>{on && <circle cx={x + 6} cy={y + 9} r={24} fill="url(#wn)" opacity={f1(g * 60) / 100} />}<rect x={x} y={y} width={12} height={18} fill={on ? '#ffbf5a' : I} opacity={on ? f1((0.55 + 0.45 * g) * 100) / 100 : 1} stroke={I} strokeWidth={2.4} /></g>; }))}
        </g>); })}
      {/* asap */}
      {[[880, 0.1], [1180, 0.5], [1500, 0.3]].map(([x, p], i) => <path key={i} d={'M' + times(16, (k) => { const u = k / 15; return `${f1(x + u * 70 + 14 * u * wave(t, 2, -u * 1.4 + p))} ${f1(rg(x) - 46 - u * 150)}`; }).join('L')} stroke={I} strokeOpacity={0.4} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="22 9" strokeDashoffset={f1(-t * 31 * 6)} />)}
      {cloud(830, 1, 1.05, 1)}{cloud(960, 2, 1.35, 1)}
      {times(7, (i) => { const x = mod(i * 0.05 + t) * 2200 - 140, y = 200 + i * 15 + 8 * wave(t, 2, i * 0.2), w = 12 * wave(t, 8, i * 0.15); return <path key={i} d={`M${f1(x - 26)} ${f1(y - w)}Q${f1(x - 10)} ${f1(y - 6)} ${f1(x)} ${f1(y)}Q${f1(x + 10)} ${f1(y - 6)} ${f1(x + 26)} ${f1(y - w)}`} stroke={I} strokeWidth={4.4} fill="none" strokeLinecap="round" />; })}
      <Vig c="#20242c" o={0.26} />
    </Svg>
  );
};
