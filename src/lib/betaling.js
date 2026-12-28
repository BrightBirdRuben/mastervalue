// Verwerking van een Mollie-betaling: gedeeld door de webhook (/api/mollie/) en de terugkeerpagina (/bestelling-ontvangen/).
// Toegang alleen als Mollie zelf "paid" meldt en bedrag, munt, bestelnummer en modus (test of live) kloppen.
import { haalBestelling, bewaarBestelling } from "./opslag";
import { haalBetaling, mollieBedrag } from "./mollie";
import { geefToegang } from "./toegang";
import { stuurMail, esc } from "./brevo";
import { euro, PRODUCTEN } from "./producten";

export const SITE = () => (process.env.SITE_URL || "https://www.mastervalue.be").replace(/\/$/, "");

export function bestelTabel(b) {
  const rij = (l, w) => `<tr><td style="padding:4px 12px 4px 0;color:#6b6760">${l}</td><td style="padding:4px 0"><b>${esc(w)}</b></td></tr>`;
  const prod = PRODUCTEN[b.product];
  return `<table>${rij("Product", prod?.naam || b.product)}${rij("Bedrag", `${euro(b.bedragExcl)} excl. btw · ${euro(b.bedragIncl)} incl. 21% btw`)}
    ${rij("Naam", `${b.voornaam} ${b.naam}`)}${rij("E-mail", b.email)}${rij("Telefoon", b.telefoon || "—")}
    ${rij("Bedrijf", b.bedrijf)}${rij("Btw-nummer", b.btw)}${rij("Adres", `${b.straat}, ${b.postcode} ${b.gemeente}, ${b.land || "België"}`)}
    ${rij("Opmerking", b.opmerking || "—")}${b.mollieId ? rij("Mollie", b.mollieId) : ""}</table>`;
}

// Geeft { status, betaald } terug. Gooit een fout als Mollie of de database niet bereikbaar is (de webhook antwoordt dan 500).
export async function verwerkBetaling(nr, betaling = null) {
  const b = await haalBestelling(nr);
  if (!b || !b.mollieId) return { status: "onbekend" };
  if (b.status === "betaald" && b.token) return { status: "paid", betaald: true };
  const p = betaling || (await haalBetaling(b.mollieId));
  if (p.id !== b.mollieId) return { status: "onbekend" };

  const klopt =
    p.metadata?.bestelling === b.nr &&
    p.amount?.currency === "EUR" &&
    p.amount?.value === mollieBedrag(b.bedragIncl) &&
    (p.mode === "test") === Boolean(b.test); // een testbetaling betaalt nooit een echte bestelling

  if (b.betaalstatus !== p.status) {
    b.betaalstatus = p.status;
    await bewaarBestelling(b);
  }
  if (p.status !== "paid") return { status: p.status };
  if (!klopt) {
    console.error(`Mollie ${p.id}: bedrag, bestelnummer of modus klopt niet voor ${b.nr}. Geen toegang gegeven.`);
    return { status: "controle" };
  }

  const r = await geefToegang(b.nr, SITE(), { betaaldVia: "mollie", mollieBetaaldOp: p.paidAt || new Date().toISOString() });
  if (r.fout) throw new Error(r.fout);
  if (!r.alBestaand && !r.bezig) {
    await stuurMail({
      aan: process.env.ORDER_EMAIL || process.env.NOTIFY_EMAIL,
      antwoordAan: { email: b.email, name: `${b.voornaam} ${b.naam}` },
      onderwerp: `${b.test ? "[TEST] " : ""}Betaald ${b.nr}: ${PRODUCTEN[b.product]?.naam || ""} · ${b.bedrijf}`,
      html: `<h2>Betaling ontvangen via Mollie${b.test ? " (testmodus, niet factureren)" : ""}</h2>
        <p>De klant kreeg automatisch toegang tot zijn persoonlijke ruimte${r.mail ? " en een welkomstmail" : ", maar de welkomstmail kon niet vertrekken: stuur een aanmeldlink vanuit het beheer"}.
        ${b.test ? "" : "Maak de factuur op met deze gegevens:"}</p>${bestelTabel(b)}`,
    });
  }
  return { status: "paid", betaald: true };
}
