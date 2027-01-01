import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** tukul lelong mengetuk blok bar alamat. */
export const U0725GavelAddressBar: React.FC = () => { const t = useT(); const u = md(t * 3), a = u < 0.5 ? lp(0, 46, es(u / 0.5)) : u < 0.62 ? 46 * (1 - Math.pow((u - 0.5) / 0.12, 2)) : 5 * Math.exp(-(u - 0.62) * 18) * Math.abs(Math.sin((u - 0.62) * 40)), im = u > 0.62 ? (u - 0.62) / 0.38 : 1, sh = u > 0.62 ? Math.exp(-(u - 0.62) * 24) : 0;
  return <><Sv><defs><radialGradient id="b" cx=".55" cy=".4"><stop offset="0" stopColor="#2f7a5a" /><stop offset="1" stopColor="#123a2c" /></radialGradient><LG id="w" c={['#a8502f', '#6b2a18', '#8a3a20']} /><LG id="w2" c={['#8a3a20', '#4a1a0e']} /><LG id="g" c={['#fff0b0', '#d9a035', '#8a5c14']} /><LG id="v" c={['#8a3a20', '#d9835a', '#6b2a18', '#4a1a0e']} h o={[0, 0.25, 0.7, 1]} /><LG id="bar" c={['#ffffff', '#dfe8e4']} /><RG id="s" c="#04140e" a={0.8} /><RG id="fl" c="#ffe9a0" m="#fff" /></defs><rect width={W} height={H} fill="url(#b)" /><path d="M0 760H1920V1080H0Z" fill="url(#w2)" /><path d="M0 760H1920" stroke="#c9774f" strokeWidth={7} />{ra(7, (i) => <path key={i} d={`M0 ${800 + i * 44}Q900 ${770 + i * 50} 1920 ${806 + i * 40}`} stroke="#35110a" strokeWidth={4} fill="none" opacity={0.5} />)}
    <g transform={`translate(0 ${-sh * 22})`}><ellipse cx={1290} cy={850 + sh * 22} rx={500} ry={36} fill="url(#s)" /><rect x={850} y={600} width={880} height={236} rx={54} fill="#8fa89c" /><rect x={850} y={576} width={880} height={236} rx={54} fill="url(#bar)" />{[['#ff6b5e', 930], ['#ffc145', 990], ['#3fc77f', 1050]].map(([c, x]) => <g key={x}><circle cx={x as N} cy={646} r={19} fill={c as string} /><circle cx={(x as N) - 6} cy={640} r={6} fill="#fff" opacity={0.8} /></g>)}<rect x={910} y={694} width={760} height={84} rx={42} fill="#123a2c" opacity={0.14} /><rect x={910} y={690} width={760} height={84} rx={42} fill="#fff" /><path d="M960 744v-16q0 -14 14 -14t14 14v16M954 730h40v26h-40Z" fill="#3fa87a" stroke="#3fa87a" strokeWidth={5} /><rect x={1030} y={722} width={360} height={20} rx={10} fill="#2f7a5a" /><rect x={1404} y={722} width={110} height={20} rx={10} fill="#d9a035" /><rect x={1540} y={710} width={6} height={44} fill="#2f7a5a" opacity={wave(t, 6) > 0 ? 1 : 0} /></g>
    <ellipse cx={500} cy={880} rx={280} ry={34} fill="url(#s)" /><path d="M300 800V850Q300 890 500 890T700 850V800Z" fill="url(#v)" /><ellipse cx={500} cy={800} rx={200} ry={40} fill="#b5613c" /><ellipse cx={500} cy={796} rx={160} ry={29} fill="#8a3a20" /><path d="M300 830Q300 872 500 872T700 830" stroke="url(#g)" strokeWidth={13} fill="none" />
    {im < 1 && ra(3, (i) => { const q = cl(im * 1.3 - i * 0.14); return q > 0 && <ellipse key={i} cx={500} cy={790} rx={200 + q * 420} ry={38 + q * 80} fill="none" stroke="#ffe9a0" strokeWidth={9 * (1 - q)} opacity={1 - q} />; })}{im < 0.5 && ra(12, (i) => { const an = Math.PI + i / 11 * Math.PI, q = im * 2; return <path key={i} d={`M${500 + Math.cos(an) * (190 + q * 180)} ${760 + Math.sin(an) * (90 + q * 170)}l${Math.cos(an) * 46} ${Math.sin(an) * 38}`} stroke="#ffe9a0" strokeWidth={9} strokeLinecap="round" opacity={1 - q} />; })}
    <g transform={`translate(-120 700) rotate(${-a})`}><path d="M60 -40L760 -58V-14L60 4Z" fill="url(#w)" /><rect x={430} y={-60} width={34} height={54} rx={8} fill="url(#g)" /><path d="M0 -44H130Q150 -18 130 8H0Z" fill="url(#w)" /><g transform="translate(620 -36)"><rect x={-90} y={-150} width={180} height={280} rx={26} fill="url(#v)" /><rect x={-102} y={-176} width={204} height={56} rx={20} fill="url(#v)" /><rect x={-102} y={78} width={204} height={52} rx={18} fill="url(#v)" /><rect x={-94} y={-112} width={188} height={20} fill="url(#g)" /><rect x={-94} y={54} width={188} height={20} fill="url(#g)" /><rect x={-60} y={-166} width={24} height={280} rx={12} fill="#fff" opacity={0.16} /></g></g>
  </Sv><Gr a={0.05} /></>; };
