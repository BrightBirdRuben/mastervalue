// Toegang geven na betaling: één dossier per bestelling, toegang voor twaalf maanden, welkomstmail met inloglink.
// Wordt gebruikt door de knop "Betaald → toegang geven" in het beheer en door de betaalbevestiging van Mollie (src/lib/betaling.js).
import { haalBestelling, bewaarBestelling, bewaarScan, nieuwToken, koppelKlant, haalScan, neemSlot, geefSlotVrij } from "./opslag";
import { stuurMail, mailOpmaak, esc } from "./brevo";
import { maakInloglink } from "./klant";

export async function stuurWelkom(scan, origin) {
  const link = maakInloglink(origin, scan.email, 24 * 7);
  const tot = new Date(scan.toegangTot).toLocaleDateString("nl-BE", { day: "numeric", month: "long", year: "numeric" });
  return stuurMail({
    aan: scan.email,
    naam: scan.contactnaam || undefined,
    onderwerp: `Uw toegang tot Value Scan ${scan.product === "expert" ? "Expert" : "Compleet"}`,
    tags: ["mv-toegang"],
    html: mailOpmaak({
      aanhef: `Beste ${esc((scan.contactnaam || "").split(" ")[0] || "ondernemer")},`,
      alineas: [
        `Uw persoonlijke ruimte voor <b>${esc(scan.bedrijf)}</b> staat klaar. U vindt er de volledige scan met 107 werkpunten, uw rapport, het volledige boek <i>The Sellable Company</i> en uw werkpunten om op te volgen.`,
        `U kunt de scan in meerdere keren invullen; alles wordt bewaard. Uw toegang loopt tot ${esc(tot)}.`,
      ],
      knop: { tekst: "Open mijn persoonlijke ruimte", url: link },
      naKnop: [
        "Deze knop werkt zeven dagen en één keer. Later meldt u zich aan op www.mastervalue.be/mijn-value-scan/ met dit e-mailadres: u krijgt dan telkens een nieuwe link, ook op een andere computer. Bewaar dit adres bij uw favorieten.",
        "Lukt aanmelden niet? Antwoord op deze mail of bel +32 475 95 46 81.",
      ],
    }),
  });
}

export async function geefToegang(nr, origin, extra = {}) {
  // Melding van Mollie en terugkeerpagina kunnen tegelijk komen: eerst een slot, anders twee dossiers en twee mails.
  if (!(await neemSlot(`toegang:${nr}`, 60))) return { ok: true, bezig: true };
  try {
    return await maakToegang(nr, origin, extra);
  } catch (e) {
    await geefSlotVrij(`toegang:${nr}`);
    throw e;
  }
}

async function maakToegang(nr, origin, extra) {
  const b = await haalBestelling(nr);
  if (!b) { await geefSlotVrij(`toegang:${nr}`); return { fout: "Bestelling niet gevonden." }; }
  if (b.token && (await haalScan(b.token))) return { ok: true, token: b.token, alBestaand: true };
  const tot = new Date();
  tot.setMonth(tot.getMonth() + 12);
  const scan = {
    token: nieuwToken(), bedrijf: b.bedrijf, contactnaam: `${b.voornaam} ${b.naam}`.trim(), email: b.email.toLowerCase(),
    product: b.product === "expert" ? "expert" : "compleet", bestelling: b.nr, toegangTot: tot.toISOString(),
    status: "open", aangemaakt: new Date().toISOString(), ...(b.test ? { test: true } : {}),
    antwoorden: {}, scores: {}, opmerkingen: {}, validatie: {}, notities: {}, werkpunten: {}, kopertype: null, rapportVrijgegeven: false,
  };
  await bewaarScan(scan);
  await koppelKlant(scan.email, scan.token);
  b.status = "betaald";
  b.betaaldOp = new Date().toISOString();
  b.token = scan.token;
  Object.assign(b, extra);
  await bewaarBestelling(b);
  const m = await stuurWelkom(scan, origin);
  return { ok: true, token: scan.token, mail: m.ok };
}
