import {H, pulse, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const BK = Array.from({length: 18}, (_, r) => Array.from({length: 14}, (_, i) => [i * 148 - (r % 2) * 74 - 40, r * 62, ((r * 7 + i * 13) % 9) / 9])).flat();
const art = (t: number) => {
const fk = (a: number) => { const m = mod(t - a); return m < 0.03 ? (Math.floor(m * 200) % 2 ? 0.25 : 0.9) : 1; }, N = ({d, c, a = 0, w = 13}: any) => { const o = fk(a); return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={w * 6} opacity={0.05 * o} /><path d={d} stroke={c} strokeWidth={w * 4} opacity={0.08 * o} /><path d={d} stroke={c} strokeWidth={w * 2.4} opacity={0.18 * o} /><path d={d} stroke={o > 0.5 ? c : sh(c, -0.6)} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} opacity={0.9 * o} /></g>; }, M = '#ff3fa4', C = '#35e0ff', Y = '#ffd84a', sc = pulse(t, 0.6, 0.02);
const cx = lerp(1180, 1010, hold(t, 0.3, 0.52, 0.72, 0.95)), cy = lerp(760, 620, hold(t, 0.3, 0.52, 0.72, 0.95));
return <><defs><RG id="g1" x={0.5} y={0.42} r={0.55} c={['rgba(255,60,170,.5)', 'rgba(120,40,160,.28)', 'rgba(10,6,24,0)']} /><RG id="g2" x={0.42} y={0.5} r={0.4} c={['rgba(40,210,255,.32)', 'rgba(40,210,255,0)']} /><RG id="v" r={0.8} c={['rgba(5,3,14,0)', 'rgba(5,3,14,.35)', 'rgba(5,3,14,.92)']} /></defs><B x={0} y={0} w={W} h={H} f="#1b1222" />{BK.map(([x, y, k], i) => <B key={i} x={x} y={y} w={140} h={54} r={4} f={mix('#3a2233', '#54304a', k)} />)}<B x={0} y={0} w={W} h={H} f="url(#g1)" opacity={0.9 + 0.1 * wave(t, 3)} /><B x={0} y={0} w={W} h={H} f="url(#g2)" /><B x={0} y={0} w={W} h={H} f="url(#v)" />
<path d="M700 0V150M1220 0V150" stroke="#0b0710" strokeWidth={7} /><g transform="translate(9 12)" opacity={0.5}><path d="M480 200Q480 150 530 150H1390Q1440 150 1440 200V660Q1440 710 1390 710H530Q480 710 480 660ZM480 250H1440" fill="none" stroke="#07040c" strokeWidth={15} /></g>
<N d="M480 200Q480 150 530 150H1390Q1440 150 1440 200V660Q1440 710 1390 710H530Q480 710 480 660Z" c={M} a={0.12} w={15} /><N d="M486 250H1434" c={M} a={0.12} /><N d="M530 200h.1" c={C} w={22} /><N d="M580 200h.1" c={Y} w={22} a={0.4} /><N d="M630 200h.1" c={M} w={22} /><N d="M720 200H1360" c={C} a={0.7} w={10} />
<N d="M560 340H860M560 400H790" c={C} a={0.33} w={15} /><N d="M560 470H820M560 510H760" c="#a06bff" w={8} /><N d="M600 580H780A36 36 0 0 1 780 652H600A36 36 0 0 1 600 580Z" c={Y} a={0.55} /><N d="M980 640L1110 440L1190 540L1240 480L1370 640Z" c={C} a={0.85} /><N d="M1290 380m-42 0a42 42 0 1 0 84 0a42 42 0 1 0 -84 0" c={Y} a={0.2} />
<g transform={`translate(${cx - 180} ${cy + 10}) scale(${1 - 0.1 * sc})`}><path d="M0 0L0 118L28 92L50 140L74 130L53 83L92 80Z" fill="#12091a" /><N d="M0 0L0 118L28 92L50 140L74 130L53 83L92 80Z" c="#ffffff" w={9} /></g>{sc > 0.05 && <circle cx={830} cy={630} r={30 + 50 * sc} fill="none" stroke="#fff" strokeWidth={6} opacity={sc * 0.7} />}</>;
};

export const U0250NeonBrowserFrame = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
