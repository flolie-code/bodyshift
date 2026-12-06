// Preiskatalog für die Online-Zahlung (Stripe). Preise in CENT.
// Wird von der Website UND vom Server (api/checkout.js) gelesen – der Server rechnet immer selbst,
// Preise aus dem Browser werden nie übernommen.
// price: null = noch nicht online kaufbar (Button wird ausgeblendet, "Preis folgt").

export const catalog = {
  // Produkte (Merch)
  yogamatte: { name: 'Reformbar Yogamatte', price: 3990, kind: 'merch' },
  'yoga-bloecke': { name: 'Yoga-Block aus Kork', price: 990, kind: 'merch' },
  eiweisspulver: { name: 'Reformbar Protein Vanille', price: 3990, kind: 'merch' },
  trinkflasche: { name: 'Reformbar Trinkflasche', price: 2990, kind: 'merch' },
  tasche: { name: 'Reformbar Leinentasche', price: 490, kind: 'merch' },
  'grip-socken': { name: 'Reformer-Pilates-Socken', price: null, kind: 'merch' },
  handtuch: { name: 'Reformbar Handtuch', price: null, kind: 'merch' },

  // Sessions & Blöcke
  'matten-pilates-1': { name: 'Matten-Pilates – Einzelstunde', price: null, kind: 'session', service: 'matten-pilates', units: 1 },
  'matten-pilates-10': { name: 'Matten-Pilates – 10er-Block', price: null, kind: 'session', service: 'matten-pilates', units: 10 },
  'yoga-1': { name: 'Yoga – Einzelstunde', price: null, kind: 'session', service: 'yoga', units: 1 },
  'yoga-10': { name: 'Yoga – 10er-Block', price: null, kind: 'session', service: 'yoga', units: 10 },
  'bodyforming-1': { name: 'Bodyforming – Einzelsession', price: null, kind: 'session', service: 'bodyforming', units: 1 },
  'bodyforming-5': { name: 'Bodyforming – 5er-Block', price: null, kind: 'session', service: 'bodyforming', units: 5 },
  'bodyforming-10': { name: 'Bodyforming – 10er-Block', price: null, kind: 'session', service: 'bodyforming', units: 10 },
  'beckenbodentraining-1': { name: 'Beckenbodentraining – Einzelsitzung', price: null, kind: 'session', service: 'beckenbodentraining', units: 1 },
  'beckenbodentraining-5': { name: 'Beckenbodentraining – 5er-Block', price: null, kind: 'session', service: 'beckenbodentraining', units: 5 },
  'beckenbodentraining-10': { name: 'Beckenbodentraining – 10er-Block', price: null, kind: 'session', service: 'beckenbodentraining', units: 10 },
};

// Eröffnungsangebot Geschenkbox: ab 3 Produkten (Gutschein zählt mit) 20 % auf den Merch
export const giftPromo = { minItems: 3, merchDiscount: 0.2 };
// Wertgutschein: erlaubter Betrag in Euro
export const voucherRange = { min: 10, max: 1000 };

export const euro = (cents) => (cents / 100).toFixed(2).replace('.', ',') + ' €';
