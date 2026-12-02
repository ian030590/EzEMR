# Local data contract

EzEMR stores and exchanges local files. None of the formats below initiates a network connection. CSV and backup JSON preserve the source record model; they are not FHIR resources, OMOP tables, or openEHR compositions. A receiving system needs an explicit, reviewed mapping.

## Identity and clinical values

Client `id`, session `id`, item IDs and field IDs are stable identifiers. `ref` is the medical record number; names are display values. A session ID is unique within its client. Record validation accepts ASCII alphanumeric identifiers with underscores or hyphens, up to 120 characters, excluding prototype-property names.

Before a backup restore writes any data, EzEMR validates all clients, sessions and optional settings. Duplicate client IDs, duplicate session IDs within a client, and medical record numbers that collide under the application's folder-name normalization are rejected. An incoming client ID cannot refer to a different existing medical record number. These checks establish internal identity consistency; they do not authenticate a person.

Clinical text, custom names, original filenames, option values, units, zero values and missing values retain their source meaning when the interface language changes. Numeric zero is a result; null or an absent field represents missing data. Assessment and training definitions stored with a session describe that session's fields. An assessment with `done: false` or a training item with `on: false` retains its draft data but is excluded from the clinical report and record-text search.

## Dated SOAP text

Each session stores its full Subjective, Objective, Assessment and Plan histories in `subjective`, `objective`, `assessment` and `plan`. A line such as `【20261030】` starts an entry for 2026-10-30. Text before the first header belongs to the session date. A new session starts with today's header and an empty input line above the previous session's complete text. Legacy structured sessions contribute their rendered clinical content under their own dates, newest first. Editing preserves the original structured data alongside the saved text.

The timeline chooses the original session's own-date entry in each column. When only carried copies exist, the most recent record supplies the entry. CSV retains the whole text. The Clients and SOAP timeline Excel sheets provide one client row and one client/date row respectively.

## Local folder files

| File | Contract |
| --- | --- |
| `clients.csv` | UTF-8 roster, schema version `1`, one row per client. Explicit columns include identity, folder, demographics and plans; `extra_fields` retains additional profile fields. Folder names are local path components, not patient identity keys. |
| Session `.csv` | UTF-8 with BOM; columns `schema_version,section,field,type,value`. Version `1`; `section` is `client` or `session`. Nested paths use JSON Pointer escaping (`~0` for `~`, `~1` for `/`). Containers have a typed row and subsequent child rows. |
| Session `.pdf` and `.txt` | Human-readable clinical reports generated from a session. They are not imported as the source record. |
| `settings.json` | Version `1`, with a `requiredFields` array of supported profile field keys. Optional `phrases` maps each SOAP field name to an ordered array of user-entered strings. Missing phrases default to empty. Browser storage and JSON backups use the same settings object. |

Session CSV types are `object`, `array`, `string`, `number`, `boolean` and `null`. Strings that could be spreadsheet formulas receive a reversible leading apostrophe. The reader removes that prefix; consumers should use the supported reader rather than guessing types from the visible cell text. The roster and session CSV have different schemas.

## Plain backup JSON

The current root object has `app: "vision-rehab-notes"`, `version: 2`, an ISO `exported` timestamp, `settings`, and `clients`. Each client includes its `sessions` array. Other client and session properties retain the application's source representation, including custom fields and import provenance.

Version `1` and legacy backups without `app`, `version` or `settings` remain readable. A missing settings object leaves existing settings unchanged. Explicit unknown applications or versions are rejected. A UTF-8 BOM is accepted. This is a saved-data backup; it excludes an unsaved editor draft and remembered folder handles.

The interface reviews counts before writing. Matching client profiles and session IDs require explicit overwrite agreement. Records outside the backup are retained. Included profile settings are restored. Cancellation writes nothing. A storage error stops subsequent writes; the restore is not a transaction spanning all clients. Keep a separate backup before overwriting existing records.

## Encrypted backup JSON, version 1

| Field | Required value or encoding |
| --- | --- |
| `app` | `EzEMR-encrypted-backup` |
| `version` | `1` |
| `cipher` | `AES-GCM` |
| `kdf` | `PBKDF2-SHA-256` |
| `iterations` | `600000` |
| `salt` | Standard Base64 encoding of 16 random bytes |
| `iv` | Standard Base64 encoding of 12 random bytes |
| `data` | Standard Base64 encoding of ciphertext followed by the 16-byte authentication tag |

The plaintext is UTF-8 JSON in the plain backup format above. PBKDF2 uses the exact UTF-8 password, without trimming or Unicode normalization, to derive a non-extractable 256-bit AES key. AES-GCM uses a 128-bit tag and the UTF-8 additional authenticated data `EzEMR-encrypted-backup:1`. A fresh salt and IV are generated for each encryption. Supported metadata is checked before password derivation, including the exact iteration count, to reject unsupported or excessively costly parameters.

The create-backup interface requires at least 12 Unicode characters and confirmation. The application does not persist the password or key. Decryption failure reports a wrong password or damaged file and permits retry or cancellation. Decryption alone does not write data; the decoded backup must also pass record validation and the restore review. The browser's [Web Crypto encryption](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/encrypt) and [key derivation](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/deriveKey) APIs perform these operations locally.

Encryption covers only this backup file. Local clinical files, regular backups, workbooks and browser records remain plaintext. This format provides neither user authentication, role permissions, author signatures nor an immutable audit trail. File access remains subject to the computer's account and folder permissions.

## Future standard mappings

Choose a receiving implementation guide and terminology set before introducing a standards export. Document each source field, target element, unit, missing-data rule, transformation and unmapped field. Preserve original clinical text and provenance separately from mapped codes. Clinical reviewers must approve terminology and measurement mappings, and a suitable independent validator must check the output. A renamed JSON wrapper is insufficient to establish interoperability.

The [research review](RESEARCH_IMPROVEMENTS.zh-TW.md) records the evidence behind these priorities. Automated contract checks are in `tests/backup-safety.cjs`, `tests/import-identity.cjs`, `tests/imports.cjs`, `tests/profile-storage.cjs` and the existing CSV/export tests. They run through the shared CI runner and pre-push hook.
