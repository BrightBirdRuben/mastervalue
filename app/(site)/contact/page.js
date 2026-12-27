import ContactFormulier from "@/src/site/ContactFormulier";
import { BEDRIJF, MASTER_MA } from "@/src/site/data";

export const metadata = {
  title: "Contact: bespreek één vraag vertrouwelijk",
  description: "Neem vertrouwelijk contact op met MASTER VALUE. Een kennismaking van 30 minuten is gratis.",
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  return (
    <section className="mv-wrap mv-sectie">
      <div className="mv-grid mv-grid-2" style={{ alignItems: "start", gap: "48px" }}>
        <div>
          <span className="mv-note">Contact</span>
          <h1>Bespreek één vraag vertrouwelijk</h1>
          <p className="mv-lead">
            Een kennismaking van 30 minuten is gratis. U vertelt kort waar u staat, wij zeggen eerlijk of en hoe we kunnen helpen. Het tijdstip spreken
            we samen af.
          </p>
          <div className="mv-card" style={{ marginTop: 28 }}>
            <h3>Liever meteen?</h3>
            <p style={{ marginBottom: 6 }}>Bel <a href={`tel:${BEDRIJF.telefoonLink}`}>{BEDRIJF.telefoon}</a></p>
            <p>Mail <a href={`mailto:${BEDRIJF.email}`}>{BEDRIJF.email}</a></p>
            <p className="mv-klein" style={{ marginBottom: 0 }}>{BEDRIJF.naam} · {BEDRIJF.adres}, {BEDRIJF.postcode}</p>
          </div>
          <div className="mv-card" style={{ marginTop: 18 }}>
            <h3>Een concrete transactie?</h3>
            <p style={{ marginBottom: 0 }}>
              Ontving u een bod, of wilt u een waardering? Ga dan rechtstreeks naar <a href={MASTER_MA.bod}>MASTER M&amp;A</a>. Staat de cash onder
              druk, kijk dan bij <a href={MASTER_MA.continuiteit}>Continuïteit</a>.
            </p>
          </div>
        </div>
        <ContactFormulier />
      </div>
    </section>
  );
}
