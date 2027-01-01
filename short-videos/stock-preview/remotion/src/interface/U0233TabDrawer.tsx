import {H, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const back = (x: number) => { x = cl(x); return 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2; };
const pop = (t: number, a: number, b: number, w = 0.05) => { const m = mod(t); return m < b ? back((m - a) / w) * (m > a ? 1 : 0) : 1 - es((m - b) / w); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;

const art = (t: number) => {
const C = ['#ff7f6b', '#2fb3a6', '#ffc65a', '#7b8cf0', '#ff9fb5', '#56c07e'];
return <><defs><LG id="bg" c={['#ffe9d6', '#ffcfb5']} /><LG id="dr" c={['#3fc2b4', '#1f8f85']} /><LG id="in" c={['#0f5c56', '#17756d']} />{C.map((c, i) => <LG key={i} id={'c' + i} c={[sh(c, 0.28), c, sh(c, -0.12)]} />)}</defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><path d="M0 880Q960 840 1920 880V1080H0Z" fill="#f7b795" />
<Sh x={960} y={1010} rx={760} ry={46} o={0.4} c="#8a3a1c" /><path d="M330 560H1590L1660 700H260Z" fill="url(#in)" />
{[0, 1, 2, 3, 4, 5].map((i) => { const a = pop(t, i * 0.145 + 0.03, i * 0.145 + 0.16, 0.05), h = 120 * a, sq = 1 + 0.05 * Math.sin(a * 6), x = 400 + i * 34, y = 300 + i * 52 - h, w = 1120 - i * 34, tx = 50 + i * 130; return <g key={i} transform={`translate(0 ${0})`}><path d={`M${x} ${y + 70 + 26}Q${x} ${y + 70} ${x + 26} ${y + 70}H${x + tx - 20}Q${x + tx - 4} ${y + 70} ${x + tx + 2} ${y + 46}L${x + tx + 10} ${y + 20}Q${x + tx + 18} ${y} ${x + tx + 42} ${y}H${x + tx + 170}Q${x + tx + 194} ${y} ${x + tx + 202} ${y + 20}L${x + tx + 210} ${y + 46}Q${x + tx + 216} ${y + 70} ${x + tx + 236} ${y + 70}H${x + w - 26}Q${x + w} ${y + 70} ${x + w} ${y + 96}V780H${x}Z`} fill={`url(#c${i})`} stroke={sh(C[i], -0.2)} strokeWidth={3} /><circle cx={x + tx + 58} cy={y + 36} r={14} fill="#fff" opacity={0.9} /><B x={x + tx + 86} y={y + 29} w={72} h={14} r={7} f="#fff" opacity={0.9} /><path d={`M${x + tx + 172} ${y + 29}l13 13m0 -13l-13 13`} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d={`M${x + 30} ${y + 84}H${x + tx - 20}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} /></g>; })}
<path d="M236 690Q232 660 262 660H1658Q1688 660 1684 690L1660 970Q1656 1010 1616 1010H304Q264 1010 260 970Z" fill="url(#dr)" /><path d="M262 674H1658" stroke="#8fe6db" strokeWidth={12} strokeLinecap="round" opacity={0.7} /><B x={330} y={730} w={1260} h={220} r={40} stroke="#17756d" strokeWidth={8} opacity={0.5} />
<B x={820} y={846} w={280} h={54} r={27} f="#145f58" /><B x={820} y={834} w={280} h={54} r={27} f="#ffc65a" /><B x={846} y={844} w={200} h={12} r={6} f="#fff" opacity={0.6} /><B x={860} y={756} w={200} h={56} r={14} f="#fff3e4" /><B x={894} y={778} w={130} h={13} r={6} f="#f0a183" />{[[420, 900, 9], [1480, 770, 12], [1540, 900, 8], [400, 760, 7]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r * 1.6} ry={r} fill="#17756d" opacity={0.35} />)}</>;
};

export const U0233TabDrawer = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
