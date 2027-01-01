import {H, mulberry32, pulse, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const back = (x: number) => { x = cl(x); return 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2; };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const r0 = mulberry32(12), ST = Array.from({length: 9}, (_, r) => Array.from({length: 16 + r * 2}, (_, i) => { const n = 16 + r * 2, a = (i - (n - 1) / 2) * (0.0485 - r * 0.0018), R = 560 + r * 62; return {x: 960 + Math.sin(a * 1.0) * R * 1.12, y: -110 + Math.cos(a) * R, a: -a * 57.3, r, i, n, tk: r0() < 0.3, z: r0()}; })).flat();
const art = (t: number) => {
const sel = [[4, 10], [6, 15], [2, 8], [7, 20]], p = mod(t) * 4, q = Math.floor(p), f = p - q, S = sel[q], on = (s: any) => s.r === S[0] && s.i >= S[1] && s.i < S[1] + 3 ? cl(back(cl((f - 0.12 - (s.i - S[1]) * 0.1) / 0.14)), 0, 1.2) * (1 - seg(f, 0.86, 0.97)) : 0;
return <><defs><RG id="bg" y={0.2} r={0.9} c={['#6b1229', '#3c0a1a', '#1e050e']} /><LG id="cu" c={['#b31f3f', '#7a1029']} /><LG id="be" c={['rgba(255,224,150,.35)', 'rgba(255,224,150,0)']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><path d="M560 190L200 1080H1720L1360 190Z" fill="url(#be)" />
<path d="M420 250Q960 400 1500 250V180Q960 320 420 180Z" fill="#f0b94a" /><path d="M420 180Q960 320 1500 180L1440 120H480Z" fill="#ffe2a0" />
{Array.from({length: 24}, (_, i) => { const x = i * 84 - 20, sp = Math.abs(i - 11.5) / 11.5, h = 70 + 130 * sp * sp + 8 * wave(t, 1, i / 8); return <path key={i} d={`M${x} -10H${x + 86}V${h}Q${x + 43} ${h + 40} ${x} ${h}Z`} fill={i % 2 ? '#a81b3a' : '#8c1530'} />; })}{Array.from({length: 24}, (_, i) => <circle key={i} cx={i * 84 + 22} cy={70 + 130 * (Math.abs(i - 11.5) / 11.5) ** 2 + 26 + 8 * wave(t, 1, i / 8)} r={8} fill="#f0b94a" />)}{[0, 1].map((s) => <g key={s} transform={s ? 'translate(1920 0) scale(-1 1)' : ''}>{[0, 1, 2].map((i) => <path key={i} d={`M${-10 + i * 54} 0H${50 + i * 54}C${56 + i * 50 + 6 * wave(t, 1, i / 3)} 400 ${20 + i * 46} 700 ${54 + i * 40 + 10 * wave(t, 1, i / 3 + 0.2)} 1080H${-10 + i * 40}Z`} fill={i % 2 ? '#7a1029' : '#9c1836'} />)}</g>)}
{ST.map((s, i) => { const k = on(s), sw = pulse(mod(t * 4), 0.02 + s.r * 0.03, 0.03) * (s.tk ? 0 : 1), c = s.tk ? '#4a1626' : mix('#c98a95', '#fff0c8', sw); return <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${1 + 0.35 * k})`}><B x={-17} y={-17} w={34} h={30} r={9} f={k > 0.05 ? mix(c, '#ffc83d', k) : c} /><B x={-20} y={4} w={40} h={14} r={7} f={k > 0.05 ? mix(sh(c, -0.2), '#e09a1f', k) : sh(c, -0.25)} />{k > 0.6 && <path d="M-8 -4l6 7l11 -12" stroke="#5a1023" strokeWidth={5} fill="none" strokeLinecap="round" />}</g>; })}
<g transform="translate(960 1020)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-250 + i * 190} 0)`}><B x={-16} y={-14} w={30} h={28} r={8} f={['#c98a95', '#ffc83d', '#4a1626'][i]} /><B x={28} y={-7} w={90} h={13} r={6} f="#f2d4cf" opacity={0.7} /></g>)}</g></>;
};

export const U0247SeatPicker = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
