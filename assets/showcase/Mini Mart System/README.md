<div align="center">
  <img src="assets/banner.svg" alt="Jamoon POS Banner" width="100%" />

  <br /><br />

  <p>
    <img src="https://img.shields.io/badge/Version-1.0.0-059669?style=for-the-badge" alt="Version" />
    <img src="https://img.shields.io/badge/Bilingual-English%20%7C%20%E1%9E%81%E1%9F%92%E1%9E%98%E1%9F%82%E1%9E%9A-0F172A?style=for-the-badge" alt="Bilingual" />
    <img src="https://img.shields.io/badge/Currency-USD%20%24%20%26%20KHR%20%E1%9F%9B-0D9488?style=for-the-badge" alt="Dual Currency" />
    <img src="https://img.shields.io/badge/Offline--First-100%25%20Local-2563EB?style=for-the-badge" alt="Offline First" />
    <img src="https://img.shields.io/badge/License-MIT-64748B?style=for-the-badge" alt="License" />
  </p>

  <p>
    <a href="#-interface-preview">Interface Preview</a> •
    <a href="#-why-jamoon-pos">Why Jamoon POS</a> •
    <a href="#-core-modules">Core Modules</a> •
    <a href="#-system-architecture">Architecture</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-hardware--shortcuts">Hardware</a>
  </p>
</div>

---

## 🖥️ Interface Preview

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/preview-pos.svg" alt="POS Terminal Preview" width="100%" />
      <br />
      <strong>POS Checkout &amp; Dual-Currency Cart</strong>
      <br />
      <sub>Instant barcode scanning, Retail/Wholesale pricing, and <code>½ Case</code> / <code>1 Case</code> buttons</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/preview-dashboard.svg" alt="Dashboard Preview" width="100%" />
      <br />
      <strong>Sales Overview &amp; Profit Analytics</strong>
      <br />
      <sub>Real-time USD &amp; KHR KPIs, payment method splits, and Chart.js visualizations</sub>
    </td>
  </tr>
</table>

---

## 🏆 Why Jamoon POS?

| Capability | Jamoon POS | Traditional Cloud POS | Spreadsheet / Manual |
| :--- | :---: | :---: | :---: |
| **Monthly Subscription Fee** | **$0 / Forever** | $30 – $120 / mo | $0 |
| **Works Without Internet** | **100% Offline-First** | Limited / Fails | Yes |
| **Native English &amp; Khmer (`ខ្មែរ`)** | **Built-in Live Toggle** | Rarely Supported | Manual |
| **USD (`$`) + KHR (`៛`) Engine** | **Dual-Currency + Rounding** | Single Currency | Error-Prone |
| **Case / Half-Case &amp; WAC Cost** | **Automated** | Paid Add-on | Manual Formulas |
| **80mm Thermal &amp; Barcode Print** | **Zero-Driver Browser Print** | Complex Setup | No |

---

## 🧩 Core Modules

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>1️⃣ POS Checkout Terminal</h3>
      <ul>
        <li><strong>Multi-Mode Scanning:</strong> Supports USB/Bluetooth HID barcode scanners, live webcam scanning (<code>html5-qrcode</code>), and instant SKU/name search.</li>
        <li><strong>Retail vs. Wholesale Tiers:</strong> Switch customer price tiers on the fly with automatic cart recalculation.</li>
        <li><strong>Case &amp; Half-Case Shortcuts:</strong> One-tap <code>+½ Case</code> (<code>កន្លះកេស</code>) and <code>+1 Case</code> (<code>១ កេស</code>) cart buttons.</li>
        <li><strong>Hold / Park Carts:</strong> Park multiple customer baskets and resume them anytime.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>2️⃣ Dual-Currency &amp; Bilingual Engine</h3>
      <ul>
        <li><strong>Global Currency Switcher:</strong> Toggle live across <strong>USD ($)</strong>, <strong>KHR (៛)</strong>, or <strong>Both</strong> on every page.</li>
        <li><strong>Flexible Checkout:</strong> Pay in Dollar, Riel, or Mixed Cash with auto-change calculation, <strong>KHQR</strong> (with compressed slip upload), or <strong>Store Credit</strong>.</li>
        <li><strong>Smart KHR Rounding:</strong> Supports exact (<code>1 ៛</code>), <code>100 ៛</code>, or <code>500 ៛</code> rounding with rate snapshots locked onto every receipt.</li>
        <li><strong>Instant EN / ខ្មែរ Toggle:</strong> Full Khmer UI powered by <code>Noto Sans Khmer</code>.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>3️⃣ Inventory &amp; Stock Control</h3>
      <ul>
        <li><strong>Bulk Case Receiving (WAC):</strong> Receive cases or half-cases and auto-compute <strong>Weighted-Average Unit Cost</strong>.</li>
        <li><strong>Expiry &amp; Low-Stock Alerts:</strong> Real-time badges for <em>Expired</em>, <em>Expiring ≤ 14d</em>, and <em>Low Stock</em> items.</li>
        <li><strong>Stock Adjustments:</strong> Log broken/damaged write-offs, expired disposals, or physical stock count corrections.</li>
        <li><strong>Barcode Sticker Printer:</strong> Print multi-copy EAN-13 / Code128 price labels.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>4️⃣ Dashboard, Analytics &amp; Admin</h3>
      <ul>
        <li><strong>Executive KPIs:</strong> Revenue, Gross Profit, Margin %, Orders, Avg Basket, and Cash/KHQR/Credit totals with custom date filters.</li>
        <li><strong>Excel (.xlsx) Export:</strong> Download formatted workbooks with embedded <code>Chart.js</code> visuals and product thumbnails.</li>
        <li><strong>Partial &amp; Full Returns:</strong> Refund individual items and automatically restock inventory.</li>
        <li><strong>Store Customization:</strong> Manage store logo, KHQR code, custom categories, customer credit limits, staff PINs, and JSON backups.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🔄 System Architecture

```mermaid
flowchart LR
    A[📦 Bulk Case Receive] -->|Auto WAC Cost| B[(🗄️ Local Catalog & Stock)]
    B --> C[🛒 POS Terminal]
    C -->|USB / Camera Scan| D{💳 Checkout}
    D -->|Cash USD/KHR| E[🧾 80mm Receipt Print]
    D -->|KHQR + Slip| E
    D -->|Store Credit| E
    E -->|1:1 Deduction| B
    E --> F[📊 Dashboard & Excel Export]
    E -->|Partial / Full| G[↩️ Returns & Restock]
    G --> B