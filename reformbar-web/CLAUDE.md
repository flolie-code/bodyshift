# Reformbar Feldbach – Website (reformbar.at)

Projektgedächtnis. Diese Regeln gelten immer, auch nach einer Zusammenfassung des Chats.
Antworten an Florian: auf Deutsch, kompakt und klar. Bei Unklarheiten nachfragen.

## Marke & feste Regeln
- „Abnehmen im Liegen“ als Marke oder Standort darf **nie** vorkommen. Das Wort „abnehmen“ allein ist erlaubt.
- Nach außen tritt nur **„Reformbar“** auf. Die **Body Shift FLB GmbH** ist nur der Rechtsträger im Hintergrund und erscheint ausschließlich in Impressum, Datenschutz, AGB und den rechtlichen Stripe-Daten.
- Keine persönlichen Daten (E-Mail, Name) in Anfragen an externe Dienste.
- **Angebote sind fix**, immer in dieser Reihenfolge: Reformer Pilates → Matten-Pilates → Yoga → Bodyforming → Beckenbodentraining. 1:1 Coaching gibt es nicht mehr (/personal-coaching/ leitet per vercel.json auf / weiter).
- „Gruppenkurse“ wird nur erwähnt (Reformer, Matten-Pilates und Yoga laufen als Gruppenkurse). Es ist kein eigenes Angebot.
- **Beckenboden** = sitzen auf dem Beckenbodenstuhl, bekleidet, 28 Minuten, Magnetfeld. **Keine aktiven Übungen.** Nie verwechseln.
- Bodyforming = neues Konzept (MYA-7.0-Gerät). Google-Bewertungen stehen nur auf der Bodyforming-Seite.
- Slogan im Hero: „Kleine Gruppen. Großer Unterschied.“

## Kontakt
- Adresse: **Ungarstraße 4, 8330 Feldbach** (laut Florian, 08.12.2026; nicht „2–4“, nicht „Ungarnstraße“).
- Studio: 0676 6784 373 (href +436766784373). WhatsApp: 436766784373. Zentrale: 0676 380 62 22. E-Mail: studio@reformbar.at.
- Eröffnung: **Freitag, 15. Jänner 2027**.
- Kontaktformulare laufen über FormSubmit (studio@reformbar.at, aktiviert), mit mailto als Fallback.

## Design
- Helles Creme-Design: Hintergrund `#FAF7F1`, Flächen `#FFFDF9`, Weiß. Königsblau `#1A2DB8` nur als Akzent.
- **Kein dreckiges Beige, kein Gelb** (auch nicht bei Fokusrahmen oder Sternen).
- Gilt auch für Drucksorten (Flyer, Tip-on-Card, Poster in `../reformbar-brand/`): Creme als Hauptfarbe, Blau nur für Schrift/Linien/kleine Akzente, keine großen blauen Flächen. Gleichmäßige Abstände, nicht überladen, Bild mit weichem Verlauf in den Creme-Hintergrund.
- Eröffnungsbalken oben (fix, in `Base.astro`): **Königsblau**, „Eröffnung am Freitag, 15. Jänner 2027“ in hellem Creme, „· 20 % auf alle Geschenkboxen →“ in Weiß, Link auf /geschenke/.
- Keine übertriebene Kamerafahrt. Der ScrollFilm wird nur für die Matte im Shop verwendet.

- Skill „awesome-design-md“ (08.12.2026 getestet): Florian bleibt beim aktuellen Website-Design. **Nicht** übernehmen: Blau #00288A, Schrift Geist, blaue Abschnitte. Grund: kaum Unterschied, und alle Logos/Drucksorten nutzen #1A2DB8. Adresse laut Florian „Ungarstraße 4“ (nicht „Ungarnstraße“ wie im Skill).

## Bilder (siehe auch ../reformbar-brand/Bild-Briefing.md)
- Look: natürlich, professionell, hochwertig, **nicht KI-artig**. Ehrliche Mimik, nur leicht angestrengt, kein Dauergrinsen.
- Aufgeräumt: **keine Handtücher auf oder über dem Reformer**, kein Krempel am Boden (höchstens eine Trinkflasche).
- **Bogenspiegel an der Wand montiert**, breit, mit dezentem schwarzem Rahmen. Helles, weiches Tageslicht durch Vorhänge, Stadt draußen nie sichtbar.
- Reformer: weiß mit Mokka-/Cognac-Polstern. Männer im sportlichen Outfit mit langer Hose.
- Bei Gruppenübungen machen alle dieselbe Übung. Pflanzen und Deko variieren, nicht überall eine Strelitzie.
- **Higgsfield: zuerst günstige Vorschauen (1k) zeigen, 2K erst nach Freigabe.** Credits kosten ca. 2 pro 2K-Bild. Modell: nano_banana_pro.
- Startbild aktuell: `/img/hero-reformer.webp` (Variante A mit Spiegeln). Neue Galerie-Bilder: reformer/fokus, trainer, konzentration.
- Noch im alten Look (Freigabe offen): ältere Reformer-Galerie, Matten-Pilates, Yoga, Studio-Raum, Bodyforming.

## Shop, Geschenke & Zahlung
- Geschenkbox: Wertgutschein oder Einheiten plus Extras (Yogamatte 39,90 / Yoga-Block 9,90 / Trinkflasche 29,90 / Grip-Socken 14,90). Leinentasche gratis.
- Gutscheine aller Art (Wert, Reformer, Matten-Pilates, Yoga, Bodyforming, Beckenboden) als Betrag in 10-€-Schritten (10–500 €), online bezahlbar.
- **20 % auf den Merch ab 3 Produkten** (der Gutschein zählt als Produkt, der Gutscheinwert selbst ist nicht rabattiert).
- **Stripe-Checkout**: `api/checkout.js` (Vercel-Funktion) mit Preiskatalog in `src/data/catalog.mjs` (Preise in Cent, `null` = „Preis folgt“). Warenkorb: `src/components/Cart.astro`. Danke-Seite: `/danke/`.
- **Stripe ist LIVE** (seit 08.12.2026): eingeschränkter Live-Schlüssel als `STRIPE_SECRET_KEY` (sensitive, Production + Preview) im Vercel-Projekt. Den Schlüsselwert nie in Code, Commits oder Dateien schreiben. Ohne Schlüssel antwortet die API mit 503, und der Warenkorb fällt auf WhatsApp zurück.
- Empfohlen: Schlüssel in Stripe rotieren, weil er im Chat stand, und den neuen Wert direkt in Vercel eintragen.
- Preise: Bodyforming 59,90 statt 159 €, Beckenboden 19,90 statt 39,90 (durchgestrichen anzeigen). Grip-Socken 14,90. Handtuch 19,90, aber erst nach Bestellung kaufbar (in catalog `price: null`, dann 1990). **5er/10er-Blöcke werden nie öffentlich genannt.**
- Reformer Pilates, Matten-Pilates und Yoga werden über Eversports gebucht und bezahlt, nicht über Stripe.
- Erhalt: Abholung im Studio (gratis) oder Versand in Österreich 5,90 € (`shipping` in catalog.mjs).
- **Bodyforming-Terminbuchung:** eingebetteter GoHighLevel/LeadConnector-Kalender, Standort Feldbach (ID `CJGUjD8shK6GGZnHJy6u`, `site.bodyformingBooking`, Komponente `BodyformingBooking.astro`). Er steht auf /bodyforming/#termin und /buchen/#bodyforming. Alle Bodyforming-Buttons führen über `bookHref()` dorthin. Florian muss im Kalender Name und Adresse auf Reformbar bzw. Ungarstraße 4 umstellen (der Kalender stammt aus dem alten Abnehmen-im-Liegen-Account).
- Eversports-Kalender ist live (`site.bookingLive=true`, seit 08.12.2026) auf /buchen/ und den Seiten Reformer Pilates, Matten-Pilates und Yoga. Im Widget sind aktuell nur Reformer-Kurse und „Pilates Matte“ angelegt, Yoga fehlt noch in Eversports.

## Gewinnspiel (temporär)
- `/gewinnspiel/` (noindex, nicht in der Sitemap). Preise: 5× Bodyforming-Kennenlern-Behandlung, 2× 5 Einheiten Reformer Pilates, 5× Beckenboden-Sitzung, 5× Matten-Pilates-Session. Teilnahme mit Sparten-Auswahl über FormSubmit an studio@reformbar.at, Newsletter-Einwilligung optional.
- Teilnahmeschluss 15.01.2027 (danach zeigt die Seite „beendet“), Ziehung bis 22.01., Einlösung bis 30.06.2027. Ab 31.01.2027 leitet die Seite per Script auf / weiter. Dann die Seite löschen und in vercel.json `/gewinnspiel/` → `/` umleiten (Erinnerung geplant).
- QR-Codes: `../reformbar-brand/21_Gewinnspiel_QR/`.

## Technik & Deploy
- Astro (statisch) im Ordner `reformbar-web`, Repo flolie-code/bodyshift, Branch `claude/stoic-lovelace-3org8t`.
- Build: `npm run build`. Vorher `git pull --ff-only`, danach committen und pushen.
- Live-Deploy über Vercel-MCP `create_deployment`: teamId `team_RkJZAdQVxX0jH7NQHOiuFRdU`, project `reformbar-royal`, target `production`, gitSource `{type: github, org: flolie-code, repo: bodyshift, ref: <branch>, sha: <commit>}`. Danach mit curl auf reformbar.at prüfen.
- Bilder als WebP (ca. 1800–2200 px breit). Bei neuen Bildern Breite und Höhe in den Daten anpassen.
