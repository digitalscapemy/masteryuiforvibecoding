import {H, pulse, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const arc = (x: number, y: number, r: number, a: number, b: number) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)); return 'M' + Array.from({length: n + 1}, (_, i) => pol(x, y, r, lerp(a, b, i / n)).map((v) => v.toFixed(1)).join(' ')).join('L'); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -0.25) => 'M' + Array.from({length: n * 2}, (_, i) => pol(x, y, i % 2 ? r : R, rot + i / n / 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;

const art = (t: number) => {
const k = Math.abs(Math.sin(Math.PI * t * 3)), y = lerp(300, 830, 1 - (1 - k) ** 1.6), n = Math.floor(mod(t) * 3), ar = (n + es(mod(t * 3) * 1.1)) * 360, hit = pulse(mod(t * 3), 0, 0.06);
return <><defs><LG id="o" c={['#ff9a4a', '#ef6a1f']} x2={1} /></defs><B x={0} y={0} w={W} h={H} f="#15264f" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 150} 0V${H}`} stroke="#1b3061" strokeWidth={3} />)}<B x={860} y={0} w={1060} h={H} f="#1d3468" /><path d="M860 0V1080" stroke="#2a4583" strokeWidth={6} />
<path d="M1290 0V110" stroke="#0e1a38" strokeWidth={30} /><B x={1200} y={100} w={180} h={70} r={22} f="#f4ead6" /><B x={1200} y={144} w={180} h={26} r={13} f="#cfc2a6" /><circle cx={1290} cy={186} r={26} fill="none" stroke="#ff9a4a" strokeWidth={12} /><path d={`M1290 212V${y}`} stroke="#f4ead6" strokeWidth={7} />
{[0.25, 0.5, 0.75, 1].map((q, i) => <g key={i}><path d={`M${1500 - i * 4} ${lerp(300, 830, q)}h${44 + (i === 3 ? 30 : 0)}`} stroke="#4a67a8" strokeWidth={8} strokeLinecap="round" /></g>)}<path d={`M1570 ${y}l34 -20v40Z`} fill="#ff9a4a" />
<Sh x={1290} y={1010} rx={90 + 90 * k} ry={16} o={0.15 + 0.3 * k} /><g transform={`translate(1290 ${y}) rotate(${t * 360 * 9})`}><circle r={134} fill="#c94f10" /><circle r={126} fill="url(#o)" /><circle r={96} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="76 24.5" opacity={0.9} /><circle r={62} fill="#f4ead6" /><path d={star(0, 0, 44, 20, 5)} fill="#15264f" /></g>
<path d={arc(1290, y, 168, 0.58, 0.72)} stroke="#ffbf8a" strokeWidth={11} strokeLinecap="round" fill="none" opacity={1 - k} /><path d={arc(1290, y, 168, 0.08, 0.22)} stroke="#ffbf8a" strokeWidth={11} strokeLinecap="round" fill="none" opacity={1 - k} />
<g transform={`translate(440 420) scale(${1 + 0.08 * hit})`}><Sf x={-170} y={-170} w={340} h={340} r={96} d={40} dy={26} o={0.35} /><B x={-170} y={-170} w={340} h={340} r={96} f="#ff8a35" /><g transform={`rotate(${ar})`}><path d={arc(0, 0, 84, -0.14, 0.64)} fill="none" stroke="#fff" strokeWidth={30} strokeLinecap="round" /><path d="M14 -124L74 -58L-16 -34Z" fill="#fff" stroke="#fff" strokeWidth={10} strokeLinejoin="round" transform="rotate(34)" /></g></g>{[0, 1, 2].map((i) => <circle key={i} cx={360 + i * 80} cy={680} r={20} fill={n >= i ? '#ff9a4a' : '#2a4583'} />)}<B x={270} y={750} w={340} h={22} r={11} f="#f4ead6" /><B x={320} y={794} w={240} h={16} r={8} f="#4a67a8" /></>;
};

export const U0262RetryYoyo = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
