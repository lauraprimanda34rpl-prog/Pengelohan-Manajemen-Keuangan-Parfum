/**
 * Google Apps Script - Toko Parfum
 * 
 * CARA SETUP:
 * 1. Buka Google Spreadsheet
 * 2. Extensions → Apps Script → hapus semua → paste kode ini
 * 3. Deploy → New Deployment → Web App
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy URL → paste ke index.html (ganti ISI_URL_WEB_APP)
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    var jumlah = parseInt(data.jumlah);
    var harga = parseInt(data.harga);
    var total = jumlah * harga;

    sheet.appendRow([
      sheet.getLastRow(),       // No
      data.nama,                // Nama Pembeli
      data.parfum,              // Jenis Parfum
      jumlah,                   // Jumlah
      harga,                    // Harga Satuan
      total,                    // Total
      new Date()                // Timestamp
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Jalankan sekali untuk buat header
function setupSheet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["No", "Nama Pembeli", "Jenis Parfum", "Jumlah", "Harga Satuan", "Total", "Timestamp"]);
    var header = sheet.getRange(1, 1, 1, 7);
    header.setFontWeight("bold");
    header.setBackground("#7C3AED");
    header.setFontColor("#FFFFFF");
  }
}
