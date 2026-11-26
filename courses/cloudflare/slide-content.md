# Cloudflare Gatekeeper for Vibe Coders

Draf content v4.1 · 25 Nov 2026 · @Mykel · fakta disemak dengan docs rasmi 25 Nov 2026 (✅ = disahkan, **[semak]** = perlu dry run)

**Fokus kelas:** domain, proxy, keselamatan dan R2 cloud storage.
**Bukan fokus:** host app di Cloudflare (Pages, Workers). App kekal di tempat asal (VPS + EasyPanel, atau mana-mana host). Cloudflare berdiri **di depan** app tu.

**Struktur:** 10 bahagian · 19 skrin. Penomboran ikut gaya Super Stack: **NN** = slide utama, **NNA, NNB…** = slide susulan. Setiap slide susulan tambah satu idea baru.

**Contoh sepanjang kelas** (sama dengan Super Stack):
- Domain `sample.com` (contoh kedai online)
- IP server `203.0.113.10`
- Domain dibeli di registrar tempatan (syarikat jual domain .my)
- App di VPS + EasyPanel

**Audiens bercampur.** Setiap slide ada 2 lapis:
- **Teks utama**: bahasa mudah dengan analogi
- **Pro note**: 2–3 ayat tepat untuk developer pro. Beginner boleh langkau.

**Hubungan dengan kelas lain:**
- **Super Stack** = peta. 16 ajar Domain, DNS, A/CNAME/MX; 16A ajar SSL dan "Cloudflare = CDN + DDoS + SSL"; 17C ajar "point the domain via Cloudflare". Kelas ini = *setting sebenar, kenapa rosak, macam mana betulkan*.
- **GitHub Power Skills** = code sampai Live. `.env` dan secrets dah diajar (03B), dan Super Stack 14A pun cover. Di sini cukup rujuk satu ayat.

Tanda dalam draf:
- **Hook kelas lain** = rujukan ke kelas sebelum ni
- **Pro note** = ayat untuk developer pro
- **[semak]** = perlu sahkan masa dry run

---

## START HERE

### 00 · Cover
**Cloudflare Gatekeeper for Vibe Coders**
Your domain, your gate, your storage.

**Visual:** Full-screen cover artwork `slides/assets/cover.webp` (glowing "Cloudflare Gatekeeper for Vibe Coders" panel with a shield and lock). Fades in with a slow push-in, same as the GitHub deck cover.

### 01 · Class Agenda
**Hook:** Four stops on the road from your domain to your server.

- **Part 1 · Domain & DNS:** 03 Rent it, lock it · 04 Nameservers · 04A Demo
- **Part 2 · Proxy & SSL:** 05 The orange cloud · 05A SSL modes · 05B Cache & purge
- **Part 3 · Security:** 06 Free security guard · 06A WAF & rate limiting · 06B Turnstile · 06C Lock the back door · 06D Secure your account
- **Part 4 · R2 Cloud Storage:** 07 R2 · 07A Public or private files · 07B Backups
- Every lesson is a button that jumps to that slide.

**Visual:** One orange road with 4 numbered stations and a finish flag. Each station drops a card listing its lessons.

### 02 · What Is Cloudflare?
**Hook:** One free account. Seven tools between visitors and your app. Tap one to jump to it.

- **What it is:** a shield in front of your website. A global network that visitors reach first; it passes clean traffic to your server and blocks the rest.
- **Visitor → Cloudflare → your server** (VPS + EasyPanel). Your app, database and `.env` stay on your server.
- **The 7 tools in this class:** DNS (Part 1) · Proxy + cache, Free SSL (Part 2) · WAF + bots, Turnstile, Tunnel + Access (Part 3) · R2 storage (Part 4)
- **Not in this class:** hosting (Pages, Workers), email routing, domain registration.

**Visual:** Left card: "What it is" with a 3-level stack (Visitor → Cloudflare → Your server). Right: 8 tiles in a 4×2 grid, each with its part number; 7 orange tiles jump to their lesson, the 8th ("And more") is greyed out.

**Remember:** Cloudflare guards the road. Your app stays home.

**Hook kelas lain:** "Super Stack 16A told you what Cloudflare is. Today you set it up yourself."

**Pro note:** We use Cloudflare as a reverse proxy, DNS and storage, not as a hosting platform. Pages and Workers are out of scope.
---

## PART 1 · Domain & DNS

### 03 · Your Domain: Rent It, Lock It
**Hook:** You don't own a domain, you rent it. Three switches keep it yours.

- **Auto-renew:** never let it expire.
- **2FA on your login:** a stolen password is not enough.
- **Registrar Lock:** nobody can move it away.
- **Subdomains are free:** `app.`, `admin.`, `api.`, `files.sample.com`.

💡 Auto-renew. 2FA. Lock.

**Visual:** Left: a registrar panel with 3 switches and a risk meter (Easy to steal → Protected). Right: a subdomain tree from sample.com to 4 subdomains.

**Pro note:** Most domain hijacks start with a stolen registrar login, not a technical hack. At your registrar, Registrar Lock changes the domain status to `DomainTransferProhibited`; it blocks transfers, not DNS changes. Domains on Cloudflare Registrar must use Cloudflare nameservers, so it suits people who want everything in one place. **Where to buy:** Cloudflare Registrar sells at cost but has no `.my`; buy `.my` / `.com.my` at a local registrar, then point it to Cloudflare.

> ✅ Disahkan 25 Nov: `.my` / `.com.my` tiada dalam senarai TLD Cloudflare Registrar. Nama setting biasa di registrar: **Registrar Lock**.

### 04 · Nameservers: Who Holds the Phonebook
**Hook:** You added a record. Nothing happened. The internet reads the other phonebook.

- **Only one phonebook is in charge:** the one your nameservers point to.
- **Switch it to Cloudflare:** the registrar's records are ignored from then on.
- **Switch takes minutes to 48 hours.**

💡 Records: where. Nameservers: who.

**Visual:** "The internet" card on the left, a nameserver switch in the middle, two phonebooks on the right (Registrar, Cloudflare), each with 2 records (A, MX). Tapping the switch moves the arrow and greys out the registrar.

**Pro note:** "Propagation" is really caching. Resolvers keep old answers until the TTL runs out, and a nameserver change waits on the TLD's TTL. Check with `dig sample.com NS +short` or `nslookup`. Before switching, copy every record (MX, TXT too), or email stops. A CNAME cannot sit on the root in standard DNS; Cloudflare allows it through CNAME flattening.

### 04A · Demo: registrar → Cloudflare
**Hook:** Six steps, about ten minutes.

**Demo steps:**
1. **Cloudflare:** Add a domain → `sample.com` → Free.
2. **Cloudflare:** keep MX and TXT (email), delete the old A record.
3. **Registrar:** remove any DNSSEC / DS record first.
4. **Registrar:** paste Cloudflare's two nameservers → custom nameservers → save.
5. **Wait** up to 24 hours for the email saying **Active**.
6. **Cloudflare:** A `@` → 203.0.113.10, orange cloud on. Open your domain.

💡 NS → Cloudflare. A → server.

**Visual:** Left: 6 tappable steps tagged CLOUDFLARE / REGISTRAR. Right: registrar → Cloudflare → VPS map that lights up per step, and a detail card with Back / Next.

**Pro note:** The record scan is a best guess, so compare it with an export of the old zone. After the zone is Active, turn DNSSEC back on from Cloudflare (that comes in 06D).

Nama menu registrar dan Cloudflare berubah dari masa ke masa. Buat dry run sebelum kelas.

> ✅ Disahkan 25 Nov dalam browser (artikel sokongan registrar .MY): laluan Domains → My Domains → ⋯ → Manage Domain, menu Nameservers ("Use custom nameservers (enter below)"), Registrar Lock dan DNSSEC/DS Records. Artikel MY tak suruh matikan Registrar Lock untuk tukar nameserver (sesetengah registrar suruh matikan dulu). **[semak]** Pastikan masa dry run.

---

## PART 2 · Proxy & SSL

### 05 · The Orange Cloud
**Hook:** One small cloud on each record decides if Cloudflare protects you.

- **Orange (Proxied):** visitors see Cloudflare's IP, not yours. SSL, cache and security work.
- **Grey (DNS only):** visitors hit your server directly.
- **Rule:** orange for website, app, API. Grey for mail and SSH.

💡 Orange = protected. Grey = exposed.

**Visual:** Left: a DNS table with 3 records (A @, CNAME www, A mail) and tappable clouds. Right: "What an attacker can see" – `dig sample.com` shows Cloudflare IP or 203.0.113.10, with a one-line result (Hidden / Leak / Exposed / Email breaks).

**Pro note:** A grey record on the same IP (e.g. `mail`) leaks it; send mail from another IP or an email provider. Orange cloud only proxies HTTP on ports 80, 8080, 8880, 2052, 2082, 2086, 2095 and HTTPS on 443, 2053, 2083, 2087, 2096, 8443. SSH (22) and other traffic need grey cloud or Spectrum. Old IPs stay findable in DNS history sites, so a server that was public before Cloudflare is not truly hidden until you lock it down (06C).

### 05A · SSL Modes: The Setting That Breaks Sites
**Hook:** Orange cloud on, then "too many redirects". Tap a mode:

- **Flexible:** loops between http and https. Never loads. Avoid.
- **Full:** locked, but the server is not checked.
- **Full (strict):** locked, and the server is checked. Use this.
- **Also check:** Always Use HTTPS (http → https), and a server certificate (EasyPanel adds it, free).

💡 Full (strict). Never Flexible.

**Visual:** A 3-button mode picker, a Visitor → Cloudflare → EasyPanel road with a padlock on each half (and a redirect loop for Flexible), a browser card showing the result, and an "Also check" column.

**Hook kelas lain:** "Super Stack 16A: SSL gives you the padlock. Here is the one setting that decides whether it really protects you."

**Pro note:**
- New zones default to **Automatic SSL/TLS**, which picks the strongest mode your origin supports. Set Full (strict) yourself so you know what is running.
- An Origin CA certificate works only while the record is orange. Pause Cloudflare or switch to grey, and visitors see certificate errors.
- Set **Minimum TLS Version** to 1.2 (default is 1.0). Or use a free **Cloudflare Origin Certificate** on the server.
- Cloudflare recommends TLS 1.3 as the minimum when all your users have modern browsers; 1.2 is the safe, compatible choice.
- **HSTS** is stronger still, but browsers remember it for the whole max-age. If https breaks during that time, the site cannot be opened. Enable it last, after everything works.

> ✅ Disahkan 25 Nov: docs EasyPanel kata orange cloud boleh, dengan mod SSL "Full" atau "Full (Strict)". **[semak]** Kalau sijil kekal self-signed masa dry run, tukar record ke grey cloud sampai sijil Let's Encrypt keluar, kemudian orange semula. Ini nasihat komuniti, bukan dari docs EasyPanel.

### 05B · Cache & Purge
**Hook:** You deployed the fix. Visitors still see the old CSS.

- **Cached near visitors:** `.css`, `.js`, `.png`, `.jpg`.
- **Always from your server:** HTML pages, `/api/*`, JSON.
- **Fix:** Caching → **Purge Cache**.

💡 Nothing changed? Purge the cache.

**Visual:** A 4-panel strip: server has v2 → Cloudflare serves v1 → Purge button → visitor gets v2. Below, two shelves: cached / always from your server.

**Hook kelas lain:** "Super Stack 08C: you pasted a CDN link and icons appeared. Now the CDN serves your own files."

**Pro note:** Cloudflare caches by file extension and respects `Cache-Control`. Use Cache Rules to bypass `/api/*` or cache HTML deliberately. Check the `cf-cache-status` header in DevTools: HIT (served from cache), MISS (fetched from origin), DYNAMIC (not cacheable by default), BYPASS, EXPIRED. Ports 2052–2096, 8443 and 8880 are proxied but never cached.

---

## PART 3 · Security (free plan)

### 06 · Your Free Security Guard
**Hook:** One day online, and bots already try `/wp-admin` and `/.env`.

- **DDoS protection:** fake traffic floods are absorbed (automatic).
- **Free Managed Ruleset:** blocks common attacks (Security → WAF).
- **Bot Fight Mode:** challenges bad bots (Security → Settings).
- **Under Attack Mode:** emergency, everyone gets a check page.

💡 Orange cloud on = guard on duty.

**Visual:** Left: a live Security Events log (customers ALLOW, bots BLOCK / CHALLENGE). Right: 4 tiles; Bot Fight Mode and Under Attack Mode are switches that change the log.

**Pro note:**
- On Free, Bot Fight Mode covers the whole domain. WAF Skip rules do not bypass it, so it can challenge API calls, uptime monitors and webhooks (Billplz, GitHub). An IP Access rule for a known sender's IP still lets it through. If a webhook starts failing, check Security Events first.
- On Free, Security Events shows a sample of requests, not every one, for up to 30 days.

> ✅ Disahkan 25 Nov: lokasi menu, Bot Fight Mode tak boleh dikecualikan ikut path pada plan Free, dan Free Managed Ruleset ada untuk semua plan.

### 06A · Your Own Rules: WAF & Rate Limiting
**Hook:** A bot tries 500 passwords a minute on your login page.

- **WAF rule:** IF path contains `/wp-admin`, `/xmlrpc.php`, `/.env` THEN Block or Managed Challenge.
- **Rate limit:** too many tries on `/login` → blocked for 10 s.
- **Tip:** start with Managed Challenge, switch to Block once you are sure.

💡 Block the unused. Slow the attacked.

**Visual:** Left: a rule that reads like a sentence with tappable actions. Right: a speedometer for `/login` with a "Simulate attack" button.

**Pro note:**
- Free plan limits:
  - **5 custom rules**. Combine conditions with `or` / `and` in one rule.
  - Actions: Block, Managed Challenge, JS Challenge, Interactive Challenge and Skip. **Log is Enterprise-only.**
  - **1 rate-limiting rule**, with a fixed 10-second period and a 10-second block. It counts per IP, and can match only on path.
- Visitors on shared mobile IPs can trip the rate limit together, so set it for real usage, not the minimum.

> ✅ Disahkan 25 Nov (docs WAF custom rules & rate limiting rules).

### 06B · Turnstile: Stop Bots on Your Forms
**Hook:** Your form gets 200 spam sign-ups a day. Free fix, no puzzles.

- **Widget on the form:** real users get a tick.
- **Check on the server:** form + token → your server → Cloudflare Siteverify → success.
- **Server never checks?** Bots skip the widget.

💡 Widget on the form. Check on the server.

**Visual:** Left: a sign-up form with the Turnstile box. Right: a 3-lane sequence (Browser, Your server, Cloudflare); a switch shows the bot path when the server skips the check.

**Pro note:** A widget without server-side verification (the Siteverify API) protects nothing; bots just skip the widget. Tokens are single-use and expire after 300 seconds. The site key is public; the secret key goes in `.env`. The Free plan allows 20 widgets.

### 06C · Lock the Back Door
**Hook:** An attacker skips Cloudflare and hits 203.0.113.10 directly.

- **Firewall:** only let Cloudflare in.
- **Cloudflare Tunnel:** no open door at all. Easiest.
- **Cloudflare Access:** admin asks for an email code.

💡 Guard the front. Lock the back.

**Visual:** A house scene: front door through the orange cloud, back door at the server IP with an attacker, an admin room with a keypad. 3 fix buttons on the right brick up the door, draw the tunnel or light the keypad.

**Pro note:**
- Keep SSH reachable another way (your own IP, a VPN, or Access for SSH) before you lock the firewall. Do not lock yourself out.
- Cloudflare publishes its IP ranges at cloudflare.com/ips, and the list has changed before. Tunnel avoids maintaining that list.
- Tunnel connections are outbound-only, so the server needs no open inbound web ports.

> ✅ Disahkan 25 Nov: Zero Trust Free = 50 pengguna, Access dengan one-time PIN, Tunnel tersedia untuk semua plan. **[semak]** Dry run: Tunnel + Access untuk dashboard EasyPanel (port 3000).

### 06D · Secure Your Cloudflare Account
**Hook:** Perfect setup. Then someone logs in to your account.

- **2FA:** a stolen password is not enough. Do this first.
- **DNSSEC:** stops fake answers about your domain.
- **Scoped tokens:** each tool gets a key for one job.
- **Members:** invite your developer, never share your login.

💡 Protect the master key first.

**Visual:** A master key in the centre with 4 shields around it; tapping each shield fills the detail card on the right.

**Hook kelas lain:** "GitHub class 03B: a leaked key means making a new one. Same here: roll the token in the dashboard."

**Pro note:** The Global API Key has full account access and cannot be scoped. Treat it like the account password and never put it in `.env`. Scoped tokens can also be limited by IP and given an expiry date.

---

## PART 4 · R2 Cloud Storage

### 07 · R2: Cloud Storage With No Exit Toll
**Hook:** You redeploy, and a customer's uploaded photo is gone.

- **R2** = cloud storage for photos, PDFs, backups. **10 GB free.**
- **Egress** = a fee each time a file is downloaded. Most cloud storage charges it.
- **R2 egress = $0.**

**Example (calculator default):** 200 GB stored, 1,000 GB downloaded a month: AWS S3 about $86, R2 about $3. S3 at about $0.023/GB stored and $0.09/GB egress after the first 100 GB; R2 at $0.015/GB after the first 10 GB. Request charges left out.

💡 Files go in R2. No toll out.

**Visual:** Left: two warehouses, trucks stop at a toll booth ($$) vs drive through an open gate ($0). Right: a bill calculator with two sliders (stored, downloaded) and S3 vs R2 bars.

**Hook kelas lain:** "Super Stack 11: Supabase and Firebase come with file storage. On your own VPS (Super Stack route), R2 is that storage."

**Pro note:**
- Docker volumes keep files across redeploys, but they tie files to one server, which makes scaling and backups harder.
- Requests: Class A (writes, lists) at $4.50 per million, Class B (reads) at $0.36 per million. Free each month: 10 GB storage, 1 million Class A and 10 million Class B. Deletes are free.
- R2 speaks the S3 API (endpoint `https://<account_id>.r2.cloudflarestorage.com`, region `auto`), so most S3 libraries work as-is.

> ✅ Disahkan 25 Nov: harga dan free tier R2. Kiraan: S3 200 × $0.023 = $4.60, egress (1,000 − 100) × $0.09 = $81.00, total $85.60. R2 (200 − 10) × $0.015 = $2.85. ✅ Kadar AWS us-east-1 disahkan dari data harga rasmi AWS (diterbitkan 21 Nov 2026): S3 Standard first 50 TB = $0.023/GB-month, data transfer out "Next 10 TB" (selepas 100 GB percuma) = $0.09/GB.

### 07A · Public or Private Files?
**Hook:** Product photos: public. Customer invoices: private.

- **Public bucket:** photos and logos, anyone with the link. Use a custom domain (`files.sample.com`) so they are cached; `r2.dev` is for testing only.
- **Private bucket:** invoices and IC copies, locked by default (403).
- **Presigned link:** works 5 minutes, then expires.

💡 Photos public. Documents presigned.

**Visual:** Split screen. Left: a shop window with 4 photo tiles and the `files.sample.com` URL. Right: a locked cabinet, `GET /INV-1042.pdf → 403`, and a "Create presigned link" button with a countdown.

**Pro note:**
- Create an R2 token for **one bucket** only, and keep it in `.env`. Presigned links can last from 1 second up to 7 days.
- The `r2.dev` URL is rate-limited, has no WAF or cache, and is meant for development only. In production, use a custom domain. That domain must be a zone in the same Cloudflare account.
- For browser uploads, issue a presigned **PUT** URL so the file goes straight to R2, and add a CORS rule on the bucket for your domain. Presigned POST (HTML form upload) is not supported.
- Validate file type and size on the server before you sign the upload.

### 07B · Backups to R2
**Hook:** Your VPS dies. The code is on GitHub. The database is not.

- **In EasyPanel:** add R2 as storage → schedule the database backup → lifecycle rule (delete after 30 days).
- **Needs EasyPanel Hobby.** On Free, ask your AI for a backup script.
- **Test a restore.** Never restored = only a hope.

💡 No restore test, no backup.

**Visual:** Left: a 30-night calendar filling at 03:00 and rolling over after 30 days, with a "Test a restore" button. Right: the 3 EasyPanel steps.

**Hook kelas lain:** "Super Stack 18: Backup is your job. This is how."

**Pro note:**
- R2 tokens have no write-only permission ("Object Read & Write" can also delete). So use a separate bucket and token for backups, never the app's token.
- To stop a hacked server from deleting its own backups, add a **bucket lock** on the backup bucket. It blocks deletes and overwrites for a set number of days. A lock overrides lifecycle rules, so keep the lock shorter than the lifecycle age.
- Encrypt dumps that hold personal data before upload.

> ✅ Disahkan 25 Nov: EasyPanel ada backup database terbina ke R2 (preset Cloudflare R2 dalam Storage Providers). ✅ Disahkan 25 Nov (easypanel.io/pricing): "Database backups" bermula dari plan **Hobby** ($10.9/server/bulan bila bayar tahunan; ada kupon Malaysia 10%). Plan Free tiada. Untuk student plan Free, sediakan alternatif: script `pg_dump` + upload ke R2 (prompt lama).

---

## WRAP-UP

### 08 · The Real Setup (case study)
**Hook:** One domain, one VPS. Tap each tool to see how it is really used.

**Visual:** A system map. Visitors and the registrar on the left, Cloudflare in the middle, the VPS (EasyPanel) and R2 on the right. Each tool is a button on the map. Tapping it opens a case card: *What it really does*, *How it is used*, and the *Result*, with a Next button. The tools marked "mine" are labelled MY SETUP; the others are COMMON USE.

| # | Tool | What it really does | How it is used | Result |
|---|---|---|---|---|
| 1 | Nameservers (MY SETUP) | Cloudflare holds your domain's phonebook. | I point my nameservers to Cloudflare. One switch. | One dashboard for every record |
| 2 | Proxy, orange cloud (MY SETUP) | Visitors reach Cloudflare first, not your server. | My records are orange. A DDoS hits Cloudflare, not my VPS. | VPS IP hidden, DDoS risk down |
| 3 | SSL Full (strict) | A free padlock, encrypted all the way. | Logins and orders are encrypted end to end. | Padlock on, no "Not secure" |
| 4 | Cache | Images, CSS and JS saved near visitors. | Product photos load from a city near the buyer. | Faster pages, lighter VPS |
| 5 | WAF + rate limit | Rules that stop bad requests early. | Block /wp-admin scanners. Slow down /login guessing. | Less junk traffic on the server |
| 6 | Turnstile | A free "are you human?" check, no puzzles. | On sign-up and contact forms. Bots stopped. | No more spam sign-ups |
| 7 | Tunnel + Access | No open ports. Admin asks for an email code. | EasyPanel opens only for the team. | Admin pages off the internet |
| 8 | R2 storage (MY SETUP) | Cloud storage: 10 GB free, downloads $0. | My uploads go to R2, not the VPS disk. | VPS resources saved |

**Remember:** Cloudflare in front. App at home.

**Pro note:**
- The proxy hides your IP only if nothing else leaks it: grey records (mail, SSH), DNS history sites, or emails sent straight from the VPS. Close the back door too (06C).
- R2 free tier per month: 10 GB stored, 1 million Class A (writes), 10 million Class B (reads). Egress always $0.

---

### 09 · Your Cloudflare Checklist
**Hook:** Ten switches. Set them once.

**Domain & DNS**
1. Auto-renew, 2FA and Registrar Lock at the registrar
2. Nameservers on Cloudflare, with MX and TXT kept

**Proxy & SSL**
3. Web records orange, mail and SSH grey
4. SSL Full (strict), Always Use HTTPS, minimum TLS 1.2

**Security**
5. Bot Fight Mode on, and Security Events checked weekly
6. WAF rule for scanners, rate limit on `/login`
7. Turnstile on forms, verified on the server
8. Back door closed (firewall or Tunnel), admin behind Access
9. 2FA on Cloudflare, DNSSEC on, scoped API tokens

**R2 Cloud Storage**
10. Uploads and nightly backups in R2, keys for one bucket only, restore tested

Closing line: Your app stays on your server. Cloudflare makes it reachable, safe and cheap to grow.

CTA: [next class or link]

**Visual:** A control panel with 10 switches grouped by the 4 parts, flipping on one by one. The final shot is the gate, guard and warehouse together in front of the shop.

---

## Senarai semak "kemas" sebelum bina slide
- [ ] Istilah sama di semua slide: "orange cloud" / "grey cloud", "Full (strict)", "nameservers", "bucket", "presigned URL"
- [ ] Contoh sama: `sample.com`, `203.0.113.10`, registrar tempatan, VPS + EasyPanel
- [ ] Masa DNS sama dengan Super Stack: "minutes up to 48 hours"
- [ ] Setiap slide: 1 hook, maksimum 5 bullet, 1 Remember (tiada AI Prompt)
- [ ] Pro note pendek, tak lebih besar dari teks utama
- [ ] Dry run penuh: registrar → Cloudflare → SSL → cache → security rules → Access → R2 → backup, dengan screenshot setiap menu
- [ ] Semua item **[semak]** disahkan

## Sources (disemak 25 Nov 2026)
Pautan utama yang dipakai semasa semakan:
- https://www.cloudflare.com/tld-policies/ · https://developers.cloudflare.com/registrar/faq/
- https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/ · https://developers.cloudflare.com/dns/cname-flattening/
- https://developers.cloudflare.com/fundamentals/reference/network-ports/
- https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/ · https://developers.cloudflare.com/ssl/troubleshooting/too-many-redirects/ · https://developers.cloudflare.com/ssl/origin-configuration/origin-ca/ · https://developers.cloudflare.com/ssl/reference/protocols/
- https://easypanel.io/docs/guides/custom-service-domain · https://easypanel.io/docs/backups/database · https://easypanel.io/docs/storage-providers/s3
- https://developers.cloudflare.com/cache/concepts/default-cache-behavior/
- https://developers.cloudflare.com/bots/get-started/bot-fight-mode/ · https://developers.cloudflare.com/waf/analytics/security-events/ · https://developers.cloudflare.com/fundamentals/reference/under-attack-mode/
- https://developers.cloudflare.com/waf/custom-rules/ · https://developers.cloudflare.com/waf/rate-limiting-rules/ · https://developers.cloudflare.com/waf/managed-rules/
- https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
- https://www.cloudflare.com/ips/ · https://developers.cloudflare.com/tunnel/ · https://developers.cloudflare.com/cloudflare-one/identity/one-time-pin/
- https://developers.cloudflare.com/fundamentals/api/get-started/create-token/
- https://developers.cloudflare.com/r2/pricing/ · https://developers.cloudflare.com/r2/buckets/public-buckets/ · https://developers.cloudflare.com/r2/api/s3/presigned-urls/ · https://developers.cloudflare.com/r2/buckets/object-lifecycles/ · https://developers.cloudflare.com/r2/api/tokens/ · https://developers.cloudflare.com/r2/buckets/bucket-locks/
- https://developers.cloudflare.com/email-routing/ · https://developers.cloudflare.com/changelog/post/2026-04-16-email-sending-public-beta/
- https://aws.amazon.com/s3/pricing/

Topik ikut slide:
- Cloudflare Registrar: supported TLDs and at-cost pricing (03)
- Cloudflare: Change your nameservers (Full setup), DNSSEC (04, 04A, 06D)
- Cloudflare: CNAME flattening (04)
- Registrar: switching to Cloudflare nameservers (04A)
- Cloudflare: Proxy status (orange/grey cloud), network ports (05)
- Cloudflare: SSL/TLS encryption modes, ERR_TOO_MANY_REDIRECTS, Origin CA, Always Use HTTPS, Minimum TLS, HSTS (05A)
- Cloudflare Cache: default cached extensions, Cache Rules, Purge, cf-cache-status (05B)
- Cloudflare: DDoS protection, Bot Fight Mode, Security Events, Under Attack Mode (06)
- Cloudflare WAF: custom rules and rate limiting rules, plan limits (06A)
- Cloudflare Turnstile: client widget and server-side validation (06B)
- Cloudflare IP ranges, Cloudflare Tunnel, Cloudflare Access / Zero Trust free plan (06C)
- Cloudflare API tokens vs Global API Key, account members (06D)
- Cloudflare R2: pricing and free tier, public buckets and custom domains, presigned URLs, CORS, lifecycle rules (07, 07A, 07B)

Kadar AWS S3 dalam 07 dari ringkasan pihak ketiga, jadi ditanda approximate.

## Peta topik antara kelas
| Topik | Super Stack | GitHub | Mastery UI | Kelas ini |
|---|---|---|---|---|
| Domain, A/CNAME/MX | Peta (16) | — | — | Recap + nameserver + demo |
| SSL, CDN, DDoS | Peta (16A) | — | — | Mod SSL, cache, purge |
| Hosting, VPS, EasyPanel | Mendalam (15, 15A, 15B) | — | — | Tak diajar, cuma "origin" |
| `.env`, API keys | 12A, 14A | Mendalam (03B) | — | Satu ayat + token Cloudflare |
| Webhook | 12B | 09 | — | Pro note Bot Fight Mode sahaja |
| File storage | Supabase/Firebase (11) | — | Upload UI (10) | R2 public/private, presigned |
| Backup | Senarai semak (18) | Code di GitHub | — | Backup DB ke R2 |
| Keselamatan web (WAF, bot, Turnstile, Access, Tunnel) | — | — | — | **Baru** |
| Keselamatan akaun (2FA, DNSSEC, scoped token) | — | — | — | **Baru** |
