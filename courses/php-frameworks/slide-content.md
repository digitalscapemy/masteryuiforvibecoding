# PHP Frameworks for Vibe Coders: From Plain PHP to Laravel

Draf content v1.1 · 1 Dis 2026 · @Mykel
Kelas vibe coding untuk beginner · bahagian "backend PHP"

## Cara baca draf ini

**Teks slide dalam English** (ikut kelas Cloudflare & Hosting Tools). Nota dalam BM. Kotak **Pro note** = ayat tepat untuk developer pro, beginner boleh langkau.

**Penomboran:** ikut muka slide, berturutan dari **1** (1 = cover, 2 = agenda). Header `# 🟪 PLAIN PHP` dan seumpamanya cuma penanda bahagian dalam draf, bukan slide. Setiap framework guna **susunan subtopik yang sama**, supaya penonton boleh banding terus:

| Subtopik |
|---|
| Apa benda ni (+ untuk siapa) |
| Macam mana ia berfungsi (struktur / flow) |
| Contoh kod paling kecil |
| Kelebihan & kekurangan |
| Hosting & keperluan server |
| Sesuai untuk siapa + prompt AI permulaan |

**Tiada analogi restoran** (dan jangan guna "rumah"). Untuk MVC / framework, terangkan terus dengan diagram flow, struktur folder dan kod.

**Versi:** disemak 1 Dis 2026. Tulis "versi setakat Dis 2026" di penjuru slide yang sebut nombor versi. Item bertanda **(semak)** = belum disahkan dengan laman rasmi.

**Penting untuk beginner:** Bootstrap **bukan** framework PHP. Ia framework CSS (frontend). Kita masukkan sebab ia pasangan paling biasa dengan PHP, dan ramai beginner keliru. Slide 4 khas untuk jelaskan ini.

**Warna lapisan** (guna sama dalam semua slide):
- 🟪 **Bahasa**: PHP (server)
- 🟦 **Frontend / rupa**: Bootstrap (browser)
- 🟧 **Framework ringan**: CodeIgniter, Slim
- 🟥 **Framework penuh**: Laravel, Symfony

---

## 1 · Cover
**PHP Frameworks for Vibe Coders**
Plain PHP, Bootstrap, CodeIgniter, Laravel, and the rest. What they are, and which one to pick.

**Visual:** Four stacked layers rising like a staircase: PHP elephant at the bottom, Bootstrap purple "B", CodeIgniter flame, Laravel red logo at the top.

---

## 2 · Agenda
**What we'll cover today**

| # | Topic | Pages |
|---|---|---|
| 01 | **Basics**: what a framework is, and how PHP, Bootstrap and frameworks fit together | 3–5 |
| 02 | **Plain PHP**: the language itself, and why the PHP version matters | 6–14 |
| 03 | **Bootstrap**: making it look good | 15–20 |
| 04 | **CodeIgniter**: the lightweight framework | 21–26 |
| 05 | **Laravel**: the full-stack favourite + Livewire, Inertia, Filament | 27–36 |
| 06 | **The others**: Symfony, Slim, Yii, CakePHP, Laminas | 37–38 |
| 07 | **Compare & choose** | 39–42 |

**Visual:** 7 rows, each with the topic's colour and logo. Each row is a button that jumps to its first page (same as the hosting deck). Page numbers appear on the right.

---

## 3 · What Is a Framework?
**A framework is a set of ready-made, tested parts for your app. You write only what's unique to you.**

- **Plain PHP** = you build everything: routing, login, database queries, security.
- **Framework** = the common parts are already built and tested. You write only what's unique to your app.
- Every framework gives you the same core set: **routing, database layer, templates, validation, security, folder structure.**

**Visual:** Two stacked bars. Left "Plain PHP": every block (routing, login, DB, validation, security, your app) is yours to write, all in one colour. Right "Framework": the same blocks, but only "your app" is yours; the rest are greyed out and labelled "built in".

**Pro note:** A framework inverts control: it owns the request lifecycle (front controller → router → middleware → controller → response) and calls your code. A library is the opposite: your code calls it.

---

## 4 · PHP vs Bootstrap vs Framework (Clearing the Confusion)
**Three different layers. They work together, they don't compete.**

| | PHP | Bootstrap | CodeIgniter / Laravel |
|---|---|---|---|
| What it is | Programming language | CSS + JS framework | PHP framework |
| Runs where | Server | Browser | Server |
| Job | Logic, database, login | Look & layout | Structure for your PHP code |
| Replaces | – | Writing CSS by hand | Writing everything from zero |

- You can use **Bootstrap with any of them**, even with plain PHP.
- CodeIgniter and Laravel are **built with PHP**. You still write PHP inside them.

**Visual:** Request flow: Browser ← HTML + Bootstrap CSS ← Server (framework code, written in PHP) ← Database. Each layer coloured by its family.

---

## 5 · What We Check for Every Tool
**Same 6 questions, every tool**

What is it · How it works · Smallest code · Pros & cons · Hosting needs · Who it's for

**Visual:** Checklist card, muncul kecil di penjuru setiap slide dengan baris semasa di-highlight.

---

# 🟪 PLAIN PHP

## 6 · Plain PHP: What Is It?
**The language that runs a huge part of the web.**

- PHP = a server-side language. The server runs the code, then sends **plain HTML** to the browser.
- Powers WordPress, and most classic shared hosting supports it out of the box.
- Current stable: **PHP 8.5** (released 20 Nov 2025). PHP 8.6 was in RC testing late 2026 **(semak status rasmi sebelum rakam)**.

**Visual:** Browser → request → server with PHP elephant → HTML comes back. User never sees the PHP code.

**Pro note:** PHP 8.5 added the pipe operator `|>`, the built-in URI extension, `clone with` for modifying properties during cloning, and the `#[\NoDiscard]` attribute.

---

## 7 · Plain PHP: How It Works
**One file = one page. Simple, until it isn't.**

```
my-site/
├── index.php
├── about.php
├── contact.php
├── db.php          ← database connection
└── header.php      ← included in every page
```

- Visit `sample.com/about.php` → server runs `about.php` → sends HTML.
- Share code with `include 'header.php';`.
- Database: PDO + MySQL / MariaDB.

**Visual:** File tree, arrow from URL to file.

---

## 8 · Plain PHP: Smallest Code
```php
<?php
$pdo = new PDO('mysql:host=localhost;dbname=shop', 'user', 'pass');
$stmt = $pdo->prepare('SELECT name, price FROM products WHERE id = ?');
$stmt->execute([$_GET['id']]);
$p = $stmt->fetch();
?>
<h1><?= htmlspecialchars($p['name']) ?></h1>
<p>RM <?= $p['price'] ?></p>
```

- `prepare` + `?` = safe from SQL injection.
- `htmlspecialchars` = safe from XSS.
- **In plain PHP, YOU must remember both, on every page.** That's the main reason frameworks exist.

---

## 9 · Plain PHP: Pros & Cons
**Pros**
- Zero setup. Upload a `.php` file to cPanel, done.
- Easiest to understand how the web really works.
- Runs on the cheapest hosting anywhere.

**Cons**
- No structure: big projects turn into "spaghetti code".
- Security is manual (SQL injection, XSS, CSRF, password hashing).
- Every feature from zero: login, routing, validation, email.
- AI writes plain PHP fine, but **mixes styles** between files when the project grows.

---

## 10 · PHP Versions: Why It Matters
**Same language, very different results. The version number is part of your app.**

- **Security:** old versions stop getting security fixes. A site on an unsupported PHP version keeps its known holes forever.
- **Frameworks need a minimum:** Laravel 13 needs PHP 8.3+, CodeIgniter 4.7 needs 8.2+, Symfony 8 needs 8.4+. Wrong version = the install fails.
- **Speed:** PHP 7 was roughly twice as fast as PHP 5.6, and every 8.x release adds more. Same code, same server, faster pages.
- **New syntax:** AI writes modern code (`match`, enums, readonly, `|>`). On an old PHP, that code throws errors.
- **Hosting:** many cPanel hosts still default to an old version. You must pick the version yourself.

**Visual:** One PHP file running on two servers: "PHP 7.4" with a red ⚠️ "no security fixes since 2022" and an error box; "PHP 8.5" with a green ✓ and a faster loading bar.

**Pro note:** Since 2024 every PHP branch gets 2 years of active support (bug + security fixes) followed by 2 years of security-only fixes, ending on 31 December.

---

## 11 · PHP Version Timeline
**Which versions are still safe?** (setakat Dis 2026)

| Version | Released | Status in Dec 2026 | Security fixes until |
|---|---|---|---|
| 7.4 and older | 2019 or earlier | ❌ Dead | already ended |
| 8.0 · 8.1 | 2020 · 2021 | ❌ Dead | already ended |
| 8.2 | Dec 2022 | ⚠️ Last month of security fixes | 31 Dec 2026 |
| 8.3 | Nov 2023 | 🟡 Security only | 31 Dec 2027 |
| 8.4 | Nov 2024 | 🟢 Active (until 31 Dec 2026) | 31 Dec 2028 |
| 8.5 | 20 Nov 2025 | 🟢 Active | 31 Dec 2029 |
| 8.6 | late 2026 **(semak)** | 🟢 Newest | – |

**Remember:** For a new project in 2026, pick **PHP 8.4 or 8.5**.

**Visual:** Horizontal timeline bars, green (active) → yellow (security only) → grey (dead), with a "today" marker at Dec 2026.

Nota: semak semua tarikh dengan php.net/supported-versions sebelum rakam.

---

## 12 · Check & Change Your PHP Version
**Know which version you're running, everywhere.**

- **Terminal:** `php -v`
- **Inside the app:** `<?php echo PHP_VERSION; ?>` (delete the file after checking)
- **cPanel:** "Select PHP Version" / "MultiPHP Manager", choose a version per domain.
- **VPS / EasyPanel / Docker:** the version is in the image, e.g. `php:8.4-fpm`.
- **Composer:** `"require": { "php": "^8.4" }` in `composer.json` blocks installs on the wrong version.

**Remember:** your laptop and your server must run the **same major version** (e.g. both 8.4). Otherwise "it works on my machine".

**Starter prompt:** *"My server runs PHP 8.4. Only use syntax and functions available in PHP 8.4."*

---

## 13 · Plain PHP: Hosting
- Any shared hosting (cPanel), any VPS with PHP + Apache/Nginx.
- Local: XAMPP / Laragon (Windows), or Docker.
- Not supported on Netlify / Vercel / Cloudflare Pages (no PHP runtime).

---

## 14 · Plain PHP: Who It's For
- ✅ Learning the basics, a 1–5 page site, a simple contact form.
- ❌ Anything with login, admin panel, many tables, or a team.

**Starter prompt:** *"Build a 3-page PHP site with PDO, prepared statements, htmlspecialchars on all output, and one shared header.php. No framework."*

---

# 🟦 BOOTSTRAP

## 15 · Bootstrap: What Is It?
**Ready-made UI parts. Add classes, get a clean layout.**

- A **CSS + JavaScript framework** (frontend), originally from Twitter. Not PHP.
- Gives you: a grid, buttons, forms, navbar, cards, modals, alerts.
- Current major: **Bootstrap 5.3** **(semak sama ada v6 dah keluar)**. No jQuery needed since v5.

**Visual:** A messy plain HTML form → same form with Bootstrap classes, clean and responsive.

---

## 16 · Bootstrap: How It Works
**The 12-column grid**

```html
<div class="container">
  <div class="row">
    <div class="col-md-8">Main content</div>
    <div class="col-md-4">Sidebar</div>
  </div>
</div>
```

- `col-md-8` = 8 of 12 columns on medium screens and up. On phone, stacks vertically.
- Load via CDN (one `<link>` tag) or npm.

**Visual:** 12 boxes, 8 highlighted + 4 highlighted, then the same thing stacked on a phone outline.

---

## 17 · Bootstrap: Smallest Code (with PHP)
```php
<?php foreach ($products as $p): ?>
  <div class="col-md-4">
    <div class="card">
      <div class="card-body">
        <h5 class="card-title"><?= htmlspecialchars($p['name']) ?></h5>
        <a href="#" class="btn btn-primary">Buy</a>
      </div>
    </div>
  </div>
<?php endforeach; ?>
```

- PHP loops the data, Bootstrap makes it look like a product grid.

---

## 18 · Bootstrap: Pros & Cons
**Pros**
- Fastest way to make a site look decent without design skills.
- Huge library of free templates and admin dashboards.
- AI knows Bootstrap class names extremely well.

**Cons**
- Sites look "same-same" unless you customise.
- Ships CSS you may not use (heavier than needed).
- Modern trend has moved to **Tailwind CSS** (Laravel's default starter kits use Tailwind).

---

## 19 · Bootstrap vs Tailwind (Quick Look)
| | Bootstrap | Tailwind |
|---|---|---|
| Style | Ready components (`btn`, `card`) | Small utility classes (`px-4`, `rounded`) |
| Look out of the box | Decent, familiar | Nothing until you build it |
| Custom design | Harder | Easier |
| Beginner speed | Faster | Slower at first |

**Remember:** Bootstrap for quick admin panels & internal tools. Tailwind for custom-designed products.

---

## 20 · Bootstrap: Who It's For
- ✅ Admin panels, dashboards, internal tools, CodeIgniter projects, quick MVPs.
- ❌ Brand-heavy landing pages that must look unique.

**Starter prompt:** *"Use Bootstrap 5.3 from CDN. Build a responsive product list with cards, a navbar, and a search form. No custom CSS unless needed."*

---

# 🟧 CODEIGNITER

## 21 · CodeIgniter: What Is It?
**The lightweight framework. Small, fast, easy to learn.**

- PHP framework, MVC pattern, very small footprint.
- Current: **CodeIgniter 4.7** (4.7.0 released 1 Feb 2026), needs **PHP 8.2+**.
- Famous in Malaysia & Asia for government, university and SME systems. Many legacy projects still on **CodeIgniter 3**.

**Visual:** CodeIgniter flame logo, feather icon "lightweight".

**Pro note:** CI 4.7 added experimental FrankenPHP worker mode support. CI3 → CI4 is a rewrite, not an upgrade (namespaces, Composer, new folder layout).

---

## 22 · CodeIgniter: How It Works (MVC)
**MVC = split your code into 3 jobs**

- **Model**: talks to the database.
- **View**: the HTML page.
- **Controller**: receives the request, asks the Model, picks the View.

```
app/
├── Config/Routes.php
├── Controllers/Products.php
├── Models/ProductModel.php
└── Views/products/index.php
public/index.php        ← the only public entry
```

**Visual:** Flow diagram: Request `/products` → Router → Controller → Model → Database, data returns → Controller → View → HTML response. Each box links to its file in the folder tree.

---

## 23 · CodeIgniter: Smallest Code
```php
// app/Config/Routes.php
$routes->get('products', 'Products::index');

// app/Controllers/Products.php
class Products extends BaseController {
    public function index() {
        $model = new \App\Models\ProductModel();
        return view('products/index', ['products' => $model->findAll()]);
    }
}
```

- One route, one controller method, one view. Query builder escapes values for you.

---

## 24 · CodeIgniter: Pros & Cons
**Pros**
- Small and fast, low RAM usage.
- Very short learning curve, docs are simple.
- Runs happily on cheap shared hosting.
- Built-in CSRF protection, query builder, validation.

**Cons**
- Smaller ecosystem: no official auth starter as complete as Laravel's (there is **CodeIgniter Shield** for auth).
- Fewer packages, fewer jobs than Laravel globally.
- AI often mixes **CI3 and CI4** syntax. Always tell it "CodeIgniter 4".

---

## 25 · CodeIgniter: Hosting
- Shared hosting / cPanel: ✅ (point document root to `public/`).
- VPS + EasyPanel / Coolify: ✅.
- Needs: PHP 8.2+, extensions `intl`, `mbstring`, Composer for install.

---

## 26 · CodeIgniter: Who It's For
- ✅ Small–medium systems: booking, inventory, school/clinic systems, client projects on cheap hosting.
- ✅ Maintaining existing CI3/CI4 projects (very common freelance work).
- ❌ Big SaaS with queues, realtime, many integrations.

**Starter prompt:** *"Use CodeIgniter 4.7 (not CI3). Create a Products CRUD with model, controller, views, validation and CSRF. Use Bootstrap 5 for views."*

---

# 🟥 LARAVEL

## 27 · Laravel: What Is It?
**The full-stack favourite. Everything included, beautiful syntax.**

- The most popular PHP framework today, largest community and package ecosystem.
- Current: **Laravel 13** (released 17 Mac 2026), needs **PHP 8.3+**. Bug fixes until Q3 2027, security until Q1 2028.
- Laravel 14 in development, expected to need PHP 8.4 **(semak)**.

**Visual:** Laravel red logo surrounded by small icons: database, queue, mail, lock, rocket.

---

## 28 · Laravel: How It Works (the toolbox)
| Tool | Job |
|---|---|
| **Routing** | `routes/web.php` maps URL → controller |
| **Eloquent** | Database as PHP objects (`Product::all()`) |
| **Blade** | HTML templates (`{{ $name }}` auto-escaped) |
| **Artisan** | Command line (`php artisan make:model`) |
| **Migrations** | Database tables as code, version-controlled |
| **Queues, Mail, Scheduler** | Background jobs, emails, cron |
| **Starter kits** | Login/register ready (React, Vue, Livewire) |

**Visual:** A toolbox opening, each tool labelled.

---

## 29 · Laravel: Smallest Code
```php
// routes/web.php
Route::get('/products', function () {
    return view('products', ['products' => Product::latest()->get()]);
});
```
```blade
{{-- resources/views/products.blade.php --}}
@foreach ($products as $p)
  <h2>{{ $p->name }}</h2>
@endforeach
```

- `{{ }}` escapes automatically: XSS protection by default.

---

## 30 · Laravel: The Ecosystem
**Laravel is a whole world, not just a framework. The next 3 pages cover the main ones.**

- **Livewire**: interactive pages using only PHP (no React needed).
- **Inertia**: use React/Vue as the frontend, Laravel as backend.
- **Filament**: admin panel builder (community, very popular).
- **Breeze / starter kits**: login & register in minutes.

**Visual:** Laravel at the centre, satellites around it.

---

## 31 · Livewire: Interactive Pages with Only PHP
**Build pages that update without reloading, without writing JavaScript.**

- A Laravel package by Caleb Porzio. Each piece of the page is a **component** = one PHP class + one Blade view.
- When the user clicks or types, Livewire sends a small request to the server, runs your PHP, and updates only that part of the page.
- Uses **Alpine.js** under the hood for small browser-side effects.

```php
class Counter extends Component {
    public int $count = 0;
    public function increment() { $this->count++; }
    public function render() { return view('livewire.counter'); }
}
```
```blade
<button wire:click="increment">+</button> <span>{{ $count }}</span>
```

- ✅ Best for: PHP developers who don't want to learn React. Live search, forms with live validation, dashboards.
- ❌ Not ideal for: very heavy browser-side apps (drag-and-drop editors, offline apps).

**Visual:** Browser button "+" → small request arrow → server runs `increment()` → only the number updates (highlighted), the rest of the page stays still.

**Pro note:** Livewire 3 released 2023, Livewire 4 **(semak tarikh)**. Component state is sent with every request, so keep public properties small and never put secrets in them.

---

## 32 · Inertia: React or Vue, with Laravel Routing
**Use React, Vue or Svelte for the pages, but keep Laravel controllers. No separate API needed.**

- Normally React + Laravel = two projects (frontend + API). Inertia joins them into **one app**.
- The controller returns a page name + data. Inertia renders that React/Vue page in the browser.
- Navigation feels like a single-page app (no full reload).

```php
// Controller
return Inertia::render('Products/Index', [
    'products' => Product::all(),
]);
```
```jsx
// resources/js/Pages/Products/Index.jsx
export default function Index({ products }) {
  return products.map(p => <h2 key={p.id}>{p.name}</h2>);
}
```

**Livewire or Inertia?**

| | Livewire | Inertia |
|---|---|---|
| You write the UI in | PHP + Blade | React / Vue / Svelte |
| Need JavaScript skills | Very little | Yes |
| Best when | You're a PHP person | You (or the AI) already know React |

**Visual:** Laravel controller box on the left, React logo on the right, one arrow labelled "props" between them. No "API" box in the middle (crossed out).

---

## 33 · Filament: Admin Panel in Minutes
**Generate a full admin dashboard (tables, forms, filters, login) from your models.**

- A free, open-source package built on Livewire + Tailwind + Alpine. Community project, not official Laravel.
- One command creates list, create, edit and delete pages for a table:

```bash
php artisan make:filament-resource Product
```

- You describe fields in PHP; Filament draws the UI:

```php
TextInput::make('name')->required(),
TextInput::make('price')->numeric()->prefix('RM'),
```

- Also includes: charts, dashboard widgets, notifications, file upload, user roles (via plugins).
- ✅ Best for: back-office, CMS, internal tools, client admin panels. Saves weeks of work.
- ❌ Not for: your public, customer-facing design (use Blade, Livewire or Inertia for that).

**Visual:** Mock admin screen: sidebar with "Products, Orders, Customers", a data table with search + filter, an "Edit Product" form.

**Pro note:** Filament v4 released 2025 **(semak versi terkini)**. The panel lives at `/admin` by default; restrict it with `canAccessPanel()` on the User model before going live.

---

## 34 · Laravel: Pros & Cons
**Pros**
- Almost everything built in: auth, queues, mail, file storage, testing.
- Best documentation and biggest community in PHP.
- AI is **very strong** at Laravel: consistent conventions = consistent AI code.
- Scales from MVP to serious SaaS.

**Cons**
- Heavier: more files, more RAM than CodeIgniter.
- Steeper learning curve (many concepts at once).
- Shared hosting possible but awkward. A VPS is the comfortable home.
- Major version every year: you need to upgrade regularly.

---

## 35 · Laravel: Hosting
- **Best:** VPS + EasyPanel / Coolify / Dokploy.
- **Possible:** cPanel with SSH + Composer (point root to `public/`).
- Needs: PHP 8.3+, Composer, database (MySQL / PostgreSQL / SQLite), and for queues a worker process.
- Link to kelas **Hosting Tools** for the full comparison.

**Pro note:** Production checklist: `APP_DEBUG=false`, `php artisan config:cache route:cache view:cache`, queue worker under Supervisor, scheduler via cron `* * * * * php artisan schedule:run`.

---

## 36 · Laravel: Who It's For
- ✅ SaaS, membership sites, e-commerce, APIs for mobile apps, anything you plan to grow.
- ✅ Vibe coders who want AI to produce clean, consistent code.
- ❌ A 3-page brochure site (overkill).

**Starter prompt:** *"Use Laravel 13 with the Livewire starter kit. Build a Products CRUD with migration, Eloquent model, form request validation and policy-based authorization. Use Pest for tests."*

---

# ⬜ THE OTHERS

## 37 · Other Popular PHP Frameworks
| Framework | Type | In one line | Note |
|---|---|---|---|
| **Symfony** | Full, enterprise | Reusable components; Laravel itself uses many Symfony parts | 8.x needs PHP 8.4+; 7.4 = LTS |
| **Slim** | Micro | Only routing + middleware, for small APIs | Bring your own DB layer |
| **Yii** | Full | Fast, strong code generator (Gii) | Yii2 still common in legacy |
| **CakePHP** | Full | "Convention over configuration", one of the oldest | Stable, smaller community |
| **Laminas** | Full, enterprise | Successor of Zend Framework | Corporate / legacy |

**Remember:** Beginners don't need these. Know their names so you're not lost when a client says "system kami guna Yii".

---

## 38 · Not Frameworks, but You'll Hear Them
- **WordPress**: a CMS built in PHP. For blogs & company sites, not custom apps.
- **Composer**: PHP's package manager (like npm). Every modern framework needs it.
- **Livewire / Filament**: tools on top of Laravel, not separate frameworks.

---

# ⬛ COMPARE & CHOOSE

## 39 · Side by Side
| | Plain PHP | CodeIgniter 4 | Laravel 13 | Symfony 8 |
|---|---|---|---|---|
| Learning curve | Easiest | Easy | Medium | Hard |
| Built-in features | None | Basic | Very many | Many (modular) |
| Speed / lightness | Fastest | Very light | Heavier | Medium |
| Shared hosting | ✅ | ✅ | ⚠️ awkward | ⚠️ awkward |
| Ecosystem | – | Small | Huge | Large |
| AI code quality | Mixed | Good (say "CI4") | Excellent | Good |
| Min PHP | – | 8.2 | 8.3 | 8.4 |

Pair any of them with **Bootstrap** (quick UI) or **Tailwind** (custom UI).

---

## 40 · Which One Should I Pick?
**Decision path**

1. Just learning, or a 1–5 page site? → **Plain PHP + Bootstrap**
2. Client system on cheap shared hosting, or an existing CI project? → **CodeIgniter 4**
3. Building a product, SaaS, or anything with login + growth? → **Laravel**
4. Joining an enterprise team? → learn what they use (often **Symfony**)

**Visual:** Simple flowchart with 4 exits.

---

## 41 · Vibe Coding Tips for PHP
- **Always say the version:** "Laravel 13", "CodeIgniter 4.7", "PHP 8.5". Without it, AI mixes old syntax.
- **Pick one UI kit** and say it: "Bootstrap 5.3" or "Tailwind".
- Ask for **migrations** (Laravel) so your database is in code, not just in phpMyAdmin.
- Ask AI to explain the **folder structure** first before writing features.
- Never commit `.env` (database passwords) to GitHub.

---

## 42 · Checklist
- [ ] I know PHP is the language, Bootstrap is the look, framework is the structure.
- [ ] I can explain what the Model, View and Controller each do.
- [ ] I know which framework fits my next project.
- [ ] I always tell AI the exact framework version.
- [ ] I know where my PHP app will be hosted.

---

## Soalan terbuka untuk Mykel
1. Kelas ni untuk **beginner total** (perlu bahagian syntax PHP lebih panjang: variable, if, loop, form POST) atau beginner yang dah pernah vibe code?
2. Nak **demo build** (contoh: app Products CRUD yang sama dibina dalam Plain PHP → CI4 → Laravel) sebagai benang merah? Cadangan saya: ya, guna contoh tetap macam `sample.com` dalam kelas Cloudflare.
3. Bahagian 5 (framework lain): kekal satu slide ringkas, atau setiap satu dapat slide sendiri?
4. Masukkan WordPress sebagai perbandingan, atau buang terus?
