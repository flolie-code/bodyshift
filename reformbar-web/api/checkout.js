// Vercel-Funktion: erstellt eine Stripe-Checkout-Session und gibt die Zahlungs-URL zurück.
// Zahlungsarten: Stripe zeigt automatisch alle im Stripe-Dashboard aktivierten Methoden
// (Karte, Apple Pay, Google Pay, Klarna, EPS, PayPal, SEPA …) – daher kein payment_method_types.
// Benötigt die Umgebungsvariable STRIPE_SECRET_KEY (im Vercel-Projekt, nie im Code).
import { catalog, giftPromo, voucherRange, shipping } from '../src/data/catalog.mjs';

const SITE = 'https://reformbar.at';

const flatten = (obj, prefix = '', out = new URLSearchParams()) => {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === 'object') flatten(v, key, out);
    else out.append(key, String(v));
  }
  return out;
};

const line = (name, cents, qty = 1, description) => ({
  quantity: qty,
  price_data: { currency: 'eur', unit_amount: cents, product_data: { name, ...(description ? { description } : {}) } },
});

function buildCart(body) {
  const items = [];
  let hasMerch = false, hasSession = false;

  if (body.type === 'gift') {
    // Geschenkbox: Gutschein + Extras, 20 % auf Merch ab 3 Produkten
    const v = body.voucher || {};
    const extras = Array.isArray(body.extras) ? [...new Set(body.extras)].slice(0, 10) : [];
    const count = 1 + extras.length;
    const promo = count >= giftPromo.minItems;
    const vNames = { wert: 'Wertgutschein', 'reformer-pilates': 'Gutschein Reformer Pilates', 'matten-pilates': 'Gutschein Matten-Pilates', yoga: 'Gutschein Yoga', bodyforming: 'Gutschein Bodyforming', beckenbodentraining: 'Gutschein Beckenbodentraining' };
    if (v.amount !== undefined) {
      // Gutschein aller Art als Wert in 10-€-Schritten
      const amount = Math.round(Number(v.amount));
      if (!vNames[v.kind]) throw new Error('Unbekannter Gutschein.');
      if (!(amount >= voucherRange.min && amount <= voucherRange.max && amount % 10 === 0)) throw new Error(`Bitte einen Gutscheinwert zwischen ${voucherRange.min} und ${voucherRange.max} € in 10-€-Schritten wählen.`);
      items.push(line(`Reformbar ${vNames[v.kind]}`, amount * 100, 1, `Wert ${amount} €`));
    } else {
      const units = Math.round(Number(v.units));
      const single = Object.entries(catalog).find(([, c]) => c.kind === 'session' && c.service === v.kind && c.units === 1);
      if (!single || !single[1].price) throw new Error('Für diesen Gutschein ist noch kein Online-Preis hinterlegt – bitte anfragen.');
      if (!(units >= 1 && units <= 30)) throw new Error('Bitte die Anzahl der Einheiten angeben (1–30).');
      items.push(line(`Gutschein ${single[1].name.replace(/ – .*/, '')}`, single[1].price, units, `${units} Einheit(en)`));
      hasSession = true;
    }
    for (const id of extras) {
      const c = catalog[id];
      if (!c || c.kind !== 'merch' || !c.price) throw new Error('Ein Extra ist noch nicht online kaufbar – bitte anfragen.');
      const cents = promo ? Math.round(c.price * (1 - giftPromo.merchDiscount)) : c.price;
      items.push(line(c.name, cents, 1, promo ? 'inkl. 20 % Eröffnungsrabatt' : undefined));
      hasMerch = true;
    }
    return { items, hasMerch: true, hasSession, note: 'Geschenkbox inkl. gratis Leinentasche' };
  }

  // Warenkorb (Shop & Sessions)
  const list = Array.isArray(body.items) ? body.items.slice(0, 30) : [];
  for (const it of list) {
    const c = catalog[it?.id];
    const qty = Math.round(Number(it?.qty));
    if (!c || !c.price) throw new Error('Ein Artikel ist noch nicht online kaufbar.');
    if (!(qty >= 1 && qty <= 20)) throw new Error('Ungültige Menge.');
    items.push(line(c.name, c.price, qty));
    if (c.kind === 'merch') hasMerch = true; else hasSession = true;
  }
  return { items, hasMerch, hasSession };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return res.status(503).json({ error: 'not_configured' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }

  let cart;
  try { cart = buildCart(body || {}); } catch (e) { return res.status(400).json({ error: e.message }); }
  if (!cart.items.length) return res.status(400).json({ error: 'Der Warenkorb ist leer.' });

  const ship = cart.hasMerch && body?.delivery === 'versand';
  const hints = [];
  if (cart.hasMerch) hints.push(ship ? 'Wir versenden deine Produkte innerhalb Österreichs.' : 'Produkte holst du ab der Eröffnung (15. Jänner 2027) bei uns im Studio in Feldbach ab.');
  if (cart.hasSession) hints.push('Für deine Einheiten melden wir uns zur Terminvereinbarung.');
  if (cart.note) hints.push(cart.note + '.');

  const params = {
    mode: 'payment',
    locale: 'de',
    line_items: Object.fromEntries(cart.items.map((it, i) => [i, it])),
    success_url: `${SITE}/danke/?bestellung={CHECKOUT_SESSION_ID}`,
    cancel_url: `${SITE}/${body?.type === 'gift' ? 'geschenke' : 'shop'}/?zahlung=abgebrochen`,
    billing_address_collection: 'auto',
    phone_number_collection: { enabled: true },
    customer_creation: 'if_required',
    submit_type: body?.type === 'gift' ? 'book' : 'pay',
    custom_text: { submit: { message: hints.join(' ').slice(0, 1200) } },
    metadata: {
      quelle: 'reformbar.at',
      art: body?.type === 'gift' ? 'Geschenkbox' : 'Warenkorb',
      lieferung: cart.hasMerch ? (ship ? 'Versand' : 'Abholung im Studio') : 'keine Produkte',
      widmung: String(body?.message || '').slice(0, 450),
    },
  };
  if (ship) {
    params.shipping_address_collection = { allowed_countries: Object.fromEntries(shipping.countries.map((c, i) => [i, c])) };
    params.shipping_options = { 0: { shipping_rate_data: { type: 'fixed_amount', display_name: shipping.label, fixed_amount: { amount: shipping.price, currency: 'eur' } } } };
  }
  if (body?.type === 'gift') {
    params.custom_fields = { 0: { key: 'beschenkte', label: { type: 'custom', custom: 'Für wen ist das Geschenk? (optional)' }, type: 'text', optional: true } };
  }

  try {
    const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: flatten(params),
    });
    const j = await r.json();
    if (!r.ok) { console.error('stripe', j?.error?.message); return res.status(502).json({ error: 'Die Zahlung konnte gerade nicht gestartet werden. Bitte versuch es gleich nochmal.' }); }
    return res.status(200).json({ url: j.url });
  } catch (e) {
    console.error('stripe fetch', e);
    return res.status(502).json({ error: 'Die Zahlung konnte gerade nicht gestartet werden.' });
  }
}
