/**
 * Azakï's Table – Newsletter-Anmeldungen (Google Sheet als Zwischenablage)
 *
 * Einrichtung (einmalig):
 * 1. Neues Google Sheet anlegen, z. B. "Azakï's Table – Anmeldungen".
 * 2. Erweiterungen → Apps Script → diesen ganzen Code einfügen, speichern.
 * 3. Projekteinstellungen (Zahnrad) → Skripteigenschaften → Eigenschaft "TOKEN"
 *    mit einem langen geheimen Wort anlegen (nur du kennst es, kommt ins Management-Tool).
 * 4. Bereitstellen → Neue Bereitstellung → Typ "Web-App":
 *    Ausführen als: Ich · Zugriff: Jeder → Bereitstellen → URL (endet auf /exec) kopieren.
 * 5. Die URL kommt in config.js der Landingpage und ins Management-Tool (Community → Anmeldungen abrufen).
 *
 * POST (Website)      → neue Zeile im Blatt "Anmeldungen". Kommt eine E-Mail erneut (z. B. Warteliste für ein
 *                        weiteres Format), werden Interessen, Quelle und Warteliste in der bestehenden Zeile ergänzt.
 * GET ?token=…        → alle Anmeldungen als JSON (nur mit richtigem TOKEN)
 */

const SHEET_NAME = 'Anmeldungen';
const HEADER = ['Zeit', 'Vorname', 'E-Mail', 'Interessen', 'Einwilligung', 'Quelle', 'Warteliste'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  const email = String(p.email || '').trim().slice(0, 200);
  if (p._gotcha) return json_({ ok: true });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || p.consent !== 'ja') return json_({ ok: false, error: 'invalid' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet_();
    const last = sh.getLastRow();
    const known = last > 1 ? sh.getRange(2, 3, last - 1, 1).getValues().map((r) => String(r[0]).toLowerCase()) : [];
    const idx = known.indexOf(email.toLowerCase());
    if (idx === -1) {
      sh.appendRow([new Date(), clean_(p.name), clean_(email), clean_(p.interests), 'ja', clean_(p.source || 'website'), clean_(p.waitlist)]);
    } else {
      // bestehende Person: Interessen, Quelle und Warteliste zusammenführen, damit nichts verloren geht
      const row = idx + 2;
      const merge = (col, add) => {
        const cur = String(sh.getRange(row, col).getValue() || '');
        const all = cur.split(',').concat(String(add || '').split(',')).map((x) => x.trim()).filter(Boolean);
        sh.getRange(row, col).setValue(clean_(all.filter((x, i) => all.indexOf(x) === i).join(', ')));
      };
      merge(4, p.interests);
      merge(6, p.source);
      merge(7, p.waitlist);
      if (p.name && !sh.getRange(row, 2).getValue()) sh.getRange(row, 2).setValue(clean_(p.name));
    }
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

function doGet(e) {
  const token = PropertiesService.getScriptProperties().getProperty('TOKEN');
  if (!token || !e || e.parameter.token !== token) return json_({ ok: false, error: 'unauthorized' });
  const sh = sheet_();
  const last = sh.getLastRow();
  const rows = last > 1 ? sh.getRange(2, 1, last - 1, HEADER.length).getValues() : [];
  return json_({
    ok: true,
    signups: rows.map((r) => ({
      date: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
      name: String(r[1] || ''),
      email: String(r[2] || ''),
      interests: String(r[3] || ''),
      source: String(r[5] || ''),
      waitlist: String(r[6] || ''),
    })),
  });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADER);
    sh.setFrozenRows(1);
  }
  return sh;
}

// verhindert, dass eingegebener Text im Sheet als Formel ausgeführt wird
function clean_(v) {
  const s = String(v || '').trim().slice(0, 300);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
