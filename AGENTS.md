# AGENTS.md — Technical Architecture & Upgrade Guide for AI Agents

This document is the authoritative technical reference for AI coding agents maintaining, modifying, or upgrading this ReactJS Fire Protection (PCCC) website repository.

---

## 1. Project Overview & Tech Stack

- **Purpose:** Static, zero-backend corporate & equipment catalog website for a Vietnamese fire protection (PCCC) company, driven by editable Excel (`.xlsx`), plain text (`.txt`), and local image files.
- **Repository:** `https://github.com/ndcongtlu/DemoWebPCCC` (Public, GitHub Pages deployed at `https://ndcongtlu.github.io/DemoWebPCCC/`)
- **Core Stack:**
  - **React** `18.3.1` + **React Router** `6.26.2` (`HashRouter`)
  - **Vite** `4.5.3` (`@vitejs/plugin-react` `4.2.1`) with `base: './'`
  - **SheetJS (`xlsx`)** `0.18.5` (runtime client-side `.xlsx` parsing by column headers)
  - **Lucide React** `0.441.0` (icons mapped via `src/components/DynamicIcon.jsx`)
  - **Plain CSS** (`src/styles/index.css`) with CSS custom properties dynamically themed from Excel (`cau-hinh-chung.xlsx`)
  - **No Backend / No Database:** Quote list persists in `localStorage` (`pccc_quote_list_v1`) and exports via Clipboard (Zalo) or `mailto:`.

---

## 2. CRITICAL Environment & Deployment Constraints

Read these before making ANY dependency, script, or CI/CD change:

1. **Local Node Version Constraint (`v16.16.0`):**
   - The local Windows workstation runs Node `16.16.0` / npm `8.11.0`.
   - **DO NOT upgrade** `vite` to `5+` or `6+`, or add dependencies requiring Node `>=18` / `>=20`, unless the user confirms they upgraded Node.
   - Keep Vite 4 syntax for glob imports: `import.meta.glob('../content/**/*.txt', { as: 'raw', eager: true })` (Vite 4 uses `as: 'raw'`; Vite 5+ uses `query: '?raw'`).

2. **GitHub Repository Uses `SHA-256` Object Format:**
   - `ndcongtlu/DemoWebPCCC` was initialized on GitHub with `object-format=sha256`.
   - Local `.git` is SHA-256 (`git init --object-format=sha256`).
   - **CRITICAL CI RULE:** `actions/checkout@v4` FAILS on SHA-256 repos (`couldn't find remote ref <64-char-hash>`). Keep the explicit `git clone` checkout step in `.github/workflows/deploy.yml` unless verified with a newer checkout action that natively supports SHA-256.

3. **Windows PowerShell 5.1 & UTF-8 Encoding Trap:**
   - PowerShell 5.1 `Get-Content` defaults to Windows-1252 (ANSI) and WILL corrupt Vietnamese UTF-8 characters if piped to `Set-Content`.
   - **ALWAYS** use Node.js (`fs.readFileSync(p, 'utf8')` / `fs.writeFileSync(p, text, 'utf8')`) or dedicated file-edit tools when modifying Vietnamese text or `.xlsx` files. Never save UTF-8 with BOM (`\uFEFF`).

4. **GitHub Pages Subpath Compatibility (`base: './'` + `HashRouter`):**
   - Always route internal images through `resolveAsset()` in `src/lib/contentLoader.js` so `/images/foo.jpg` resolves cleanly on both `http://localhost:5173/` and `https://<user>.github.io/<repo>/`.
   - Keep `HashRouter` (in `src/App.jsx`) for GitHub Pages unless moving to a host with SPA rewrite rules (Vercel/Cloudflare Pages/Netlify) or adding a `404.html` redirect handler.

5. **Portable Local Git Toolchain:**
   - Portable `MinGit` and `gh` CLI are installed under `%LOCALAPPDATA%\Programs\MinGit\cmd` and `%LOCALAPPDATA%\Programs\gh\bin` (added to User PATH).

---

## 3. Data Architecture & File Contracts

### 3.1. Runtime Excel Workbooks (`public/data/*.xlsx`)
Loaded in parallel on app boot by `loadAllExcelContent()` (`src/lib/contentLoader.js`) and exposed globally via `useContent()` (`src/context/ContentContext.jsx`).

| Workbook | Sheet(s) | Required Column Headers (Row 1) |
| :--- | :--- | :--- |
| `cau-hinh-chung.xlsx` | `ThongTin` | `ma_cau_hinh`, `gia_tri`, `mo_ta` |
| | `ChiNhanh` | `ten_chi_nhanh`, `dia_chi`, `dien_thoai`, `email` |
| | `Menu` | `nhan_menu`, `duong_dan`, `loai_dropdown` |
| | `LienKetFooter` | `nhom` (`nhanh` \| `chinh_sach`), `nhan`, `duong_dan` |
| `trang-chu.xlsx` | `BannerSlide` | `id`, `nhan_nho`, `tieu_de`, `mo_ta`, `hinh_anh`, `nut_chinh_text`, `nut_chinh_link`, `nut_phu_text`, `nut_phu_link`, `diem_noi_bat` |
| | `CamKet` | `icon`, `tieu_de`, `mo_ta` |
| | `ThongKe` | `gia_tri`, `nhan`, `chi_tiet` |
| | `GioiThieuNgan` | `ma_muc` (`nhan_nho`, `tieu_de`, `tom_tat`, `hinh_anh`, `gach_dau_dong_*`), `gia_tri` |
| | `QuyTrinh` | `buoc`, `tieu_de`, `mo_ta` |
| | `LyDoChon` | `icon`, `tieu_de`, `mo_ta` |
| | `DoiTac` | `ten_hang`, `xuat_xu`, `chuyen_mon` |
| | `KhuVucCTA` | `nhan_nho`, `tieu_de`, `mo_ta` |
| `dich-vu.xlsx` | `DichVu` | `slug`, `tieu_de`, `tieu_de_ngan`, `icon`, `hinh_anh`, `nhan_tag`, `tom_tat`, `diem_noi_bat`, `file_txt` |
| `san-pham.xlsx` | `DanhMuc` | `id`, `ten_danh_muc`, `ten_ngan`, `mo_ta`, `hinh_anh` |
| | `SanPham` | `slug`, `ma_sp`, `ten_sp`, `danh_muc_id`, `thuong_hieu`, `xuat_xu`, `gia`, `nhan_badge`, `noi_bat`, `kiem_dinh_c07`, `hinh_anh`, `mo_ta_ngan`, `file_txt` |
| `du-an.xlsx` | `DuAn` | `slug`, `tieu_de`, `linh_vuc`, `dia_diem`, `nam`, `quy_mo`, `chu_dau_tu`, `pham_vi_cong_viec`, `hinh_anh`, `noi_bat`, `file_txt` |
| `tin-tuc.xlsx` | `TinTuc` | `slug`, `tieu_de`, `chuyen_muc`, `ngay_dang`, `tac_gia`, `thoi_gian_doc`, `hinh_anh`, `tom_tat`, `file_txt` |

**Parsing Conventions in `src/lib/contentLoader.js`:**
- `parseBool(val)`: truthy for `có`, `co`, `true`, `1`, `yes`, `x`, `y` (case-insensitive).
- `parseList(val)`: splits string by `|` and trims empty items.
- `resolveAsset(url)`: keeps `http(s):`, `data:`, `blob:` unchanged; prefixes local paths with `import.meta.env.BASE_URL`.
- Cache busting: `fetchWorkbook()` appends `?v=${Date.now()}` so edits to `.xlsx` in `public/data/` or `dist/data/` show immediately on refresh.

### 3.2. Rich Plain-Text Files (`src/content/**/*.txt`)
Bundled eagerly via Vite `import.meta.glob` and parsed by `parseRichText()` + rendered by `src/components/RichTextRenderer.jsx`:
- `# Heading` → `<h2>`
- `## Subheading` → `<h3>`
- `- Item` / `* Item` → `<ul><li>`
- `> Callout` → `<div class="rich-callout">`
- `[THÔNG SỐ]` or `[SPECS]` followed by `Key: Value` lines → `<table class="specs-table">`
- Plain lines → `<p>`

> **Note for upgrades:** If the user wants `.txt` files editable *after* build (like `.xlsx`) without rebuilding, move `src/content/**/*.txt` to `public/content/**/*.txt` and switch `RichTextRenderer.jsx` from `import.meta.glob` to `fetch(resolveAsset('/content/' + filePath))` with caching.

---

## 4. Source Code Map

```text
.github/workflows/deploy.yml   # GitHub Actions CI/CD to GitHub Pages (SHA-256 safe)
vite.config.js                 # Vite 4 config (base: './')
index.html                     # Entry HTML + Google Fonts (Be Vietnam Pro, Plus Jakarta Sans)
public/
  data/*.xlsx                  # 6 structured Excel workbooks
  images/*                     # AI-generated photorealistic PCCC photos + SVG logo
src/
  main.jsx                     # React root
  App.jsx                      # HashRouter, dynamic CSS theme injection, route table
  styles/index.css             # Complete design system & responsive breakpoints
  lib/contentLoader.js         # Excel + TXT parsers, resolveAsset(), formatDateVN()
  context/
    ContentContext.jsx         # Loads all 6 .xlsx files once into React Context
    QuoteContext.jsx           # Client-side quote list (localStorage + toast + drawer)
  components/
    Header.jsx                 # Topbar, sticky nav, dynamic dropdowns, search bar, quote badge
    Footer.jsx                 # Multi-column footer driven by cau-hinh-chung.xlsx
    DynamicIcon.jsx            # Whitelisted Lucide icon map (add new icons here!)
    ProductCard.jsx            # Product tile + "+ Báo giá" action
    QuoteDrawer.jsx            # Slide-over quote list with Zalo clipboard & mailto export
    FloatingActions.jsx        # Fixed Zalo / Hotline / Back-to-top buttons
    RichTextRenderer.jsx       # Renders parsed .txt blocks and specs tables
  pages/
    HomePage.jsx               # 12-section corporate + catalog homepage
    AboutPage.jsx              # Renders pages/gioi-thieu.txt + pages/cam-ket-chat-luong.txt
    ServicesPage.jsx           # Services grid + 6-step workflow
    ServiceDetailPage.jsx      # Service detail from services/*.txt
    ProductsPage.jsx           # Category filter tabs + keyword search
    ProductDetailPage.jsx      # Product detail, qty selector, specs table, related items
    ProjectsPage.jsx           # Sector filter + project cards
    ProjectDetailPage.jsx      # Project case study from projects/*.txt
    NewsPage.jsx               # Category filter + article cards
    NewsDetailPage.jsx         # Article view from news/*.txt
    ContactPage.jsx            # Contact details, branches, client-side quote form, map iframe
```

---

## 5. Common Upgrade Playbooks for AI Agents

1. **Adding a New Column to an Existing Excel Sheet:**
   - Update the `.xlsx` file in `public/data/` using a Node script with `xlsx` (never hand-corrupt binary XML).
   - Map the new column inside the corresponding `parse*Workbook()` function in `src/lib/contentLoader.js`.
   - Render the new field in the relevant component/page with a graceful fallback if the cell is empty.

2. **Adding a New Page / Section:**
   - Create `src/pages/<NewPage>.jsx` consuming `useContent()`.
   - Register `<Route>` in `src/App.jsx`.
   - Add a row in `Menu` sheet of `public/data/cau-hinh-chung.xlsx` (and optionally `LienKetFooter`).

3. **Adding New Icons Configurable via Excel:**
   - Import the icon from `lucide-react` in `src/components/DynamicIcon.jsx` and add it to `ICON_MAP`.

4. **Connecting Real Form Submission (Optional Future Upgrade):**
   - In `src/pages/ContactPage.jsx` and `src/components/QuoteDrawer.jsx`, integrate Formspree, Web3Forms, EmailJS, or a Google Apps Script Web App URL configured via a new `form_webhook_url` key in `cau-hinh-chung.xlsx` (`ThongTin` sheet). Keep the existing Clipboard/Email fallback when the webhook key is empty.

5. **Optimizing Bundle Size:**
   - `xlsx` adds ~310 KB raw (~110 KB gzip) to the main chunk. If bundle splitting is desired, configure `build.rollupOptions.output.manualChunks` in `vite.config.js` to separate `xlsx` and `react-vendor`, or lazy-load routes via `React.lazy`.

6. **IP, Copyright & White-Label Compliance:**
   - Keep all code 100% original and dependencies permissive (MIT / ISC / Apache-2.0).
   - Never copy text, phone numbers, addresses, logos, or images from third-party websites. Only add third-party equipment brand names if explicitly requested by the client.

---

## 6. Mandatory Pre-Push Verification Checklist

Before committing and pushing changes to `main`, run these checks:

1. **Excel + Asset + TXT Integrity Check:**
   ```powershell
   node -e "const fs=require('fs'),path=require('path'),XLSX=require('xlsx'); for(const f of fs.readdirSync('public/data').filter(x=>x.endsWith('.xlsx'))){ const wb=XLSX.readFile(path.join('public/data',f)); for(const s of wb.SheetNames){ for(const r of XLSX.utils.sheet_to_json(wb.Sheets[s],{defval:''})){ if(r.hinh_anh && !fs.existsSync(path.join('public',r.hinh_anh))) throw new Error('Missing IMG: '+r.hinh_anh); if(r.file_txt && !fs.existsSync(path.join('src','content',r.file_txt))) throw new Error('Missing TXT: '+r.file_txt); } } } console.log('INTEGRITY_OK');"
   ```
2. **UTF-8 Clean Check (Zero BOM / Mojibake):**
   Verify no `\uFEFF` or mojibake sequences exist in `src/` and `index.html`.
3. **Production Build Check:**
   ```powershell
   npm run build
   ```
4. **Push & Verify GitHub Pages Workflow:**
   ```powershell
   git add -A
   git commit -m "<clear message>"
   git push origin main
   gh run watch -R ndcongtlu/DemoWebPCCC --exit-status
   ```
