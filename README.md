# Offline CSV Workbench

Offline CSV Workbench is a lightweight, browser-based CSV / TSV viewer for checking tabular data **without changing the original file or its values**.

It runs locally in a web browser. Files are processed in the browser and are not uploaded to a server.

This is the offline (browser) edition of the VS Code extension [CSV Workbench S](https://github.com/shinkai-dev/csv-workbench-s), sharing the same table view, filtering, and encoding detection.

## Purpose

This tool is intended for situations such as:

- Checking a CSV exported from a business system
- Filtering and sorting rows without opening Excel
- Inspecting Shift_JIS / CP932 files without garbled text
- Keeping leading zeros and date-like values exactly as they are
- Quickly preparing a filtered copy of the data

Opening a CSV in Excel can silently convert values: leading zeros disappear and date-like text becomes dates. Offline CSV Workbench treats every value as text, so what you see is what the file contains.

## How to use

1. Open `index.html` directly in a supported desktop browser.
2. Click **ファイルを開く** (Open file), or drag and drop a `.csv` / `.tsv` file into the window.
3. The file is analyzed locally and displayed as a table.
4. Use global search, Excel-like column filters, and sorting to inspect the rows.
5. Export the visible rows as a new timestamped file when needed.

No web server is required for normal local use.

## Main features

### Table viewing

- Open CSV and TSV files as a table in the browser
- Treat the first row as headers or as data
- Resize columns and wrap long cell text
- Keep values as text, so leading zeros and date-like values are not converted
- Render rows in chunks of 500 while scrolling (the file itself is loaded into memory, with a confirmation above 50 MB)

### Search, filtering, and sorting

- Search across all columns
- Filter columns with value checkboxes, with keyword narrowing of the value list
- Use Excel-like text and number filter conditions
- Combine two filter conditions with AND or OR
- Sort by a single column by clicking its header (descending, ascending, original order; blank cells stay last)
- Clear filters and sorting independently

### Encoding and delimiters

- Detect Shift_JIS / CP932, EUC-JP, ISO-2022-JP, and UTF-16 without a BOM automatically, with manual selection as a fallback
- Select UTF-8, UTF-8 BOM, Shift_JIS / CP932, EUC-JP, ISO-2022-JP, UTF-16 LE/BE, or Windows-1252 manually
- Detect comma, tab, semicolon, and pipe delimiters automatically, or select one manually
- The detected encoding and delimiter are shown on screen

### Temporary edits and export

- Double-click a cell to make a temporary edit
- Edited cells are shown in yellow, and edited columns are marked in the header
- Right-click an edited cell to restore its original value
- Export the visible rows with search, filters, sorting, and temporary edits applied
- Exports are downloaded as a new timestamped file, such as `data_20261206-150526.csv`
- Export format, quote mode, BOM, and line endings follow the loaded file by default
- Choose CSV or TSV, quote mode, UTF-8 BOM, and CRLF or LF manually when needed
- The original file is never overwritten

### Display and privacy

- English and Japanese interface
- Dark, Light, and High Contrast themes
- Small, Medium, and Large font sizes
- Settings are saved in the browser (`localStorage`)
- File contents are processed locally; no external server, account, or API is required
- No external libraries and no network access

## Supported file extensions

- `.csv`
- `.tsv`

## Differences from the VS Code extension

| Item | VS Code extension | Offline edition |
| --- | --- | --- |
| Opening a file | Right-click in Explorer / editor, or command palette | Open button or drag and drop |
| Export | Save dialog in VS Code | Browser download |
| Settings storage | VS Code global state | Browser `localStorage` |
| Original-file change notification | Yes (file watcher) | No |
| Panel restore after reload | Yes | No |
| Reload | Re-reads the file from disk | Re-reads the file selected in the browser |

Everything else — table view, search, column filters, sorting, encoding and delimiter detection, temporary edits, and export defaults — behaves the same as the extension.

Note that the browser cannot watch the original file for changes. If the file changes on disk, select it again (or use the reload button, which re-reads the file you selected) to see the latest content.

## Localization

The interface supports Japanese and English.

Japanese is the default language.

## Themes

Dark, Light, and High Contrast themes are available, along with three font sizes.

## Privacy and network behavior

The application is designed for local use.

- Files are processed in the browser.
- File contents are not uploaded to a server.
- No network connection is required.

Because the tool is intended to be used locally, it is suitable for CSV data that should remain on your machine.

## File scope and limitations

The whole file is loaded into memory, and rows are rendered in chunks of 500 while scrolling. Very large files may require substantial browser memory. A confirmation is shown before loading files larger than 50 MB.

Automatic encoding and delimiter detection can occasionally guess wrong, for example with half-width katakana only files. The detected result is shown on screen and can be changed manually.

## Offline project structure

```text
offline-csv-workbench/
├─ index.html
├─ README.md
├─ assets/
│  └─ favicon.svg
├─ css/
│  ├─ app.css
│  └─ theme.css
├─ js/
│  ├─ app.js
│  ├─ csv-parser.js
│  ├─ encoding.js
│  ├─ exporter.js
│  ├─ filter.js
│  ├─ grid.js
│  ├─ i18n.js
│  └─ sort.js
└─ test-data/
```

All files required for the local application are kept within the project. The scripts are plain script tags (no modules), so `index.html` works when opened directly via `file://`.

## Browser usage

The application is intended for modern desktop browsers such as:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox

The normal usage model is to open `index.html` locally and then load a CSV or TSV file.

## Design goal

The goal of Offline CSV Workbench is simple:

> Check a CSV as a table, filter and sort it, and take out only the rows you need — without changing the original file or its values, and without a server.

It focuses on faithful values, reliable encoding detection, and Excel-like filtering in a single offline page.
