import {H, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;

const art = (t: number) => {
const NC = 22, k = hold(t, 0.03, 0.78, 0.9, 0.985), n = 2 + k * (NC - 2), X0 = 210, sw = 58, sh1 = 52, x = X0 + n * sw, cy2 = wave(t, 20), V = (X: number, Y: number, c: string, s = 1, key = '') => <g key={key} transform={`translate(${X} ${Y}) scale(${s})`}><path d="M0 52C-10 30 -32 16 -28 -6C-25 -22 -8 -18 -2 0C4 20 4 36 0 52Z" fill={c} stroke={sh(c, -0.35)} strokeWidth={2.5} /><path d="M0 52C10 30 32 16 28 -6C25 -22 8 -18 2 0C-4 20 -4 36 0 52Z" fill={sh(c, -0.07)} stroke={sh(c, -0.35)} strokeWidth={2.5} /><path d="M-22 -6C-20 12 -8 24 -3 40M22 -6C20 12 8 24 3 40" stroke="#fff" strokeOpacity={0.35} strokeWidth={3} fill="none" /></g>;
return <><defs><RG id="bg" r={0.8} c={['#38508f', '#263a72', '#172450']} /><RG id="yb" x={0.36} y={0.3} r={0.8} c={['#ffd877', '#e9a92c', '#a86c10']} /><LG id="nd" c={['#f7e6c8', '#d9b583', '#9c7545']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />{Array.from({length: 60}, (_, i) => <path key={i} d={`M${(i % 2) * 16 - 20} ${i * 18}${'q16 9 32 0t32 0'.repeat(31)}`} stroke="#4a64a8" strokeWidth={5} fill="none" opacity={0.22} />)}
<Sf x={X0 - 40} y={500} w={NC * sw + 70} h={260} r={40} d={14} dy={6} o={0.35} /><B x={X0 - 36} y={504} w={NC * sw + 62} h={252} r={36} stroke="#8fa6dd" strokeWidth={7} strokeDasharray="26 16" opacity={0.7} />
<Sf x={X0 - 24} y={530} w={n * sw} h={200} r={18} d={18} dy={16} o={0.5} />{Array.from({length: Math.ceil(n)}, (_, i) => { const s = cl(n - i); return [0, 1, 2, 3].map((r) => V(X0 + i * sw + 6, 548 + r * sh1, r === 1 || r === 2 ? ((i + r) % 4 < 2 ? '#fff0cf' : '#e9a92c') : '#e9a92c', s, i + '-' + r)); })}
<path d={`M${x - 10} 560C${x + 120} ${470 + 20 * wave(t, 2)} ${Math.max(x + 60, 1300)} ${360 + 14 * wave(t, 2)} 1600 250`} stroke="#a86c10" strokeWidth={17} fill="none" /><path d={`M${x - 10} 560C${x + 120} ${470 + 20 * wave(t, 2)} ${Math.max(x + 60, 1300)} ${360 + 14 * wave(t, 2)} 1600 250`} stroke="#f2bb45" strokeWidth={11} fill="none" />
<g transform={`translate(1690 210) rotate(${-k * 360 * 3})`}><circle r={130} fill="url(#yb)" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`rotate(${i * 60})`}>{[-50, -25, 0, 25, 50].map((q) => <path key={q} d={`M${-Math.sqrt(128 ** 2 - q * q) * 0.9} ${q}Q0 ${q * 1.7 - 34} ${Math.sqrt(128 ** 2 - q * q) * 0.9} ${q}`} stroke={i % 2 ? '#a86c10' : '#ffe09a'} strokeWidth={5} fill="none" opacity={i % 2 ? 0.28 : 0.4} />)}</g>)}</g>
<g transform={`translate(${x - 14} ${640 + 16 * cy2}) rotate(${26 + 5 * cy2})`}><path d="M6 26L372 42" stroke="#000" strokeWidth={22} opacity={0.3} strokeLinecap="round" /><path d="M-70 0L-30 -11H360V11H-30Z" fill="url(#nd)" /><circle cx={372} r={25} fill="#e2563f" /><circle cx={365} cy={-8} r={8} fill="#ff9d8a" /></g><g transform={`translate(${x - 14} ${640 - 16 * cy2}) rotate(${-30 - 5 * cy2})`}><path d="M-70 0L-30 -11H360V11H-30Z" fill="url(#nd)" /><circle cx={372} r={25} fill="#e2563f" /><circle cx={365} cy={-8} r={8} fill="#ff9d8a" /></g></>;
};

export const U0293KnitProgressBar = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
