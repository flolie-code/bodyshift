/**
 * Reformbar Web-App (Google Apps Script) – Gewinnspiel ins Sheet + Mails vom Website-Formular.
 * Sheet: "Gewinnspiel REFORMbar". Tab 1 = Gewinnspiel, Tab "Anfragen" = Kontakt-/Geschenk-Anfragen (legt sich selbst an).
 * Aktualisieren: Sheet öffnen → Erweiterungen → Apps Script → alles ersetzen durch diesen Code → Speichern
 * → Bereitstellen → Bereitstellungen verwalten → Stift (Bearbeiten) → Version: "Neue Version" → Bereitstellen
 * → Zugriff erlauben (wegen Mail-Versand einmal neu bestätigen). Die Web-App-URL bleibt gleich.
 * Danach im Editor oben "testMail" auswählen und Ausführen → an studio@reformbar.at kommt eine Testmail.
 */
var SHEET_ID = '1M6HFKZn5MHj6WzIs7tkVlhQ7dOUeGLCN0uewfLnp7ZA';
var STUDIO = 'studio@reformbar.at';

function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out('bad'); }
  if (d.hp || d._honey) return out('ok'); // Spam-Falle
  if (d.type === 'anfrage') return anfrage(d);
  return gewinnspiel(d);
}

function clip(v, n) { return String(v == null ? '' : v).replace(/^[=+\-@]/, "'$&").slice(0, n || 200); }
function now() { return Utilities.formatDate(new Date(), 'Europe/Vienna', 'dd.MM.yyyy HH:mm'); }
function out(s) { return ContentService.createTextOutput(s); }

function gewinnspiel(d) {
  if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email || '')) return out('bad');
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    var mails = sh.getRange(2, 2, Math.max(sh.getLastRow() - 1, 1), 1).getValues().map(function (r) { return String(r[0]).toLowerCase(); });
    if (mails.indexOf(String(d.email).toLowerCase()) !== -1) return out('dup'); // pro Person nur einmal
    sh.appendRow([clip(d.name), clip(d.email), clip(d.tel, 40), clip(d.sparten, 300), d.news ? 'ja' : 'nein', now()]);
  } finally { lock.releaseLock(); }
  if (d.notify) {
    try {
      MailApp.sendEmail({ to: STUDIO, replyTo: d.email, name: 'Reformbar Website',
        subject: 'Gewinnspiel-Teilnahme – ' + clip(d.name, 80),
        body: 'Neue Gewinnspiel-Teilnahme (steht bereits im Sheet):\n\nName: ' + d.name + '\nE-Mail: ' + d.email +
          '\nTelefon: ' + String(d.tel || '–').replace(/^'/, '') + '\nSparten: ' + d.sparten + '\nNewsletter: ' + (d.news ? 'JA – Einwilligung erteilt' : 'nein') });
    } catch (err) {}
  }
  return out('ok');
}

function anfrage(d) {
  var f = d.fields || {};
  var mail = String(f['E-Mail'] || f._replyto || '');
  if (!/^\S+@\S+\.\S+$/.test(mail)) return out('bad');
  var lines = [];
  Object.keys(f).forEach(function (k) { if (k.charAt(0) !== '_' && String(f[k]).trim()) lines.push(k + ': ' + String(f[k]).slice(0, 5000)); });
  var subject = String(f._subject || 'Neue Anfrage über reformbar.at').slice(0, 150);
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sh = ss.getSheetByName('Anfragen');
  if (!sh) { sh = ss.insertSheet('Anfragen', ss.getSheets().length); sh.appendRow(['Datum', 'Betreff', 'Name', 'E-Mail', 'Telefon', 'Inhalt']); sh.setFrozenRows(1); }
  sh.appendRow([now(), clip(subject, 150), clip(f.Name), clip(mail), clip(f.Telefon, 40), clip(lines.join('\n'), 5000)]);
  MailApp.sendEmail({ to: STUDIO, replyTo: mail, name: 'Reformbar Website', subject: subject,
    body: lines.join('\n') + '\n\n– gesendet über das Formular auf reformbar.at (' + now() + '). Einfach auf diese Mail antworten, um der Person zu schreiben.' });
  return out('ok');
}

// Tests im Editor: Funktion oben auswählen → Ausführen
function testMail() {
  anfrage({ fields: { Name: 'TEST bitte ignorieren', 'E-Mail': 'test@example.com', Nachricht: 'Testmail vom Apps Script – funktioniert!', _subject: 'TEST Reformbar Formular' } });
}
function testEintrag() {
  gewinnspiel({ name: 'TEST bitte löschen', email: 'test' + Date.now() + '@example.com', sparten: 'Test', news: false });
}
