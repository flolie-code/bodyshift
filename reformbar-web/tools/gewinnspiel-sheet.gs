/**
 * Reformbar Gewinnspiel → Google Sheet "Gewinnspiel REFORMbar"
 * Einrichtung: Sheet öffnen → Erweiterungen → Apps Script → diesen Code einfügen → Speichern
 * → Bereitstellen → Neue Bereitstellung → Typ "Web-App"
 *   Ausführen als: Ich · Zugriff: Jeder → Bereitstellen → Zugriff erlauben → Web-App-URL kopieren.
 * Spalten: Name | Mailadresse | Telefonnummer | Sparte | Newsletter ja/nein | Datum
 */
function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out('bad'); }
  var clip = function (v, n) { return String(v || '').replace(/^[=+\-@]/, "'$&").slice(0, n || 200); };
  if (d.hp) return out('ok'); // Spam-Falle
  if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email || '')) return out('bad');
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = SpreadsheetApp.openById('1M6HFKZn5MHj6WzIs7tkVlhQ7dOUeGLCN0uewfLnp7ZA').getSheets()[0];
    var mails = sh.getRange(2, 2, Math.max(sh.getLastRow() - 1, 1), 1).getValues().map(function (r) { return String(r[0]).toLowerCase(); });
    if (mails.indexOf(String(d.email).toLowerCase()) !== -1) return out('dup'); // pro Person nur einmal
    sh.appendRow([clip(d.name), clip(d.email), clip(d.tel, 40), clip(d.sparten, 300), d.news ? 'ja' : 'nein',
      Utilities.formatDate(new Date(), 'Europe/Vienna', 'dd.MM.yyyy HH:mm')]);
  } finally { lock.releaseLock(); }
  return out('ok');
}
function out(s) { return ContentService.createTextOutput(s); }
// Test: im Editor oben "testEintrag" auswählen und auf Ausführen klicken → im Sheet muss eine Testzeile erscheinen
function testEintrag() {
  doPost({ postData: { contents: JSON.stringify({ name: 'TEST bitte löschen', email: 'test' + Date.now() + '@example.com', sparten: 'Test', news: false }) } });
}
