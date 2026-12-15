# ISVS Cohort Onboarding Pipeline (Google Apps Script)

Modular Google Apps Script automation designed for visiting student and research cohort workflows (Drive + Sheets + Docs).

## Current Status
- Reads applicant records from the `Applications` sheet tab.
- Formats cohort folders as `YYYY_StudentName` inside a target parent Drive folder via `DriveManager`.
- Copies a Google Docs welcome packet template via `DocGenerator`, exports a PDF to the student's folder, and cleans up the temporary copy.
- Writes both the generated folder URL and PDF packet URL back to the tracker sheet.

## Planned Milestones
- Batch processing across all pending rows with single-read/write operations.
- Efficiency log (`Telemetry.js`) tracking estimated administrative minutes saved per run.

