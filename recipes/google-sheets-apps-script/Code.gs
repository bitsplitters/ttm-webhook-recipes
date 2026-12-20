/**
 * Team Tasks Manager → Google Sheets, with no service in between.
 * Deploy as a web app: Execute as "Me", Who has access "Anyone". See README.md in this folder.
 */
const SECRET = 'change-me-to-a-long-random-string';
const TAB = 'TTM';

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  if (data.secret !== SECRET) return ContentService.createTextOutput('ignored');

  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(TAB) || book.insertSheet(TAB);
  if (sheet.getLastRow() === 0) sheet.appendRow(['When', 'State', 'Task', 'List', 'User', 'Channel']);
  sheet.appendRow([data.when, data.state, data.task, data.list, data.user, data.channel].map(plain));
  return ContentService.createTextOutput('ok');
}

/** Text typed in Discord stays text: a leading =, +, - or @ would make it a formula. */
function plain(value) {
  const text = value == null ? '' : String(value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}
