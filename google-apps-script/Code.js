// Google Apps Script for Shiksha Ke Sipahi Campaign
// This script creates dynamic forms and serves interactive web pages

function doGet(e) {
  // Serve different pages based on URL parameters
  var page = e.parameter.page || 'index';
  
  switch(page) {
    case 'index':
      return HtmlService.createHtmlOutputFromFile('Index');
    case 'teacherForm':
      return HtmlService.createHtmlOutputFromFile('TeacherForm');
    case 'studentForm':
      return HtmlService.createHtmlOutputFromFile('StudentForm');
    case 'visionWall':
      return HtmlService.createHtmlOutputFromFile('VisionWall');
    case 'freedomTree':
      return HtmlService.createHtmlOutputFromFile('FreedomTree');
    case 'admin':
      return HtmlService.createHtmlOutputFromFile('AdminDashboard');
    default:
      return HtmlService.createHtmlOutputFromFile('Index');
  }
}

function doPost(e) {
  // Handle form submissions
  var formData = e.parameter;
  var formType = formData.formType;
  
  if (formType === 'teacher') {
    saveTeacherSubmission(formData);
    return HtmlService.createHtmlOutputFromFile('ThankYouTeacher');
  } else if (formType === 'student') {
    saveStudentSubmission(formData);
    return HtmlService.createHtmlOutputFromFile('ThankYouStudent');
  }
  
  return HtmlService.createHtmlOutput('Error: Unknown form type');
}

function saveTeacherSubmission(data) {
  // Save teacher submission to Google Sheets
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('TeacherSubmissions') || 
              SpreadsheetApp.getActiveSpreadsheet().insertSheet('TeacherSubmissions');
  
  // Create headers if they don't exist
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Name', 'School', 'Vision', 'Sankalp', 'VideoURL']);
  }
  
  // Append the data
  sheet.appendRow([
    new Date(),
    data.name,
    data.school,
    data.vision,
    data.sankalp,
    data.videoURL || 'None'
  ]);
  
  // Send certificate email
  sendCertificateEmail(data.name, data.email, 'teacher');
}

function saveStudentSubmission(data) {
  // Save student submission to Google Sheets
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('StudentSubmissions') || 
              SpreadsheetApp.getActiveSpreadsheet().insertSheet('StudentSubmissions');
  
  // Create headers if they don't exist
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Name', 'School', 'ActivityType', 'Response', 'VideoURL']);
  }
  
  // Append the data
  sheet.appendRow([
    new Date(),
    data.name,
    data.school,
    data.activityType,
    data.response,
    data.videoURL || 'None'
  ]);
  
  // Send certificate email
  sendCertificateEmail(data.name, data.email, 'student');
}

function sendCertificateEmail(name, email, type) {
  // Send a certificate email to the participant
  var subject = 'Shiksha Ke Sipahi: Meri Soch, Mera Sankalp - Certificate of Participation';
  var body = 'Dear ' + name + ',\n\nThank you for participating in the Shiksha Ke Sipahi campaign! ' +
             'Please find your certificate attached.\n\n' +
             'With patriotic regards,\nThe Shiksha Ke Sipahi Team';
  
  // In a real implementation, we would generate and attach the certificate here
  // For now, we'll just send a notification email
  GmailApp.sendEmail(email, subject, body);
}

function getTeacherSubmissions() {
  // Retrieve all teacher submissions for the vision wall
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('TeacherSubmissions');
  if (!sheet) return [];
  
  var data = sheet.getDataRange().getValues();
  var submissions = [];
  
  // Skip header row
  for (var i = 1; i < data.length; i++) {
    submissions.push({
      name: data[i][1],
      school: data[i][2],
      vision: data[i][3],
      sankalp: data[i][4],
      videoURL: data[i][5]
    });
  }
  
  return submissions;
}

function getStudentSubmissions() {
  // Retrieve all student submissions
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('StudentSubmissions');
  if (!sheet) return [];
  
  var data = sheet.getDataRange().getValues();
  var submissions = [];
  
  // Skip header row
  for (var i = 1; i < data.length; i++) {
    submissions.push({
      name: data[i][1],
      school: data[i][2],
      activityType: data[i][3],
      response: data[i][4],
      videoURL: data[i][5]
    });
  }
  
  return submissions;
}

function generateQRCode(text) {
  // In a real implementation, we would use a QR code library
  // For now, we'll return a placeholder
  return 'QR_CODE_PLACEHOLDER_FOR_' + text;
}

function exportToCSV() {
  // Export submissions to CSV format
  var teacherSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('TeacherSubmissions');
  var studentSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('StudentSubmissions');
  
  var csvData = {
    teachers: teacherSheet ? teacherSheet.getDataRange().getValues() : [],
    students: studentSheet ? studentSheet.getDataRange().getValues() : []
  };
  
  return csvData;
}
