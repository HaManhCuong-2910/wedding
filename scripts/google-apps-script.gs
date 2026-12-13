/**
 * Google Apps Script — Nhận dữ liệu đăng ký tham dự (RSVP) từ Web Thiệp Cưới
 * và tự động ghi thêm dòng mới vào Google Sheet của Phùng Quang Công & Nguyễn Thị Huyền.
 *
 * Spreadsheet ID: 1NL-f8QylIWcGL1gh0hL1LtO-6AiTZUZDyRs4nBsO0a0
 * Link Sheet: https://docs.google.com/spreadsheets/d/1NL-f8QylIWcGL1gh0hL1LtO-6AiTZUZDyRs4nBsO0a0/edit?gid=0#gid=0
 *
 * HƯỚNG DẪN TRIỂN KHAI (1 phút):
 * 1. Mở Google Sheet trên -> chọn menu "Tiện ích mở rộng" (Extensions) -> "Apps Script".
 * 2. Dán toàn bộ code này vào file Code.gs và bấm Lưu (Ctrl+S).
 * 3. Chọn "Triển khai" (Deploy) -> "Tùy chọn triển khai mới" (New deployment).
 *    - Loại: Ứng dụng web (Web app)
 *    - Thực thi dưới tên: Tôi (Me)
 *    - Ai có quyền truy cập: Bất kỳ ai (Anyone)
 * 4. Copy URL Web App nhận được, dán vào file .env ở biến:
 *    NUXT_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/.../exec
 */

var SPREADSHEET_ID = '1NL-f8QylIWcGL1gh0hL1LtO-6AiTZUZDyRs4nBsO0a0';
var HEADERS = [
  'Thời gian gửi',
  'Họ và tên',
  'Số điện thoại',
  'Khách mời của',
  'Trạng thái tham dự',
  'Số người đi cùng',
  'Lời chúc',
];

function getTargetSheet_() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheets()[0]; // gid=0 (Sheet đầu tiên)

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function doPost(e) {
  try {
    var payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var sheet = getTargetSheet_();
    var timestamp = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');

    sheet.appendRow([
      timestamp,
      String(payload.name || '').trim(),
      String(payload.phone || '').trim(),
      String(payload.side || '').trim(),
      String(payload.attendance || '').trim(),
      Number(payload.guestsCount || 0),
      String(payload.message || '').trim(),
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, row: sheet.getLastRow() }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  try {
    var sheet = getTargetSheet_();
    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return ContentService.createTextOutput(JSON.stringify({ ok: true, wishes: [] })).setMimeType(
        ContentService.MimeType.JSON,
      );
    }

    var rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    var wishes = rows
      .map(function (r, idx) {
        return {
          id: 'sheet-' + (idx + 2),
          createdAt: String(r[0] || ''),
          name: String(r[1] || ''),
          side: String(r[3] || ''),
          attendance: String(r[4] || ''),
          guestsCount: Number(r[5] || 0),
          message: String(r[6] || ''),
        };
      })
      .filter(function (item) {
        return item.name;
      })
      .reverse()
      .slice(0, 30);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, wishes: wishes }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err), wishes: [] }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
