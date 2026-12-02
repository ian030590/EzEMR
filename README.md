# EzEMR

[English](README.md) | [Traditional Chinese](README.zh-TW.md)

[![HTML5](https://img.shields.io/badge/HTML5-single_file-E34F26?logo=html5&logoColor=white)](EzEMR.html)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)](EzEMR.html)
[![Local files](https://img.shields.io/badge/Storage-local_CSV_%2F_PDF-2C3E50?logo=files&logoColor=white)](EzEMR.html)
[![GitHub issues](https://img.shields.io/github/issues/ian030590/EzEMR?logo=github)](https://github.com/ian030590/EzEMR/issues)
[![Full CI](https://img.shields.io/github/actions/workflow/status/ian030590/EzEMR/check-i18n.yml?branch=main&label=full%20CI&logo=githubactions)](https://github.com/ian030590/EzEMR/actions/workflows/check-i18n.yml)

Open [EzEMR.html](EzEMR.html) in desktop Chrome or Edge to keep rehabilitation records in a local folder. The bilingual app works offline.

[Try the browser demo](https://ian030590.github.io/EzEMR/) with eight fictional clients. Changes stay in your browser. Use fictional data only.

## ▶ Quick start

1. Download `EzEMR.html` to a local folder on your computer and open it in desktop Chrome or Edge from your file manager.
2. Select **English** in the language selector. Traditional Chinese is the default, and the browser remembers your choice. Switching languages preserves the current SOAP draft.
3. The first screen explains that records stay in a folder on this computer and are never sent over the internet. Choose **First time: help me set up** for a new collection. When first saving a client, select where to create the record folder and allow editing; the app creates `Data` there. Choose **I already have a record folder** for existing records. **Where files are kept (advanced)** is collapsed until you need filenames and folder details. You can change the location later under **File → Storage location**.
4. Choose **New client** and enter the name, medical record number, and other details. **Help → Quick start** explains the workflow even before connecting a folder. To practise with fictional data, use **Help → Load example client (demonstration data)** or the same button on the welcome screen. Use a separate practice folder to keep edits separate from real records.
5. Select a client, start a new record and complete the four SOAP sections.
6. Choose **Save**, or press `Ctrl+S` / `⌘S`. The session CSV, PDF, and TXT files are written to that client's folder.
7. When reopening the HTML, the app reconnects to the previously selected record folder if the browser still grants access. Otherwise, the first screen offers to reconnect that folder or choose another one.

The browser requires you to select and authorize a folder. It cannot infer the HTML file's directory and write beside it automatically. The default `Data` folder is created inside the location you select at the first save.

If the browser cannot save straight to a folder, the empty workspace explains that every save downloads a file for you to keep. Use Chrome or Edge on a desktop or laptop for direct folder saving. Connect the record folder each time you open the app; when permission remains available, the browser can reconnect automatically.

## Writing and reviewing a record

Select the client and choose **New record**. Confirm the date, visit number, record type, clinician, duration and next visit. Write under today’s date in Subjective, Objective, Assessment and Plan. Earlier entries appear below. The phrase menu inserts text at the caret. Use **Settings → Manage phrases** to edit your own phrases. Save with the toolbar or Ctrl/⌘+S.

The dashboard shows the latest visit’s SOAP, attendance and next visit. Open Rehabilitation records to expand, edit, copy, export or delete a record. Progress tracking searches dated entries by text and date range. Excel exports include the Clients and SOAP timeline sheets.

## ⌨ Menus and keyboard shortcuts

| Control | Purpose |
| --- | --- |
| File | Save, import CSV/Excel/backups or a legacy SOAP folder, choose a storage location, open or reload a record folder, and set up a synced copy folder. |
| Client | Create or edit clients and add rehabilitation records. |
| Settings | Manage personal SOAP phrases, choose required profile fields and switch appearance. |
| Help | Open the seven-step Quick start guide, Keyboard shortcuts, or the existing example client action. Help is available before a folder is connected. |
| Patient header | Add a record or edit the selected client's details. |
| Toolbar | Import and open the export menu. Save, copy-note, and cancel actions appear while editing. |
| Export | Export one client's Excel workbook, all clients' Excel workbook, `clients.csv`, or a full JSON backup. |
| Ctrl+S / ⌘S | Save the current record. Disabled when there is no record to save. |
| Ctrl+O / ⌘O | Open a record folder. |
| Arrow keys, Enter, Escape, Tab | Navigate menus; Escape closes a menu or dialog. |

### Required profile fields

Open **Settings → Profile fields...** to select required fields for every patient in the current record folder, or every patient in browser storage. The catalog has 14 fields: name, medical record number, national ID number, date of birth, sex, smoking, alcohol use, betel nut use, occupation, religion, chronic conditions, phone, address, and allergies. Name and medical record number are selected by default. National ID number, religion, phone, and address remain available for ordinary patient records and contact details. Existing values and required-field selections remain intact when opening settings or backups.

Selected fields are required when saving patient details or rehabilitation records. Other fields remain available under **Other profile details (optional)**; a phone number or occupation can be entered without making it mandatory for everyone. Existing records remain readable after a new requirement is added; an incomplete patient profile must be completed before writing records, with the current SOAP draft preserved. An unnamed patient is shown with a generated display label; this does not replace stored data. Folder settings are saved in `settings.json`; browser storage keeps its own settings. Full JSON backups include the settings. CSV retains the existing column schema and stores added profile values in its existing extra-fields payload.

## 💾 Storage and file formats

No absolute record-folder path is hard-coded in the HTML, and selecting a storage location does not modify the HTML file. Records are saved beside the HTML or in another local folder you choose.

Example folder layout when using the default `Data` location. `<record-type>` represents the record-type label saved in the filename:

```text
EzEMR/
  EzEMR.html
  Data/
    clients.csv
    MRN-001/
      2026-10-30_S01_<record-type>.csv
      2026-10-30_S01_<record-type>.pdf
      2026-10-30_S01_<record-type>.txt
      2026-10-31_S02_<record-type>.csv
      2026-10-31_S02_<record-type>.pdf
      2026-10-31_S02_<record-type>.txt
```

Client folders use the medical record number, or the name if no number is provided. Session filenames use the date, session number, and record-type label. Existing filenames stay unchanged when the interface language changes.

| File | Contents and behavior |
| --- | --- |
| `clients.csv` | One row per client: ID, folder name, name, medical record number, dates of birth and onset, diagnosis, referral reason, surgery history, assessment and rehabilitation templates, creation date, and extra fields. Nested values occupy a single CSV cell as JSON. |
| Session `.csv` | One row per field with columns `schema_version`, `section`, `field`, `type`, and `value`. Preserves numbers, nulls, checkbox states, symptoms, assessments, COPM, and training data for re-import. For example, section `session` and field `/subjective` store the subjective note. |
| Session `.pdf` | A4 image-based document with line wrapping and pagination for reading and printing. Text cannot be selected or searched; use CSV for searching and analysis. |
| Session `.txt` | The same note as plain text, written in the interface language used when saving. It is rewritten with every save and is not read back; use CSV for re-import. |

CSV files use UTF-8 with a BOM for Chinese text and Excel compatibility. Creating, editing, configuring, or deleting a client updates `clients.csv`; no separate JSON database is required.

A new session creates CSV, PDF, and TXT files. Editing a session updates those files. Filenames remain fixed after the first save, even if the date or session number changes; the file contents contain the current values. Different records with the same base filename receive a numeric suffix to avoid overwriting each other.

### Remembered folder access

The browser remembers the selected main and optional copy folders in IndexedDB as file-system handles. These folder references are not written into `EzEMR.html` or included in JSON backups. At startup, the app reopens a remembered main folder when access is still granted; otherwise, the first screen offers to reconnect it. Use **File → Open record folder** to switch folders.

`Data` is a fixed default subfolder name, not a fixed path. The app creates or opens it inside the parent folder you select at the first save. To place it beside the HTML, select the folder containing `EzEMR.html`. To reopen existing records, select `Data` itself, or whichever folder contains `clients.csv`.

Another browser, browser profile, or computer needs its own folder selection and permission. Clearing browser data removes remembered folder access and records kept in browser storage, but leaves saved files in your local record folders intact.

### Change the storage location

Open **File → Storage location**. You may select the folder containing the HTML to keep `clients.csv` beside it, use `Data`, or select another local folder. Select the folder containing `clients.csv` for existing records, or an empty folder for a new collection. Switching locations reads the new folder and leaves the old files in place; it does not move or copy records automatically.

### Reload local records

The app reads and writes files in the local folder you select. After modifying those files outside the app, choose **File → Reload folder** to load the changes.

### Update the app or move records

To update the app, save any draft and keep the complete record folder, or export a full JSON backup if you use browser storage. Replace `EzEMR.html`, then reconnect the existing record folder or restore the backup if needed. Moving the HTML does not move local record folders.

To move records to another folder or computer, save any open draft and use either method:

- Copy the complete record folder, including `clients.csv` and all client subfolders. On another computer, also copy `EzEMR.html`. Open the HTML and choose **File → Open record folder**, selecting the copied folder containing `clients.csv`. This preserves the existing files and filenames.
- Choose **Back up all data**, then copy the backup and, if needed, `EzEMR.html` to the destination. Open the HTML, select an empty destination record folder, and use **Import** to restore the backup. Restoration writes client data and creates session CSV, PDF, and TXT files in the selected folder.

If you use a second copy folder, configure it again in the destination browser.

### Password-encrypted backups and restore review

Choose **Export → Back up all data (with a password)**, enter a password of at least 12 characters twice, and save the downloaded `.encrypted.json` file. Keep the password separately; there is no password recovery. Backups contain saved records, so save an open draft first. The regular **Back up all data** option remains available.

Use **Import** for either backup format. Encrypted backups ask for their password before showing the review. Check the client and record counts, then choose **Restore backup**. If existing IDs match, review the overwrite counts and tick the agreement before continuing. Profile field settings are restored when included, while existing records absent from the backup remain in place. Cancel and Escape leave stored data unchanged. Duplicate medical record numbers and client IDs associated with different medical record numbers stop the entire restore before writing.

Encryption runs entirely in the browser and applies to the encrypted backup file. The app does not save the password. Local CSV, PDF, TXT, Excel, regular JSON backups and browser records remain unencrypted. A write error stops restoration; earlier completed writes may remain, so retain a separate backup before replacing existing data. See the [local data contract](DATA_FORMAT.md) for formats, encryption parameters and compatibility boundaries.

## Offline use and browser storage

The generated HTML embeds Metro UI 5.1.20, its CSS, fonts and icons, SheetJS Community Edition 0.20.3 for Excel imports, and xlsx-js-style 1.2.0 for styled exports. Local vendor files, licenses and provenance are checked before building. No CDN or application package installation is needed. Record editing, supported imports and exports work offline.

A restrictive content policy and early privacy guard block network requests, remote scripts, frames, workers and form submissions. Downloads use local Blob URLs. EyeDot mode help shows a selectable documentation URL in a tooltip; the app does not navigate to an external site. There is no remote fallback when an embedded library is unavailable.

Browsers without folder access use browser storage instead. Each saved session then downloads a ZIP containing its CSV and PDF inside a folder named after the medical record number, the client name, or the internal client identifier when both are blank. Extract and merge these files into your record folders manually; this mode does not update a fixed folder on disk.

Browser storage is not a replacement for downloaded files or backups. Clearing browser data removes the records kept there.

## License

EzEMR is released under the [MIT License](LICENSE).


[Data format](DATA_FORMAT.md) · [User manual in Traditional Chinese](USER_MANUAL.zh-TW.md)

## Build and verification

No package installation is needed to use the generated application. Development builds require only Node.js; no package installation or network access is needed to build. Edit `src/` and keep upstream dependencies in `vendor/`; never edit generated `EzEMR.html`. Open `src/index.html` for local-folder development, or build a standalone file:

```sh
node scripts/build.cjs
node scripts/build.cjs --check
node scripts/build.cjs --output .tmp/preview/EzEMR.html
```

The first command publishes the root `EzEMR.html`. `--check` reports whether it matches current sources without writing it. `--output` builds an isolated preview under `.tmp/`. Tests always build current sources into isolated artifacts and do not require a previously published file to be current. Development checks also require Acorn, Playwright with Chromium, and Python with `pypdf` and `PyMuPDF`; see [tests/VERIFICATION.md](tests/VERIFICATION.md).

After installing the test dependencies, enable the Git hook once per checkout:

```sh
git config --local core.hooksPath .githooks
```

Every `git push` then builds `EzEMR.html` before running `node tests/run-ci.cjs`. GitHub Actions follows the same build-and-test sequence and uploads the resulting HTML artifact. Sources are authoritative; CI does not require a committed generated file to match before building. Any failure stops the remaining steps and blocks the local push. New `.cjs` and `.py` scripts directly under `tests/` are included automatically. The runner builds one `.tmp/ci/EzEMR.html` snapshot for the suite; focused tests build their own process-local copy through `tests/lib/app.cjs`. The Excel test component is extracted from the verified local bundle without downloading it.

Every interface feature must include both Traditional Chinese and English. The translation gate rejects untranslated source text, new one-language labels, incomplete built-in label pairs, and Chinese text in this English README. New feature screens and states must also be covered by the bilingual browser tests, as required by [AGENTS.md](AGENTS.md).

`.tmp/` is ignored by Git. It holds generated test applications, previews, results, screenshots and exported synthetic files; these files are not required to use the distribution.

The tests fail if client records are embedded in `EzEMR.html`. They create synthetic clients in isolated browser contexts. `imports.cjs` also opens the published HTML directly from disk, then uses separate folders for synthetic Excel and legacy SOAP imports. Its bilingual checks cover import reports, errors, source labels, dates, duplicate records, and archive exclusion. Native operating-system folder dialogs and clinical suitability are outside automated coverage.

The translation gate excludes non-executable JSON data and verifies embedded Metro and Excel libraries against pinned SHA-256 hashes. Application scripts, import messages, accessible names, and built-in assessment label pairs remain subject to translation checks. Sheet names and column headers of the source workbook are data identifiers and stay unchanged in both languages. Regression probes confirm that untranslated UI and modified vendor scripts still fail the gate.
