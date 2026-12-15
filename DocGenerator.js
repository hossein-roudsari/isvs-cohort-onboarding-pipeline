function createWelcomePacket_(templateDocId, destinationFolderId, studentData) {
  const studentFolder = DriveApp.getFolderById(destinationFolderId);
  const studentWelcomeTemplateFile = DriveApp.getFileById(templateDocId).makeCopy(`${studentData.name}`, studentFolder);
  const studentWelcomeDoc = DocumentApp.openById(studentWelcomeTemplateFile.getId());
  
  const studentWelcomeDocBody = studentWelcomeDoc.getBody();
  studentWelcomeDocBody.replaceText("{{StudentName}}", studentData.name);
  studentWelcomeDocBody.replaceText("{{ProgramType}}", studentData.programType);
  studentWelcomeDocBody.replaceText("{{StartDate}}", Utilities.formatDate(new Date(studentData.startDate), Session.getScriptTimeZone(), "yyyy-MM-dd"));
  
  studentWelcomeDoc.saveAndClose();
  const pdfBlob = studentWelcomeTemplateFile.getAs(MimeType.PDF);
  const studentWelcomePdf = studentFolder.createFile(pdfBlob);
  studentWelcomeTemplateFile.setTrashed(true)
  return studentWelcomePdf.getUrl();
}