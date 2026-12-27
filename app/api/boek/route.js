// Aanvraag van De essentie: stuurt een bevestigingsmail. Pas na de klik volgt de download.
import { stuurMail, mailOpmaak, brevoKlaar, esc } from "@/src/lib/brevo";
import { maakToken } from "@/src/lib/token";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function POST(req) {
  let b;
  try {
    b = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  // Honeypot: een veld dat mensen niet zien. Ingevuld = robot; doe alsof het lukte.
  if (b.website) return Response.json({ ok: true });

  const naam = String(b.naam || "").trim().slice(0, 120);
  const email = String(b.email || "").trim().toLowerCase().slice(0, 200);
  if (!naam || !EMAIL.test(email)) {
    return Response.json({ ok: false, fout: "Vul uw voornaam en een geldig e-mailadres in." }, { status: 400 });
  }
  if (!brevoKlaar()) {
    console.error("Boek: BREVO_API_KEY of SENDER_EMAIL ontbreekt.");
    return Response.json({ ok: false, fout: "De aanvraag lukt nu niet. Probeer later opnieuw of mail ons." }, { status: 503 });
  }

  const origin = new URL(req.url).origin;
  const t = maakToken({ s: "boek", e: email, n: naam, nb: Boolean(b.nieuwsbrief) }, 24 * 7);
  const r = await stuurMail({
    aan: email,
    naam,
    onderwerp: "Bevestig uw aanvraag van The Sellable Company — De essentie",
    tags: ["mv-boek-doi"],
    html: mailOpmaak({
      aanhef: `Beste ${esc(naam)},`,
      alineas: [
        "Bedankt voor uw aanvraag van <i>The Sellable Company — De essentie</i>. Bevestig uw e-mailadres met de knop hieronder; u kunt het boek daarna meteen downloaden.",
        b.nieuwsbrief ? "Met dezelfde klik bevestigt u ook uw inschrijving op de inzichten van MASTER VALUE." : "",
      ].filter(Boolean),
      knop: { tekst: "Bevestig en download het boek", url: `${origin}/api/bevestig/?t=${t}` },
      naKnop: ["De link blijft zeven dagen geldig. Vroeg u dit niet aan? Dan hoeft u niets te doen."],
    }),
  });
  if (!r.ok) return Response.json({ ok: false, fout: "De bevestigingsmail kon niet vertrekken. Probeer later opnieuw of mail ons." }, { status: 502 });
  return Response.json({ ok: true });
}
