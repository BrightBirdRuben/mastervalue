// Bevestigingslink uit de mail (boek of nieuwsbrief). Zet het contact op de juiste lijsten
// en stuurt door naar de bedankpagina. Persoonsgegevens komen nooit in de doel-URL.
import { bewaarContact, stuurMail, mailOpmaak, esc } from "@/src/lib/brevo";
import { leesToken, maakToken } from "@/src/lib/token";

const naar = (req, pad) => Response.redirect(new URL(pad, req.url), 303);

export async function GET(req) {
  const t = new URL(req.url).searchParams.get("t");
  const d = leesToken(t);
  if (!d || !["boek", "nieuws"].includes(d.s)) return naar(req, "/link-verlopen/");

  const nieuwsAttr = { MV_NIEUWS_BEVESTIGD: new Date().toISOString().slice(0, 10) };

  if (d.s === "nieuws") {
    await bewaarContact({ email: d.e, naam: d.n, lijsten: ["BREVO_NEWSLETTER_LIST_ID"], attributen: { ...nieuwsAttr, MV_BRON: d.b || "site" } });
    return naar(req, "/nieuwsbrief-bevestigd/");
  }

  // Boek
  await bewaarContact({
    email: d.e,
    naam: d.n,
    lijsten: ["BREVO_BOOK_LIST_ID", ...(d.nb ? ["BREVO_NEWSLETTER_LIST_ID"] : [])],
    attributen: { MV_BRON: "boek", MV_PRODUCT: "De essentie", ...(d.nb ? nieuwsAttr : {}) },
  });
  const dl = maakToken({ s: "dl" }, 24 * 30);
  const origin = new URL(req.url).origin;
  await stuurMail({
    aan: d.e,
    naam: d.n,
    onderwerp: "Uw exemplaar van The Sellable Company",
    tags: ["mv-boek"],
    html: mailOpmaak({
      aanhef: `Beste ${esc(d.n)},`,
      alineas: [
        "Hierbij ontvangt u <i>The Sellable Company — De essentie</i>.",
        "Begin bij de vraag welke beslissingen vandaag uitsluitend door u genomen worden. Leg de antwoorden eens naast die van uw medewerkers.",
      ],
      knop: { tekst: "Download De essentie", url: `${origin}/api/boek/download/?d=${dl}` },
      naKnop: [
        "De downloadlink blijft dertig dagen geldig. Wilt u weten waar uw eigen bedrijf staat? Doe dan de gratis Self Value Scan op www.mastervalue.be/scan/.",
        "Veel leesplezier,",
      ],
    }),
  });
  return naar(req, `/boek-ontvangen/?d=${dl}`);
}
