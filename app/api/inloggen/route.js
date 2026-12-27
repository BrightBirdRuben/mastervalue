// Inloggen in Mijn Value Scan: stuurt een link per e-mail. Altijd hetzelfde antwoord,
// zodat niemand kan nagaan welke adressen klant zijn.
import { dossiersVanKlant, heeftDatabase } from "@/src/lib/opslag";
import { stuurMail, mailOpmaak, brevoKlaar } from "@/src/lib/brevo";
import { maakInloglink, normEmail } from "@/src/lib/klant";

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const email = normEmail(b.email).slice(0, 200);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return Response.json({ ok: false, fout: "Vul een geldig e-mailadres in." }, { status: 400 });
  if (!heeftDatabase || !brevoKlaar()) {
    console.error("Inloggen: database of Brevo ontbreekt.");
    return Response.json({ ok: false, fout: "Aanmelden lukt nu niet. Probeer later opnieuw of mail ons." }, { status: 503 });
  }
  const dossiers = await dossiersVanKlant(email);
  if (dossiers.length) {
    const origin = new URL(req.url).origin;
    const terug = typeof b.terug === "string" && /^\/(volledig|mijn-value-scan)\/[A-Za-z0-9_\-/]*$/.test(b.terug) ? b.terug : "";
    let link = maakInloglink(origin, email);
    if (terug) link += `&terug=${encodeURIComponent(terug)}`;
    await stuurMail({
      aan: email,
      onderwerp: "Uw link om aan te melden bij Mijn Value Scan",
      tags: ["mv-login"],
      html: mailOpmaak({
        aanhef: "Beste,",
        alineas: ["U vroeg om aan te melden bij Mijn Value Scan. Klik op de knop hieronder. De link werkt 15 minuten en één keer."],
        knop: { tekst: "Aanmelden", url: link },
        naKnop: [
          "Werkt de link niet meer? Vraag altijd een nieuwe aan op www.mastervalue.be/mijn-value-scan/ met dit e-mailadres.",
          "Vroeg u dit niet aan? Dan hoeft u niets te doen.",
        ],
      }),
    });
  }
  return Response.json({ ok: true });
}
