<div align="center">

# Unified Boutique & Home POS

**A fast, bilingual (`EN` / `KH`), dual-currency (`USD $` + `KHR ៛`) Point of Sale & Inventory System running free on Google Sheets, Google Apps Script, and Google Drive.**

Built for Cambodian retail shops selling **Clothing**, **Shoes**, **Bags & Backpacks**, **Luggage & Travel**, **Accessories & Umbrellas**, and **2,500៛ / Daily Home** items — both at the counter and through **Facebook, TikTok, Telegram, and COD**.

<p>
  <img alt="Version" src="https://img.shields.io/badge/version-1.9.2-B8502B?style=flat-square" />
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-18181B?style=flat-square" />
  <img alt="Stack" src="https://img.shields.io/badge/stack-Google%20Sheets%20%2B%20Apps%20Script-15803D?style=flat-square" />
  <img alt="Languages" src="https://img.shields.io/badge/language-EN%20%7C%20KH%20(%E1%9E%81%E1%9F%92%E1%9E%98%E1%9F%82%E1%9E%9A)-23324A?style=flat-square" />
  <img alt="Currency" src="https://img.shields.io/badge/currency-USD%20%24%20%2B%20KHR%20%E1%9F%9B-B45309?style=flat-square" />
  <img alt="Dependencies" src="https://img.shields.io/badge/npm%20dependencies-0-52525B?style=flat-square" />
</p>

<p>
  <a href="#-ui-preview">Screenshots</a> •
  <a href="#-quick-start-local-offline-demo">Local Demo</a> •
  <a href="#-production-setup-google-sheets--apps-script">Deploy Live</a> •
  <a href="#-daily-usage-guide">Usage Guide</a> •
  <a href="#-api-reference">API</a> •
  <a href="#-changelog">Changelog</a>
</p>

<br />

<img src="docs/screenshots/01-pos-counter.jpg" alt="Unified Boutique & Home POS counter screen with 5-Department bar, product grid, and pinned dual-currency cart" width="100%" />

</div>

---

## Table of Contents

- [Why This Project?](#-why-this-project)
- [Who Is It For?](#-who-is-it-for)
- [UI Preview](#-ui-preview)
- [Key Features](#-key-features)
- [Where to Use & Device Compatibility](#-where-to-use--device-compatibility)
- [Quick Start (Local Offline Demo)](#-quick-start-local-offline-demo)
- [Production Setup (Google Sheets + Apps Script)](#-production-setup-google-sheets--apps-script)
- [Daily Usage Guide](#-daily-usage-guide)
- [Thermal Printing & Barcode Labels](#-thermal-printing--barcode-labels)
- [Keyboard Shortcuts](#-keyboard-shortcuts)
- [Architecture & Project Structure](#-architecture--project-structure)
- [Google Sheets Database Schema](#-google-sheets-database-schema)
- [API Reference](#-api-reference)
- [Settings Overview](#-settings-overview)
- [First-Day Go-Live Smoke Test](#-first-day-go-live-smoke-test)
- [Troubleshooting](#-troubleshooting)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Changelog](#-changelog)
- [License & Author](#-license--author)

---

## ✨ Why This Project?

Small retail shops in Cambodia rarely need bloated enterprise ERPs or expensive monthly POS subscriptions. They need something **fast on tablets and laptops**, **readable in both Khmer (`KH`) and English (`EN`)**, fluent in **mixed Dollar + Riel (`$ + ៛`) cash change**, ready for **KHQR + payment slip proof**, and friendly to **Facebook / TikTok / Telegram COD deliveries**.

- **Zero hosting fees:** Runs entirely on your own Google Sheet, Google Drive, and Google Apps Script Web App.
- **Zero build step & zero npm dependencies:** Pure Vanilla HTML, CSS, and JavaScript — `39` inline SVG icons, offline product placeholders, demo KHQR card, and CODE128-B barcodes work out of the box.
- **You own 100% of your data:** Every product, SKU, invoice, stock movement, and shift close lives in plain-text Google Sheets tabs you can inspect, back up, or export to CSV/Excel anytime.
- **Instant dual-mode architecture:** Test every workflow offline in `index.html` (`localStorage`) using a server-equivalent mock backend, then deploy the exact `1:1` mirrored `appscript/` folder to production.
- **Zero page flash:** Mount-once DOM shells with surgical in-place updates keep tablets and phones responsive at the counter.

---

## 🏪 Who Is It For?

One **unified system** covers all related fashion, travel, accessory, and daily home shops out of the box — **no starter template switcher required** to manage multiple product lines under one roof.

| Department (`EN` / `KH`) | Pre-Filled Categories (`31` Total) | Example Items | Default Option Presets |
| :--- | :--- | :--- | :--- |
| **Clothing** / សម្លៀកបំពាក់ | `Tops`, `Bottoms`, `Dresses`, `Outerwear`, `Sets`, `Sleepwear`, `Underwear` | Shirts, dresses, trousers, blazers, kids' sets | `XS`–`XXL`, `Free`, `Kids S/M/L` |
| **Shoes** / ស្បែកជើង | `Shoes`, `Slippers` | Sneakers, loafers, sandals, heels, slides | EU `35`–`45`, `Free` |
| **Bags & Travel** / កាបូប និង វ៉ាលីស | `Bags`, `Backpacks`, `Crossbody & Totes`, `Luggage & Travel`, `Wallets` | Totes, backpacks, wallets, `20"`/`24"`/`28"` carry-ons | `Free`, `Mini`, `Small`, `Medium`, `Large`, `20"`, `24"`, `28"` |
| **Accessories** / គ្រឿងតុបតែង | `Belts`, `Hats & Caps`, `Hair Clips`, `Jewelry`, `Sunglasses`, `Scarves`, `Umbrellas`, `Keychains` | UV umbrellas, hair clips, hats, caps, sunglasses | `Free`, `Pair`, `Set`, `Piece` + `22` colors |
| **Home / 2,500៛** / ផ្ទះ / ២,៥០០៛ | `2500៛ Picks`*, `Kitchen`, `Bathroom`, `Cleaning`, `Laundry`, `Storage`, `Stationery`, `Daily Tools`, `Gifts` | Claw clips, sponges, storage boxes, pens, gifts | `Piece`, `Pair`, `Set`, `Pack (2/3/5/10)`, `Bottle`, `Roll`, `Box` |

<sub>*Category name `2500៛ Picks` omits the comma intentionally so comma-delimited list parsing and Bulk Text Mode never split it. Custom user-typed categories automatically map to the closest department via keyword matching.</sub>

> **Not Designed For:** Cafés/restaurants (no drink modifiers, table numbers, or kitchen tickets), full supermarkets (no decimal weight pricing like `0.35 kg` or box-to-piece conversion), pharmacies/electronics needing strict batch-expiry FEFO or per-unit IMEI serial scanning, or multi-branch high-volume chains (Google Sheets fits 1 shop / ~1–2 concurrent registers comfortably).

---

## 📸 UI Preview

> *Design previews illustrating the `v1.9.2` editorial layout, dual-currency pricing, and responsive screens. Replace images in `docs/screenshots/` with live captures of your own shop logo and products after deployment.*

| Point of Sale (Counter Split View) | KHQR Checkout & Mobile POS |
| :---: | :---: |
| <img src="docs/screenshots/01-pos-counter.jpg" alt="POS counter with 5-Department bar, product grid, and dual-currency cart" width="100%" /> | <img src="docs/screenshots/02-checkout-khqr-mobile.jpg" alt="Tablet KHQR checkout beside compact mobile POS with 5-slot bottom bar" width="100%" /> |
| **Catalog — 2-Column Add Product & Photo-Card Variations** | **Stock & Inventory + SKU Detail Drawer** |
| <img src="docs/screenshots/03-catalog-add-product.jpg" alt="2-column Add Product modal with visual Variation 1 photo cards and Variation 2 checkmark preset tabs" width="100%" /> | <img src="docs/screenshots/04-stock-detail.jpg" alt="Stock & Inventory page with department badges and open SKU Detail slide-over drawer" width="100%" /> |
| **Orders Board & Detail Drawer** | **Reports & Analytics Overview** |
| <img src="docs/screenshots/05-orders-board.jpg" alt="Orders board filtered by department, channel, payment, and status with Order Details drawer" width="100%" /> | <img src="docs/screenshots/06-reports-overview.jpg" alt="Reports & Analytics overview showing dual-currency KPIs, Top Selling Products, trend bars, and donuts" width="100%" /> |

---

## 🚀 Key Features

### 1. Full Bilingual `EN` / `KH` Parity (`1,040` Keys)
- Instant 1-tap **`ខ្មែរ / EN`** switching from the Login screen, navigation rail, Checkout header, and mobile **More** sheet — **completely independent** from displayed currency.
- Covers **every** page, modal, drawer, chart legend, category (`31`), sales channel, payment method, audit action, adjustment reason, custom field chip, option preset, **thermal Sale / Exchange / Shift Close receipt**, **Barcode Labels**, **Plain-Text Copy Receipt**, and **Restock List**.
- Product names dynamically render in the active language via `StoreModel.getProductDisplayName()` (with the opposite language shown cleanly underneath where helpful).
- *Technical note:* Visible labels use **`KH`**, while the internal HTML `lang="km"` attribute and Google Sheets header `Name_KM` stay ISO 639-1 compliant for proper Khmer `Kantumruy Pro` font shaping and backward database compatibility.

### 2. Independent Dual-Currency Engine (`USD $` + `KHR ៛`)
- Configure **Price Display Mode** (`Both $ + ៛` | `Primary $` | `Secondary ៛`), **Lead (Bigger) Currency** (`USD` | `KHR`), and **Default Input Currency** (`USD` | `KHR`) independently from language.
- 1-tap **`$៛` → `$` → `៛`** cycle button in the navigation rail and Checkout header.
- `$ | ៛` switcher + live `≈` preview on every price input (Catalog **Cost / Base / Promo / Bulk / Override**, POS **Manual Item**, **Line Discount**, **Order Discount**, and **Delivery Fee**), plus **1-tap Riel quick-price chips (`1,500៛–20,000៛`)** for 2,500៛ home shops.
- **4-decimal canonical USD storage** for Riel-entered unit prices prevents multi-unit rounding drift across quantities.
- Configurable rounding (`1`, `10`, `100`, `500`, `1,000 ៛`) and custom USD → KHR exchange rate.

### 3. Fast POS & Smart Checkout
- **2-Row Smart Department Bar:** 7 clean pills (`All`, `Clothing`, `Shoes`, `Bags & Travel`, `Accessories`, `Home / 2,500៛`, `Sale`) with an auto-appearing sub-category strip showing only non-empty sub-categories and counts.
- **USB Barcode Scanner Ready:** Hit `Enter` in search to auto-add matching SKUs with audio scan beep.
- **Photo-Synced Variant Picker:** Swaps hero photo when tapping color/option chips; live stock counts & direct qty stepper input.
- **Manual POS Item (`+ Manual`):** Ring up unlisted items, gift wrap, or alterations without touching catalog stock (owner-toggleable for Cashiers).
- **Held Carts & Cart Undo:** Park multiple orders in `localStorage` and recover accidental line removals with a 5-second **`Undo`** toast.
- **Social-Commerce Channels:** Built-in `Walk-in`, `Facebook`, `TikTok`, `Telegram` (editable) with optional delivery fee, customer address, and COD flag.
- **4-Mode Payment Cards:**
  - **Cash (`$` / `៛` / `$ + ៛ Mixed`):** Smart USD bills + Cambodian KHR banknotes (`5k`, `10k`, `20k`, `50k`, `100k`, `200k`+) and mixed-bill change breakdown.
  - **KHQR / Digital:** Displays your uploaded KHQR card, 1-tap amount copy, and optional camera/gallery payment slip proof (auto-compressed JPEG stored in Google Drive).
  - **Split:** Cash (`$` or `៛`) + KHQR with live balance check.
  - **COD:** Saves as `COD Pending`, prints bold collection box on thermal receipt, and supports 1-click **Mark Paid**.

### 4. Catalog & Visual Photo-Card Variations (`v1.9.2`)
- **2-Column Editorial Product Modal (`.modal-2xl`):** Vertical Cover Photo card, Product Code + **`Auto`** generator (`TOP-001`, `BAG-002`, `H25-001`), Name EN/KH, Category with live Department breadcrumb, 3-column Pricing + live **Margin %**, and collapsible **Brand / Description / Custom Fields**.
- **Simple Item (1 SKU) vs. 2-Tier Variations:**
  - **`Variation 1` Photo Cards (`82×94px`):** Click image to upload/replace; **`+ Photos`** batch-uploads up to **15 pictures at once**; **`+ Add`** drawer includes **photo upload tile, `<input type="color">` picker, `●/○` color-dot toggle, short SKU code (unique fallback for KH names), and presets**; tap any card caption (pencil icon) to live-edit color hex, name, code, order, or photo.
  - **`Variation 2` Smart Preset Tabs:** Always-visible tabs (**`Clothing` | `EU Shoes` | `Bags / Luggage` | `Home / Packs` | `All`**) auto-selected from the product's category with terracotta **`✓` checkmark chips** and **`+ Add Custom`**.
  - **Apply to All & Matrix Table:** Bulk fill Price (`$ | ៛`), Stock, Low Thr., and **`Auto-SKU`** across a `rowspan`-grouped matrix table with inline inputs and **`Fill group`**.
- **Safety Guards:** Duplicate Parent Code guard, cross-product SKU collision guard (client + server), and soft-archiving removed SKUs so historical invoices stay intact.
- **Bulk Promo & CODE128 Barcode Labels:** Department/category filtered **Bulk Promo (`1–90% off`)** with live preview & revert, plus **A4 3-col sheets** and **38×25mm sticker rolls** printing accurate dual/lead-currency prices.

### 5. Stock & Inventory
- Live **KPI Strip** + clickable **Department pills** with SKU counts and low/out warning dots + live amber badge on the left-rail **`Stock`** icon.
- **Table & Pictures Grid views**, 6 sort orders, Department/Category/Status filters, and **SKU Detail Drawer** with zoomable photo, health bar, dual-currency valuation, last 10 moves, and quick **Adjust / +Stock-In / Print Label / Edit Product** buttons.
- **Quick Stock-In:** Batch restocking with Department pills, **`+1 / +5 / +10`**, scoped **`Fill Low Stock`**, live new balance & estimated cost.
- **Adjustments & Audit Log:** Reason codes (including custom typed), live cost impact, and full searchable history (`Sale`, `Stock_In`, `Adjust`, `Initial_Stock`, `Edit_Fix`, `Exchange_In`, `Exchange_Out`, `Void_Restore`).

### 6. Orders, Exchanges & Reports
- **Orders Board:** Date presets (`Today`, `7D`, `30D`, `Custom`, `All`), `Dept`, `Channel`, `Payment`, `Status` filters, live **Summary KPI Strip**, **Telegram Delivery Copy**, **Plain-Text Copy Receipt**, **Slip Lightbox**, **1-Click Exchange / Return** (line-discount-aware net credit + auto `Exchange_Adj` only when diff ≠ `$0`), and Owner **Void** (blocked on already-exchanged invoices).
- **Reports & Analytics:** 60-second client cache (auto-invalidated after any sale, catalog edit, stock move, or order change), **Top Selling Products** (with photos, rank badges, `By Revenue` / `By Units`), **Sales by Department** (clickable bars scoping KPIs, categories, demand & slow stock), **Trend (Bars/Line)**, **Channel & Payment Donuts**, **Peak Hours**, **Slow / Unsold SKUs**, **Customers & Staff**, **Shift Close** (physical USD + KHR drawer count vs expected cash + printable shift slip), **CSV** (formula-injection safe) & **5-sheet Excel (`.xls`)** exports.

### 7. Security & Reliability
- **Strict 2-Role Access (`Cashier` | `Owner`):** Salted SHA-256 PIN hashes, constant-time compare (`safeEqual_`), per-role lockout, 6-hour `CacheService` session tokens, and **per-role PIN-version revocation** (`CPOS_PVER_*` — changing Cashier PIN immediately logs out active Cashier sessions).
- **Server-Side Data Stripping:** Cashier requests **never** receive `Cost_USD`, gross profit, stock management, reports, settings, void capability, or Telegram credentials.
- **Authoritative Server Pricing & Idempotency:** `apiCompleteSale` recomputes totals, validates stock inside `LockService`, aggregates duplicate SKUs, and deduplicates retries via `Client_Request_ID`.
- **Live UX Indicators:** Top 3px **`#syncBar`** during Apps Script requests, **`#offlineBanner`** on dropped Wi-Fi/4G, unsaved-changes guard when leaving Settings, and throttled `localStorage` quota warnings in demo mode.

---

## 📱 Where to Use & Device Compatibility

| Device / Environment | Experience | Notes |
| :--- | :--- | :--- |
| **Desktop / Laptop** *(Chrome, Edge, Safari, Firefox)* | **Best** | Full 68%/32% split POS, keyboard shortcuts (`/` or `Ctrl/Cmd+K`, `Ctrl/Cmd+S`), USB barcode scanners, hover chart tooltips, and direct USB thermal printing. |
| **iPad / Android Tablet** *(Landscape & Portrait)* | **Excellent** | Native single-pane scrolling (`≤ 1023px`), `44px+` touch targets, `inputmode` numeric keypads, iOS `16px` input anti-zoom, swipeable tabs, and `touch-action: manipulation`. |
| **iPhone / Android Phone** *(`320–420px`)* | **Fully Responsive** | Clean 5-slot Owner bottom bar (`POS`, `Orders`, `Catalog`, `Stock`, **`More`** bottom sheet) with zero clipping, notch safe-area insets, `92dvh` modals, and mobile-offset Save Bar / Toasts. |
| **Google Apps Script Live Web App** | **Production Ready** | Runs inside Google's `HtmlService` sandbox. **Camera proof** automatically opens `<input type="file" capture="environment">` directly (no `getUserMedia()` iframe error toast). |

---

## 💻 Quick Start (Local Offline Demo)

Test every feature locally in under a minute — no server, Google account, or install needed:

1. Extract this archive (or clone the repo).
2. Double-click **`ClothingPOS-v1/index.html`** in Chrome, Edge, or Safari.
3. Sign in with a demo PIN:
   - **Cashier:** `1111` *(POS + Orders only)*
   - **Owner:** `9999` *(all 6 modules)*
4. Explore the **12 pre-loaded products / 44 SKUs** spanning Clothing, Shoes, Backpacks, Luggage (`20"` / `24"`), Umbrellas (`10,000៛`), and `2,500៛` Hair Claw Clips.
5. Changes save locally in `localStorage` (`cpos_mock_db_v1`). To reset demo data, click **Settings → Start Fresh** or clear `cpos_mock_db_v1` in Browser DevTools → Application → Local Storage.

---

## ☁️ Production Setup (Google Sheets + Apps Script)

### Option A — Copy/Paste in Apps Script Editor (Recommended)

1. Create a blank **Google Sheet** (e.g., `MyShop POS Database`).
2. Set **File → Settings → Time zone** to **`(GMT+07:00) Phnom Penh` (`Asia/Phnom_Penh`)**.
3. Open **Extensions → Apps Script**.
4. Click **Project Settings** (gear icon) and check **"Show `appsscript.json` manifest file in editor"**.
5. Copy **only** the contents of `ClothingPOS-v1/appscript/`:
   - Replace **`appsscript.json`** and **`Code.gs`**.
   - Create all **20 HTML files** (**without** typing `.html` in the file name):
     `index`, `css_base`, `css_layout`, `css_components`, `css_modules`, `js_defaults`, `js_store_model`, `js_format_service`, `js_receipt_service`, `js_export_service`, `js_sync_service`, `js_translations`, `js_auth_ctrl`, `js_pos_ctrl`, `js_catalog_ctrl`, `js_stock_ctrl`, `js_order_ctrl`, `js_report_ctrl`, `js_admin_ctrl`, `js_app`.
6. Press **`Ctrl+S`** (or `Cmd+S`) to save.
7. Select **`setupSystem`** from the top function dropdown and click **Run** once (authorize Sheets & Drive permissions). This safely creates/verifies:
   - All **9 Sheets tabs** with Row 1 headers and Plain Text (`@`) formatting on IDs, barcodes, and phone numbers.
   - Drive folder **`ClothingPOS_Data/`** with **`Product_Images`**, **`Payment_Slips`**, and **`Shop_Assets`**.
   - Initial salted SHA-256 PINs (`Cashier: 1111`, `Owner: 9999`) and session revocation keys (`CPOS_PVER_*`).
8. Select **`verifyDeployment`** and click **Run** — confirm every check logs `[PASS]` (`failed: 0`).
9. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` *(access is guarded by the PIN login pad)*
10. Open the deployed Web App URL, sign in as **Owner (`9999`)**, go to **Settings**, and **immediately change both PINs**.

### Option B — Deploy with `clasp` CLI

```bash
npm install -g @google/clasp
clasp login
clasp create --type sheets --title "Unified Retail POS" --rootDir ./ClothingPOS-v1/appscript
clasp push --force
clasp open
```

Run **`setupSystem`** and **`verifyDeployment`** inside the Apps Script editor, then deploy the Web App as above.

### Upgrading an Existing Live Deployment

You **never** need to delete existing Sheet rows or Drive folders:
1. Replace updated files inside Apps Script from `ClothingPOS-v1/appscript/`.
2. Run **`setupSystem()`** once (appends only missing default keys/roles/folders without overwriting your data).
3. Run **`verifyDeployment()`** to confirm `[PASS]`.
4. Go to **Deploy → Manage deployments → Edit → Version: New version → Deploy**.

### Optional: Telegram Daily Evening Summary

1. Create a bot with `@BotFather` on Telegram and message `/start` to your bot (or add it to your owner group).
2. In **Settings → Security & Telegram**, enter your **Bot Token** (stored securely in `ScriptProperties`) and **Owner Chat ID**, click **Save Settings**, and test via **Send Test Alert**.
3. In Apps Script → **Triggers → Add Trigger**: choose **`triggerEveningSummary`**, **Time-driven**, **Day timer**, e.g., `9pm to 10pm` (`Asia/Phnom_Penh`).

---

## 📖 Daily Usage Guide

<details>
<summary><b>1. Adding Products, Custom Colors & Multi-Photo Variations (Owner)</b></summary>

1. Open **Catalog → Add Product** (or tap the **Copy** icon on an existing row to duplicate).
2. Upload a **Cover Photo**, click **`Auto`** to generate the next Product Code, fill **Name (EN)**, **Name (KH)**, and pick/type a **Category**.
3. Enter **Cost**, **Base Price**, and optional **Promo Price** in **`$`** or **`៛`** (use the `1,500៛–20,000៛` chips when in Riel mode).
4. Leave **Enable Variations** **OFF** for single flat-price items (e.g., 1 SKU umbrella/clip), or toggle **ON** for multi-variant items:
   - Upload multiple color photos at once via **`+ Photos`**, or click **`+ Add`** to enter a custom color name, hex swatch dot, SKU code, and photo.
   - Tap any card's caption (pencil icon) to edit its custom color/name/code/photo live.
   - Pick **Variation 2** chips across **`Clothing` | `EU Shoes` | `Bags / Luggage` | `Home / Packs` | `All`** (or **`+ Add Custom`**).
   - Use **`Apply to All:`** to fill Price, Stock, Low Thr., and **`Auto-SKU`** in one click.
5. Click **Save Product** — opening stock automatically records as `Initial_Stock` in **Stock → Audit Log**.
</details>

<details>
<summary><b>2. Ringing Up Sales at the Counter (Cashier & Owner)</b></summary>

1. Tap a **Department pill** (or scan a barcode / type to search) and tap any product card.
2. Simple 1-SKU items add straight to Cart; multi-variant items open the photo-synced Variant Picker.
3. Choose the **Channel** (`Walk-in`, `Facebook`, `TikTok`, `Telegram`), apply optional per-item or order discounts, and add delivery info/fee if shipping.
4. Click **Charge**:
   - **Cash:** Pick `$`, `៛`, or `$ + ៛ Mixed`, tap quick bill amounts, and read exact mixed-bill change.
   - **KHQR / Split:** Show QR, optionally tap **Take Photo** to attach payment slip proof.
   - **COD:** Saves as `COD Pending` with bold collect-on-delivery receipt box.
5. Print thermal receipt, tap **Copy Receipt** (to paste into Telegram/Messenger/RawBT), or copy **Telegram Copy** for delivery riders.
</details>

<details>
<summary><b>3. Receiving Stock, Adjustments & Exchanges</b></summary>

- **Restock:** Open **Stock → Quick Stock-In**, optionally filter by Department, tap **`+1 / +5 / +10`** or **`Fill Low Stock`**, add a supplier note, and click **Receive Stock**.
- **Damage / Missing Count:** Open **Stock → Adjustments**, search SKU/category/department, pick `−5 / −1 / +1 / +5` and a reason code, verify live **New Balance & Cost Impact**, and confirm.
- **Size / Item Exchange:** Open **Orders → View** on a paid order, click **Exchange / Return**, select the returned item & replacement SKU, confirm price difference (collect/refund/even swap), and print the Exchange receipt.
</details>

<details>
<summary><b>4. End-of-Day Shift Close & Reports (Owner)</b></summary>

1. Open **Reports → Shift Close**.
2. Enter **Opening Float**, count physical **USD** and **KHR** bills in the drawer, review live **Variance**, and click **Close Shift**.
3. Print the dual-currency **Shift Close Report** slip or export **CSV** / **5-sheet Excel (`.xls`)** for monthly bookkeeping.
</details>

---

## 🖨️ Thermal Printing & Barcode Labels

- **Windows / Mac PC + USB 58mm / 80mm Printer:** Select your thermal printer in the browser Print dialog, set **Margins** to `None` / `Minimum`, disable **Headers & Footers**, and save as default. Set paper width (`58mm` or `80mm`) under **Settings → Receipts & QR**.
- **iPad / iPhone + Wi-Fi AirPrint Printer:** Prints directly from Safari via `window.print()`.
- **Android Phone/Tablet + Cheap Bluetooth Thermal Printer:** Use **Copy Receipt** (`Orders` or Checkout Success) to paste clean formatted receipt text into **RawBT** or any Bluetooth ESC/POS bridge app. *(iOS Safari does not support Web Bluetooth directly.)*
- **Barcode Labels (`CODE128`):** Open **Catalog → Barcode Labels**, filter by Department/Category, pick **`A4 Sheet (3-col)`** or **`Sticker Roll (38×25mm)`**, adjust copy counts, and print with dual/lead-currency prices.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Where | Action |
| :--- | :--- | :--- |
| `/` or `Ctrl / Cmd + K` | **POS** | Focus and select the barcode / search input |
| `Enter` | **POS Search** | Auto-add exact barcode/SKU match to cart |
| `Esc` | **Anywhere** | Close top-most modal, drawer, or More sheet (or clear search) |
| `Ctrl / Cmd + S` | **Settings** | Save all Settings changes |
| `0–9`, `Backspace`, `Enter` | **PIN Lock Screen** | Type and submit 4-digit PIN |

---

## 🧱 Architecture & Project Structure

Exact **1:1 mirror** between standalone local files and Google Apps Script HTML templates (`<style>` / `<script>` wrapped):

```text
ClothingPOS-v1/
├── index.html                        # Standalone offline entry (localStorage MockBackend)
├── README.md                         # Project documentation
├── LICENSE                           # MIT License (Copyright © 2026 Chorn Chhery)
├── docs/
│   └── screenshots/                  # 6 UI preview JPEGs for GitHub README
│       ├── 01-pos-counter.jpg
│       ├── 02-checkout-khqr-mobile.jpg
│       ├── 03-catalog-add-product.jpg
│       ├── 04-stock-detail.jpg
│       ├── 05-orders-board.jpg
│       └── 06-reports-overview.jpg
├── assets/css/                       # Modular stylesheet (Editorial Minimalist tokens)
│   ├── base.css                      # Tokens, typography (Inter + Kantumruy Pro), scrollbars
│   ├── layout.css                    # Rail, responsive grid, mobile bottom bar, single-scroller ≤1023px
│   ├── components.css                # Buttons, 16px touch inputs, pills, tables, 92dvh modals, toasts
│   └── modules.css                   # POS, 2-col Catalog Variations, Stock, Reports, More sheet, Print
├── src/
│   ├── app.js                        # SPA router, offline banner, sync bar, mobile More sheet, toasts
│   ├── config/defaults.js            # APP_META, PRODUCT_DEPARTMENTS, unified presets, 39 SVG icons
│   ├── models/StoreModel.js          # State store, dept engine, dual-currency & KH/EN lookup helpers
│   ├── services/
│   │   ├── FormatService.js          # Dual-currency precision math, KH phones, dates, escaping
│   │   ├── ReceiptService.js         # Sale/Exchange/Shift Close thermal receipts & CODE128 labels
│   │   ├── ExportService.js          # CSV, 5-sheet Excel (.xls), Telegram & plain-text receipts
│   │   └── SyncService.js            # Apps Script bridge + server-equivalent MockBackend
│   ├── i18n/translations.js          # 1,040 paired EN / KH keys + t() formatter
│   └── controllers/
│       ├── AuthController.js         # 2-role PIN lock screen & per-role lockout
│       ├── PosController.js          # POS grid, Variant Picker, Cart Undo, 4-mode Checkout, Camera
│       ├── CatalogController.js      # 2-col editor, visual photo cards, +Photos batch, Promo, Labels
│       ├── StockController.js        # Variants table/cards, Detail Drawer, Stock-In, Adjust, Log
│       ├── OrderController.js        # Orders board, KPI strip, COD paid, Exchange, Void
│       ├── ReportController.js       # Overview, Dept analytics, Top Products, People, Shift Close
│       └── AdminController.js        # 5-tab toggle Settings, chip builders, Receipt preview, Backup
└── appscript/                        # 1:1 deployable Google Apps Script mirror (22 files)
    ├── appsscript.json               # V8 manifest (Asia/Phnom_Penh, ANYONE_ANONYMOUS)
    ├── Code.gs                       # Backend (9 Sheets tabs, Drive uploads, SHA-256 auth, 21 APIs)
    ├── index.html                    # HtmlService template + server-injected branding
    ├── css_*.html                    # 4 mirrored stylesheet includes
    └── js_*.html                     # 15 mirrored script includes
```

---

## 🗄️ Google Sheets Database Schema

Created and formatted automatically by `setupSystem()`. Bold columns use **Plain Text (`@`)** formatting so leading zeros on barcodes, IDs, and Cambodian phone numbers are never stripped:

| Tab Name | Columns | Plain Text (`@`) Cols |
| :--- | :--- | :--- |
| **`Settings`** | `Key`, `Value`, `Updated_At`, `Updated_By` | `Key`, `Value` |
| **`Users`** | `Role`, `Display_Name`, `PIN_Hash`, `PIN_Salt`, `Is_Active`, `Updated_At` | `Role`, `Display_Name`, `PIN_Hash`, `PIN_Salt` |
| **`Products`** | `Parent_ID`, `Name_EN`, `Name_KM`, `Category`, `Brand`, `Cost_USD`, `Base_Price_USD`, `Promo_Price_USD`, `Image_Drive_ID`, `Image_URL`, `Description`, `Status`, `Custom_Attributes`, `Created_At`, `Updated_At` | `Parent_ID`, `Name_EN`, `Name_KM`, `Image_Drive_ID`, `Image_URL`, `Custom_Attributes` |
| **`Variants`** | `SKU_Barcode`, `Parent_ID`, `Color_Name`, `Color_Hex`, `Size`, `Price_Override_USD`, `Stock_Qty`, `Low_Stock_Threshold`, `Status`, `Updated_At` | `SKU_Barcode`, `Parent_ID`, `Color_Hex`, `Size` |
| **`Sales`** | `Invoice_ID`, `Client_Request_ID`, `Record_Type`, `Parent_Invoice_ID`, `Timestamp`, `Actor_Role`, `Channel`, `Customer_Name`, `Customer_Phone`, `Customer_Address`, `Subtotal_USD`, `Discount_Type`, `Discount_Value`, `Discount_USD`, `Delivery_Fee_USD`, `Total_USD`, `Exchange_Rate_KHR`, `Total_KHR`, `Payment_Method`, `Cash_Paid_USD`, `KHQR_Paid_USD`, `Change_USD`, `Payment_Slip_Drive_ID`, `Status`, `Notes` | `Invoice_ID`, `Client_Request_ID`, `Parent_Invoice_ID`, `Customer_Phone`, `Payment_Slip_Drive_ID` |
| **`Sale_Items`** | `Line_ID`, `Invoice_ID`, `Parent_Invoice_ID`, `SKU_Barcode`, `Product_Name_Snap`, `Color_Size_Snap`, `Qty`, `Unit_Cost_USD_Snap`, `Unit_Price_USD`, `Line_Discount_USD`, `Line_Total_USD`, `Line_Type`, `Exchanged_Qty` | `Line_ID`, `Invoice_ID`, `Parent_Invoice_ID`, `SKU_Barcode` |
| **`Stock_Log`** | `Log_ID`, `Timestamp`, `SKU_Barcode`, `Action_Type`, `Qty_Delta`, `Balance_After`, `Reason_Code`, `Ref_ID`, `Note`, `Actor_Role` | `Log_ID`, `SKU_Barcode`, `Ref_ID` |
| **`Shift_Closes`** | `Shift_ID`, `Closed_At`, `Date_Key`, `Opening_Float_USD`, `Cash_Sales_USD`, `KHQR_Sales_USD`, `COD_Pending_USD`, `Expected_Cash_USD`, `Counted_USD`, `Counted_KHR`, `Counted_Total_USD`, `Variance_USD`, `Closed_By`, `Notes` | `Shift_ID`, `Date_Key` |
| **`Daily_Summary`** | `Date_Key`, `Orders_Count`, `Units_Sold`, `Gross_Sales_USD`, `Gross_Profit_USD`, `Cash_USD`, `KHQR_USD`, `Updated_At` | `Date_Key` |

**Google Drive Folders** (auto-created by `setupSystem()`):
`ClothingPOS_Data/` → `Product_Images/` · `Payment_Slips/` · `Shop_Assets/`

---

## 🔌 API Reference

All **`21` server endpoints** inside `appscript/Code.gs` validate session tokens server-side (and enforce Owner-only checks where marked):

| Group | Function | Role | Purpose |
| :--- | :--- | :--- | :--- |
| **Auth** | `apiVerifyPin` | Public | Verifies salted SHA-256 PIN under lock & issues 6h session token |
| | `apiLogout` | Any | Invalidates current session token |
| | `apiUpdateRolePin` | Owner | Updates PIN & rotates `CPOS_PVER_*` to revoke old sessions |
| **Bootstrap** | `apiGetBootstrap` | Any | Loads catalog, variants, settings & role-filtered history |
| **Catalog** | `apiSaveProductWithVariants` | Owner | Upserts product + SKUs, guards cross-product SKU collisions, soft-archives removed SKUs |
| | `apiBulkUpdatePromo` | Owner | Applies or clears `% off` promo across a category or entire catalog |
| | `apiArchiveProduct` | Owner | Archives or restores a product |
| **POS / Orders** | `apiCompleteSale` | Any | Authoritative pricing, idempotent sale write, stock deduction & low-stock check |
| | `apiGetOrders` | Any | Fetches orders (cost stripped for Cashier) |
| | `apiProcessExchange` | Configurable | Swaps returned/replacement SKUs, logs net credit & `Exchange_Adj` |
| | `apiUpdateOrderStatus` | Any / Owner | Marks `COD Pending` paid, `Completed`, or `Void` (Owner only; restores stock) |
| **Stock** | `apiStockIn` | Owner | Batch stock receiving logged as `Stock_In` |
| | `apiAdjustStock` | Owner | Single-SKU delta adjustment with reason & non-negative guard |
| | `apiGetStockLog` | Owner | Returns movement audit trail |
| | `apiSendRestockAlert` | Owner | Sends formatted low-stock list to Telegram |
| **Reports** | `apiGetReports` | Owner | Full date-range order read (includes `Void` for audit metrics) |
| | `apiGetShiftExpected` | Owner | Computes expected cash, KHQR & COD totals for a date |
| | `apiSubmitShiftClose` | Owner | Saves physical USD + KHR count & variance |
| **Settings** | `apiUpdateSettings` | Owner | Saves validated settings & optional Telegram Bot Token |
| | `apiUploadImage` | Any | Uploads compressed base64 JPEG to Drive (`product`, `slip`, `asset`) |
| | `apiSendTelegramTest` | Owner | Sends test message to configured Telegram Bot + Chat ID |

**Utility / Trigger Functions in `Code.gs`:** `doGet`, `include`, `setupSystem`, `verifyDeployment`, `triggerEveningSummary` *(plus local-demo-only `apiClearDemoData` in `SyncService.js`)*.

---

## ⚙️ Settings Overview (`59` Stored Keys)

Managed cleanly across 5 tabs inside **Settings** (`AdminController.js`):

- **General & Shop:** Shop Name, optional Browser Tab Title, Phone, Address, Default Language (`KH` / `EN`), Logo upload, Card Shape (`3:4` / `1:1` / `4:3`), Exchange button label.
- **Categories & Options:** Visual chip/tag builders (plus **Bulk Text Mode**) for **Categories (`31`)**, **Sales Channels (`4`)**, **Payment Methods (`4`)**, **Adjustment Reasons (`8`)**, **Option 2 Presets (`38`)**, **Custom Field Chips (`10`)**, and **Option 1 Color-Dot Row Builder (`22`)**.
- **POS Toggles & Currency:** Discounts, Delivery/COD, Require Phone for Delivery, Require Slip for QR, Hold Carts, Manual POS Item, Cashier Exchange, Auto-Print, Sound Beep, Primary/Secondary Currency codes & symbols, Exchange Rate, Rounding, Display Mode (`Both` / `$` / `៛`), Lead Currency, Default Entry Currency, Tax %.
- **Receipts & QR:** Paper Width (`80mm` / `58mm`), Footer Note, Exchange Policy, Receipt Logo/Barcode/Custom Fields/Cashier/Address toggles, KHQR upload, live Mini Receipt Preview.
- **Security & Telegram:** Cashier & Owner PIN rotation, Low-Stock Threshold, Max Cashier Discount %, Idle Lock timeout, Telegram Bot Token / Chat ID / Low-Stock / Void / Shift / Evening Summary hour, JSON backup download.

---

## ✅ First-Day Go-Live Smoke Test

- [ ] `verifyDeployment()` logs `failed: 0` in Apps Script Execution Log.
- [ ] Default PINs (`1111` / `9999`) replaced with your real shop PINs.
- [ ] Changing Cashier PIN immediately signs out any active Cashier tab (`SESSION_EXPIRED`).
- [ ] Cashier role sees **only** `POS` and `Orders` (no costs, profits, stock, reports, settings, void, or Telegram token).
- [ ] Shop Name, Phone, Address, Logo, real **KHQR image**, USD→KHR rate, and paper width saved & test-printed.
- [ ] Add 1 product with **`+ Photos`** / custom color + Variation 2 preset chips; confirm images load from Drive and `Initial_Stock` logs in `Stock_Log`.
- [ ] Complete a mixed **USD + KHR cash sale** and check dual-currency thermal receipt.
- [ ] Complete a **Facebook/TikTok COD sale**, attach a test slip, and verify **Telegram Copy** & **Copy Receipt**.
- [ ] Test **1-click Exchange / Return**, **COD → Paid**, **Shift Close**, and **CSV / 5-sheet Excel export**.

---

## 🛟 Troubleshooting

<details>
<summary><b><code>Missing sheet "..."</code> error</b></summary>
Run <code>setupSystem()</code> once in the Apps Script editor and accept the Sheets & Drive permission prompts.
</details>

<details>
<summary><b><code>Session expired — please sign in again.</code></b></summary>
Either the 6-hour <code>CacheService</code> session expired or the role's PIN was rotated. Sign back in; any held carts in browser <code>localStorage</code> remain safe.
</details>

<details>
<summary><b>Uploaded photos fail to load on Google Workspace</b></summary>
Strict Google Workspace admin policies may restrict <code>ANYONE_WITH_LINK</code> Drive sharing. Either enable external sharing on <code>ClothingPOS_Data/</code> or deploy under a standard Gmail account.
</details>

<details>
<summary><b>Camera button opens photo picker instead of live viewfinder on Apps Script</b></summary>
Expected behavior — Google Apps Script sandboxes <code>HtmlService</code> inside a cross-origin iframe that blocks <code>getUserMedia()</code>. The app opens your phone's native rear camera (<code>capture="environment"</code>) directly with no error toast.
</details>

<details>
<summary><b>Wrong date on Reports near midnight</b></summary>
Check <strong>File → Settings → Time zone</strong> on the bound Google Sheet and set it to <code>Asia/Phnom_Penh</code> (matching <code>appsscript.json</code>).
</details>

<details>
<summary><b>Telegram test alert rejected</b></summary>
Open your bot in Telegram and send <code>/start</code> first. Verify the Bot Token and numeric Chat ID (group IDs start with <code>-100...</code>) in Settings.
</details>

**Backups:** Make a periodic copy of your Google Sheet via **File → Make a copy** (monthly recommended) and download JSON backups from **Settings → Security & Telegram**.

---

## 🗺️ Roadmap

- [ ] Customer directory & loyalty/store-credit tabs
- [ ] Supplier Purchase Order (PO) receiving history
- [ ] Optional external HTTPS companion page for live embedded webcam barcode scanning
- [ ] Pre-packed bundle / combo SKU auto-deduction

---

## 🤝 Contributing

Contributions, bug reports, and Khmer translation improvements are welcome!

1. Fork the repository and create a feature branch (`git checkout -b feature/your-improvement`).
2. **Always keep `assets/` + `src/` and `appscript/` in exact 1:1 mirror sync** (`css_*.html` wrapped in `<style>…</style>`, `js_*.html` wrapped in `<script>…</script>`).
3. Update **both** `en` and `km` blocks in `src/i18n/translations.js` for any new UI text (using **`KH`** in visible labels).
4. Test offline via `index.html` and verify no console errors in both `KH` and `EN`, then open a Pull Request.

---

## 📜 Changelog

<details>
<summary><b>View full release history (<code>v1.0.0</code> → <code>v1.9.2</code>)</b></summary>

<br />

### v1.9.2 — Complete `KH` (ខ្មែរ) & `EN` Bilingual Parity Across Every Page, Receipt & Label
- **Expanded Dictionary (`src/i18n/translations.js`):** Added **198 paired `EN` / `KH` keys** (total **`1,040`** keys each), covering all **26 previously missing unified categories** (`Sets`, `Sleepwear`, `Underwear`, `Slippers`, `Bags`, `Backpacks`, `Crossbody & Totes`, `Luggage & Travel`, `Wallets`, `Belts`, `Hats & Caps`, `Hair Clips`, `Jewelry`, `Sunglasses`, `Scarves`, `Umbrellas`, `Keychains`, `2500៛ Picks`, `Kitchen`, `Bathroom`, `Cleaning`, `Laundry`, `Storage`, `Stationery`, `Daily Tools`, `Gifts` + `General`, `Other`, `Manual / Custom`), sales channels (`ch.*`), payment methods (`pay.*`), stock audit actions (`act.*`), adjustment/system reasons (`rsn.*`), custom attribute chips (`attr.*`), default `Option 1/2` labels (`optLbl.*`), exchange labels & default policy (`exLbl.*`), 40 common color/size/pack presets (`optVal.*`), full thermal/plain-text receipt labels (`rec.*`), and remaining micro-UI tooltips / `aria-label`s.
- **Centralized Safe Bilingual Helpers (`src/models/StoreModel.js`):** Added `getCatLabel`, `getChannelLabel`, `getPaymentLabel`, `getActionLabel`, `getReasonLabel`, `getAttrLabel`, `getOptValueLabel`, `getOptionLabelDisplay`, `getOption1DisplayLabel`, `getOption2DisplayLabel`, `getExchangeDisplayLabel`, `getExchangePolicyDisplay`, and `formatOptionPairDisplay`. Any custom user-typed names stay intact as entered; cached branding `defaultLang` now syncs active language on fresh visits before `LANG_KEY` overrides.
- **Every Page & Print Output Switches Together (`Auth`, `POS`, `Catalog`, `Stock`, `Orders`, `Reports`, `Settings`, `ReceiptService`, `ExportService`):**
  - Replaced literal `p.nameEn` displays with `StoreModel.getProductDisplayName(p)` across **Catalog**, **Bulk Promo**, **Barcode Labels**, **Stock** (table/cards/detail/stock-in/adjust/audit log/lightboxes), **Orders** (detail & exchange drawer), **Reports** (top cards/table/detail/dead stock/print summary), **Receipts**, and **Restock List**.
  - Translated all categories, channels, payment methods, donut chart legends, stock actions/reasons, custom fields, option labels/presets, **Sale / Exchange / Shift Close thermal receipts**, **Mini Receipt Preview**, **Plain-Text Copy Receipt**, and **Restock List**.

### v1.9.1 — Custom Color Picker in `+ Add`, Multi-Photo Upload & Live Color Swatch Editing
- **Full Custom Color Controls Inside `Variation 1 → + Add` (`CatalogController.js`, `modules.css`):** Restored the **`<input type="color">` picker**, **`●/○` color-dot toggle**, **short SKU code input**, AND added a **photo upload tile** directly inside the `+ Add` drawer so you can create any custom color (with its own swatch hex, code, and photo) in one step. Auto-generates unique fallback SKU codes (`OPT`, `OPT1`, `OPT2`…) for Khmer / non-ASCII option names.
- **Bulk Multi-Photo Upload (`+ Photos` / `+ រូបច្រើន`):** Added a `<input type="file" multiple>` button beside the Variation 1 option counter — select up to 15 photos at once from desktop or phone gallery to automatically compress and create one visual photo card per image (auto-naming from filenames or `Option N` for generic camera filenames).
- **Clear Edit Cues & Live Swatch Preview on Every Card:** Added a subtle edit pencil icon (`uiIcon('edit')`) on every card caption, a replace-camera overlay badge on photos (hover on desktop, subtle always-on on touchscreens), and live swatch-dot + hex readout updates (`#RRGGBB`) when dragging the color picker in the inline inspector.

### v1.9.0 — Redesigned 2-Column Add Product Modal & Visual Photo-Card Variations Builder
- **2-Column Editorial Product Editor (`CatalogController.js`, `components.css`, `modules.css`):** Upgraded to `.modal-2xl` (`max-width: min(1180px, 96vw)`, single column below `980px`) with header + footer **Cancel / Save Product** buttons, keeping left column clean (**Cover Photo** vertical preview + `Replace / Change` & `× Remove`, **Product Code + Auto**, **Name EN**, **Name KH**, **Category + live Department breadcrumb**, **Pricing** 3-col `$ | ៛` with hints, `Margin %`, & `Quick ៛:` chips, and collapsible **Brand, Description & Custom Fields** `<details>`).
- **Visual `Variation 1` Photo Cards:** Replaced stacked option rows with sleek vertical photo cards (`82×94px`, click image to upload/replace, top-right `×` remove badge, color swatch dot + label caption below, plus dashed **`+ Add`** card). Tapping an option's caption opens a clean inline inspector strip (Color hex toggle/picker, Name, SKU Code, Move `‹ ›`, Remove Photo, Done).
- **Always-Visible `Variation 2` Smart Preset Groups & Checkmark Chips:** Shows **`Clothing | EU Shoes | Bags / Luggage | Home / Packs | All`** tabs directly inside Variation 2 with warm terracotta **`✓` checkmark pills** for selected options, custom options preserved visibly, and **`+ Add Custom`** inline input.
- **Compact `Apply to All:` Bar & Clean Matrix Table:** Inline **`$ | ៛`**, Price, Stock, Low Thr., **`Auto-SKU`**, **`Apply`** bar above the `rowspan`-grouped matrix table featuring borderless-until-hover/focus inputs and live `Base Price` placeholder updates.

### v1.8.1 — All-Device Smooth Scrolling Fix (Desktop, Tablet & Phone)
- **Removed `.table-wrap` & `.page-body` Vertical Scroll Trapping (`assets/css/modules.css`, `components.css`):** Removed `overscroll-behavior: contain` from `.table-wrap` (where CSS `overflow-x: auto` computes `overflow-y: auto` and blocks vertical wheel/touch chaining up to the page) and from `.page-body` / `.pos-catalog-scroll`. Tables now use `overscroll-behavior-x: contain; overscroll-behavior-y: auto; touch-action: pan-x pan-y;` so horizontal swipes never trigger accidental back-navigation while vertical swiping chains freely.
- **Full-Screen Single Scroller on Phones & Tablets (`assets/css/layout.css`):** Under `@media (max-width: 1023px)`, `.view-pane.is-active:not(#viewPos)` and `.pos-catalog-col` scroll as a single native pane instead of pinning tall multi-row headers/toolbars above a cramped inner box. Updated `ReportController.js` & `AdminController.js` scroll preservation to track both desktop `#repBody`/`#admBody` and mobile `#viewReports`/`#viewAdmin`.
- **Added Missing `min-height: 0` Across Flex/Grid Ancestors (`layout.css`, `components.css`, `modules.css`):** Ensures `.main-content`, `.view-pane`, `.page-body`, `.pos-split`, `.pos-catalog-col`, `.pos-cart-col`, `.pos-catalog-scroll`, `.cart-items`, `.drawer-panel`, and `.modal-body` shrink and scroll reliably on Safari, iOS, Firefox, and Android WebView.
- **Removed Nested Table Scroll Traps (`StockController.js`, `ReportController.js`, `CatalogController.js`):** Removed inline `max-height: 480px` (`#siTableWrap`), `max-height: 360px` (Dead Stock), and `max-height: 340px` (`#htTableWrap`) so every page/modal has one unified vertical scrollbar.
- **Desktop Scrollbars & Touch Smoothness (`base.css`, `components.css`, `modules.css`):** Widened desktop scrollbars to `9px`, kept thin horizontal scrollbars visible on `.pills-row` / `.tabs-bar` for mouse users (`@media (hover: hover) and (pointer: fine)`), added `touch-action: pan-x pan-y` on pill/tab/gallery strips, removed `:active` transform scale jitter on touch scrolling grids, and increased mobile bottom clearance (`108–112px + env(safe-area-inset-bottom)`).

### v1.8.0 — Complete Remaining Dual-Currency, Label/Receipt Sharing, Live Sync & Landscape Fixes
- **Fixed Barcode Labels (`buildHangTagSheetHtml` in `ReceiptService.js`):** Now prints dual/lead currency (`2,500 ៛` instead of `$0.61` in Riel mode) plus matching promo strike-through. Upgraded **Barcode Labels modal (`CatalogController.js`)** with **Department pills**, **`<optgroup>` Category select**, Department search, dual-currency **Price** column, and filtered **`Top 6` / `Select All`**.
- **Completed Remaining Dual-Currency Lines (`ReceiptService.js`, `ExportService.js`, `PosController.js`, `SyncService.js`):**
  - Sale thermal receipt (`Item disc`, `Cash/KHQR Paid`, `Change`, `COD` box, `Subtotal`, `Discount`, `Delivery`), Telegram Dispatch copy, Variant Picker strike-through, Checkout banners (`Short`, `Exact`, `Mixed sum`, `Split status`, `QR total`), Checkout validation toasts, and tax notes all honor your active currency display mode & lead currency. *(Only the explicit physical `Counted (USD)` line on Shift Close slips and physical USD/KHR cash tender inputs stay labeled per note.)*
- **Plain-Text `Copy Receipt` for Phones/Tablets (`ExportService.js`, `PosController.js`, `OrderController.js`):** Added `ExportService.formatPlainReceiptText()` plus **Copy Receipt** buttons on **Checkout Success** and **Order Detail** so mobile/tablet shops without AirPrint can paste receipts directly into Telegram, Messenger, or Bluetooth print-bridge apps.
- **Fixed Hardcoded Low-Stock Threshold in Reports (`ReportController.js`):** Replaced all 3 hardcoded `<= 3` badges with `StoreModel.getLowThreshold(variant)` / Settings `lowStockThreshold`. Added **Sales by Department** + **Top 5 Products** to the printable report summary, and a `"Showing top 30 of {total}"` row for Slow/Unsold SKUs.
- **Quick Stock-In & Audit Log Department Filters (`StockController.js`):** Added Department filter pills in **Quick Stock-In** (scoped `Fill Low Stock`!), Department dropdown + search in **Audit Log**, and synced `App.updateStockBadge()` after **Catalog save/archive**, **Stock-In**, **Adjust**, **Order void/exchange**, and **Settings save**.
- **Live Sync Bar, Unsaved Settings Guard & Landscape Safe Areas (`index.html`, `appscript/index.html`, `SyncService.js`, `app.js`, `modules.css`):** Added top 3px **`#syncBar`** indicator while live Apps Script requests are in flight, confirmation dialog when leaving **Settings** with unsaved changes, landscape `env(safe-area-inset-left/right)` insets, and scrollable compact PIN screen under `max-height: 600px`.

### v1.7.2 — Cross-Device Reliability & UX Polish
- **Clean 5-Slot Mobile Bottom Bar + Owner "More" Sheet (`app.js`, `layout.css`, `modules.css`):** Eliminates horizontal clipping of Owner nav icons on `320–420px` phones. Owner sees `POS`, `Orders`, `Catalog`, `Stock` (with live low-stock badge), and **`More`** (bottom sheet with `Reports`, `Settings`, `Currency`, `Language`, `Lock`). Cashier sees `POS`, `Orders`, `Currency`, `Language`, `Lock`.
- **iOS Safari Anti-Zoom & Live Viewport Height (`base.css`, `components.css`, `modules.css`):** Set `font-size: 16px` on focused inputs/selects/textareas on touch devices (`@media (hover: none) and (pointer: coarse)`), switched `.modal-card` to `max-height: 92dvh` (with `92vh` fallback), added `-webkit-tap-highlight-color: transparent`, and shifted `.adm-save-bar` and `.toast-container` above the mobile bottom bar (and above `.mobile-cart-bar` on POS).
- **Direct Native Camera on Live Apps Script (`PosController.js`):** Skips `getUserMedia()` when `SyncService.isAppsScript()` is true so Google Apps Script's sandboxed iframe opens `<input type="file" capture="environment">` directly with zero false error toast.
- **Dual-Currency Shift Close Receipt (`ReceiptService.js`):** Upgraded `buildShiftCloseReceiptHtml()` to display Opening Float, Cash Sales, Expected Cash, Counted Total, Variance, Digital/KHQR, and COD Pending using the shop's active dual-currency settings.
- **Offline Banner & Demo Quota Warning (`index.html`, `appscript/index.html`, `app.js`, `SyncService.js`):** Added live `#offlineBanner` on `offline`/`online` events and a throttled `localStorage` quota-full warning in local demo mode.
- **Live Low-Stock Badge, Cart Undo & Checkout Quick Switchers (`StoreModel.js`, `app.js`, `PosController.js`):** Added live low/out-of-stock count badge on the `Stock` nav icon, 5-second **Undo** toast when removing a cart item (`×` or `−` at qty `1`), dual-currency line-discount badge in `patchCartRow`, and compact `$៛` / `KH-EN` switcher pills in the Checkout modal header (preserving state & scroll).

### v1.7.1 — Catalog, Stock & Report Accuracy + UX Hardening
- **Fixed Live Reports Voided Orders (`appscript/Code.gs`):** Removed `if (o.status === 'Void') return false;` from `apiGetReports` so **Voided Orders KPI**, **excluded void amount**, and **Staff Voids** report accurately on live Google Sheets (matching `MockBackend`).
- **Auto Report Cache Invalidation (`ReportController.js` + `PosController`, `CatalogController`, `StockController`, `OrderController`):** Added `ReportController.invalidateCache()`, called automatically after every sale, product save/archive/promo, stock-in/adjust, and order void/COD-paid/complete/exchange so Reports never show stale 60s data.
- **Catalog Safety & Speed (`CatalogController.js`, `Code.gs`, `SyncService.js`):**
  - Added 1-tap **`Auto`** Parent Code generator (`TOP-001`, `BAG-002`, `H25-001`, etc.) for new products.
  - Added **duplicate Parent Code guard** (prevents silently overwriting an existing product when adding a new one) + **cross-product SKU collision guard** (both client-side and server-side in `Code.gs` & `MockBackend`).
  - Auto-focuses missing/invalid inputs (`#stParentId`, `#stNameEn`, `#stPrice`, `#stPromo`) on validation failure.
  - Smart **Option 2 preset tabs** now filter against `d.opt2Presets` so items deleted in Settings stay deleted, and refresh immediately when Category changes while the preset drawer is open.
- **Stock & Report UX Polish (`StockController.js`, `ReportController.js`):**
  - Department-name search now works inside **Quick Stock-In** and **Adjustments** (not just All Variants); **Fill Low Stock** clears any active search filter so all auto-filled rows appear immediately.
  - **Overview Top Products** progress bars now scale cleanly to the active sort metric (`Revenue` vs `Units`).

### v1.7.0 — Combined All-in-One System + Smart Department UX (POS, Catalog, Stock, Orders, Reports) + Bug Fixes
- **Removed `1-Click Shop Starter Template` Picker (`AdminController.js`, `defaults.js`, `translations.js`, `modules.css`):** Replaced separate templates with one unified default configuration (`UNIFIED_SHOP_DEFAULTS`, `storeMode: 'unified'`, default square `1/1` cards) combining **31 categories**, **22 color/pattern presets**, **38 `Size / Pack` presets**, **8 adjustment reasons**, and **10 custom field chips** — covering Clothing, Shoes, Bags, Backpacks, Crossbody & Totes, Luggage & Travel, Accessories, Umbrellas, and 2,500៛ / Daily Home items in one system.
- **Smart Department Grouping (Zero Clutter Across 31 Categories, 0 Sheet Schema Changes):**
  - **POS (`PosController.js`):** 2-row **Department Bar** (`All`, `Clothing`, `Shoes`, `Bags & Travel`, `Accessories`, `Home / 2,500៛`, `Sale`) with an auto-appearing sub-category strip showing only non-empty sub-categories + counts.
  - **Catalog (`CatalogController.js`):** Department filter pills, `<optgroup>`-grouped Category dropdown, Department sub-label per row, and **4 smart Variation 2 preset tabs** (`Clothing`, `EU Shoes`, `Bags / Luggage`, `Home / Packs`) auto-selected from the product's category.
  - **Stock (`StockController.js`):** Department summary pills showing SKU counts + low/out warning dot, `<optgroup>`-grouped Category select, Department search across Variants/Stock-In, and Department badge inside the SKU Detail Drawer.
  - **Orders (`OrderController.js`):** Added **Department filter dropdown** (`Dept: All`) + live KPI rollup, compact Department tags under each order's channel, and Department/Category search.
  - **Reports (`ReportController.js`, `ExportService.js`):** Added **Sales by Department** (clickable bars with units, revenue & margin %), **Department filter pills** scoping Top Products, Categories, Option Demand & Slow Stock, plus **Department rollup** in Excel export & `Department` column in Stock CSV.
- **Critical Pre-Existing Bug Fixes:**
  - **`appscript/Code.gs`:** Removed 4 stray `const exReason = String(exSettings.exchangeActionLabel ...)` lines in `apiSaveProductWithVariants`, `apiCompleteSale`, `apiUpdateOrderStatus`, and `apiStockIn` that threw `ReferenceError: exSettings is not defined` on live Apps Script deployments; `apiProcessExchange` now reads `settings.exchangeActionLabel`.
  - **`src/controllers/AdminController.js`:** Moved `id="admChipGrid"` into `_renderListsTab` so toggling **Bulk text mode** (`#admRawToggle`) no longer crashes on `null`.
- **Fixed `2,500៛ Picks` Comma-Split Bug (`defaults.js`, `Code.gs`, `SyncService.js`):** Changed category name to **`2500៛ Picks`** (no embedded comma) so comma-delimited `parseList()` and Bulk Text Mode never split it into `'2'` and `'500៛ Picks'`. (`dept.home` display label remains `Home / 2,500៛`.)
- **Expanded Demo Seed (`SyncService.js`):** Added **Everyday Nylon Backpack (`BAG-001`)**, **Hard-Shell Carry-On Luggage (`LUG-001`, `24"` price override `$56`)**, and **Compact UV Folding Umbrella (`UMB-001`, `10,000៛`)**.

### v1.6.0 — Focused on Clothing, Shoes, Accessories & 2,500៛ / Daily Home Shops
- **Removed Unrelated Starter Templates:** Removed `electronics` (Phones/RAM/IMEI), `beauty` (Cosmetics/Pharmacy/Expiry), `minimart` (Grocery/Café/Grab/Foodpanda), and `general` templates and cleaned all matching placeholder/example copy across EN & KH (`translations.js`, `AdminController.js`, `CatalogController.js`, `StoreModel.js`, `SyncService.js`).
- **4 Purpose-Built Cambodian Shop Templates (`defaults.js`, `translations.js`, `modules.css`):**
  1. **Clothing Shop** (`ហាងសម្លៀកបំពាក់`) — `Color / Size` · `3/4` cards · `$` lead
  2. **Shoes Shop** (`ហាងស្បែកជើង`) — `Color / EU Size (35–45)` · `1/1` cards · `$` lead
  3. **Accessories & Bags** (`ហាងគ្រឿងតុបតែង និង កាបូប`) — `Color / Style / Size` · `1/1` cards · `$` lead
  4. **2,500៛ / Daily Home Shop** (`ហាង ២,៥០០៛ / សម្ភារៈប្រចាំថ្ងៃ`) — `Color / Pattern / Unit / Pack` · `1/1` cards · **`៛` lead & default Riel input**
- **2,500៛ Shop Quick-Price Ergonomics (`CatalogController.js`, `PosController.js`):**
  - Added 1-tap Cambodian `៛` quick price buttons (`1,500៛`, `2,000៛`, `2,500៛`, `5,000៛`, `7,500៛`, `10,000៛`, `15,000៛`, `20,000៛`) under Product Editor **Base Price** when using `៛` mode, and (`1,500៛–10,000៛`) in POS **Manual Item**.
  - Upgraded Cash Checkout KHR banknote pills (`_buildKhrBills`) to include `5,000 ៛` and `10,000 ៛` steps for small baskets.
  - Added a realistic **`ACC-002` Matte Hair Claw Clip (`2,500 ៛`)** sample product in the local demo seed.
  - Existing live Google Sheets data is 100% preserved (no column or schema changes).

### v1.5.2 — `translations.js:1479` Missing Comma Hotfix
- **Fixed (`src/i18n/translations.js` → `appscript/js_translations.html`):** Added the missing trailing comma on line 1478 (`'admin.appTitleHint'` in the Khmer dictionary), resolving `Uncaught SyntaxError: Unexpected string` at line 1479 and the cascading `AuthController.js:47 Uncaught ReferenceError: t is not defined`.
- **QA Improvement:** Added an exact key-value comma validator covering keys with spaces (e.g. `'orders.status.COD Pending'`) and a full-project JSON-compatible parse check on both `en` and `km` translation objects.

### v1.5.1 — Universal Retail Wording, Honest Starter Templates, `KH` Short Code & Final Dual-Currency Cleanup
- **Khmer Short Label Changed `KM` → `KH`:** Updated visible labels across **Settings** (`ខ្មែរ (KH)`), **Language Switcher tooltip** (`EN / KH`), **Stock CSV export header** (`Name_KH`), and docs. Internal BCP-47 / ISO 639-1 code `'km'` (`html[lang="km"]`, `defaultLang`, `localStorage`, and Sheet column `Name_KM`) stays unchanged so Khmer font shaping and existing live Google Sheets stay 100% compatible.
- **Universal Neutral Copy (`translations.js`, `ExportService.js`, `Code.gs`, `SyncService.js`, `defaults.js`):** Replaced remaining clothing-only phrases (`"garment"`, `"Size Exchange"`, `"ប្ដូរទំហំ"`, `"Hang-Tags"`, `"Top Styles"`, `"Size Demand"`, `"style editor"`) with neutral retail wording (`"product"`, `"Exchange / Return"`, `"ប្ដូរ / ត្រឡប់ទំនិញ"`, `"Barcode Labels"`, `"Top Products"`, `"Option Demand"`, `"product editor"`). Both `Code.gs` and `SyncService.js` now log your shop's configured `exchangeActionLabel` in `Stock_Log` instead of hardcoded `'Size Exchange'`. Default settings start neutrally at `'Exchange / Return'` (while picking the **Clothing Boutique** template still fills `'Size Exchange'`).
- **Honest Starter Template Names (`defaults.js`, `translations.js`):** Renamed `Electronics / Phone Shop` → **`Phone Accessories / Gadgets`**, `Skincare / Cosmetics / Pharmacy` → **`Cosmetics / Beauty Retail`**, `Mini-Mart / Grocery / Café` → **`Mini-Mart (Pack / Bottle)`**, and `General Retail (Simple / Blank)` → **`General Retail (Simple / Any Shop)`** so template titles match built-in features accurately.
- **Final 5 Dual-Currency Lines Cleaned (`OrderController.js`, `ReportController.js`):** Switched the Split payment breakdown in Order Detail and the 4 Shift Close history / live variance displays from `formatUSD()` to `formatMoneyInline` / `formatMoneyStack` / `formatSignedMoney` (`0` remaining `formatUSD()` calls in any controller).

### v1.5.0 — Unified Dual-Currency Engine, Stock Detail Photo Fix, Clickable Report Top Products & Tablet/iPad Touch UX
- **Fixed Missing Product Picture in Stock Detail Drawer (`modules.css`, `StockController.js`):** Added `flex-shrink: 0; height: 228px; min-height: 196px;` on `.stk-detail-hero` (preventing flexbox inside `.drawer-panel .modal-body.flex-col` from collapsing the hero photo container to `0px` height!) plus `width: 100%; height: 100%; object-fit: contain;` and safe `onerror` fallback placeholder on both Stock Detail and Adjust Preview photos.
- **Unified Dual-Currency Engine Independent of Language (`FormatService.js`, `StoreModel.js`, `AdminController.js`, `app.js`, `Code.gs`, `SyncService.js`):**
  - 3 independent Settings controls: **Price Display Mode** (`Both $ + ៛` | `Primary $` | `Secondary ៛`), **Lead (Bigger) Currency** (`USD` | `KHR`), and **Default Input Currency** (`USD` | `KHR`). Switching **`ខ្មែរ / EN`** never alters prices or displayed currency.
  - Added a **1-tap Currency View Button (`$៛` → `$` → `៛`)** in the left rail beside the language toggle.
  - Added **`$` | `៛` switcher + live `≈` conversion hint** on every price input: Catalog (**Cost**, **Base Price**, **Promo Price**, Variation **Bulk Price**, and per-row **Price Override** — persisting `_costCurrency`/`_priceCurrency`/`_promoCurrency` cleanly in `Custom_Attributes` with accurate cross-currency Margin %), POS (**Manual Item**, **Line Discount**, **Order Discount `$ | ៛ | %`**, **Delivery Fee `$ | ៛`**).
  - Exact **4-decimal canonical USD** math for Riel-entered unit prices (`convertKhrToUsd`) prevents multi-unit rounding drift across quantities `1–10`.
  - Stacked dual-currency display (`.money-stack`) across POS, Cart, Catalog, Stock, Orders, Reports, Receipts, Hang-Tags, and Mini Receipt Preview.
- **Reports Top Selling Products + Clickable Product Detail Drawer (`ReportController.js`, `ExportService.js`):**
  - Added **Top Selling Products (with photos, rank `#1/#2/#3`, share bar, dual currency, By Revenue/By Units)** directly on **Overview** AND enriched **Products & Stock** (plus thumbnails on Slow-Moving Stock!).
  - Tapping any product opens a **Product Detail Slide-Over Drawer** with zoomable photo + Option 1 photo gallery strip, 4-card KPIs, live Stock Left, **Sales by Variant/SKU** (tap to open Stock Detail!), **Recent Orders** (tap to open Order Detail!), and **Open in Stock / Edit in Catalog** actions.
  - Fixed Excel export bug (`ExportService.js:159`) where `sm.topStyles` objects were previously destructured as `[st, q]` arrays.
  - Tappable **Customers** rows open **Orders** pre-filtered for that customer; tappable **Manual Item** rows open the invoice drawer.
- **Tablet / iPad Touch-First UX (`modules.css` + all controllers):** Added `touch-action: manipulation`, `-webkit-overflow-scrolling: touch`, `overscroll-behavior: contain`, full-row/card tapping (`.is-tappable-row`, `.is-tappable-card`), swipeable horizontal `.tabs-bar`, `44px+` touch targets under `@media (pointer: coarse)`, and `inputmode="decimal"` / `"numeric"` on numeric inputs for clean tablet keypads.

### v1.4.2 — Backspace Icon Fix, PIN Screen Polish & Dynamic Shop Branding
- **Fixed Huge Backspace Icon (`modules.css`, `defaults.js`):** Added explicit `.pin-key svg { width: 22px; height: 22px; }` plus intrinsic `width="20" height="20"` on all 36 `UI_ICONS` SVGs and explicit sizing on `.mobile-cart-bar svg`, `.modal-header svg`, `.var-section-ico svg`, `.ck-proof-card svg`, and `.succ-check-circle svg`.
- **Polished PIN Lock Screen (`modules.css`, `AuthController.js`):** Added subtle card shadow, larger `58×58` rounded logo badge, tighter spacing between the 4 PIN dots and keypad, balanced `16px` `C` key, and tactile `56px` number keys.
- **100% Dynamic Shop Name, Logo, Tab Title & Favicon (`Code.gs`, `StoreModel.js`, `app.js`, `AdminController.js`, `index.html`, `appscript/index.html`, `ExportService.js`):**
  - Replaced hardcoded `"ClothingPOS — Boutique POS & Inventory"` / `"CP"` favicon / `"ClothingPOS_*"` export filenames with your shop's own `shopName`, uploaded `shopLogoUrl`, dynamic initials favicon, and optional **`appTitle`** (`Browser Tab Title` in Settings → General).
  - Cached non-sensitive public branding in `localStorage` (`cpos_branding_v1`) AND injected it server-side via `doGet()` (`window.__CPOS_BRANDING__`) so even before signing in on a brand-new device, the browser tab title, favicon, logo, and shop name match your store immediately.

### v1.4.1 — Full Bilingual (ខ្មែរ / EN) & UX Polish Across Every Page
- **Complete Localization (`translations.js`):** Expanded from 559 to **762 matching EN / ខ្មែរ keys** (0 duplicates, 0 placeholder mismatches) covering remaining strings & toasts across **Auth**, **POS** (Manual Item, Line Discount, Held Carts, Delivery/Tax), **Catalog** (Product Editor, Shopee 2-Tier Variations, Bulk Promo, Hang-Tags), **Stock**, and **Orders** (Toolbar, Filters, KPI Strip, Detail Drawer, Slip Lightbox, Exchange Drawer).
- **Catalog (`CatalogController.js`):** Added **Duplicate Product** (`copy` icon) button to clone similar styles/models as drafts, live **Margin % & Profit/Unit** indicator under Cost/Price/Promo, and clear (`×`) button in the Hang-Tag search box.
- **Orders (`OrderController.js`):** Added live filtered **Summary KPI Strip** (`Count`, `Filtered Total`, `Paid / Collected`, `COD Pending`), **Replacement SKU search + clear (`×`)** inside the Size Exchange drawer, auto-swap for inverted `Custom` date bounds, and disabled `Export CSV` when the filtered list is empty.
- **Admin (`AdminController.js`) & Global (`app.js`):** Upgraded Option 1 preset add/remove to patch `#admOpt1List` **in place** (keeping input focus + `Enter` key submit), upgraded `#admRawToggle` to swap only `#admChipGrid`, and added **`Ctrl/Cmd + S`** shortcut to save Settings.
- **Reports (`ReportController.js`) & Stock (`StockController.js`):** Added touch/tap support + outside-tap dismiss + mobile wrapping on SVG chart tooltips, and added clear (`×`) button on the Stock Adjustment SKU search filter.

### v1.4.0 — App-Wide Instant Reactive Engine (No More Page-Refresh Flicker or Lag)
- **Root Causes Eliminated Across EVERY Module:**
  - **Mount-Once Shells + Surgical DOM Patching:** Rebuilt **PIN Lock (`AuthController.js`)**, **POS + Checkout (`PosController.js`)**, **Stock (`StockController.js`)**, **Reports (`ReportController.js`)**, **Settings (`AdminController.js`)**, **Product Variations Modal (`CatalogController.js`)**, and **Size Exchange Drawer (`OrderController.js`)** so clicking tabs, category pills, channels, payment methods, Dollar/Riel switchers, PIN digits, preset chips, custom fields, Bars/Line charts, or sort toggles **never** destroys the outer page/modal or reloads unrelated images/inputs.
  - **60s Live Report Cache (`ReportController.js`):** Previously every click on a Reports tab, `Bars/Line`, or `By Revenue/By Units` fired 3 live Google Sheets API calls. Cached responses make chart/tab switching instantaneous (`Refresh` forces a fresh sync).
  - **Zero Artificial Delay & Fast Cloning (`SyncService.js`):** Removed the hardcoded `60ms` `setTimeout` from local demo mode (`Promise.resolve()` next-tick instead) and replaced slow `JSON.parse(JSON.stringify(...))` deep clones on arrays with fast shallow copies (crucial when products/slips contain base64 images).
  - **GPU-Friendly CSS (`components.css`, `modules.css`):** Removed all `backdrop-filter: blur(...)` layers (major frame-drop culprit on Windows/mobile/Apps Script iframes) and replaced every `transition: all` with targeted compositor-friendly transitions.

### v1.3.1 — Real-Time Variant Picker, Qty & Zero-Glitch Modal Fix
- **Root Cause Fixed:** Previously, tapping Color, Size, or Qty inside the POS Variant Picker replaced the entire `modalContainer.innerHTML`, re-running `.modal-backdrop` (`fadeIn`) and `.modal-card` (`scaleUp`) animations + `backdrop-filter` blur on every click, reloading thumbnails, and stealing focus. Cart Qty `+`/`−` rebuilt the entire POS catalog page and reset scroll position.
- **Surgical In-Place Updates (`PosController.js`):**
  - **Variant Picker:** Mounts the modal shell **once**; clicking Color toggles `.is-active`, swaps hero photo, and updates only `#vpSizeGrid`; clicking Size toggles `.is-active` with zero DOM teardown; clicking Qty `−`/`+` (or typing a number directly into the stepper) updates live count, disabled bounds, stock hint, and Add button total instantly at 60fps.
  - **Cart Qty `+`/`−`:** Patches only the touched row's qty/total/disabled state + cart footer totals (`_updateCartSummaryOnly()` / `_updateCartUI()`) without touching the left catalog grid or losing scroll position.
- **Global `.no-anim` & Scroll Preservation (`components.css`, `PosController.js`, `CatalogController.js`, `OrderController.js`):** Re-renders inside an already-open modal/drawer (Checkout, Held Carts, Product Editor Variations, Size Exchange) skip entry animations and preserve `.modal-body.scrollTop`. Added live `Total Stock` badge updates in the Variation matrix table and crisp disabled stepper styling.

### v1.3.0 — Shopee-Style 2-Tier Variations & Smart Checkout (Camera Proof + Dollar/Riel Cash)
- **Shopee-Style Variations Builder (`CatalogController.js`, `StoreModel.js`):**
  - Clean **Simple Item (1 SKU)** vs **Enable Variations** switch; **Variation 1** card with inline renameable label, **per-option photo upload tiles** (`48×48px`, auto-compressed to `540px JPEG`, stored cleanly in `Products.Custom_Attributes._varImages` — **zero Google Sheets column changes**), optional color swatch dots, reorder ↑↓, SKU code, and collapsible **+ From Presets** picker.
  - Optional **Variation 2** (`+ Enable Variation 2`), chips with reorder/remove & quick presets.
  - Signature **"Apply to All"** bulk toolbar (`Price`, `Stock`, `Low Thr.`, `Auto-SKU`) + **grouped matrix table (`rowspan`)** with Tier-1 photo thumbnails and **Fill group** button.
  - Variant photos propagate everywhere automatically: **POS Variant Picker** (swaps hero image when selecting colors/options), **Cart thumbnails**, and **Stock** Table / Cards Grid / Detail Drawer / Audit Log.
- **Redesigned Checkout Workflow (`PosController.js`, `AdminController.js`, `Code.gs`, `SyncService.js`):**
  - Large icon **Payment Method cards** (`Cash`, `KHQR`, `Split`, `COD`, + custom methods).
  - **Cash 3-Way Currency Switcher** — clear choice of **`$ Dollar`**, **`៛ Riel`**, or **`$ + ៛ Mixed`** with smart USD bills (`Exact`, `$5`, `$10`, `$20`, `$50`, `$100`) & Cambodian KHR banknotes (`Exact`, `10k`, `20k`, `50k`, `100k`, `200k`, `400k`), rounded-Riel exact-payment precision guard, and live **Change Breakdown pills** (`$ + ៛` bills, `All $`, `All ៛`).
  - **QR / Digital 2-Step Flow:** Side-by-side **(1) Scan QR + Copy Amount** and **(2) Customer Payment Proof Photo** with **live in-app Camera capture** (`getUserMedia` rear camera, Switch Camera, Shutter, Retake/Use Photo + automatic native `capture="environment"` mobile fallback) and **Upload Screenshot**, zoom preview, and optional **`requireSlipForQr`** Admin toggle (enforced server-side).

### v1.2.3 — Report/Admin Template Syntax Fix + Rich Stock Pictures & Details
- **Fixed (`AdminController.js:297` & `ReportController.js:740`):** Replaced single quotes `'...'` with backticks `` `...` `` around `${esc(t('admin.noLogo'))}` and `${esc(t('reports.repeatBadge'))}`, resolving `Uncaught SyntaxError: Unexpected identifier 'reports'`, `Uncaught SyntaxError: Missing } in template expression`, and the resulting `ReferenceError: ReportController / AdminController is not defined`.
- **Cleaned (`PosController.js`):** Only applies `loading="lazy"` to remote `https?://` images so offline SVG data URIs avoid browser lazy-load intervention warnings.
- **Upgraded (`StockController.js` & `translations.js`):** Added live Inventory Valuation KPI strip, **Table / Picture Cards Grid** toggle, clickable product photo thumbnails + zoom lightbox, Category filter & 6-way sorting, Cost/Price/Margin %, visual stock health bars, Stock Value (cost & retail), Last Updated date, Copy SKU, full **SKU Detail Drawer** (specs, custom attributes, movement history, Print Label, Edit Product), enhanced **Quick Stock-In** (thumbnails, +1/+5/+10 presets, Fill Low Stock, live est. cost), enhanced **Adjustments** (searchable SKU filter, photo preview card, −5/−1/+1/+5 presets, cost impact), enhanced **Audit Log** (thumbnails, product names, color-coded badges), and full matching **EN / ខ្មែរ** translations.

### v1.2.2 — Login Hotfix (`enDel` Temporal Dead Zone Bug)
- **Fixed (`PosController.js` / `appscript/js_pos_ctrl.html`):** Moved `const enHold`, `const enDisc`, and `const enDel` declarations above `const showDelivery = enDel && (...)`. In `v1.2.0`/`v1.2.1`, entering the correct PIN succeeded in authenticating, then crashed immediately inside `PosController.render()` with `ReferenceError: Cannot access 'enDel' before initialization`, which sent the user back to the lock screen.
- **Hardened (`AuthController.js`, `SyncService.js`, `Code.gs`):** Separated post-login `App.navigate('pos')` errors from authentication errors so a view render bug cannot bounce a signed-in user back to the PIN pad; added auto-repair for missing `pins`/`settings`/arrays inside `MockBackend._ensureLoaded()`; trimmed `Role`/`PIN_Hash`/`PIN_Salt` and made `Is_Active` case-insensitive in `Code.gs`.

### v1.2.1 — Full Khmer (ខ្មែរ) & English Localization for Reports & Admin
- Added complete bilingual **English + Khmer (`ខ្មែរ`)** dictionary entries in `src/i18n/translations.js` (`appscript/js_translations.html`) covering every v1.2.0 Reports & Admin string (all 4 Reports tabs, SVG chart titles/legends/tooltips/deltas, dead stock, customer & staff tables, printable summaries, Shift Close, all 5 Admin tabs, starter templates, card aspect cards, chip editors, all 13+ toggle titles & descriptions, live receipt preview, PIN/Telegram labels, toasts, and validation errors).
- Wired `ReportController.js` and `AdminController.js` cleanly to `t(...)` so switching `ខ្មែរ ↔ EN` immediately translates the entire Reports & Admin experience including live receipt previews and chart hover tooltips.

### v1.2.0 — Visual Graphs, Retail Analytics & Toggle-Driven Admin UX
- **Reports Page (`ReportController.js`) — Real Pure-SVG Interactive Graphs (100% offline, zero CDN):**
  - **4 Tabs:** `Overview & Graphs` | `Products & Stock` | `Customers & Staff` | `Shift Close`
  - **Sales & Profit Trend Chart:** Switch between **Bars** and **Line/Area**; auto-switches to hourly (`07h–22h`) on `Today`/`Yesterday` and daily on multi-day ranges, with hover tooltips.
  - **Channel Share & Payment Mix Donut Charts** + **Peak Shopping Hours** bar chart (highlights busiest hour).
  - **Period-over-Period % Delta KPIs** (Sales, Profit, Orders vs previous equal-length range), **AOV**, **Inventory Valuation** (Cost vs Retail), **Slow-Moving / Dead Stock** table, **Top Customers (Repeat badge)**, **Staff/Role Performance**, **Manual/Unlisted POS Items** log, **Print Report Summary**, and **Printable Shift Close Receipt**.
- **Admin / Settings Page (`AdminController.js`) — 5-Tab Toggle UX:**
  - **5 Clean Tabs:** `General & Template` | `Categories & Options` | `POS Toggles & Currency` | `Receipts & QR` | `Security & Telegram`.
  - **13 New Real Toggles (all enforced end-to-end; 54 keys in `Settings` tab — zero Sheet schema changes):** `enableDiscounts`, `enableDeliveryCod`, `enableHoldCarts`, `allowCashierExchange`, `requirePhoneForDelivery`, `autoPrintReceipt`, `enableSoundBeep` (offline Web Audio beep), `enableIdleLock`, `showCashierOnReceipt`, `showCustomerAddrOnReceipt`, `telegramVoidAlertEnabled`, `telegramShiftAlertEnabled`, `telegramEveningEnabled`.
  - **Visual Tag/Chip Builders** (no comma formatting needed, plus optional Bulk text mode), **Clickable Starter Template Cards**, **Visual Card Aspect Picker**, **Option 1 Color-Dot Row Builder**, **Live Mini Receipt Preview**, **PIN/Token Show/Hide + Weak-PIN Warnings**, **Unsaved Changes Sticky Save Bar**, and **JSON Backup Export**.

### v1.1.0 — Universal Custom Edition (Manual Config for Any Shop)
- **Zero Hardcoded Store Rules:** Every list, label, preset, and display option is now **100% manual & editable in Settings** (stored cleanly in the existing `Settings` tab — **no Sheet column changes**):
  - **1-Click Starter Templates:** `Clothing Boutique`, `Electronics / Phone Shop`, `Skincare / Cosmetics / Pharmacy`, `Mini-Mart / Grocery / Café`, and `General Retail (Simple / Blank)` pre-fill fields you can still edit freely.
  - **Custom Categories:** Edit in Settings OR type a brand-new category directly in the Product Editor (`<datalist>`).
  - **Custom Option 1 & Option 2 Labels & Presets:** Rename `Color` / `Size` to anything (`Storage` / `RAM`, `Shade` / `Volume`, `Flavor` / `Pack`, etc.). Color swatch hex is optional — leave it off for neutral text chips.
  - **Custom Sales Channels, Payment Methods & Adjust Reasons:** Add `ABA`, `Wing`, `Card`, `Grab`, `Expired`, `Warranty Swap`, etc.; Stock Adjustments also offer **Other (type custom)...** directly on the form.
  - **Manual Product Modes (`CatalogController.js`):** 1-click **Simple Item (1 SKU)**, **+ Add Manual Row**, inline **+ Custom Option 1 / 2** creation, and **Key:Value Custom Fields** (`Serial/IMEI`, `Warranty`, `Expiry`, `Batch/Lot`, `Unit`...) stored in `Products.Custom_Attributes`.
  - **Manual POS Item (`+ Manual` button):** Ring up ad-hoc services, repairs, or unlisted items right at checkout without deducting Catalog stock (toggleable for Cashier in Settings).
  - **Smart UX & Display Controls:** 1-tap cart add for simple single-SKU products, customer/delivery toggle on any channel, `3:4` / `1:1` / `4:3` product card image shape, **Primary & Optional Secondary Currency** symbols/codes/rounding (`1`–`1000`), optional **Tax / VAT %**, custom Return/Exchange label, receipt Logo/Barcode/Custom-Fields toggles, dynamic Reports & Exports headers, and **Start Fresh (Empty)** button in local demo mode.

### v1.0.4 — Phase 5 Foundation Audit & Deployment Release
- **`appscript/Code.gs`:** Made `setupSystem()` idempotent across upgrades (appends missing default `Settings` keys, ensures both roles exist, checks/recreates trashed Drive folders, seeds `CPOS_PVER_*`); added runnable **`verifyDeployment()`** health-check; added per-role **PIN-version session revocation** (`CPOS_PVER_<role>`) + Owner token rotation on self-PIN change; added `safeEqual_()` constant-time hash compare, `LockService` around `apiVerifyPin`, `JSON.parse` guards, `isoStr_()`/`dateKey_()` safety for native Sheet `Date` objects, Workspace-safe `setSharing` handling, net-unit `recomputeDailySummary_()` parity (`Sale + Exchange_Out - Exchange_In`), and removed dead cache comment.
- **`AuthController.js`:** Per-role lockout timers (`_lockUntilByRole`), immediate busy/disabled UI state on submit, and login abort if `getBootstrap()` fails (prevents landing on an empty shell).
- **`SyncService.js` & `AdminController.js`:** Centralized `SESSION_EXPIRED` auto-lock in `callServer()`, image MIME validation in `compressImage()`, `MockBackend` PIN-version revocation + Owner token rotation + net-unit summary parity.
- **`app.js`:** Idle-lock toast notice, `/` & `Ctrl/Cmd+K` POS search shortcut, 4-toast stack cap, and safe Cancel focus on destructive confirmation modals.
- **`FormatService.js`:** DST/local-TZ-pure `getTodayDateKey(offsetDays)`, `NaN`/`-0` currency guards, and `+855` normalization in `formatPhoneKH()`.
- **`defaults.js`, `translations.js`, `layout.css`, `index.html`, `appscript/index.html`:** Bumped `APP_META.version` to `1.0.4`, added 4 EN/KH auth keys, added `env(safe-area-inset-bottom)` + narrow `<= 420px` mobile rail fit, added PWA meta tags (`theme-color`, `apple-mobile-web-app-capable`), and inline SVG favicon.

### v1.0.3 — Phase 4 Orders, Reports, Settings & Exports Hardening
- Fixed falsy-zero setting bugs (`0%` discount cap, `0` low-stock threshold, midnight `0` summary hour) across `Code.gs`, `StoreModel.js`, `PosController.js`, `CatalogController.js`, `AdminController.js`, and `SyncService.js`.
- Focus-safe Orders search, `Custom` date range, line-discount-aware net exchange credit, COD-before-exchange & Exchanged-void guards, unlimited `apiGetReports` read, removed hardcoded `205,000 ៛` shift count, styled 5-sheet Excel export, CSV formula-injection neutralization, Telegram bot disconnect, and enriched `triggerEveningSummary()`.

### v1.0.2 — Phase 3 POS & Receipts Hardening
- Authoritative server-side pricing & duplicate-SKU aggregation in `apiCompleteSale`, mixed USD+KHR cash tender, inline per-item Line Discounts, held-cart reconciliation, slip thumbnail & abort-on-failure upload, collapsible receipt preview, bold COD receipt box, monochrome logo, and image-ready printing.

### v1.0.1 — Phase 2 Catalog & Stock Hardening
- Focus-safe Catalog/Stock search, pre-selected edit matrix colors/sizes, soft-archive removed SKUs, duplicate-SKU guard, live Bulk Promo preview, searchable Hang-Tag picker, `Initial_Stock`/`Edit_Fix` audit logs, batched `Stock_Log` appends, and live Adjustments balance preview.

### v1.0.0 — Initial Complete Build
- Full 43-file 1:1 mirror implementation (`index.html`, `assets/css/`, `src/`, `appscript/`), offline SVG icons/placeholders/KHQR/CODE128-B barcodes, and LocalStorage demo backend.

</details>

---

## 📄 License & Author

Released under the **[MIT License](LICENSE)**.

**Author:** **Chorn Chhery** — Copyright © 2026 Chorn Chhery.

<div align="center">
  <sub>If this project helps your shop run smoother, consider giving it a ⭐ on GitHub!</sub>
</div>
