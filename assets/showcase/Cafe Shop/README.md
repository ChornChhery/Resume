<div align="center">

# ☕ Jamoon POS

**A bilingual (English / Khmer) point-of-sale system for cafés, built for Cambodia's dual-currency (USD + KHR) economy.**

Vanilla HTML / CSS / JavaScript front end · Google Apps Script back end · Google Sheets as the database · Works offline

![Stack](https://img.shields.io/badge/frontend-vanilla%20JS-F7DF1E?logo=javascript&logoColor=black)
![Backend](https://img.shields.io/badge/backend-Google%20Apps%20Script-4285F4?logo=google&logoColor=white)
![Database](https://img.shields.io/badge/database-Google%20Sheets-34A853?logo=googlesheets&logoColor=white)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20%E1%9E%81%E1%9F%92%E1%9E%98%E1%9F%82%E1%9E%9A-B45309)
![Tests](https://img.shields.io/badge/e2e%20tests-13%20checks-success)

</div>

---

## Table of contents

1. [What it is](#1-what-it-is)
2. [Feature overview](#2-feature-overview)
3. [Architecture](#3-architecture)
4. [Project structure](#4-project-structure)
5. [Workflow diagrams](#5-workflow-diagrams)
6. [Quick start (run it locally)](#6-quick-start-run-it-locally)
7. [Testing](#7-testing)
8. [User guide (for the client)](#8-user-guide-for-the-client)
9. [Deployment (Google Apps Script)](#9-deployment-google-apps-script)
10. [Data model](#10-data-model)
11. [Developer & AI-assistant guide](#11-developer--ai-assistant-guide)
12. [Troubleshooting](#12-troubleshooting)
13. [Roadmap](#13-roadmap)
14. [Changelog](#14-changelog)

---

## 1. What it is

Jamoon POS is a single-page web app that a cafe runs on a tablet, phone or laptop. The cashier taps drinks, customises them (size, sugar, ice, milk, toppings), takes cash in **USD, KHR or both**, or a **KHQR** payment with an optional proof photo, and prints an 80 mm thermal receipt. The owner gets a sales dashboard, business analytics, inventory control with recipe (BOM) costing, and a full order history.

| | |
|---|---|
| **Languages** | English and Khmer, switchable at any time |
| **Currencies** | USD is the base currency; KHR is converted with a configurable rate and rounding rule |
| **Hosting** | Free: Google Apps Script web app (or any static web server for local use) |
| **Database** | A Google Sheet owned by the shop (8 tabs) plus a Google Drive folder for photos |
| **Offline** | Keeps working from the browser's local storage; syncs to Sheets when online |
| **Two sales plans** | **Plan A** monthly SaaS (many shops, one script, licence lock) and **Plan B** one-time licence (owner's own copy) |

---

## 2. Feature overview

| # | Module | What it does |
|---|--------|--------------|
| 1 | **POS Terminal** | Product grid with category pills and search, item customisation, cart with discount and VAT, parked (held) orders, quick "86" sold-out control, cash / KHQR checkout, receipt print |
| 2 | **Sales Dashboard** | Today vs yesterday, weekly, monthly or custom comparison. KPIs, comparison chart, category split, top and low sellers. **Everything is clickable** to drill down (see below) |
| 3 | **Business Analytics** | Peak hours, menu-engineering matrix (Star / Plowhorse / Puzzle / Dog), payment mix and leakage, upsell performance, cashier performance |
| 4 | **Menu & Recipes** | Products, categories, **toppings (with photos)**, custom option groups, BOM recipes, COGS sync |
| 5 | **Inventory** | Stock with pack-to-unit conversion, par levels, expiry alerts, stock in / waste, movements log. **Click any item for full detail** |
| 6 | **Order History** | Searchable and filterable ledger. **Click any order for full detail**, view receipt and payment proof, void with automatic stock return |
| 7 | **Admin** | Currency and tax, store and receipt design, KHQR and payments, staff and shifts, Sheets and backup |

### Detail pop-ups (click to see more)

Everything that shows a summary can be clicked to reveal the details behind it.

```mermaid
flowchart LR
    subgraph H["Order History"]
        HR["Click an order row<br/>or the Details button"] --> OD["Order detail"]
    end
    subgraph I["Inventory"]
        IR["Click a stock row,<br/>a movement row or<br/>an alert card"] --> ID["Stock item detail"]
    end
    subgraph D["Dashboard"]
        K["Click a KPI card"] --> DL["Orders list for the period"]
        B["Click a chart bar"] --> DL
        C["Click a category slice"] --> CL["Category detail<br/>products sold + orders"]
        P["Click a top or low seller"] --> PD["Product detail<br/>sales insight + orders"]
        DL -->|click an order| OD
        CL -->|click a product| PD
        CL -->|click an order| OD
        PD -->|click an order| OD
    end
    OD --> RC["Receipt"]
    OD --> VO["Void order"]
    ID --> ADJ["Stock in / waste"]
    ID --> ED["Edit item"]
```

| Pop-up | Shows |
|---|---|
| **Order detail** | Status, payment method, order type, date, cashier, exchange rate snapshot, every item with modifiers and photo, subtotal / discount / tax / total, cash tendered and change, cost (COGS) and profit, note, payment-proof photo. Buttons: **Receipt**, **Void Order**, **Back** (when opened from the dashboard) |
| **Stock item detail** | Photo, bilingual name, status (In stock / Low / Expired), stock level bar and pack breakdown, supplier, location, batch no., expiry, pack cost, unit cost, total stock value, **which recipes use the item**, **recent movements** for that item. Buttons: **In / Waste**, **Edit** |
| **Dashboard KPI / chart bar** | Revenue, cost, profit, order count and average ticket for the selection, plus a clickable list of the orders behind the number |
| **Category slice** | Products sold in the category with quantity and revenue |
| **Product detail** | Price, cost, margin, units sold in the period, best weekday chart, the orders that contain it |

### Topping photos

Toppings (Menu → *Toppings & Modifiers*) now have a **photo**:

* Upload from the device (gallery or phone camera) with **Upload Photo**, or paste an image link.
* Photos are resized in the browser (max 320 px) so they stay small.
* In the Apps Script build the photo is saved to your **Google Drive** folder and only the link is stored in the sheet. In the local build it is stored in the browser.
* The photo appears in the toppings table and on the topping buttons in the POS customise pop-up.
* Order records do **not** copy the photo, so sales history stays small.

---

## 3. Architecture

```mermaid
flowchart TB
    subgraph Client["Browser: tablet, phone or laptop"]
        UI["index.html<br/>layout of 7 views + modals"]
        CSS["styles.css<br/>design system, 80mm print"]
        I18N["i18n.js<br/>EN / KH dictionaries"]
        APP["app.js<br/>state, cart, currency engine,<br/>charts, views, events"]
        LS[("localStorage<br/>jamoon_pos_state_v4")]
        UI --- APP
        CSS --- UI
        I18N --- APP
        APP <--> LS
    end

    subgraph Google["Google (Apps Script Web App)"]
        GS["Code.gs<br/>doGet, licence check,<br/>CRUD, uploads, backups"]
        SH[("Google Sheet<br/>Jamoon_POS_DB<br/>8 tabs")]
        DR[("Google Drive<br/>photos + backups")]
        LIC[("POS_License_Manager<br/>Plan A only")]
        GS <--> SH
        GS --> DR
        GS <--> LIC
    end

    APP <-->|"google.script.run<br/>always sends SHOP_AUTH"| GS
    EXT["CDN libraries<br/>Chart.js 4.4.3, ExcelJS 4.4.0,<br/>Material Symbols, Google Fonts"] --> Client
```

**Key ideas**

* **One codebase, two runtimes.** If `google.script.run` exists the app is in *cloud mode* and mirrors changes to Google Sheets. If not, it is in *standalone mode* and uses only `localStorage`.
* **Offline first.** The UI always reads and writes the in-memory `state`, which is saved to `localStorage` on every change. Cloud sync is best effort in the background.
* **USD is the source of truth.** All prices, costs and ledger amounts are stored in USD. KHR is derived with `toKHR(usd, rate)`; every order stores the `exchangeRate` used so history never changes when the rate changes.
* **No framework, no build step.** Plain files you can edit and deploy by copy and paste.

### Two deployment plans, same code

| | **Plan A: Monthly SaaS** | **Plan B: One-time licence** |
|---|---|---|
| `DEPLOYMENT_MODE` in `Code.gs` | `'SAAS'` | `'STANDALONE'` |
| Who hosts | You: one script serves every shop | The owner: a private copy in their Google account |
| Shop opens | Personal link `…/exec?shop=CODE&key=TOKEN` | One plain link |
| Data | One Google Sheet per shop in your account | The owner's own Sheet and Drive |
| Licence lock | Yes (expired / suspended shops are locked) | No |
| Price (see roadmap doc) | $15–25 / month / shop | $200–400 once |

---

## 4. Project structure

```
Cafe/
├── README.md                    ← you are here
├── package.json                 ← npm scripts: start, test
├── index.html                   ← STANDALONE page (links styles.css, i18n.js, app.js)
├── styles.css                   ← design system + 80 mm receipt print rules
├── i18n.js                      ← window.POS_I18N = { en: {...}, kh: {...} }
├── app.js                       ← application core (standalone / local build)
├── en.json, kh.json             ← translation dictionaries kept in sync with i18n.js (reference / tooling)
├── Jamoon_POS_DB.xlsx           ← empty database template: import into Google Sheets
├── POS_License_Manager.xlsx     ← licence sheet template (Plan A)
├── 01_PROJECT_OVERVIEW.md.docx  ← overview
├── 02_AI_HOW_TO_GUIDE.md.docx   ← rules for AI assistants and developers
├── 03_ROADMAP_AND_BUSINESS_LOGIC.md.docx  ← business logic, pricing, roadmap
├── 04_DEPLOYMENT_GUIDE.md.docx  ← how to sell and install Plan A / Plan B
├── Code_gs_Backup.docx          ← backup copy of Code.gs
├── docs/diagrams/               ← PNG copies of every diagram in this README
├── Appscript/                   ← PRODUCTION build: paste these into Apps Script
│   ├── Code.gs                  ← server: doGet, licence, Sheets CRUD, Drive, backups
│   ├── index.html               ← page template, uses <?!= include('…') ?> scriptlets
│   ├── styles.html              ← styles.css wrapped in <style>
│   ├── i18n.html                ← i18n wrapped in <script>
│   ├── app.html                 ← app.js wrapped in <script>, plus Sheets sync + licence guard
│   └── appsscript.json          ← manifest (V8, Asia/Phnom_Penh, web app settings)
└── tests/
    ├── serve.js                 ← tiny static server (npm start)
    └── e2e.test.js              ← headless-browser end-to-end tests (npm test)
```

> ⚠️ **Two front-end copies.** `app.js` (root) is the standalone build. `Appscript/app.html` is the production build and additionally contains Google Sheets sync (`syncTableToSheets`, `hydrateFromSheetState`), the licence guard and Drive uploads. They share the same UI code but are **maintained as separate files**: when you change a feature, change **both** (see [§11](#11-developer--ai-assistant-guide)).

### Technology

| Layer | Choice |
|---|---|
| UI | HTML5, CSS custom properties, vanilla ES6+ JavaScript, no framework |
| Charts | [Chart.js](https://www.chartjs.org/) 4.4.3 |
| Excel export | [ExcelJS](https://github.com/exceljs/exceljs) 4.4.0 (multi-tab `.xlsx` with embedded images and charts) |
| Icons / fonts | Material Symbols Rounded, Plus Jakarta Sans, Noto Sans Khmer |
| Server | Google Apps Script (V8) |
| Database | Google Sheets, Google Drive |
| Tests | Node.js + Playwright (Chromium) |

---

## 5. Workflow diagrams

> The diagrams are written in [Mermaid](https://mermaid.js.org/) and render automatically on GitHub, GitLab, VS Code and Notion. Pre-rendered PNG copies of every diagram are in [`docs/diagrams/`](docs/diagrams) for viewers that do not support Mermaid.

### 5.1 Application start-up

```mermaid
flowchart TD
    A["Page opens"] --> B["init()"]
    B --> C{"Saved state in<br/>localStorage?"}
    C -->|yes| D["Load it"]
    C -->|no| E["buildSeedState()<br/>demo menu, stock, staff, orders"]
    D --> F["bindEvents, applyI18n, renderPOS"]
    E --> F
    F --> G{"google.script.run<br/>available?"}
    G -->|"no: standalone mode"| H["Run from localStorage only"]
    G -->|"yes: cloud mode"| I["startLicenseGuard() if Plan A"]
    I --> J["runGAS getInitialState"]
    J -->|success| K["hydrateFromSheetState()<br/>merge Sheets into state, re-render"]
    J -->|fails| L["Keep local cache<br/>toast: Loaded offline cache<br/>verifyLicense: 72 h grace rule"]
```

### 5.2 Selling: from tap to receipt

```mermaid
flowchart TD
    S(["Cashier taps a product"]) --> R{"Sold out?"}
    R -->|yes| X["Toast: sold out"]
    R -->|no| Q{"Has options or toppings?"}
    Q -->|yes| M["Customise pop-up<br/>size, sugar, ice, milk,<br/>toppings with photos, custom groups"]
    Q -->|no| CART
    M --> CART["addCartLine()<br/>same options merge into one line"]
    CART --> T["calcCartTotals()<br/>subtotal, discount %, VAT, total"]
    T --> CO["Checkout"]
    CO --> PM{"Payment method"}
    PM -->|Cash| CASH["Choose currency: USD, KHR or Both<br/>enter amount, change shown"]
    PM -->|KHQR| QR["Show KHQR code<br/>attach proof photo<br/>mandatory if enabled in Admin"]
    CASH --> FIN
    QR --> FIN["finalizeOrder()"]
    FIN --> F1["Create order with rate snapshot"]
    F1 --> F2["Deduct BOM ingredients from stock<br/>write Movements log"]
    F2 --> F3["Limited items: reduce daily qty,<br/>mark Sold Out at 0"]
    F3 --> F4["saveState() to localStorage"]
    F4 --> F5{"Cloud mode?"}
    F5 -->|yes| F6["runGAS saveOrder<br/>Orders, Movements, Inventory and Products in Sheets"]
    F5 -->|no| RC
    F6 --> RC["Receipt pop-up<br/>Print 80 mm / 58 mm"]
```

### 5.3 Void an order

```mermaid
flowchart LR
    A["Order History<br/>row or detail pop-up"] --> B["Void Order"]
    B --> C{"Confirm?"}
    C -->|no| Z(["Cancel"])
    C -->|yes| D["status = Void"]
    D --> E["Return BOM ingredients to stock<br/>add 'void' rows to Movements"]
    E --> F["Limited items: restore daily qty"]
    F --> G["saveState()"]
    G --> H{"Cloud mode?"}
    H -->|yes| I["runGAS voidOrder"]
    H -->|no| J
    I --> J["Close pop-up, refresh view<br/>Void orders are excluded from dashboard totals"]
```

### 5.4 Inventory, recipes and COGS

```mermaid
flowchart LR
    P["Purchase pack<br/>e.g. Bag 1000 g, cost 18.00 USD"] -->|"packCost / unitsPerPack"| U["Base unit cost<br/>0.018 USD per g"]
    U --> BOM["Product recipe BOM<br/>18 g beans + 180 ml milk + 1 cup"]
    BOM -->|"Sync Menu COGS"| COGS["Product cost = sum of qty x unit cost<br/>+ topping costs"]
    COGS --> PROFIT["Dashboard profit = revenue - cost"]
    SALE["Sale"] -->|"deduct recipe x qty"| STOCK[("Stock level")]
    VOID["Void"] -->|"return recipe x qty"| STOCK
    IN["Stock In / Waste"] --> STOCK
    STOCK -->|"stock <= min par"| LOW["Low-stock alert"]
    STOCK -->|"expiry <= 7 days"| EXP["Expiry alert"]
```

### 5.5 Subscription licence check (Plan A only)

```mermaid
flowchart TD
    L["Shop opens personal link<br/>?shop=CODE&key=TOKEN"] --> V["doGet: checkLicense()"]
    V --> W{"Shop code and key<br/>match licence sheet?"}
    W -->|no| E1["Invalid shop link"]
    W -->|yes| X{"Status Active and<br/>not expired?"}
    X -->|no| LOCK["Lock screen<br/>contact provider to renew"]
    X -->|yes| APP["App loads"]
    APP --> CHK["Every 24 h and on every server call:<br/>re-verify"]
    CHK -->|offline| GR{"Last good check<br/>under 72 h ago?"}
    GR -->|yes| WARN["Keep working<br/>banner shows hours left"]
    GR -->|no| LOCK
    CHK -->|expired or suspended| LOCK
    LOCK -.->|"owner renews: edit Expiry_Date / Status"| V
```

### 5.6 Cloud synchronisation

```mermaid
sequenceDiagram
    autonumber
    participant UI as Browser (app)
    participant LS as localStorage
    participant GS as Code.gs
    participant SH as Google Sheet
    participant DR as Google Drive
    UI->>GS: getInitialState(SHOP_AUTH)
    GS->>SH: read 8 tabs
    GS-->>UI: settings, menu, stock, orders...
    UI->>LS: save merged state
    Note over UI: Staff work. Every change updates state and localStorage first.
    UI->>GS: saveOrder(SHOP_AUTH, order)
    GS->>SH: lock, append Orders + Movements, update Inventory + Products
    UI->>GS: saveTable(SHOP_AUTH, 'Products', rows)
    GS->>SH: lock, write the whole tab
    UI->>GS: uploadImageToDrive(SHOP_AUTH, base64, name)
    GS->>DR: create file (link-shared)
    GS-->>UI: public image URL
    UI->>GS: voidOrder(SHOP_AUTH, id, reason)
    GS->>SH: mark void, return stock
```

### 5.7 Delivery workflow (code to client)

```mermaid
flowchart LR
    DEV["Edit code<br/>root files + Appscript files"] --> TEST["npm test<br/>local + Apps Script build"]
    TEST --> DEVURL["Apps Script /dev URL<br/>manual check"]
    DEVURL --> NV["Deploy, Manage deployments,<br/>Edit, New version"]
    NV --> PROD["Live /exec URL"]
    PROD --> PLAN{"Plan"}
    PLAN -->|A| SHOP["provisionShop()<br/>send personal link"]
    PLAN -->|B| OWN["Owner installs copy<br/>in own Google account"]
    SHOP --> TRAIN["1 hour staff training"]
    OWN --> TRAIN
```

---

## 6. Quick start (run it locally)

Prerequisite: **Node.js 18 or newer** (only for the helper server and tests; the app itself needs nothing).

```bash
# 1. open the project folder
cd Cafe

# 2. start a local web server
npm start
#   → http://localhost:8080
```

You can also just double-click `index.html`; it works from `file://` because translations are loaded as a script, not with `fetch`.

On first run the app creates demo data (menu, stock, three staff, two weeks of orders) in your browser. To start again, open **Admin → Sheets & Backup → Reset demo data**.

| Demo staff | Role | PIN |
|---|---|---|
| Sokha | Manager | `1234` |
| Dara | Barista | `2222` |
| Sreyneang | Cashier | `3333` |

> Change the demo names and PINs before going live (**Admin → Staff & Shift**).

To try the production build locally, follow [§9](#9-deployment-google-apps-script) and open the `/dev` URL.

---

## 7. Testing

### 7.1 Automated end-to-end tests

The test starts a real headless Chromium, opens the app and clicks through the features that open detail pop-ups.

```bash
npm install                      # installs playwright, chart.js, exceljs
npx playwright install chromium  # one-time browser download
npm test                         # run all checks
SHOTS=./shots npm test           # also save a screenshot of every pop-up into ./shots
```

Expected result:

```
Jamoon POS e2e
  PASS  History: clicking a row opens the full order detail
  PASS  History: Receipt button inside the detail still works
  PASS  History: Details button and row buttons do not conflict
  PASS  History: voiding from the detail pop-up marks the order Voided
  PASS  Khmer: detail pop-ups are translated (no raw keys)
  PASS  Inventory: clicking a row opens item detail with movements
  PASS  Inventory: Movements log + Alerts rows open item detail
  PASS  Dashboard: KPI card -> order list -> order detail -> Back
  PASS  Dashboard: top-seller row opens product detail
  PASS  Dashboard: clicking a chart bar / category slice opens a drill-down
  PASS  Toppings: add a topping with an uploaded photo
  PASS  Toppings: photo survives reload and shows in the POS customise pop-up
  PASS  No JavaScript errors were thrown

13 checks passed
```

Run the **same tests against the Apps Script build** by pointing `POS_ROOT` at a folder that contains a flattened `index.html` (scriptlets replaced by the file contents of `styles.html`, `i18n.html` and `app.html`, with `POS_MODE` set to `'STANDALONE'`):

```bash
POS_ROOT=/path/to/flattened-build npm test
```

> The tests use the local `chart.js` / `exceljs` from `node_modules` instead of the CDN, so they run offline. Cloud calls (`google.script.run`) are not exercised; test those on the `/dev` URL.

### 7.2 Manual test checklist

| Area | Steps | Expected |
|---|---|---|
| Sale | POS → tap a drink → customise → Checkout → Cash USD | Receipt shows; stock drops; order appears in History |
| Dual currency | Switch USD / KHR / Both in the top bar | All prices follow the mode; KHR is rounded per the Admin rule |
| KHQR | Checkout → KHQR → attach photo | Order saved with proof; **QR Proof** button appears in History |
| History detail | History → click any order row | Detail pop-up with items, totals, cost, profit, proof |
| Void | Order detail → **Void Order** → confirm | Status Voided; stock returned; dashboard totals drop |
| Inventory detail | Inventory → click an item | Detail with recipes using it and recent movements |
| Dashboard drill-down | Click KPI cards, a bar, a category slice, a top seller | Each opens a list or detail; clicking an order opens it with **Back** |
| Topping photo | Menu → Toppings → Add → **Upload Photo** → Save | Thumbnail in the table and on the POS topping button |
| Khmer | Switch to ខ្មែរ and open each pop-up | No English keys such as `detail.order_title` visible |
| Print | Receipt → Print | Only the 80 mm receipt prints |
| Offline | Disconnect network, make a sale, reconnect | Sale kept; appears in Sheets after reconnect (cloud mode) |
| Export | Dashboard / History / Inventory → Excel | `.xlsx` downloads even if images fail to load |

### 7.3 Test the Apps Script build

1. In the Apps Script editor click **Deploy → Test deployments** (the `/dev` URL).
2. Open it, make a sale, then check the Google Sheet: a new row in **Orders** and **Movements**.
3. Edit a topping photo and confirm the file appears in the Drive photo folder and the sheet's `Modifiers.rules_json` holds an `imageUrl`.

---

## 8. User guide (for the client)

### Daily routine

```mermaid
flowchart LR
    A["Morning<br/>open the app, check cash float<br/>(Admin, Staff & Shift)"] --> B["Check Inventory alerts<br/>low stock and expiry"]
    B --> C["Serve customers<br/>POS Terminal"]
    C --> D["Mark sold-out items<br/>quick 86 mode"]
    D --> C
    C --> E["Evening<br/>review the Dashboard"]
    E --> F["Close the shift<br/>count the drawer, Z-Report"]
```

### 8.1 Taking an order (POS Terminal)

1. Pick a **category** or type in **search**.
2. Tap a product. If it has options, choose size, sugar, ice, milk and **toppings** (they show a photo) and tap **Add to Order**.
3. Change quantities in the cart on the right. Add a **discount %** or a note if needed. Choose **Dine-in** or **Takeaway**.
4. Tap **Checkout**:
   * **Cash**: choose **US Dollar**, **Khmer Riel** or **Both**, enter the amount (or tap a quick amount). The change is shown in the currency the customer paid.
   * **KHQR**: show the QR code to the customer. Attach the payment-success photo if required.
5. Tap **Confirm**. Print the receipt or close.

**Park an order** to serve someone else first, then reopen it from **Parked**. **Quick stock (86)** marks items as sold out for the day or adjusts the daily limit.

### 8.2 Order History

* Use the filters: search (receipt, cashier, item), date range, cashier, payment, status.
* **Click any order** (or the **Details** button) to see everything about it.
* Inside the pop-up: **Receipt** to view / reprint, **Void Order** to cancel (stock is returned), **Close**.
* Buttons in the row (Receipt, QR Proof, Void) work directly without opening the detail.
* **Export** downloads the ledger to Excel.

### 8.3 Inventory

* **Stock List** shows level, pack size, cost and expiry. **Click an item** to see its supplier, batch, expiry, value, the **drinks that use it** and its **recent movements**.
* **In / Waste** adds delivered stock (in packs) or records spoilage.
* **Movements Log** is the full audit trail; click a row to open that item.
* **Reorder & Expiry Alerts** lists items under their minimum or close to expiry, with a one-click "+1 pack" restock.
* **Add Stock Item** creates a new ingredient; upload a photo or paste a link.

### 8.4 Menu and toppings

* **Products**: price, category, photo (upload or link), prep time, barista notes, which options apply, and the **recipe (BOM)**. Press **Sync Menu COGS** after changing stock costs to refresh product costs.
* **Toppings & Modifiers**: add a topping with Khmer name, price, cost and **photo**. Use **Upload Photo** (phones can use the camera) and **Remove photo** to clear it.
* **Custom Options**: groups such as "Ice level" with required / pick-one rules.
* **Categories**: icons, colours and order.

### 8.5 Dashboard

* Choose **Today vs Yesterday**, **Weekly**, **Monthly** or **Custom**.
* Click a **KPI card** (Revenue, Cost, Profit, Orders) for the orders behind it.
* Click a **bar** in the comparison chart for that hour's or day's orders.
* Click a **category slice** for the products sold in it.
* Click a **top or low seller** for its sales pattern and orders.
* Inside any list, click an order to open it; **Back** returns to the list.

### 8.6 Admin settings

| Tab | Use it to |
|---|---|
| **Currency & Tax** | Set the USD→KHR rate, display currency, KHR rounding (exact / 100 / 500), VAT |
| **Store & Receipt** | Shop name, address, phone, Wi-Fi, footer message, logo, 58 / 80 mm paper, live receipt preview |
| **KHQR & Payments** | Bank, account, KHQR image, make payment proof mandatory |
| **Staff & Shift** | Staff and PINs, active cashier, opening cash, shift summary, Z-Report |
| **Sheets & Backup** | Sheet and Drive folder IDs, JSON backup / restore, reset demo data |

### 8.7 Good habits

* Update the **exchange rate** when it changes; old receipts keep their own rate.
* Do a **JSON backup** weekly (Admin → Sheets & Backup) if you use Plan B.
* Never share the personal shop link in Plan A: **the link is the password**.

---

## 9. Deployment (Google Apps Script)

Full sales-side detail is in `04_DEPLOYMENT_GUIDE.md.docx`. Summary:

### Common steps

1. Create an Apps Script project. Add `Code.gs`, and four HTML files named exactly `index`, `app`, `i18n`, `styles` from the `Appscript/` folder.
2. **Project Settings → Show "appsscript.json" manifest file**, then paste `appsscript.json` (V8 runtime, `Asia/Phnom_Penh`).
3. **Deploy → New deployment → Web app**: *Execute as* **Me**, *Who has access* **Anyone**. Authorise Sheets and Drive.

> ⚠️ **Never** use `<link href="styles.css">` or `<script src="app.js">` inside the Apps Script files. They must be `<?!= include('styles'); ?>`, `<?!= include('i18n'); ?>`, `<?!= include('app'); ?>`.

### Plan A: monthly SaaS

1. Create a Google Sheet from `POS_License_Manager.xlsx` (keep the header row: `Shop_Code, Shop_Name, Owner_Gmail, Sheet_ID, Drive_Folder_ID, Status, Expiry_Date, Notes, Access_Token`).
2. In `Code.gs` set `DEPLOYMENT_MODE = 'SAAS'`, `LICENSE_SHEET_ID`, `RENEWAL_SUPPORT_CONTACT`, `RENEWAL_KHQR_INSTRUCTIONS`.
3. Run **`setupNightlyTrigger`** once (backs up every active shop to `POS_Auto_Backups`, keeps 30 days).
4. **Add a shop:** fill `NEW_SHOP` (code, name, owner email, expiry `yyyy-MM-dd`) and run **`provisionShop`**. It creates the shop's 8-tab database and photo folder and prints the personal link `…/exec?shop=CODE&key=<64 chars>` in the execution log. Send that link to the owner.
5. **Renew:** change `Expiry_Date` (and `Status` to `Active`) in the licence sheet; it applies within about a minute. **Suspend:** set `Status` to anything else. **Replace a leaked link:** paste a new long random value in `Access_Token`.

### Plan B: one-time licence

1. The owner uploads `Jamoon_POS_DB.xlsx` to their Drive and opens it with Google Sheets.
2. In that Sheet: **Extensions → Apps Script**, add the files, set `DEPLOYMENT_MODE = 'STANDALONE'` (or paste the Sheet ID into `STANDALONE_SHEET_ID` if the script was created elsewhere).
3. Deploy as a web app and give the owner the link. No licence lock applies.

### Publishing an update

**Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy.** The `/exec` URL stays the same.

---

## 10. Data model

### 10.1 Google Sheet tabs

```mermaid
erDiagram
    CATEGORIES ||--o{ PRODUCTS : groups
    PRODUCTS }o--o{ INVENTORY : "recipe BOM in recipe_json"
    PRODUCTS }o--o{ MODIFIERS : "rules in modifiers_json"
    ORDERS ||--|{ MOVEMENTS : "ref_order_id"
    INVENTORY ||--o{ MOVEMENTS : item_id
    STAFF ||--o{ ORDERS : cashier
    CATEGORIES { string id PK }
    PRODUCTS { string id PK  string category_id FK  string name_en  string name_kh  number price  string image_url  string modifiers_json  string recipe_json }
    MODIFIERS { string id PK  string name_en  string name_kh  string type  string rules_json }
    INVENTORY { string id PK  string unit  number stock  number min_stock  number cost_per_unit }
    ORDERS { string id PK  string created_at  string cashier  string status  number total  string payment_method  string items_json }
    MOVEMENTS { string id PK  string item_id FK  number change_qty  number balance_after  string reason  string ref_order_id }
    STAFF { string id PK  string name  string pin  string role }
```

| Tab | Columns |
|---|---|
| `Settings` | key, value, description |
| `Categories` | id, name_en, name_kh, sort_order, active |
| `Modifiers` | id, name_en, name_kh, type, required, rules_json |
| `Products` | id, category_id, name_en, name_kh, price, image_url, daily_limit, daily_remaining, modifiers_json, recipe_json, active |
| `Inventory` | id, name_en, name_kh, unit, stock, min_stock, cost_per_unit, updated_at |
| `Orders` | id, order_number, created_at, cashier, status, subtotal, discount, tax, total, payment_method, items_json, note, voided_at, void_reason |
| `Movements` | id, timestamp, item_type, item_id, item_name, change_qty, balance_after, reason, ref_order_id, actor |
| `Staff` | id, name, pin, role, active |

**`Modifiers` rows:** `type = 'addon'` is a topping; `rules_json = {"price":0.5,"cost":0.14,"active":true,"imageUrl":"https://…"}` (**`imageUrl` is the topping photo; no new column was needed**). `type = 'group'` is a custom option group; `rules_json = {"multi":false,"choices":[…]}`.

### 10.2 In-memory `state` (what `app.js` works with)

```js
state = {
  settings:   { lang, currencyMode: 'USD'|'KHR'|'BOTH', exchangeRate, khrRounding: 1|100|500,
                vatEnabled, vatRate, shopName, shopAddress, shopPhone, shopWifi, receiptFooter,
                shopLogo, bankName, accountName, accountNo, khqrImage, requireProof,
                activeCashier, openingCash, sheetId, driveFolderId, ...receipt options (rc*) },
  categories: [{ id, name, nameKh, icon, color, sort }],
  products:   [{ id, sku, name, nameKh, categoryId, price, cost, imageUrl, status, soldOut,
                 stockMode: 'unlimited'|'limited', dailyQty, prepTime, baristaNotes,
                 rules: { size, sugar, ice, milk, toppings }, groups: [optionGroupId],
                 recipe: [{ invId, qty }] }],
  modifiers:  [{ id, name, nameKh, price, cost, active, imageUrl }],          // toppings
  optionGroups: [{ id, name, nameKh, multi, required, choices: [{ id, name, nameKh, price, cost }] }],
  inventory:  [{ id, name, nameKh, packName, unitsPerPack, baseUnit, packCost, unitCost,
                 stock, minPar, expiryDate, supplier, batchNo, location, imageUrl }],
  movements:  [{ id, date, invId, invName, type: 'in'|'waste'|'sale'|'void', qtyDelta, unit, costUSD, note }],
  orders:     [{ id, createdAt, dateStr, hour, orderType, cashier, paymentMethod: 'Cash'|'KHQR',
                 status: 'Paid'|'Void', items: [cartLine], subtotal, discountPct, discountAmt, taxAmt,
                 totalUSD, costTotal, exchangeRate, totalKHR, tenderedUSD, tenderedKHR, changeUSD,
                 payCurrency, proofUrl, note }],
  staff:      [{ id, name, role, pin }],
  cart: [...], parkedOrders: [...]
}
```

Local storage key: `jamoon_pos_state_v4` (plus `_<SHOP_CODE>` in Plan A so shops on one device never mix; the old `kopi_pos_state_v4` is migrated automatically).

---

## 11. Developer & AI-assistant guide

> This section is written so that a developer or another AI can understand the project quickly and change it safely.

### 11.1 Mental model

* Single IIFE in `app.js` / `<script>` in `app.html`. Module-level `state` (data) and `ui` (view filters, selected tabs) objects.
* Rendering is **string templates → `innerHTML`**, followed by re-binding event handlers (`$$('[data-…]').forEach(b => b.onclick = …)`). There is no virtual DOM. After changing data call `saveState()` then the matching `render…()`.
* Pop-ups are created by `openModal(html, size)` (sizes: default, `'modal-sm'`, `'modal-lg'`); `closeModal()` closes. Any element with `data-close-modal` closes it (delegated handler in `bindEvents`).
* Views: `pos`, `dashboard`, `analytics`, `menu`, `inventory`, `history`, `admin`. `switchView()` → `renderActiveView()`.

### 11.2 Function index (by area)

| Area | Functions |
|---|---|
| Utilities | `$`, `$$`, `uid`, `esc` (always escape user text), `isoDate`, `daysAgoDate`, `daysUntil`, `t(key)` (i18n), `localized(item, field)` (picks `nameKh` in Khmer) |
| Currency | `toKHR`, `fmtUSD`, `fmtKHR`, `fmtMoney`, `fmtMoneyStack`, `chartScaleValue` |
| Images | `compressImageFile`, `uploadPhoto` (Drive in cloud mode, data-URL otherwise), `window.__posImgFallback` |
| State / sync | `saveState`, `buildSeedState`, `syncTableToSheets`, `hydrateFromSheetState`, `runGAS`, `hasGAS` |
| POS | `renderPOS`, `handleProductTap`, `openCustomizeModal`, `addCartLine`, `calcCartTotals`, `renderCart`, `openCheckoutModal`, `finalizeOrder`, `buildReceiptHtml`, `openReceiptModal`, `openQuickStockModal` |
| Dashboard | `getDashDateRanges`, `filterPaidOrders`, `sumOrders`, `renderDashboard` |
| **Detail pop-ups** | `openOrderDetailModal(order, backFn?)`, `openInvDetailModal(item)`, `openDashListModal(...)`, `openDashProductModal(...)`, `openDashCategoryModal(...)`, `ordersTableHtml`, `bindInvRows`, `voidOrderById` |
| Analytics | `renderAnalytics`, `productSalesInsight`, `salesInsightHTML`, `openProductInsightModal` |
| Menu | `renderMenu`, `openProductModal`, `openCategoryModal`, `openOptionGroupModal`, `openModifierModal` (**topping photo**) |
| Inventory | `renderInventory`, `openInvItemModal`, `openInvAdjustModal`, `quickRestockCase`, `formatPackStock` |
| History | `renderHistory` |
| Admin / export | `renderAdmin`, `exportCSV`, `exportWorkbookWithCharts`, `downloadBlob` |
| Licence (Plan A) | `verifyLicense`, `startLicenseGuard`, `showLicenseLock`, `showGraceBanner` |
| Server (`Code.gs`) | `doGet`, `include`, `checkLicense`, `getInitialState`, `saveOrder`, `voidOrder`, `saveTable`, `uploadImageToDrive`, `setupDatabase`, `provisionShop`, `setupNightlyTrigger`, `dailyBackup` (owner-only functions use `assertOwner_()`) |

### 11.3 How the new detail features are wired

* **History:** `renderHistory()` renders rows as `<tr class="row-click" data-hist-row="ID">`; a delegated binder opens `openOrderDetailModal`. Clicks on inner `<button>`s are ignored so Receipt / QR Proof / Void keep working. The old inline void code was extracted to `voidOrderById(id)` so both the list and the pop-up use it.
* **Inventory:** rows / movement rows / alert cards carry `data-inv-row="INVENTORY_ID"`; `bindInvRows()` opens `openInvDetailModal`.
* **Dashboard:** KPI cards get `.clickable`; Chart.js `onClick` handlers read the clicked element index and look it up in `bucketsA` / `bucketsB` (orders per bar) or `state.categories[index]`; rankings carry `data-dd-prod`. Drill-down pop-ups call `openOrderDetailModal(order, backFn)` so **Back** re-draws the previous list.
* **Topping photo:** `modifier.imageUrl`. Edited in `openModifierModal` (file input `#mm-file` → `uploadPhoto(file, 320, 'topping')`). Persisted to Sheets inside `Modifiers.rules_json.imageUrl` (`syncTableToSheets`) and read back in `hydrateFromSheetState`. In `openCustomizeModal` the image is **stripped** from the topping copy that goes into the cart so orders don't carry photos.
* **Translations:** new keys live under `detail.*` in `i18n.js`, `i18n.html`, `en.json`, `kh.json`.

### 11.4 Rules that must not be broken

1. **Apps Script includes:** use `<?!= include('name'); ?>` only. Never `<link>` / `<script src>` to local files in `Appscript/`. `styles.html` wraps CSS in `<style>`, `i18n.html` / `app.html` wrap JS in `<script>`.
2. **Edit both copies.** A feature change goes into `app.js` **and** `Appscript/app.html` (and `styles.css` **and** `Appscript/styles.html`, `i18n.js` **and** `Appscript/i18n.html`). `Appscript/*.html` files use CRLF line endings; keep them.
3. **Server calls carry credentials.** Always pass `SHOP_AUTH` (`{code, key}`) as the first argument of `runGAS(...)`. Apps Script functions without a trailing `_` are callable from the web page, so owner-only ones must keep `assertOwner_()`.
4. **USD is the base.** Store money in USD; convert with `toKHR(usd, rate)`; save `exchangeRate` on each order.
5. **Escape everything** rendered with `innerHTML` using `esc()`.
6. **Images need a fallback:** `onerror="window.__posImgFallback(this, 'label')"` on every `<img>`.
7. **i18n:** add every new string to **both** `en` and `kh` and use `t('section.key')`. Keep `html[lang="kh"]` line-height rules.
8. **Touch targets** ≥ 44 px; flat surfaces with hairline borders (`--border-hairline: #E5E0D8`); use the `.tabular` class on numbers.
9. **Printing:** keep the `@media print` rules so only `#print-receipt-area` (80 / 58 mm) prints.
10. **Excel export:** prefetch images in parallel with a 1.2 s timeout (`Promise.race`) so exports never hang.
11. **Photo size:** compress before saving (Sheets cells hold at most 50,000 characters; in cloud mode photos go to Drive and only the URL is stored).

### 11.5 Recipes for common changes

| I want to… | Do this |
|---|---|
| Add a UI text | Add the key under the right section in `i18n.js` + `i18n.html` + `en.json` + `kh.json`, use `t('…')` |
| Add a field to toppings | Add to `openModifierModal`, the table in `renderMenu`, `syncTableToSheets` / `hydrateFromSheetState` (inside `rules_json`, no schema change) |
| Add a Sheet column | Update `DB_SCHEMA` in `Code.gs`, the template `.xlsx`, `syncTableToSheets` and `hydrateFromSheetState` |
| Add a new detail pop-up | Write `openXxxDetailModal`, give rows `class="row-click" data-xxx-row`, bind them after rendering, use `.detail-grid` / `dItem()` for layout |
| Add a dashboard drill-down | Reuse `openDashListModal(title, subtitle, orders, extraHtml, afterDraw)` |
| Change the demo data | `buildSeedState()` |

### 11.6 Known limitations

* The two front-end copies are separate files and can drift. A build step that generates `Appscript/*.html` from the root files would remove this risk.
* The Z-Report button shows a summary toast only.
* Cloud sync uses whole-table writes (`saveTable`) for catalogue data; concurrent edits from two tablets are last-write-wins. Orders use `saveOrder` with a script lock.
* Multi-terminal real-time sync is on the roadmap.

---

## 12. Troubleshooting

| Message / symptom | Cause and fix |
|---|---|
| "Shop link required" | The link is missing `?shop=` or `&key=`. Send the full personal link |
| "Invalid shop link" | Wrong shop code / key, or no `Access_Token` in the licence row |
| Lock screen: "Subscription renewal required" | Expired or suspended. Update `Expiry_Date` / `Status` in the licence sheet |
| "Missing the Access_Token column" | Add the `Access_Token` header to the licence sheet |
| "No Sheet_ID configured" | Fill the shop's `Sheet_ID` (`provisionShop` does it) |
| "needs this script to be created from inside the owner's Google Sheet" | Create the script from the Sheet (Extensions → Apps Script) or set `STANDALONE_SHEET_ID` |
| Blank page in Apps Script | A file is not named exactly `index`, `app`, `i18n`, `styles`, or `<link>`/`<script src>` was used |
| Icons show as words (`close`, `receipt_long`) | The Material Symbols font was blocked (no internet). Reconnect |
| Images missing | Offline / blocked image host: a placeholder is drawn automatically |
| "Loaded offline cache (Sheets unavailable)" | No connection to Google; work continues and syncs later |
| Photo upload: "Drive upload failed, using local image" | Drive permission or quota; the photo is kept locally. Re-authorise the script and retry |
| `npm test` cannot launch a browser | Run `npx playwright install chromium` |

---

## 13. Roadmap

| Phase | When | Goals |
|---|---|---|
| 1 Core & launch | Q4 2026 | Dual-currency engine, BOM and COGS, offline + Sheets sync, 80 mm printing, licence lock ✅ |
| 2 Hardware & multi-terminal | Q1 2027 | Multi-tablet live sync, barcode scanner, customer display, loyalty points |
| 3 Accounting & AI | Q2 2027 | Auto purchase orders, demand forecasting, QuickBooks / Xero export, multi-branch menus |
| 4 Kitchen & self-order | Q3 2027 | Kitchen display, table-QR ordering with KHQR, delivery-platform webhooks |

Business model, pricing and licensing details: `03_ROADMAP_AND_BUSINESS_LOGIC.md.docx`.

---

## 14. Changelog

### Latest update

* **Order History:** click any order (or **Details**) to open full order detail; void directly from it.
* **Inventory:** click any stock item, movement or alert to open a full item detail with recipes and movements.
* **Dashboard:** KPI cards, chart bars, category slices and top / low sellers are now clickable with drill-down pop-ups and a **Back** button.
* **Toppings:** photo support with device upload (resized, Drive-backed in cloud mode) and display in the toppings table and POS topping buttons.
* **Quality:** Khmer + English text for every new label; new Playwright end-to-end tests (`npm test`); this README.

---

<div align="center">

**Jamoon POS** · Made for Phnom Penh cafes ☕

</div>
