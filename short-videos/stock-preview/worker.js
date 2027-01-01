// Preview video stok: R2 bucket stock-videos, 100 video setiap batch, zip distrim terus (tiada salinan kedua).
// Binding: B (R2), PASSWORD (secret, log masuk), UPLOAD_TOKEN (secret, upload.py). Page: R2 _app/index.html.
const PER = 100, enc = new TextEncoder();
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const H = { 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY' };
const res = (b, status = 200, h = {}) => new Response(b, { status, headers: { ...H, 'Cache-Control': 'no-store', ...h } });
const page = (b, status = 200, h = {}) => res(b, status, { 'Content-Type': 'text/html; charset=utf-8', ...h });
const json = (o, status = 200) => res(JSON.stringify(o), status, { 'Content-Type': 'application/json' });
async function sign(pw) {
  const k = await crypto.subtle.importKey('raw', enc.encode(pw), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode('stock-preview-v1')));
}
async function same(a, b) {
  const [x, y] = await Promise.all([a, b].map((s) => crypto.subtle.digest('SHA-256', enc.encode(s))));
  return crypto.subtle.timingSafeEqual(x, y);
}
const base = (k) => k.split('/').pop();
const okKey = (k) => /^(batch-\d{3}|preview)\/[\w.-]+\.(mp4|jpg)$/.test(k) || k === '_app/index.html';

const MAXB = 100; // batch tertinggi yang disenaraikan
async function listBatch(env, n) {
  const out = []; let cursor;
  do {
    const r = await env.B.list({ prefix: 'batch-' + String(n).padStart(3, '0') + '/', cursor, limit: 100, include: ['customMetadata'] });
    for (const o of r.objects) if (o.key.endsWith('.mp4')) out.push({ key: o.key, batch: n, size: o.size, at: +o.uploaded, m: o.customMetadata || {} });
    cursor = r.truncated ? r.cursor : undefined;
  } while (cursor);
  return out.sort((a, b) => base(a.key).localeCompare(base(b.key)));
}
// "7" atau "31-40" -> senarai batch itu sahaja; kosong = semua.
const videos = async (env, r) => {
  const m = /^(\d+)(?:-(\d+))?$/.exec(r || ''), a = m ? Math.max(1, +m[1]) : 1, z = m ? Math.min(MAXB, +(m[2] || m[1])) : MAXB, out = [];
  for (let n = a; n <= z; n += 10) out.push(...(await Promise.all(Array.from({ length: Math.min(10, z - n + 1) }, (_, i) => listBatch(env, n + i)))).flat());
  return out;
};
async function kira(env) {
  const g = {}; let cursor;
  do {
    const r = await env.B.list({ prefix: 'batch-', cursor, limit: 1000 });
    for (const o of r.objects) if (o.key.endsWith('.mp4')) { const b = +o.key.slice(6, 9); g[b] = (g[b] || 0) + 1; }
    cursor = r.truncated ? r.cursor : undefined;
  } while (cursor);
  return Object.entries(g).map(([b, n]) => ({ b: +b, n })).sort((x, y) => x.b - y.b);
}

// Julat "bytes=a-b"; null = tiada, false = tak sah.
function range(req, size) {
  const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || '');
  if (!r || (!r[1] && !r[2])) return null;
  const a = r[1] ? +r[1] : Math.max(0, size - +r[2]), z = r[1] && r[2] ? Math.min(+r[2], size - 1) : size - 1;
  return a > z ? false : [a, z];
}
async function file(req, env, key, dl) {
  const m = await env.B.head(key);
  if (!m) return res('Tiada', 404);
  const h = { 'Accept-Ranges': 'bytes', ETag: m.httpEtag, 'Cache-Control': 'private, max-age=3600', 'Content-Type': key.endsWith('.jpg') ? 'image/jpeg' : 'video/mp4' };
  if (dl) h['Content-Disposition'] = 'attachment; filename="' + base(key) + '"';
  const r = range(req, m.size);
  if (r === false) return res(null, 416, { 'Content-Range': 'bytes */' + m.size });
  const [a, z] = r || [0, m.size - 1];
  if (r) h['Content-Range'] = 'bytes ' + a + '-' + z + '/' + m.size;
  h['Content-Length'] = String(z - a + 1);
  if (req.method === 'HEAD') return res(null, r ? 206 : 200, h);
  const o = await env.B.get(key, { range: { offset: a, length: z - a + 1 } });
  return o ? res(o.body, r ? 206 : 200, h) : res('Tiada', 404);
}

// --- CSV + ZIP (stored, zip64 bila > 4 GB)
const q = (s) => (/[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s);
const csv = (rows) => rows.map((r) => r.map((c) => q(String(c ?? ''))).join(',')).join('\r\n') + '\r\n';
const adobe = (v) => csv([['Filename', 'Title', 'Keywords', 'Category', 'Releases'], ...v.map((x) => [base(x.key), x.m.title, x.m.kwa, x.m.cata, ''])]);
const shutter = (v) => csv([['Filename', 'Description', 'Keywords', 'Categories', 'Editorial', 'Mature content', 'illustration'], ...v.map((x) => [base(x.key), x.m.title, x.m.kws, x.m.cats, 'no', 'no', 'no'])]);
function crc32(b) {
  let c = ~0;
  for (const x of b) { c ^= x; for (let i = 0; i < 8; i++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0); }
  return ~c >>> 0;
}
// [[nilai, bait], ...] little-endian
function le(f, tail) {
  const n = f.reduce((s, x) => s + x[1], 0), b = new Uint8Array(n + (tail ? tail.length : 0)), d = new DataView(b.buffer); let p = 0;
  for (const [v, w] of f) { if (w === 2) d.setUint16(p, v, true); else if (w === 4) d.setUint32(p, v, true); else d.setBigUint64(p, BigInt(v), true); p += w; }
  if (tail) b.set(tail, n);
  return b;
}
const MAX = 0xffffffff;
// Masa CSV = video terbaru (at), supaya bait zip sama untuk sambungan muat turun (Range).
function zipPlan(vids, last) {
  const files = [['adobe-stock-metadata-4k.csv', adobe(vids)], ['shutterstock-metadata-4k.csv', shutter(vids)]].map(([n, s]) => { const b = enc.encode(s); return { n, size: b.length, crc: crc32(b), at: last, seg: b }; });
  for (const v of vids) files.push({ n: base(v.key), size: v.size, crc: parseInt(v.m.crc, 16), at: v.at, seg: v.key });
  const segs = [], cen = []; let off = 0;
  const add = (seg, len) => { segs.push({ seg, len, off }); off += len; };
  for (const f of files) {
    const nm = enc.encode(f.n), t = new Date(f.at + 288e5), at = off;
    const tm = (t.getUTCHours() << 11) | (t.getUTCMinutes() << 5) | (t.getUTCSeconds() >> 1), dt = ((t.getUTCFullYear() - 1980) << 9) | ((t.getUTCMonth() + 1) << 5) | t.getUTCDate();
    const lh = le([[0x04034b50, 4], [20, 2], [0x800, 2], [0, 2], [tm, 2], [dt, 2], [f.crc, 4], [f.size, 4], [f.size, 4], [nm.length, 2], [0, 2]], nm);
    add(lh, lh.length); add(f.seg, f.size);
    const big = at >= MAX, h = le([[0x02014b50, 4], [45, 2], [big ? 45 : 20, 2], [0x800, 2], [0, 2], [tm, 2], [dt, 2], [f.crc, 4], [f.size, 4], [f.size, 4], [nm.length, 2], [big ? 12 : 0, 2], [0, 2], [0, 2], [0, 2], [0, 4], [big ? MAX : at, 4]], nm);
    cen.push(h); if (big) cen.push(le([[1, 2], [8, 2], [at, 8]]));
  }
  const cs = off; for (const c of cen) add(c, c.length);
  const cl = off - cs, n = files.length;
  if (cs >= MAX) {
    const e = off, z = le([[0x06064b50, 4], [44, 8], [45, 2], [45, 2], [0, 4], [0, 4], [n, 8], [n, 8], [cl, 8], [cs, 8]]); add(z, z.length);
    const l = le([[0x07064b50, 4], [0, 4], [e, 8], [1, 4]]); add(l, l.length);
  }
  const e = le([[0x06054b50, 4], [0, 2], [0, 2], [n, 2], [n, 2], [cl, 4], [Math.min(cs, MAX), 4], [0, 2]]); add(e, e.length);
  return { segs, size: off };
}
async function zip(req, env, ctx, batch) {
  const v = await listBatch(env, batch);
  if (!v.length) return res('Tiada', 404);
  const last = Math.max(...v.map((x) => x.at)), { segs, size } = zipPlan(v, last);
  const etag = '"' + [batch, v.length, last, size].join('-') + '"', ir = req.headers.get('If-Range');
  const r = ir && ir !== etag ? null : range(req, size);
  if (r === false) return res(null, 416, { 'Content-Range': 'bytes */' + size });
  const [a, z] = r || [0, size - 1], len = z - a + 1;
  const h = { 'Content-Type': 'application/zip', 'Accept-Ranges': 'bytes', ETag: etag, 'Content-Length': String(len), 'Content-Disposition': 'attachment; filename="stock-videos-batch-' + String(batch).padStart(3, '0') + '.zip"' };
  if (r) h['Content-Range'] = 'bytes ' + a + '-' + z + '/' + size;
  if (req.method === 'HEAD') return res(null, r ? 206 : 200, h);
  const { readable, writable } = new FixedLengthStream(len);
  ctx.waitUntil((async () => {
    try {
      for (const s of segs) {
        const x = Math.max(a - s.off, 0), y = Math.min(z - s.off + 1, s.len);
        if (x >= y) continue;
        if (typeof s.seg === 'string') {
          const o = await env.B.get(s.seg, { range: { offset: x, length: y - x } });
          if (!o) throw new Error('hilang ' + s.seg);
          await o.body.pipeTo(writable, { preventClose: true });
        } else { const w = writable.getWriter(); await w.write(s.seg.subarray(x, y)); w.releaseLock(); }
      }
      await writable.close();
    } catch (e) { await writable.abort(e).catch(() => {}); }
  })());
  return res(readable, r ? 206 : 200, h);
}

// --- Upload (upload.py, Bearer UPLOAD_TOKEN)
async function up(req, env, u) {
  if (!(await same(req.headers.get('Authorization') || '', 'Bearer ' + env.UPLOAD_TOKEN))) return res('Tidak dibenarkan', 401);
  const op = u.pathname.slice(4), P = u.searchParams, key = P.get('key') || '';
  if (op === 'create') {
    const { name, meta } = await req.json();
    if (!/^[\w.-]+\.mp4$/.test(name)) return res('Nama tak sah', 400);
    const id = /^(?:(Agrofarm-F|Ramadan-M|Medical-D|Aidiladha-K|Finance-W|Cyber-Y)(\d{3})|(Sport-P|Party-C|Festive-X|NewYear-N|SuperAI-Z|Agrofarm-G|Interface-U)(\d{4}))-/.exec(name);
    if (id && id[3]) { id[1] = id[3]; id[2] = id[4]; }
    if (!id || +id[2] < 1 || +id[2] > (id[3] ? 1000 : 500)) return res('Id tak sah', 400);
    // Batch 1-10: 50 Agrofarm + 50 Ramadan. Batch 11-100: satu tema, 100 setiap batch.
    const from = { D: 10, K: 15, W: 20, Y: 25, P: 30, C: 40, X: 50, N: 60, Z: 70, G: 80, U: 90 }[id[1].slice(-1)], b = from ? from + Math.ceil(+id[2] / PER) : Math.ceil(+id[2] / (PER / 2));
    const k = 'batch-' + String(b).padStart(3, '0') + '/' + name;
    const m = await env.B.createMultipartUpload(k, { httpMetadata: { contentType: 'video/mp4' }, customMetadata: meta });
    return json({ key: k, id: m.uploadId });
  }
  if (op === "list") try { return json((await videos(env, P.get('b'))).map((v) => ({ name: base(v.key), batch: v.batch, size: v.size, at: v.at, th: v.m.th }))); } catch (e) { return res(String((e && e.stack) || e), 500); }
  if (!okKey(key)) return res('Kunci tak sah', 400);
  if (op === 'small') { await env.B.put(key, req.body, { httpMetadata: { contentType: req.headers.get('Content-Type') } }); return json({ ok: 1 }); }
  const m = env.B.resumeMultipartUpload(key, P.get('id'));
  if (op === 'part') return json(await m.uploadPart(+P.get('n'), req.body));
  if (op === 'done') { await m.complete(await req.json()); return json({ ok: 1 }); }
  return res('Tiada', 404);
}

const LOGIN = '<!doctype html><html lang="ms"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Video stok</title><style>:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#12161a;color:#eef1ef;font:16px/1.5 system-ui,sans-serif}form{max-width:320px;margin:24vh auto 0;padding:0 20px;display:grid;gap:12px}h1{font-size:22px;margin:0}input,button{font:inherit;padding:12px;border-radius:8px;border:1px solid #3a444b;background:#1b2126;color:inherit;width:100%}button{background:#9fd356;border-color:#9fd356;color:#12161a;font-weight:600;cursor:pointer}p{color:#ffa294;margin:0}</style><form method="post" action="/login"><h1>Video stok</h1><label for="p">Kata laluan</label><input id="p" name="p" type="password" autocomplete="current-password" required autofocus><!--e--><button>Masuk</button></form></html>';

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url), p = u.pathname;
    if (!env.PASSWORD || !env.UPLOAD_TOKEN) return res('Secret belum ditetapkan', 500);
    if (p.startsWith('/up/')) return req.method === 'POST' || req.method === 'PUT' ? up(req, env, u) : res('Tidak dibenarkan', 405);
    const T = await sign(env.PASSWORD);
    if (p === '/login' && req.method === 'POST') {
      const f = await req.formData().catch(() => null);
      if (!f || !(await same(String(f.get('p') || ''), env.PASSWORD))) return page(LOGIN.replace('<!--e-->', '<p>Kata laluan salah. Cuba lagi.</p>'), 401);
      return res(null, 303, { Location: '/', 'Set-Cookie': 's=' + T + '; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax' });
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return res('Tidak dibenarkan', 405);
    const c = /(?:^|;\s*)s=([0-9a-f]+)/.exec(req.headers.get('Cookie') || '');
    if (!c || !(await same(c[1], T))) return p === '/' ? page(LOGIN) : res('Perlu log masuk', 401);
    if (p === '/') { const o = await env.B.get('_app/index.html'); return o ? page(o.body) : res('Page belum dimuat naik', 503); }
    if (p === '/src') return res(SRC, 200, { 'Content-Type': 'text/plain; charset=utf-8' });
    if (p === '/api' && !u.searchParams.has('b')) return json({ per: PER, batches: await kira(env) });
    if (p === '/api') return json({ per: PER, videos: (await listBatch(env, Math.min(MAXB, Math.max(1, +u.searchParams.get('b') | 0)))).map(({ key, batch, size, at, m }) => ({ key, name: base(key), batch, size, at, title: m.title, kwa: m.kwa, kws: m.kws })) });
    const z = /^\/zip\/(\d{1,3})$/.exec(p);
    if (z) return zip(req, env, ctx, +z[1]);
    if (p.startsWith('/v/') && okKey(p.slice(3)) && p !== '/v/_app/index.html') return file(req, env, p.slice(3), u.searchParams.has('dl'));
    return res('Tiada', 404);
  },
};
