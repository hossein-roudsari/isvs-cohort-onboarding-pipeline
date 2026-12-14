function createStudentFolder_(parentFolderId, folderName) {
  const parentFolder = DriveApp.getFolderById(parentFolderId);
  const studentFolder = parentFolder.createFolder(folderName);
  return studentFolder.getUrl();
}