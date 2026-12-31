import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const st = (seed: number, w: number, h: number) => { const r = mulberry32(seed); return 'M' + Array.from({length: 26}, (_, i) => { const a = (i / 26) * TAU, k = 1 + (r() - 0.5) * 0.1, c = Math.cos(a), s = Math.sin(a); return `${(Math.sign(c) * Math.abs(c) ** 0.8 * w * k).toFixed(1)} ${(Math.sign(s) * Math.abs(s) ** 0.85 * h * k).toFixed(1)}`; }).join('L') + 'Z'; };
const STN = [[210, 72, '#7d8a8c', 1], [170, 60, '#a59a86', 2], [140, 54, '#66767e', 3], [108, 46, '#b8a78c', 4], [82, 38, '#7f8f8a', 5], [54, 32, '#d9b98a', 6]] as const;
const r = mulberry32(68), tx = Array.from({length: 120}, () => [r(), r(), r()]);
export const K368CairnPath: React.FC = () => {
  const t = useT(), u = (t + 0.5) % 1, lift = S((u - 0.06) / 0.16) * (1 - S((u - 0.3) / 0.13)), settle = Math.exp(-Math.max(0, u - 0.43) * 26) * Math.sin(Math.max(0, u - 0.43) * 150) * (u > 0.43 ? 1 : 0);
  let y = 938; const C = STN.map(([w, h, c, s], i) => { y -= h; const o = {w, h, c, s, y, x: [0, 12, -10, 9, -6, 4][i]}; y -= h - 10; return o; });
  const ridge = (pts: [number, number][], fill: string, sh: string) => <g><path d={`M-20 1100L${pts.map((p) => p.join(' ')).join('L')}L1940 1100Z`} fill={fill} />{pts.map(([x, yy], i) => i % 2 === 1 ? <path key={i} d={`M${x} ${yy}L${x + 34} ${yy + 130}L${x + 12} ${yy + 210}L${x + 90} ${yy + 330}L${pts[Math.min(pts.length - 1, i + 1)][0]} ${pts[Math.min(pts.length - 1, i + 1)][1]}Z`} fill={sh} /> : null)}</g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k368s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fa8c9" /><stop offset="1" stopColor="#f3e3c4" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k368s)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M-60 ${70 + i * 44}Q600 ${40 + i * 48} 1980 ${84 + i * 42}`} stroke="#fff" strokeOpacity={0.09} strokeWidth={26} fill="none" />)}<circle cx={1420} cy={250} r={82} fill="#fff3cf" />
      {ridge([[-20, 560], [240, 360], [420, 500], [640, 300], [860, 520], [1080, 390], [1300, 540], [1520, 340], [1760, 520], [1940, 420]], '#9dbdc9', '#83a7b6')}
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${((i * 800 + t * 2400) % 2400) - 260} ${520 + (i % 2) * 50})`} fill="#fffaf0" opacity={0.75}><ellipse rx={260} ry={26} /><ellipse cx={-60} cy={-20} rx={110} ry={34} /><ellipse cx={60} cy={-14} rx={90} ry={28} /></g>)}
      {ridge([[-20, 700], [180, 560], [430, 700], [700, 610], [980, 760], [1240, 620], [1480, 730], [1720, 600], [1940, 700]], '#6e9a8e', '#588276')}
      <path d="M-20 800Q400 730 900 810T1940 770V1100H-20Z" fill="#5e8a5c" /><path d="M1300 1100C1500 990 1240 930 1420 868C1560 820 1420 790 1500 764L1530 766C1470 800 1640 826 1500 884C1380 936 1720 990 1640 1100Z" fill="#e3cda0" /><path d="M-20 900Q500 840 1000 910T1940 890V1100H-20Z" fill="#46714c" opacity={0.75} /><path d="M1060 1100C1330 1010 1260 960 1400 896L1470 890C1420 960 1720 1010 1600 1100Z" fill="#edd9ae" />
      {tx.map(([a, b, c], i) => { const x = a * W, yy = 830 + b * 250; return <path key={i} d={`M${x} ${yy}l${-7 + wave(t, 2, c) * 5} -${16 + c * 20}M${x + 9} ${yy}l${5 + wave(t, 2, c) * 5} -${20 + c * 18}`} stroke={c > 0.55 ? '#8ab56c' : '#2f5a3c'} strokeWidth={5} strokeLinecap="round" opacity={0.75} />; })}
      {[[1180, 1010, 0.5], [1700, 1000, 0.44], [1560, 860, 0.24]].map(([x, yy, s], i) => <g key={i} transform={`translate(${x} ${yy}) scale(${s})`}>{[0, 1, 2].map((k) => <path key={k} d={st(k + 20 + i, 120 - k * 34, 44 - k * 6)} transform={`translate(${k * 6} ${-40 - k * 76})`} fill={['#7d8a8c', '#a59a86', '#66767e'][k]} />)}</g>)}
      {/* susunan utama */}
      <ellipse cx={640} cy={952} rx={300} ry={30} fill="#1f3a2a" opacity={0.45} />
      <g transform="translate(610 0)">{C.map((c, i) => { const top = i === 5, wob = (i / 5) * (wave(t, 3, i * 0.05) * 1.4 + settle * 5), px = c.x + wob * 2 + (top ? lift * 210 : 0), py = c.y - (top ? lift * 190 + Math.sin(lift * Math.PI) * 40 : 0); return (
        <g key={i} transform={`translate(${px} ${py}) rotate(${wob * 0.5 + (top ? lift * -22 : 0)})`}><path d={st(c.s, c.w, c.h)} fill={c.c} /><g opacity={0.32}><path d={`M${-c.w * 0.9} ${c.h * 0.24}Q0 ${c.h * 0.94} ${c.w * 0.92} ${c.h * 0.16}Q${c.w * 0.7} ${c.h * 1.02} 0 ${c.h}Q${-c.w * 0.8} ${c.h} ${-c.w * 0.9} ${c.h * 0.24}Z`} fill="#1c2a30" /></g><path d={`M${-c.w * 0.72} ${-c.h * 0.4}Q${-c.w * 0.3} ${-c.h * 0.86} ${c.w * 0.3} ${-c.h * 0.78}`} stroke="#fff" strokeOpacity={0.45} strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M${-c.w * 0.4} ${c.h * 0.1}q${c.w * 0.3} -14 ${c.w * 0.62} 4M${-c.w * 0.1} ${c.h * 0.42}q${c.w * 0.2} -8 ${c.w * 0.4} 0`} stroke="#fff" strokeOpacity={0.18} strokeWidth={6} fill="none" strokeLinecap="round" />{i < 3 && <path d={`M${-c.w * 0.86} ${c.h * 0.05}q20 -${c.h * 0.5} 60 -${c.h * 0.5}q-6 ${c.h * 0.4} -30 ${c.h * 0.7}Z`} fill="#6f9a55" opacity={0.85} />}</g>); })}</g>
      {[0, 1, 2].map((i) => { const p = (t + i * 0.09) % 1, f = wave(t, 9, i * 0.2) * 10; return <path key={i} transform={`translate(${-100 + p * 2150} ${190 + i * 46 + wave(t, 1, i * 0.2) * 40}) scale(${1.1 - i * 0.2})`} d={`M-40 ${-f}Q-18 ${-14 - f * 0.4} 0 0Q18 ${-14 - f * 0.4} 40 ${-f}`} stroke="#2f4a56" strokeWidth={7} fill="none" strokeLinecap="round" />; })}
    </svg>
  );
};
