import React, {useMemo} from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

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
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0310PhinFilter: React.FC = () => {
  const t = useT(), lv = hold(t, 0, 0.84, 0.9, 0.99), Y = 812 - lv * 170, r = mulberry32(9);
  const flakes = useMemo(() => { const q = mulberry32(70); return R(520).map((i) => { const x = q() * W, y = q() * H, d = Math.min(Math.abs(y - 180 - x * 0.1), Math.abs(y - 940 + x * 0.06)); return q() * 260 > d ? <path key={i} d={`M${x} ${y}l${10 + q() * 26} ${q() * 14 - 7}l${q() * 10 - 5} ${8 + q() * 20}l${-10 - q() * 22} ${q() * 10 - 5}Z`} fill={['#e3b04a', '#f6d68a', '#b8801f'][i % 3]} opacity={0.35 + q() * 0.5} /> : null; }); }, []);
  const sh = -400 + fr(t) * 2700;
  return (
    <Svg bg="#0d3a2e">
      <defs><Lg id="b" c={['#14513f', '#0d3a2e', '#06201a']} /><Lg id="br" c={['#7a5216', '#f7dc90', '#b17d26', '#ffeebb', '#8a5f1a']} h /><Lg id="sv" c={['#6d7a7a', '#f3f7f6', '#9aa8a8', '#ffffff', '#5f6b6b']} h /><Lg id="cf" c={['#8a4a1c', '#2c0f06']} /><Lg id="gl" c={['#fff', '#fff', '#fff']} h o={[0, 0.16, 0]} /><clipPath id="g"><path d="M470 560H810L782 880C780 900 766 910 746 910H534C514 910 500 900 498 880Z" /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />{flakes}
      {[[1180, 1, 0], [1290, 0.8, 0.3], [90, 0.9, 0.6]].map(([x, s, p], n) => <g key={n} transform={`translate(${x} 1100) scale(${s}) rotate(${wave(t, 1, p) * 1.2})`}>{R(7).map((i) => <g key={i}><path d={`M-17 ${-i * 168}C-13 ${-i * 168 - 60} -13 ${-i * 168 - 110} -17 ${-i * 168 - 160}H17C13 ${-i * 168 - 110} 13 ${-i * 168 - 60} 17 ${-i * 168}Z`} fill="#1f6b4a" stroke="#e3b04a" strokeWidth={3} />{i > 1 ? [-1, 1].map((m) => <path key={m} d={leaf(190, 22)} transform={`translate(${m * 14} ${-i * 168}) rotate(${m * (58 + i * 5) + wave(t, 1, p + i * 0.1) * 5})`} fill={i % 2 ? '#2f8a5c' : '#e3b04a'} opacity={0.9} />) : null}</g>)}</g>)}
      <ellipse cx={640} cy={948} rx={400} ry={46} fill="#04140f" opacity={0.6} /><ellipse cx={640} cy={930} rx={380} ry={44} fill="#a3271c" stroke="#e3b04a" strokeWidth={7} /><ellipse cx={640} cy={924} rx={330} ry={32} fill="none" stroke="#e3b04a" strokeWidth={3} strokeDasharray="20 12" />
      <g clipPath="url(#g)"><rect x={460} y={550} width={360} height={370} fill="#fff" opacity={0.12} /><path d={`M460 ${Y}H820V820H460Z`} fill="url(#cf)" /><path d={`M460 812` + R(9).map((i) => `q20 ${(i % 2 ? 1 : -1) * (9 + 4 * wave(t, 3))} 40 0`).join('') + 'V920H460Z'} fill="#fbeecf" /><path d={`M460 804` + R(9).map((i) => `q20 ${(i % 2 ? 1 : -1) * (12 + 4 * wave(t, 3))} 40 0`).join('') + `L820 826H460Z`} fill="#c98d52" opacity={0.7} />{R(8).map((i) => { const q = fr(t * 2 + i / 8); return <path key={i} d={`M${500 + (i * 83) % 280} ${810}q${Math.sin(i) * 20} ${-20 - q * 50} ${Math.cos(i) * 30} ${-40 - q * 90}`} stroke="#e6b98a" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.35 * Math.sin(q * Math.PI) * lv} />; })}<ellipse cx={640} cy={Y} rx={170} ry={11} fill="#c97f3c" /></g>
      <path d="M470 560L498 880C500 900 514 910 534 910H746C766 910 780 900 782 880L810 560" stroke="#eaf6f0" strokeWidth={8} fill="none" /><path d="M506 590L528 850" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} />
      {R(3).map((i) => { const q = fr(t * 9 + i / 3); return <path key={i} d="M0 -16C7 -5 10 2 10 8A10 10 0 0 1 -10 8C-10 2 -7 -5 0 -16Z" transform={`translate(640 ${572 + q * q * (Y - 580)})`} fill="#6b3014" stroke="#e3a45c" strokeWidth={2} opacity={Math.min(1, (1 - q) * 9)} />; })}{R(2).map((i) => { const q = fr(t * 9 + i / 2); return <ellipse key={i} cx={640} cy={Y} rx={12 + q * 110} ry={2 + q * 8} fill="none" stroke="#f3c48a" strokeWidth={3} opacity={1 - q} />; })}
      <ellipse cx={640} cy={548} rx={226} ry={30} fill="url(#sv)" stroke="#43504f" strokeWidth={4} /><path d="M506 540L516 330H764L774 540C740 562 540 562 506 540Z" fill="url(#sv)" stroke="#43504f" strokeWidth={4} /><path d="M510 470C560 488 720 488 770 470" stroke="#5f6b6b" strokeWidth={4} fill="none" /><path d="M766 380C850 370 850 480 770 476" stroke="url(#br)" strokeWidth={17} fill="none" /><ellipse cx={640} cy={330} rx={132} ry={19} fill="#43504f" /><g transform={`translate(0 ${-10 + wave(t, 2) * 5}) rotate(${wave(t, 2, 0.2) * 1.4} 640 310)`}><path d="M500 318C520 270 760 270 780 318C740 338 540 338 500 318Z" fill="url(#sv)" stroke="#43504f" strokeWidth={4} /><path d="M622 284C622 250 658 250 658 284Z" fill="url(#br)" /><circle cx={640} cy={246} r={17} fill="url(#br)" /></g>
      {R(4).map((i) => { const q = fr(t * 2 + i / 4); return <path key={i} d={sm(R(8).map((j) => [560 + i * 52 + Math.sin(j * 0.8 + q * 5 + i) * 24, 230 - q * 80 - j * 24]))} stroke="#f6d68a" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.65 * Math.sin(q * Math.PI)} />; })}
      <path d={`M${sh} 0h260l-420 1080h-260Z`} fill="url(#gl)" />{R(1).map((i) => <circle key={i} r={r() * 0} />)}
    </Svg>
  );
};
