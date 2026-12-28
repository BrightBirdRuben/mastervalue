# www.mastervalue.be

Publieke website van MASTER VALUE (merk van RC2 BV), met de gratis Self Value Scan, het boek *The Sellable Company — De essentie* na bevestiging via e-mail, en het contactformulier.

Next.js 16 · React 19 · gehost op Vercel. Geen database nodig.

## Pagina's

| Pad | Inhoud |
|---|---|
| `/` | Startpagina |
| `/methode/` | Vier pijlers, twaalf domeinen (uitklapbaar), score, financierbaarheid |
| `/value-scan/` | De drie niveaus: Essentie (gratis), Compleet (€ 495), Expert (€ 1.500), met vergelijking |
| `/scan/` | Value Scan Essentie (24 vragen, rapport op het scherm en per e-mail) |
| `/scan/rapport/` | Uitgebreid rapport (afdrukken of bewaren als PDF), niet geïndexeerd |
| `/voorbeeldrapport/` en `/scan/voorbeeld/` | Uitleg en volledig fictief voorbeeldrapport |
| `/bestellen/` | Bestelformulier Compleet/Expert met facturatiegegevens (`/api/bestelling/`) |
| `/trajecten/` | Basis € 1.500 · Plus € 2.750 · Intensief € 3.750 per maand |
| `/the-sellable-company/` | Boek met aanvraagformulier |
| `/over-ons/`, `/contact/` | Over Ruben, contactformulier (Formspree MV01) |
| `/privacy/`, `/cookies/`, `/voorwaarden/`, `/disclaimer/` | Juridische pagina's |
| `/bedankt/`, `/boek-aangevraagd/`, `/boek-ontvangen/`, `/nieuwsbrief-bevestigd/`, `/link-verlopen/` | Gebruikspagina's, niet geïndexeerd |

Teksten staan in `app/(site)/…/page.js`. Gedeelde gegevens (bedrijfsgegevens, menu, domeinen, prijzen) staan in `src/site/data.js`.

## Hoe de stromen werken

**Value Scan Essentie** → `/api/lead/`: contact op Brevo-lijst `BREVO_LIST_ID`, interne melding naar `NOTIFY_EMAIL`, en een mail met de link naar het rapport aan de deelnemer. Het rapport verschijnt altijd, ook als Brevo faalt. Wie de nieuwsbrief aanvinkt, krijgt eerst een bevestigingsmail; pas na de klik komt hij op `BREVO_NEWSLETTER_LIST_ID`.

**Boek** → `/api/boek/` stuurt een bevestigingsmail → klik op `/api/bevestig/` zet het contact op `BREVO_BOOK_LIST_ID` (en eventueel de nieuwsbrieflijst), stuurt een mail met de downloadlink en toont de downloadknop → `/api/boek/download/` levert de PDF.
- De PDF staat in `private/` en is nooit rechtstreeks bereikbaar.
- Bevestigingslinks gelden 7 dagen, downloadlinks 30 dagen. Ze zijn versleuteld met `TOKEN_SECRET`; er staan geen leesbare persoonsgegevens in een URL.
- Een nieuwe versie van het boek: vervang `private/the-sellable-company-de-essentie.pdf` (zelfde naam).

**Bestelling** → `/api/bestelling/`: mail met alle facturatiegegevens naar `ORDER_EMAIL` (of `NOTIFY_EMAIL`) en een bevestiging naar de klant. Online betalen met Mollie volgt in de volgende fase.

**Contact** → rechtstreeks naar Formspree (`https://formspree.io/f/mdezybpg`), daarna `/bedankt/`.

## Mijn Value Scan en beheer

- **/mijn-value-scan/**: persoonlijke ruimte. Aanmelden met een link per e-mail (15 minuten, één keer bruikbaar; de welkomstmail werkt 7 dagen). Daarna 30 dagen aangemeld.
  De klant ziet per dossier de volledige scan (`/volledig/<token>/`), het rapport, de werkpunten met aanpak en opvolging (`/mijn-value-scan/<token>/werkpunten/`) en het boek.
- **/beheer/**: bestellingen en dossiers (wachtwoord `ADMIN_PASSWORD`). Knop **Betaald → toegang geven** maakt het dossier aan (twaalf maanden) en mailt de klant. Dossiers voor Value Scan Expert maakt u daar zelf aan.
- Het volledige boek: zet het bestand als `private/the-sellable-company-volledig.pdf` in de repository. Zolang het ontbreekt, meldt de ruimte dat het binnenkort volgt.
- Data in Upstash Redis: `scan:<token>`, `scans`, `bestelling:<nr>`, `bestellingen`, `klant:<email>`.

## Omgevingsvariabelen (Vercel → Settings → Environment Variables)

| Naam | Waarde |
|---|---|
| `BREVO_API_KEY` | Brevo → SMTP & API → API Keys |
| `SENDER_EMAIL` | `info@mastervalue.be` (geverifieerd in Brevo) |
| `NOTIFY_EMAIL` | wie meldingen van nieuwe scans krijgt |
| `BREVO_LIST_ID` | nummer van lijst MV_SCAN |
| `BREVO_BOOK_LIST_ID` | nummer van lijst MV_BOEK |
| `BREVO_NEWSLETTER_LIST_ID` | nummer van lijst MV_NIEUWS |
| `TOKEN_SECRET` | willekeurige reeks van minstens 32 tekens (bv. uit een wachtwoordgenerator) |
| `NEXT_PUBLIC_CTA_URL` | optioneel |
| `ADMIN_PASSWORD` | wachtwoord voor /beheer |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | automatisch door Vercel bij het koppelen van Upstash |

`BREVO_API_URL` bestaat alleen voor tests en hoort niet in Vercel.

Optionele contactattributen in Brevo (Contacts → Settings → Contact attributes). Bestaan ze niet, dan wordt het contact toch bewaard, alleen met de naam:
`SELFSCAN_SCORE` (getal), `SELFSCAN_NIVEAU` (tekst), `SELFSCAN_DATUM` (datum), `MV_BRON` (tekst), `MV_PRODUCT` (tekst), `MV_NIEUWS_BEVESTIGD` (datum).

## Publiceren

1. **GitHub:** nieuwe repository `mastervalue-website`, inhoud van deze map uploaden (niet de map zelf).
2. **Vercel:** Add New → Project → repository kiezen → Deploy. Daarna de omgevingsvariabelen invullen (Production en Preview) en opnieuw deployen.
3. **Domein:** Vercel → Settings → Domains → `www.mastervalue.be` toevoegen, en `mastervalue.be` met een doorverwijzing naar www. Vercel toont welke DNS-records nodig zijn.
4. **OVHcloud:** Domeinen → mastervalue.be → DNS-zone. Voeg alleen de records toe die Vercel vraagt (meestal een A-record voor `@` en een CNAME voor `www`). Raak MX- en SPF-records van de mailbox niet aan.
5. **Brevo:** Senders, Domains → domein `mastervalue.be` toevoegen en de gevraagde TXT/CNAME-records (DKIM, Brevo-code, DMARC) in dezelfde OVH-zone zetten. Afzender `info@mastervalue.be` toevoegen. Lijsten MV_SCAN, MV_BOEK, MV_NIEUWS aanmaken. Zet linktracking voor transactionele mails uit, zodat persoonlijke links niet via een trackingadres lopen.
6. **Formspree:** in formulier MV01 het ontvangstadres bevestigen en eventueel `mastervalue.be` als toegelaten domein instellen.

## Testen vóór lancering

- Gratis scan doorlopen, met en zonder nieuwsbrief: rapport verschijnt, contact staat in MV_SCAN, melding komt aan, bevestigingsmail werkt.
- Boek aanvragen: bevestigingsmail, klik, download, mail met downloadlink, contact in MV_BOEK.
- Een downloadlink met een fout erin geeft `/link-verlopen/`.
- Contactformulier: alleen e-mail, alleen telefoon, en een fout (zonder internet) die de invoer bewaart.
- Mobiel (375 px) en desktop, menu, toetsenbord.

## Lokaal

```
npm install
npm run dev
```


## Betalen met Mollie en Google Analytics (28 december 2026)

- `MOLLIE_API_KEY` in Vercel (Production), daarna Redeploy.
  - `test_...`: alleen u, aangemeld in `/beheer/`, gaat langs Mollie. Uw bestelling krijgt het kenmerk TEST, telt niet mee en kunt u in het beheer wissen. Bezoekers bestellen zoals vroeger: mail met facturatiegegevens, toegang via "Betaald → toegang geven".
  - `live_...`: iedereen betaalt online. Na de betaling krijgt de klant automatisch zijn persoonlijke ruimte en welkomstmail; u krijgt een mail "Betaald" met de facturatiegegevens.
  - Het beheer toont bovenaan of Mollie op live, test, fout of uit staat.
- Webhook: `/api/mollie/` (met schuine streep). Mollie stuurt alleen een id; de site vraagt de status zelf op en geeft pas toegang als de betaling `paid` is en bedrag (598.95 EUR), bestelnummer en modus kloppen. Een slot in Redis voorkomt dubbele dossiers.
- `/bestelling-ontvangen/?nr=...` vraagt de status ook zelf op (betaald, wachten, mislukt).
- `GA_ID` = Measurement ID `G-...`, daarna Redeploy. Cookiemelding met Weigeren/Aanvaarden; "Cookies aanpassen" in de voettekst. Geen meting in de persoonlijke ruimte, het beheer, rapporten en pagina's met een code in het adres. Gebeurtenissen: `scan_afgerond`, `boek_aangevraagd`, `contact_verstuurd`, `bestelling_geplaatst`.
- Downloads uit `private/` gaan in stukken (`src/lib/download.js`): Vercel weigert antwoorden boven 4,5 MB in één keer.
