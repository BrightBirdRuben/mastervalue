// Terugkeerpagina na Mollie (?nr=MV-...). We vragen de status ook hier zelf op bij Mollie, voor als de melding uitblijft.
// Het bestelnummer staat in het adres: toon daarom geen naam, bedrijf of e-mailadres.
import { haalBestelling } from "@/src/lib/opslag";
import { verwerkBetaling } from "@/src/lib/betaling";
import { mollieModus } from "@/src/lib/mollie";
import { BEDRIJF } from "@/src/site/data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Bestelling ontvangen", robots: { index: false, follow: false } };

const Contact = () => (
  <p>Vragen? Bel <a href={`tel:${BEDRIJF.telefoonLink}`}>{BEDRIJF.telefoon}</a> of mail <a href={`mailto:${BEDRIJF.email}`}>{BEDRIJF.email}</a>.</p>
);

export default async function BestellingOntvangen({ searchParams }) {
  const sp = await searchParams;
  const nr = typeof sp?.nr === "string" ? sp.nr : "";
  let b = null, status = null;
  if (nr && mollieModus() !== "uit") {
    try {
      b = await haalBestelling(nr);
      if (b?.mollieId) status = (await verwerkBetaling(nr)).status;
    } catch (e) {
      console.error("Status bij Mollie niet opgevraagd", nr, e.message);
      status = "onbekend";
    }
  }

  if (!b?.mollieId) {
    return (
      <section className="mv-smal mv-sectie">
        <span className="mv-note">Bestelling ontvangen</span>
        <h1>Bedankt voor uw bestelling</h1>
        <p className="mv-lead">We hebben uw bestelling goed ontvangen en sturen u een bevestiging per e-mail.</p>
        <p>
          U ontvangt binnen één werkdag de betaalgegevens. Zodra de betaling binnen is, krijgt u uw persoonlijke toegang tot de volledige scan en het
          boek.
        </p>
        <Contact />
      </section>
    );
  }

  if (status === "paid") {
    return (
      <section className="mv-smal mv-sectie">
        <span className="mv-note">Betaling gelukt · {b.nr}</span>
        <h1>Bedankt, uw betaling is gelukt</h1>
        <p className="mv-lead">Uw persoonlijke ruimte staat klaar.</p>
        <p>
          We stuurden een mail naar het e-mailadres van uw bestelling, met de knop naar uw persoonlijke ruimte. Daar vindt u de volledige scan met 107 werkpunten, het
          volledige boek en uw werkpunten. Uw toegang loopt een jaar. De factuur ontvangt u afzonderlijk per e-mail.
        </p>
        <p>Geen mail ontvangen? Kijk ook bij ongewenste mail, of meld u aan met hetzelfde e-mailadres:</p>
        <p><a className="mv-btn" href="/mijn-value-scan/">Naar Mijn Value Scan</a></p>
        <Contact />
      </section>
    );
  }

  if (["failed", "canceled", "expired"].includes(status)) {
    return (
      <section className="mv-smal mv-sectie">
        <span className="mv-note">Betaling niet gelukt · {b.nr}</span>
        <h1>Uw betaling is niet gelukt</h1>
        <p className="mv-lead">
          {status === "canceled" ? "U hebt de betaling geannuleerd." : status === "expired" ? "De betaling is verlopen." : "De betaling werd geweigerd."} Er
          werd niets aangerekend.
        </p>
        <p>U kunt opnieuw bestellen. Lukt het niet, mail ons dan: we bezorgen u de betaalgegevens.</p>
        <p><a className="mv-btn" href="/bestellen/">Opnieuw bestellen</a></p>
        <Contact />
      </section>
    );
  }

  return (
    <section className="mv-smal mv-sectie">
      <span className="mv-note">Bestelling {b.nr}</span>
      <h1>We wachten nog op de bevestiging van uw betaling</h1>
      <p className="mv-lead">Dat duurt meestal maar enkele seconden, bij een overschrijving soms een paar dagen.</p>
      <p>Zodra de betaling bevestigd is, krijgt u automatisch een mail met de toegang tot uw persoonlijke ruimte. U hoeft niets te doen.</p>
      <p><a className="mv-btn mv-btn-licht" href={`/bestelling-ontvangen/?nr=${encodeURIComponent(b.nr)}`}>Status vernieuwen</a></p>
      <Contact />
    </section>
  );
}
