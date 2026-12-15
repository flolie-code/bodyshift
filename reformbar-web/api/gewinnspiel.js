// Vercel-Funktion: nimmt Gewinnspiel-Einträge entgegen und leitet sie an das Google-Apps-Script weiter,
// das sie ins Sheet „Gewinnspiel REFORMbar“ schreibt. Läuft serverseitig, damit Browser-Sperren keine Rolle spielen.
// Web-App-URL des Apps Script (gleich wie site.gewinnspielSheet in src/data/site.ts)
const MAIL_URL = 'https://formsubmit.co/ajax/studio@reformbar.at';
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbyUv9Q3KS-44-liJ8WJ4AjsFDr5c-NXNiQNSON_3hn80SP-xe_jUx9zufcQya0FMsY9/exec';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};
  const s = (v, n = 200) => String(v ?? '').slice(0, n);
  const payload = { name: s(b.name), email: s(b.email), tel: s(b.tel, 40), sparten: s(b.sparten, 300), news: !!b.news, hp: s(b.hp) };
  if (!payload.name || !/^\S+@\S+\.\S+$/.test(payload.email)) return res.status(400).json({ error: 'bad' });
  let result = 'error';
  try {
    const r = await fetch(SHEET_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ ...payload, tel: payload.tel ? "'" + payload.tel : '' }), redirect: 'follow' });
    const text = (await r.text()).trim();
    if (['ok', 'dup'].includes(text)) result = text;
    else console.error('gewinnspiel sheet', r.status, text.slice(0, 300));
  } catch (e) { console.error('gewinnspiel sheet fetch', e); }

  // Benachrichtigung per Mail an das Studio (FormSubmit), nur bei neuer Teilnahme, mit Zeitlimit
  if (result === 'ok' && !payload.hp) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 6000);
    try {
      await fetch(MAIL_URL, {
        method: 'POST', signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: 'https://reformbar.at', Referer: 'https://reformbar.at/gewinnspiel/' },
        body: JSON.stringify({
          Name: payload.name, 'E-Mail': payload.email, Telefon: payload.tel || '–', Sparten: payload.sparten,
          Newsletter: payload.news ? 'JA – Einwilligung erteilt' : 'nein',
          _replyto: payload.email, _subject: 'Gewinnspiel-Teilnahme – Reformbar Eröffnung', _template: 'table', _captcha: 'false',
        }),
      });
    } catch (e) { console.error('gewinnspiel mail', e?.name || e); } finally { clearTimeout(t); }
  }

  if (result === 'error') {
    // Sheet nicht erreichbar: Teilnahme trotzdem per Mail sichern, damit nichts verloren geht
    try {
      await fetch(MAIL_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: 'https://reformbar.at', Referer: 'https://reformbar.at/gewinnspiel/' },
        body: JSON.stringify({ Name: payload.name, 'E-Mail': payload.email, Telefon: payload.tel || '–', Sparten: payload.sparten, Newsletter: payload.news ? 'JA – Einwilligung erteilt' : 'nein', Hinweis: 'NICHT im Sheet – bitte nachtragen', _subject: 'Gewinnspiel-Teilnahme – bitte ins Sheet nachtragen', _template: 'table', _captcha: 'false' }) });
      return res.status(200).json({ result: 'mail' });
    } catch { return res.status(502).json({ result: 'error' }); }
  }
  return res.status(200).json({ result });
}
