import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0326YerbaMate: React.FC = () => {
  const t = useT(), lv = hold(t, 0.1, 0.5, 0.72, 0.96), pr = hold(t, 0.06, 0.12, 0.46, 0.52), Y = 356 - lv * 34;
  const herb = useMemo(() => { const r = mulberry32(39); return R(300).map(() => { const q = Math.sqrt(r()), a = r() * TAU; return [q * Math.cos(a), q * Math.sin(a), r(), r() * 360]; }); }, []);
  const orn = 'M0 0C60 -70 160 -60 170 20C176 90 90 110 70 56C60 20 100 6 112 34';
  return (
    <Svg bg="#7a4424">
      <defs><Rg id="b" c={['#a8683a', '#7f4826', '#45230f']} x={0.36} y={0.45} r={0.85} /><Rg id="g" c={['#d98f4a', '#8f4f22', '#3f1c0a']} x={0.34} y={0.34} r={0.8} /><Lg id="sv" c={['#5f6b6e', '#f6fafa', '#9aa8aa', '#ffffff', '#566265']} h /><Lg id="wt" c={['#dff6fb', '#a9dcea']} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(300).map((i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 233) % 1080} r={1.5 + (i % 3)} fill={i % 2 ? '#3f1f0c' : '#c98a54'} opacity={0.22} />)}
      {[[1180, 250, 1.3, 0], [1180, 830, 1.3, 1], [1870, 540, 1.3, 2], [60, 220, 1, 3], [60, 900, 1, 1]].map(([x, y, s, k], n) => <g key={n} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, n * 0.2) * 2})`}>{R(4).map((i) => <g key={i} transform={`rotate(${i * 90 + k * 22})`}><path d={orn} transform="translate(3 4)" stroke="#e0a468" strokeWidth={5} fill="none" opacity={0.5} /><path d={orn} stroke="#3f1f0c" strokeWidth={8} strokeLinecap="round" fill="none" /><path d={leaf(96, 24)} transform="translate(30 -20) rotate(20)" fill="#5c3018" stroke="#3f1f0c" strokeWidth={4} /></g>)}{R(8).map((i) => <path key={i} d={leaf(46, 15)} transform={`rotate(${i * 45})`} fill="#8f5228" stroke="#3f1f0c" strokeWidth={4} />)}</g>)}
      <rect x={34} y={34} width={1852} height={1012} rx={26} fill="none" stroke="#3f1f0c" strokeWidth={9} /><rect x={50} y={50} width={1820} height={980} rx={20} fill="none" stroke="#f0c68a" strokeWidth={5} strokeDasharray="24 15" strokeLinecap="round" />
      <ellipse cx={660} cy={946} rx={330} ry={48} fill="#200d04" opacity={0.55} /><path d="M500 900C520 860 760 860 780 900L800 950C760 980 520 980 480 950Z" fill="url(#sv)" stroke="#3c4648" strokeWidth={4} />
      <path d="M450 350C440 420 350 480 350 640C350 810 470 920 640 920S930 810 930 640C930 480 840 420 830 350Z" fill="url(#g)" stroke="#2c1206" strokeWidth={6} /><path d="M408 560C384 640 400 760 470 830" stroke="#ffd09a" strokeWidth={22} strokeLinecap="round" opacity={0.5} fill="none" />{R(9).map((i) => <g key={i} transform={`translate(${410 + i * 57} ${690 + Math.sin((i / 8) * Math.PI) * 26})`}><path d="M0 -30C18 -12 18 12 0 30C-18 12 -18 -12 0 -30Z" fill="none" stroke="#2c1206" strokeWidth={5} /><circle r={6} fill="#2c1206" /></g>)}<path d="M366 620C480 660 800 660 914 620M372 760C480 806 800 806 908 760" stroke="#2c1206" strokeWidth={5} fill="none" />
      <ellipse cx={640} cy={350} rx={196} ry={54} fill="#2c1206" /><clipPath id="c"><ellipse cx={640} cy={356} rx={180} ry={46} /></clipPath><g clipPath="url(#c)"><rect x={440} y={290} width={400} height={130} fill="#3f5f1c" />{herb.map(([x, y, k, a], i) => { const h = (x > -0.1 ? 1 - lv * 0.5 : 1) * (x < 0.1 ? 22 : 6), yy = 360 + y * 42 - h + lv * 8; return <path key={i} d="M-11 0L8 -3L11 3L-7 4Z" transform={`translate(${640 + x * 176 + wave(t, 2, k) * 3 * lv} ${yy}) rotate(${a + wave(t, 1, k) * 16 * lv})`} fill={['#8fae3c', '#6b8f2c', '#b5c95c', '#4f7020', '#a8924a'][Math.floor(k * 5)]} />; })}<ellipse cx={730} cy={Y + 16} rx={100 * (0.3 + lv * 0.75)} ry={27 * (0.3 + lv * 0.75)} fill="#8fa83c" opacity={0.75 * Math.min(1, lv * 4)} />{R(16).map((i) => { const q = fr(t * 4 + i / 16); return <circle key={i} cx={670 + (i * 47) % 130} cy={Y + 4 + (i * 13) % 28} r={(4 + (i % 4) * 3) * Math.sin(q * Math.PI)} fill="#eaf5b8" stroke="#a8c25c" strokeWidth={2} opacity={lv} />; })}</g>
      <path d="M440 346C450 410 830 410 840 346C852 300 828 292 820 340C780 396 500 396 460 340C452 292 428 300 440 346Z" fill="url(#sv)" stroke="#3c4648" strokeWidth={4} />{R(13).map((i) => { const a = Math.PI * (0.06 + i / 12 * 0.88); return <circle key={i} cx={640 - Math.cos(a) * 190} cy={356 + Math.sin(a) * 46} r={6} fill="#5f6b6e" />; })}
      <g transform={`rotate(${wave(t, 1) * 1.6} 600 380)`}><path d="M600 388L456 40L380 12" stroke="#3c4648" strokeWidth={25} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M600 388L456 40L380 12" stroke="#c9d4d5" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M596 376L453 36L384 10" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" /><path d="M548 226l-22 9M540 206l-22 9M532 186l-22 9" stroke="#e3b04a" strokeWidth={11} transform="translate(13 -4)" /></g>
      {pr > 0.01 ? <g opacity={pr}><path d={`M${1010 - 20 * (1 - pr)} -20C900 60 770 150 742 ${Y + 8}`} stroke="url(#wt)" strokeWidth={15} strokeLinecap="round" fill="none" /><path d={`M1006 -20C894 60 766 150 738 ${Y + 8}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeDasharray="60 20" strokeDashoffset={-t * 80 * 30} fill="none" /></g> : null}
      {R(5).map((i) => { const q = fr(t * 2 + i / 5); return <path key={i} d={sm(R(9).map((j) => [600 + i * 46 + Math.sin(j * 0.8 + q * 5 + i) * 26, 310 - q * 130 - j * 24]))} stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.36 * Math.sin(q * Math.PI) * (0.4 + 0.6 * lv)} />; })}
    </Svg>
  );
};
