// Gratis scan: contact bewaren in Brevo, interne melding, en bij een nieuwsbriefkeuze
// een bevestigingsmail (dubbele opt-in). Het rapport wordt in de browser getoond,
// ook als deze route faalt.
import { bewaarContact, stuurMail, mailOpmaak, brevoKlaar, esc } from "@/src/lib/brevo";
import { maakToken } from "@/src/lib/token";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, fout: "Ongeldige aanvraag" }, { status: 400 });
  }

  const { contact = {}, antwoorden = {}, samenvatting = {}, rapportCode = "" } = body;
  const naam = String(contact.naam || "").trim().slice(0, 120);
  const email = String(contact.email || "").trim().toLowerCase().slice(0, 200);
  if (!naam || !EMAIL.test(email) || !contact.akkoord) {
    return Response.json({ ok: false, fout: "Naam, e-mailadres en toestemming zijn verplicht" }, { status: 400 });
  }

  if (!brevoKlaar()) {
    // Configuratiefout melden zonder persoonsgegevens of antwoorden te loggen.
    console.error("Scan: BREVO_API_KEY of SENDER_EMAIL ontbreekt; aanvraag niet bewaard.");
    return Response.json({ ok: false, fout: "configuratie" }, { status: 503 });
  }

  const origin = new URL(req.url).origin;
  const rapportLink = /^[0-9a-z-]{1,80}$/.test(rapportCode) ? `${origin}/scan/rapport/#${rapportCode}` : null;

  // 1. Contact (deelnemerslijst), zonder nieuwsbrieflijst: die volgt pas na bevestiging.
  const c = await bewaarContact({
    email,
    naam,
    lijsten: ["BREVO_LIST_ID"],
    attributen: {
      ...(contact.telefoon ? { SMS: String(contact.telefoon).slice(0, 30) } : {}),
      SELFSCAN_SCORE: samenvatting.totaal,
      SELFSCAN_NIVEAU: samenvatting.niveau,
      SELFSCAN_DATUM: new Date().toISOString().slice(0, 10),
      MV_BRON: "scan",
    },
  });

  // 2. Interne melding
  let m = { ok: true };
  if (process.env.NOTIFY_EMAIL) {
    const domeinen = (samenvatting.domeinen || [])
      .map((d) => `<tr><td>${esc(d.nr)}</td><td>${esc(d.naam)}</td><td style="text-align:right">${esc(d.pct)}%</td></tr>`)
      .join("");
    const vragen = Object.entries(antwoorden)
      .map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`)
      .join("");
    m = await stuurMail({
      aan: process.env.NOTIFY_EMAIL,
      antwoordAan: { email, name: naam },
      onderwerp: `Nieuwe Value Scan Essentie: ${naam} · ${samenvatting.totaal}% (${samenvatting.niveau})`,
      html: `<h2>Nieuwe Self Value Scan</h2>
        <p><b>${esc(naam)}</b> · ${esc(email)} · ${esc(contact.telefoon || "geen telefoon")}
        ${contact.nieuwsbrief ? "<br>Vroeg de nieuwsbrief aan (bevestigingsmail verstuurd)." : ""}</p>
        <p>Totaal: <b>${esc(samenvatting.totaal)}%</b> (${esc(samenvatting.niveau)})<br>
        Vloer: ${esc((samenvatting.vloer || []).join(", "))}<br>
        Knock-outs: ${esc((samenvatting.vlaggen || []).join("; ") || "geen")}</p>
        ${rapportLink ? `<p><a href="${esc(rapportLink)}">Open het uitgebreide rapport van deze deelnemer</a></p>` : ""}
        <h3>Domeinen</h3><table cellpadding="4">${domeinen}</table>
        <h3>Alle antwoorden</h3><p>Domeinvragen: 0, 1 of 2 punten.</p><table cellpadding="4">${vragen}</table>`,
    });
  }

  // 3. Rapport per e-mail naar de deelnemer
  let r = { ok: true };
  if (rapportLink) {
    r = await stuurMail({
      aan: email,
      naam,
      onderwerp: "Uw rapport van de Value Scan Essentie",
      tags: ["mv-rapport"],
      html: mailOpmaak({
        aanhef: `Beste ${esc(naam)},`,
        alineas: [
          `U hebt de Value Scan Essentie afgerond${samenvatting.totaal !== undefined ? ` met een score van ${esc(samenvatting.totaal)}%` : ""}. Via de knop hieronder opent u uw uitgebreide rapport, met per domein waar u staat en uw drie prioriteiten.`,
          "Kies één werkpunt en spreek met uw team af wie het opvolgt. Bewaar deze mail: de link is uw persoonlijke rapport.",
        ],
        knop: { tekst: "Open mijn rapport", url: rapportLink },
        naKnop: [
          "De Essentie bevraagt 24 van de 107 werkpunten. Wilt u het volledige beeld? Bekijk Value Scan Compleet en Expert op www.mastervalue.be/value-scan/.",
          "Vragen? Antwoord gerust op deze mail.",
        ],
      }),
    });
  }

  // 4. Nieuwsbrief: alleen na bevestiging via de link in deze mail.
  if (contact.nieuwsbrief) {
    const t = maakToken({ s: "nieuws", e: email, n: naam, b: "scan" }, 24 * 7);
    await stuurMail({
      aan: email,
      naam,
      onderwerp: "Bevestig uw inschrijving op de inzichten van MASTER VALUE",
      tags: ["mv-doi"],
      html: mailOpmaak({
        aanhef: `Beste ${esc(naam)},`,
        alineas: [
          "U vroeg om praktische inzichten van MASTER VALUE over bedrijfswaarde en overdraagbaarheid. Bevestig uw inschrijving met de knop hieronder.",
        ],
        knop: { tekst: "Bevestig mijn inschrijving", url: `${origin}/api/bevestig/?t=${t}` },
        naKnop: ["Vroeg u dit niet aan? Dan hoeft u niets te doen: zonder bevestiging sturen we u niets."],
      }),
    });
  }

  const ok = c.ok && m.ok && r.ok;
  return Response.json({ ok }, { status: ok ? 200 : 502 });
}
