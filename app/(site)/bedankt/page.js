export const metadata = { title: "Bedankt voor uw aanvraag", robots: { index: false } };
export default function Bedankt() {
  return (
    <section className="mv-smal mv-sectie">
      <span className="mv-note">Aanvraag ontvangen</span>
      <h1>Bedankt, we hebben uw vraag goed ontvangen</h1>
      <p className="mv-lead">Ruben De Ruyck neemt persoonlijk contact met u op, op de manier die u koos, om een moment af te spreken.</p>
      <p>Is het dringend? Bel dan gerust <a href="tel:+32475954681">+32 475 95 46 81</a>.</p>
      <div className="mv-acties"><a className="mv-btn mv-btn-licht" href="/methode/">Lees intussen over de methode</a><a className="mv-link" href="/">Naar de startpagina</a></div>
    </section>
  );
}
