// Vercel-Funktion: leitet Kontakt- und Geschenk-Anfragen serverseitig an FormSubmit (studio@reformbar.at) weiter.
// Grund: Der direkte Browser-Aufruf von FormSubmit hängt oft 20+ Sekunden (CORS-Vorabprüfung) und endet als Fehler.
const MAIL_URL = 'https://formsubmit.co/ajax/studio@reformbar.at';
// Hauptweg: Google Apps Script (Sheet-Tab "Anfragen" + Mail an studio@reformbar.at), siehe tools/gewinnspiel-sheet.gs
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyUv9Q3KS-44-liJ8WJ4AjsFDr5c-NXNiQNSON_3hn80SP-xe_jUx9zufcQya0FMsY9/exec';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ success: false }); }
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b && typeof b === 'object' ? b : {};
  const data = {};
  for (const [k, v] of Object.entries(b).slice(0, 25)) data[String(k).slice(0, 60)] = String(v ?? '').slice(0, 5000);
  const mail = data['E-Mail'] || data._replyto || '';
  if (!/^\S+@\S+\.\S+$/.test(mail)) return res.status(400).json({ success: false, error: 'mail' });
  if (data._honey) return res.status(200).json({ success: true }); // Spam-Falle
  data._captcha = 'false';
  try {
    const g = await fetch(SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ type: 'anfrage', fields: data }), redirect: 'follow', signal: AbortSignal.timeout(15000) });
    const txt = (await g.text()).trim();
    if (txt === 'ok') return res.status(200).json({ success: true, via: 'google' });
    console.error('anfrage script', g.status, txt.slice(0, 200));
  } catch (e) { console.error('anfrage script fetch', e?.name || e); }
  // Ersatzweg: FormSubmit
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  try {
    const r = await fetch(MAIL_URL, {
      method: 'POST', signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: 'https://reformbar.at', Referer: 'https://reformbar.at/kontakt/' },
      body: JSON.stringify(data),
    });
    const j = await r.json().catch(() => ({}));
    const ok = r.ok && j.success !== 'false' && j.success !== false;
    if (!ok) console.error('anfrage formsubmit', r.status, JSON.stringify(j).slice(0, 300));
    return res.status(ok ? 200 : 502).json({ success: ok });
  } catch (e) {
    console.error('anfrage fetch', e?.name || e);
    return res.status(502).json({ success: false });
  } finally { clearTimeout(t); }
}
