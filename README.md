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
