import {H, pulse, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const heart = (x: number, y: number, s: number) => `M${x} ${y + s * 0.9}C${x - s * 1.5} ${y - s * 0.1} ${x - s * 0.9} ${y - s * 1.1} ${x} ${y - s * 0.35}C${x + s * 0.9} ${y - s * 1.1} ${x + s * 1.5} ${y - s * 0.1} ${x} ${y + s * 0.9}Z`;
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;

const art = (t: number) => {
const C = ['#ff6a3d', '#7b4dff', '#12b5a6', '#ffb703'], p = mod(t) * 4, i = Math.floor(p), k = es((p - i - 0.7) / 0.3), c = mix(C[i], C[(i + 1) % 4], k), b = mix(c, '#1b1033', 0.62), y = 14 * wave(t, 2), sx = lerp(i, i + 1, k);
return <><defs><RG id="bg" x={0.68} y={0.45} r={0.75} c={[mix(c, '#ffffff', 0.35), mix(c, '#2a1650', 0.35), b]} /><LG id="up" c={[sh(c, 0.25), c, sh(c, -0.3)]} x2={0.3} /><LG id="so" c={['#ffffff', '#cfc9dd']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />
{[430, 330, 230].map((r, j) => <circle key={r} cx={1270} cy={480} r={r + 10 * wave(t, 1, j / 3)} fill="none" stroke="#fff" strokeOpacity={0.16} strokeWidth={3} />)}<Sh x={1280} y={860} rx={430 - y * 4} ry={42} o={0.55} c="#12061f" />
<g transform={`translate(1270 ${500 + y}) rotate(${-13 + 2 * wave(t, 1, 0.2)}) scale(1.18)`}>
<path d="M-330 110C-345 40 -330 -40 -318 -128C-316 -150 -290 -160 -268 -150C-240 -138 -206 -132 -176 -146C-160 -154 -140 -150 -130 -134C-96 -74 -30 -30 60 -12C150 6 262 14 312 54C338 76 340 100 334 116Z" fill="url(#up)" />
<path d="M-330 110C-340 60 -334 10 -326 -50C-280 -30 -240 10 -226 112Z" fill={sh(c, -0.35)} /><path d="M312 54C262 14 190 10 130 2C150 50 190 92 236 114H334C340 100 338 76 312 54Z" fill={sh(c, 0.18)} />
<path d="M-268 -150C-240 -138 -206 -132 -176 -146C-160 -154 -140 -150 -130 -134C-118 -112 -100 -94 -78 -76C-130 -66 -220 -76 -262 -110Z" fill="#1b1033" />
<path d="M-214 104C-150 40 -40 52 40 20C-10 74 -90 112 -130 112Z" fill="#fff" opacity={0.95} /><path d="M-160 106C-100 66 -20 66 70 36C30 84 -40 112 -70 112Z" fill="#fff" opacity={0.5} />
{[0, 1, 2, 3, 4].map((j) => <g key={j} transform={`translate(${-96 + j * 38} ${-92 + j * 20}) rotate(28)`}><B x={-4} y={-6} w={64} h={13} r={6} f="#fff" /><circle cx={0} cy={22} r={5} fill="#1b1033" /></g>)}<path d="M-318 -128C-334 -150 -322 -176 -300 -170C-290 -166 -282 -158 -276 -150" fill="none" stroke="#1b1033" strokeWidth={12} strokeLinecap="round" />
<path d="M-344 108C-346 150 -330 176 -290 176H280C330 176 356 150 340 108C240 124 -200 120 -344 108Z" fill="url(#so)" /><path d="M-340 140C-200 150 200 152 346 136" fill="none" stroke={c} strokeWidth={10} /><path d="M-326 168H316L300 188H-300Z" fill="#1b1033" />{Array.from({length: 18}, (_, j) => <B key={j} x={-300 + j * 34} y={178} w={18} h={18} r={3} f="#1b1033" />)}</g>
<B x={150} y={290} w={470} h={44} r={22} f="#fff" /><B x={150} y={354} w={330} h={44} r={22} f="#fff" /><Ln x={150} y={440} w={430} n={3} g={32} h={13} f="#ffffff88" />
<circle cx={184 + cl(sx, 0, 4) % 4 * 96 * (i === 3 ? 1 : 1) + (i === 3 ? 0 : 0)} cy={630} r={0} />{C.map((q, j) => { const on = 1 - cl(Math.min(Math.abs(sx - j), Math.abs(sx - j - 4)) * 1.6); return <g key={j}><circle cx={184 + j * 96} cy={600} r={30 + 12 * on} fill="none" stroke="#fff" strokeWidth={5} opacity={on} /><circle cx={184 + j * 96} cy={600} r={28} fill={q} stroke="#fff" strokeWidth={j === i ? 0 : 3} strokeOpacity={0.5} /></g>; })}
<B x={150} y={690} w={280} h={84} r={42} f="#fff" /><B x={216} y={724} w={148} h={16} r={8} f={c} /><circle cx={492} cy={732} r={42} fill="none" stroke="#fff" strokeWidth={4} /><path d={heart(492, 732, 16 + 4 * pulse(t, 0.5, 0.05))} fill="#fff" /></>;
};

export const U0211SneakerConfigurator = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
