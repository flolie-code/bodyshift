// Vercel-Funktion: nimmt Gewinnspiel-Einträge entgegen und leitet sie an das Google-Apps-Script weiter,
// das sie ins Sheet „Gewinnspiel REFORMbar“ schreibt. Läuft serverseitig, damit Browser-Sperren keine Rolle spielen.
// Web-App-URL des Apps Script (gleich wie site.gewinnspielSheet in src/data/site.ts)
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
  try {
    const r = await fetch(SHEET_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload), redirect: 'follow' });
    const text = (await r.text()).trim();
    const ok = ['ok', 'dup'].includes(text);
    if (!ok) console.error('gewinnspiel sheet', r.status, text.slice(0, 300));
    return res.status(ok ? 200 : 502).json({ result: ok ? text : 'error', status: r.status, detail: ok ? undefined : text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 200) });
  } catch (e) {
    console.error('gewinnspiel fetch', e);
    return res.status(502).json({ result: 'error' });
  }
}
