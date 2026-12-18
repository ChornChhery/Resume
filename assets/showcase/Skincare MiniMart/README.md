# Skincare & Retail POS v26 — Custom Date Range Reporting & Period-Filtered Excel/CSV Exports

## What's New in v26
1. **Custom Date Range Picker on Dashboard & Report (`index.html`, `ReportController.js`)**:
   - Added a **Custom** date range button and inline **From → To** date inputs directly in the Dashboard & Report filter bar alongside `Today`, `7 Days`, `30 Days`, and `All Time`.
   - Dynamically updates all KPIs (Revenue, Gross Profit, Operating Expenses, True Net Profit), charts, Product & Variant Profitability, Staff Sales & Commission (including the staff detail drill-down modal), Operating Expenses log, and Period Orders table.
   - When a **Custom** date range is active on Dashboard, clicking **Z-Report** generates the shift/period summary for that exact custom date range.
2. **Custom Date Filter in Transaction History (`index.html`, `OrderController.js`)**:
   - Added **Custom Date** (`From → To`) filtering to the Transaction History date selector.
3. **Period-Aware Excel (`.xlsx`) & CSV Exports (`ExportService.js`)**:
   - Exporting **Excel (.xlsx)** or **CSV** from Dashboard & Report or Transaction History now exports the exact selected period (including **Custom Date** ranges) across all worksheets (`Period Summary`, `Sales Report`, `Expenses`, and `Product & Variant Profit`), with totals rows and date-stamped filenames.
   - All changes are 100% synchronized between `index.html`/`src/`/`assets/` and `appscript/*.html`.
