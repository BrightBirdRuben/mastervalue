// Bestelling van Value Scan Compleet.
// Met Mollie (MOLLIE_API_KEY live_...): bestelling bewaren, betaling aanmaken en de klant doorsturen naar Mollie.
// Toegang volgt automatisch na betaling (src/lib/betaling.js).
// Testmodus (test_...): alleen de aangemelde beheerder gaat langs Mollie; zijn bestelling krijgt test: true.
// Bezoekers bestellen dan zoals zonder Mollie: facturatiegegevens per mail, toegang via het beheer.
import crypto from "node:crypto";
import { stuurMail, mailOpmaak, brevoKlaar, bewaarContact, esc } from "@/src/lib/brevo";
import { PRODUCTEN, incl, euro } from "@/src/lib/producten";
import { bewaarBestelling, heeftDatabase } from "@/src/lib/opslag";
import { mollieModus, maakBetaling } from "@/src/lib/mollie";
import { isBeheerder } from "@/src/lib/beheer-auth";
import { bestelTabel, SITE } from "@/src/lib/betaling";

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
  const modus = mollieModus();
  if (modus === "fout") console.error("MOLLIE_API_KEY is geen geldige live_- of test_-sleutel. Bestellingen lopen zonder Mollie.");
  const test = modus === "test" && (await isBeheerder());
  const viaMollie = modus === "live" || test;
  const origin = new URL(req.url).origin;
  const b0 = { nr, product: b.product, ...d, bedragExcl, bedragIncl, status: "open", aangemaakt: new Date().toISOString(), ...(test ? { test: true } : {}) };

  // 0. Bestelling bewaren (voor het beheer, de betaalbevestiging en de knop "Betaald → toegang geven")
  if (viaMollie) {
    // Met Mollie moet het bewaren lukken: anders kan de betaling niet aan de bestelling gekoppeld worden.
    if (!heeftDatabase) {
      console.error("Bestelling met Mollie zonder database: koppel Upstash Redis aan het Vercel-project.");
      return Response.json({ ok: false, fout: "Bestellen lukt nu niet. Mail ons uw bestelling." }, { status: 503 });
    }
    try {
      await bewaarBestelling(b0);
      const p = await maakBetaling({
        nr,
        bedragIncl,
        omschrijving: `${prod.naam} ${nr}`,
        redirectUrl: `${test ? origin : SITE()}/bestelling-ontvangen/?nr=${nr}`,
        webhookUrl: `${SITE()}/api/mollie/`,
      });
      const betaalUrl = p?._links?.checkout?.href;
      if (!p?.id || !betaalUrl) throw new Error("Geen betaallink van Mollie ontvangen");
      b0.mollieId = p.id;
      b0.betaalstatus = p.status || "open";
      await bewaarBestelling(b0);
      await stuurMail({
        aan: process.env.ORDER_EMAIL || process.env.NOTIFY_EMAIL,
        antwoordAan: { email: d.email, name: `${d.voornaam} ${d.naam}` },
        onderwerp: `${test ? "[TEST] " : ""}Bestelling ${nr}: ${prod.naam} · ${d.bedrijf} (betaling gestart)`,
        html: `<h2>Nieuwe bestelling ${esc(nr)}${test ? " (testmodus)" : ""}</h2>
          <p>De klant is doorgestuurd naar Mollie. U krijgt een tweede mail zodra de betaling binnen is; de klant krijgt dan automatisch toegang.</p>
          ${bestelTabel(b0)}`,
      });
      await bewaarContact({ email: d.email, naam: d.voornaam, lijsten: ["BREVO_CUSTOMER_LIST_ID"], attributen: { MV_BRON: "bestelling", MV_PRODUCT: prod.naam } });
      return Response.json({ ok: true, nr, betaalUrl });
    } catch (e) {
      console.error("Mollie-betaling niet gestart", nr, e.message);
      b0.betaalstatus = "niet gestart";
      await bewaarBestelling(b0).catch(() => {});
      return Response.json({ ok: false, fout: "De betaling kon niet gestart worden. Probeer het straks opnieuw of mail ons uw bestelling." }, { status: 502 });
    }
  }

  if (heeftDatabase) {
    await bewaarBestelling(b0).catch((e) => console.error("Bestelling niet bewaard", e.message));
  }

  // 1. Facturatiegegevens naar MASTER VALUE
  const intern = await stuurMail({
    aan: process.env.ORDER_EMAIL || process.env.NOTIFY_EMAIL,
    antwoordAan: { email: d.email, name: `${d.voornaam} ${d.naam}` },
    onderwerp: `Bestelling ${nr}: ${prod.naam} · ${d.bedrijf}`,
    html: `<h2>Nieuwe bestelling ${esc(nr)}</h2>
      ${bestelTabel(b0)}
      <p>Online betaling is niet actief: stuur de klant de betaalgegevens. Na betaling klikt u in het beheer bij deze bestelling op <b>Betaald → toegang geven</b>:
      <a href="${esc(origin)}/beheer/">${esc(origin)}/beheer/</a></p>`,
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
