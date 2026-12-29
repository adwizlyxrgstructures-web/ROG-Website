/**
 * RG Orchids Gardenia: website enquiries into a Google Sheet.
 *
 * Setup (once):
 * 1. Open the main sheet "RG Structures X Adwizly Leads", then Extensions > Apps Script.
 *    (If that sheet already has a script with a doPost function, ask before pasting: only one doPost can exist.)
 * 2. Replace the code there with this file and save.
 * 3. Project Settings > Script properties > Add property:
 *      WEBHOOK_SECRET = the same long random text you put in Vercel as ENQUIRY_WEBHOOK_SECRET
 * 4. Deploy > New deployment > type "Web app":
 *      Execute as: Me    Who has access: Anyone
 *    Copy the Web app URL (ends in /exec).
 * 5. In Vercel > Project > Settings > Environment Variables add:
 *      ENQUIRY_WEBHOOK_URL    = the Web app URL
 *      ENQUIRY_WEBHOOK_SECRET = the same secret as step 3
 *    Then redeploy the site.
 *
 * After any change to this code, use Deploy > Manage deployments > Edit > New version,
 * so the same URL keeps working.
 */

// Tab inside the main spreadsheet "RG Structures X Adwizly Leads".
// Created with these headers if it does not exist. The last five columns are for the sales team.
const SHEET_NAME = "Google Ads leads";
const HEADERS = ["Date", "Name", "Phone", "Email", "Requirement", "Language", "Source", "Page",
                 "Site Visit", "Followup Date", "Remarks", "Site Visit Date", "Next Followup"];

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const secret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (secret && data.token !== secret) return reply({ ok: false, error: "unauthorised" });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(HEADERS);
        sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
        sheet.setFrozenRows(1);
      }
      const when = data.receivedAt ? new Date(data.receivedAt) : new Date();
      sheet.appendRow([
        Utilities.formatDate(when, "Asia/Kolkata", "dd-MM-yyyy HH:mm"),
        clean(data.name),
        clean(data.phone),
        clean(data.email),
        clean(data.interest),
        clean(data.language),
        "Website (RG Orchids Gardenia)",
        clean(data.page),
      ]);
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

// Stores every value as plain text, so "+91…" stays a phone number and nothing typed
// into the form can run as a spreadsheet formula.
function clean(v) {
  const s = String(v == null ? "" : v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
