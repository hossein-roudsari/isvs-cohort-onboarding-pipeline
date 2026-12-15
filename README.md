# ISVS Cohort Onboarding Pipeline (Google Apps Script)

Modular Google Apps Script automation designed for visiting student and research cohort workflows (Google Sheets + Google Drive).

## Current Status (v1 — Milestone 1)
- Reads applicant records from the `Applications` sheet tab with guard clauses for missing sheets, blank rows, and already-processed entries (idempotent execution).
- Formats cohort folders as `YYYY_StudentName` inside a target parent Drive folder via `DriveManager`.
- Writes the generated folder URL back to the tracker sheet.

## Planned Milestones
- Batch processing across all pending rows with single-read/write operations.
- Automated welcome packet generation from a Google Docs template exported to PDF.
- Efficiency log tracking estimated administrative minutes saved per run.
# ISVS Cohort Onboarding Pipeline (Google Apps Script)

Modular Google Apps Script automation designed for visiting student and research cohort workflows (Google Sheets + Google Drive + Google Docs).

## Current Status (v2 — Milestone 2)
- Reads applicant records from the `Applications` sheet tab with guard clauses for missing sheets, blank rows, and already-processed entries (idempotent execution).
- Formats cohort folders as `YYYY_StudentName` inside a target parent Drive folder via `DriveManager`.
- Copies a Google Docs welcome packet template, replaces `{{StudentName}}`, `{{ProgramType}}`, and `{{StartDate}}` (`yyyy-MM-dd`) placeholders via `DocGenerator`, exports a PDF to the student's folder, and cleans up the temporary copy.
- Writes both the generated folder URL and PDF packet URL back to the tracker sheet.

## Planned Milestones
- Batch processing across all pending rows with single-read/write operations.
- Efficiency log (`Telemetry.js`) tracking estimated administrative minutes saved per run.

