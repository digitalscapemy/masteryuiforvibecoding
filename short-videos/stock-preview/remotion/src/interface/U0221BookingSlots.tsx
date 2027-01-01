import {H, pulse, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;
const Cur = ({x, y, s = 1, f = '#fff', k = '#111', w = 5}: any) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0L0 74L18 58L31 88L46 81L33 52L58 50Z" fill={f} stroke={k} strokeWidth={w} strokeLinejoin="round" />;

const art = (t: number) => {
const S = [[1, 2], [4, 0], [2, 4], [5, 3]], p = mod(t) * 4, i = Math.floor(p), k = es((p - i - 0.72) / 0.28), A = S[i], C = S[(i + 1) % 4], cx = lerp(A[0], C[0], k), cy = lerp(A[1], C[1], k), G = (c: number, r: number) => [846 + c * 146, 372 + r * 98], sel = G(cx, cy), ok = pulse(p / 4, (i + 0.42) / 4, 0.03);
return <><defs><LG id="bg" c={['#f8ede0', '#f0dcc6']} x2={1} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><path d="M0 1080V640A360 360 0 0 1 720 640V1080Z" fill="#dd8a66" opacity={0.9} /><path d="M90 1080V640A270 270 0 0 1 630 640V1080Z" fill="#c96f4c" /><circle cx={360} cy={330 + 10 * wave(t, 1)} r={88} fill="#f6c98e" />
<g transform={`translate(360 1080) rotate(${1.5 * wave(t, 1, 0.1)})`}>{[0, 1, 2, 3, 4, 5, 6].map((j) => <path key={j} d={`M0 0Q${(j - 3) * 46} -200 ${(j - 3) * 96} ${-360 + Math.abs(j - 3) * 46}Q${(j - 3) * 20 + 30} -190 0 0Z`} fill={['#7d8b5c', '#95a06f'][j % 2]} />)}<path d="M-90 0L-70 -120H70L90 0Z" fill="#fbf3e7" /></g>
<Sf x={780} y={120} w={980} h={840} r={40} d={60} dy={36} o={0.24} c="#7a3d20" /><B x={780} y={120} w={980} h={840} r={40} f="#fffaf3" /><B x={846} y={176} w={260} h={26} r={13} f="#5b3222" /><B x={846} y={218} w={160} h={14} r={7} f="#d9bfa8" /><circle cx={1596} cy={204} r={30} fill="#f4e4d2" /><circle cx={1674} cy={204} r={30} fill="#f4e4d2" /><path d="M1602 192L1590 204L1602 216M1668 192L1680 204L1668 216" fill="none" stroke="#c96f4c" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
{[0, 1, 2, 3, 4, 5].map((c) => { const on = 1 - cl(Math.abs(cx - c)); return <g key={c}><B x={846 + c * 146} y={276} w={124} h={66} r={20} f={mix('#f8ecdd', '#5b3222', on)} /><circle cx={908 + c * 146} cy={298} r={6} fill={mix('#d9a98a', '#f6c98e', on)} /><B x={882 + c * 146} y={316} w={52} h={10} r={5} f={mix('#cdb09a', '#ffffff', on)} /></g>; })}
{[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4, 5].map((c) => { const q = G(c, r), off = (c * 5 + r * 3) % 7 === 2 && !S.some((s) => s[0] === c && s[1] === r); return <g key={r + '_' + c}><B x={q[0]} y={q[1]} w={124} h={74} r={20} f={off ? '#f3ebe2' : '#fff'} stroke={off ? '#f3ebe2' : '#ecd5bf'} strokeWidth={3} /><B x={q[0] + 30} y={q[1] + 31} w={64} h={12} r={6} f={off ? '#e2d5c8' : '#c79f86'} />{off && <path d={`M${q[0] + 22} ${q[1] + 54}L${q[0] + 102} ${q[1] + 20}`} stroke="#e2d5c8" strokeWidth={4} />}</g>; }))}
<Sf x={sel[0] - 6} y={sel[1] - 6} w={136} h={86} r={24} d={20} dy={12} o={0.35} c="#8c3a1b" /><B x={sel[0] - 6} y={sel[1] - 6} w={136} h={86} r={24} f="#dd7a52" /><path d={`M${sel[0] + 42} ${sel[1] + 37}l14 15l26 -30`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={66} strokeDashoffset={66 * (k > 0.02 ? k : 1 - seg(p - i, 0, 0.25))} />
<g transform={`translate(1270 905) scale(${1 + 0.03 * ok})`}><B x={-424} y={-38} w={848} h={76} r={38} f={mix('#5b3222', '#7d8b5c', ok)} /><B x={-90} y={-8} w={180} h={16} r={8} f="#fff3e2" /></g><Cur x={sel[0] + 88} y={sel[1] + 52} s={0.8} k="#5b3222" f="#fff" /></>;
};

export const U0221BookingSlots = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
