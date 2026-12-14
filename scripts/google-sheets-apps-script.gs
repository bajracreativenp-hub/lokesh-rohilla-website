/**
 * Google Apps Script Web App for Lokesh Rohilla — 3-Day Business Summit Bookings
 *
 * Setup (takes ~2 minutes):
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire file and save.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Authorize when prompted, then copy the Web app URL (ends with /exec).
 * 5. In Vercel -> Project Settings -> Environment Variables, add:
 *      GOOGLE_SHEETS_WEBHOOK_URL = <your /exec URL>
 *    (Optional: set WEBHOOK_SECRET below and GOOGLE_SHEETS_WEBHOOK_SECRET in Vercel.)
 */

var WEBHOOK_SECRET = ""; // Optional shared secret — leave blank to skip check

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (WEBHOOK_SECRET && body.secret !== WEBHOOK_SECRET) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "Unauthorized" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Full Name",
        "Phone / WhatsApp",
        "Work Email",
        "Company & Role",
        "Seat Option",
        "Event",
        "Source",
      ]);
    }

    sheet.appendRow([
      body.timestamp || new Date().toISOString(),
      body.name || "",
      body.phone || "",
      body.email || "",
      body.company || "",
      body.seatPass || "",
      body.event || "",
      body.source || "lokeshrohilla.com",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
