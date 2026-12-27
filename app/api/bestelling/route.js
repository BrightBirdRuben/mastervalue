// Bestelling van Value Scan Compleet of Expert.
// Nu: facturatiegegevens naar MASTER VALUE en een bevestiging naar de klant.
// Later (MOLLIE_API_KEY): betaling aanmaken en de klant doorsturen naar Mollie.
import crypto from "node:crypto";
import { stuurMail, mailOpmaak, brevoKlaar, bewaarContact, esc } from "@/src/lib/brevo";
import { PRODUCTEN, incl, euro } from "@/src/lib/producten";
import { bewaarBestelling, heeftDatabase } from "@/src/lib/opslag";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const kort = (s, n = 200) => String(s ?? "").trim().slice(0, n);

export async function POST(req) {
  let b;
  try {
    b = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (b.website) return Response.json({ ok: true });

  const prod = PRODUCTEN[b.product];
  const d = {
    voornaam: kort(b.voornaam, 80), naam: kort(b.naam, 80), email: kort(b.email).toLowerCase(), telefoon: kort(b.telefoon, 40),
    bedrijf: kort(b.bedrijf, 160), btw: kort(b.btw, 30).toUpperCase(), straat: kort(b.straat, 160), postcode: kort(b.postcode, 20),
    gemeente: kort(b.gemeente, 80), land: "België", opmerking: kort(b.opmerking, 1000),
  };
  const verplicht = ["voornaam", "naam", "bedrijf", "btw", "straat", "postcode", "gemeente"];
  if (!prod || !EMAIL.test(d.email) || verplicht.some((k) => !d[k]) || !b.voorwaarden) {
    return Response.json({ ok: false, fout: "Niet alle verplichte gegevens zijn ingevuld." }, { status: 400 });
  }
  // Online alleen voor Belgische ondernemingen (21% btw); andere landen mailen voor een factuur met verlegde btw.
  d.btw = d.btw.replace(/\s/g, "");
  if (!/^BE0?[01]\d{3}\.?\d{3}\.?\d{3}$/.test(d.btw)) {
    return Response.json({ ok: false, fout: "Online bestellen kan voorlopig alleen met een Belgisch btw-nummer. Mail ons voor een factuur met verlegde btw." }, { status: 400 });
  }
  if (!brevoKlaar() || !process.env.NOTIFY_EMAIL) {
    console.error("Bestelling: BREVO_API_KEY, SENDER_EMAIL of NOTIFY_EMAIL ontbreekt.");
    return Response.json({ ok: false, fout: "Bestellen lukt nu niet. Mail ons uw bestelling." }, { status: 503 });
  }

  const nr = `MV-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
  const bedragExcl = prod.excl;
  const bedragIncl = incl(bedragExcl);

  // 0. Bestelling bewaren (voor het beheer en de knop "Betaald → toegang geven")
  if (heeftDatabase) {
    await bewaarBestelling({ nr, product: b.product, ...d, bedragExcl, bedragIncl, status: "open", aangemaakt: new Date().toISOString() }).catch((e) => console.error("Bestelling niet bewaard", e.message));
  }

  // 1. Facturatiegegevens naar MASTER VALUE
  const rij = (l, w) => `<tr><td style="padding:4px 12px 4px 0;color:#6b6760">${l}</td><td style="padding:4px 0"><b>${esc(w)}</b></td></tr>`;
  const intern = await stuurMail({
    aan: process.env.ORDER_EMAIL || process.env.NOTIFY_EMAIL,
    antwoordAan: { email: d.email, name: `${d.voornaam} ${d.naam}` },
    onderwerp: `Bestelling ${nr}: ${prod.naam} · ${d.bedrijf}`,
    html: `<h2>Nieuwe bestelling ${esc(nr)}</h2>
      <table>${rij("Product", prod.naam)}${rij("Bedrag", `${euro(bedragExcl)} excl. btw · ${euro(bedragIncl)} incl. 21% btw`)}
      ${rij("Naam", `${d.voornaam} ${d.naam}`)}${rij("E-mail", d.email)}${rij("Telefoon", d.telefoon || "—")}
      ${rij("Bedrijf", d.bedrijf)}${rij("Btw-nummer", d.btw)}${rij("Adres", `${d.straat}, ${d.postcode} ${d.gemeente}, ${d.land}`)}
      ${rij("Opmerking", d.opmerking || "—")}</table>
      <p>Online betaling is nog niet actief: stuur de klant de betaalgegevens. Na betaling klikt u in het beheer bij deze bestelling op <b>Betaald → toegang geven</b>:
      <a href="${esc(new URL(req.url).origin)}/beheer/">${esc(new URL(req.url).origin)}/beheer/</a></p>`,
  });
  if (!intern.ok) {
    return Response.json({ ok: false, fout: "De bestelling kon niet verstuurd worden. Probeer opnieuw of mail ons." }, { status: 502 });
  }

  // 2. Bevestiging naar de klant
  await stuurMail({
    aan: d.email,
    naam: `${d.voornaam} ${d.naam}`,
    onderwerp: `Uw bestelling ${nr}: ${prod.naam}`,
    tags: ["mv-bestelling"],
    html: mailOpmaak({
      aanhef: `Beste ${esc(d.voornaam)},`,
      alineas: [
        `Bedankt voor uw bestelling van <b>${esc(prod.naam)}</b> voor ${esc(d.bedrijf)}.`,
        `Bedrag: ${euro(bedragExcl)} excl. btw (${euro(bedragIncl)} incl. 21% btw). Uw referentie: ${esc(nr)}.`,
        "U ontvangt binnen één werkdag de betaalgegevens. Zodra de betaling binnen is, krijgt u uw persoonlijke toegang tot de volledige scan en het boek. De toegang loopt een jaar.",
      ].filter(Boolean),
      naKnop: ["Vragen? Antwoord gerust op deze mail."],
    }),
  });

  // 3. Contact in Brevo (lijst met klanten, als die bestaat)
  await bewaarContact({ email: d.email, naam: d.voornaam, lijsten: ["BREVO_CUSTOMER_LIST_ID"], attributen: { MV_BRON: "bestelling", MV_PRODUCT: prod.naam } });

  return Response.json({ ok: true, nr });
}
