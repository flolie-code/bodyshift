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
  'grip-socken': { name: 'Reformer-Pilates-Socken', price: 1490, kind: 'merch' },
  handtuch: { name: 'Reformbar Handtuch', price: null, kind: 'merch' }, // 19,90 € – wird erst bestellt, dann price: 1990

  // Sessions (Blöcke werden nicht öffentlich angeboten).
  // Reformer Pilates, Matten-Pilates & Yoga: Buchung und Zahlung über Eversports.
  'bodyforming-1': { name: 'Bodyforming – Einzelsession', price: 5990, was: 15900, kind: 'session', service: 'bodyforming', units: 1 },
  'beckenbodentraining-1': { name: 'Beckenbodentraining – Einzelsitzung', price: 1990, was: 3990, kind: 'session', service: 'beckenbodentraining', units: 1 },
};

// Eröffnungsangebot Geschenkbox: ab 3 Produkten (Gutschein zählt mit) 20 % auf den Merch
export const giftPromo = { minItems: 3, merchDiscount: 0.2 };
// Versand (nur Produkte): Österreich pauschal
export const shipping = { price: 590, countries: ['AT'], label: 'Versand innerhalb Österreichs' };
// Wertgutschein: erlaubter Betrag in Euro
export const voucherRange = { min: 10, max: 1000 };

export const euro = (cents) => (cents / 100).toFixed(2).replace('.', ',') + ' €';
