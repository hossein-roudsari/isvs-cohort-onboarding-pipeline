function processNewApplicant() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    throw new Error("Sheet not found. Check the tab name.");
  }

  const rowNumber = 2;
  const lastColumn = sheet.getLastColumn();
  const rowValues = sheet.getRange(rowNumber, 1, 1, lastColumn).getValues()[0];

  if (!rowValues[CONFIG.STUDENT_NAME_INDEX]) return;
  // If studentFolder is already created, and cell is populated
  if (rowValues[CONFIG.STUDENT_FOLDER_URL_COL - 1]) return;

  // Create a dedicated subfolder inside ISVS_Cohort_Automation_Dev named YYYY_StudentName,
  const studentName = rowValues[CONFIG.STUDENT_NAME_INDEX].trim();
  const startYear = new Date(rowValues[CONFIG.START_DATE_INDEX]).getFullYear();
  const studentFolderName = `${startYear}_${studentName}`;
  const studentFolderUrl = createStudentFolder_(CONFIG.ISVS_COHORT_AUTOMATION_PROJECT_Folder_ID, studentFolderName);


  // Write the new folder's URL back into the FolderURL column of that row
  sheet.getRange(rowNumber, CONFIG.STUDENT_FOLDER_URL_COL).setValue(studentFolderUrl)
}
