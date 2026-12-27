export const metadata = { title: "Bevestig uw e-mailadres", robots: { index: false } };
export default function BoekAangevraagd() {
  return (
    <section className="mv-smal mv-sectie">
      <span className="mv-note">Nog één stap</span>
      <h1>Bevestig uw e-mailadres</h1>
      <p className="mv-lead">We stuurden u een mail met een knop om uw adres te bevestigen. Na de klik downloadt u <i>De essentie</i> meteen.</p>
      <div className="mv-card">
        <h3>Geen mail ontvangen?</h3>
        <ul style={{ marginBottom: 0 }}>
          <li>Kijk ook in uw map met ongewenste mail of reclame.</li>
          <li>De mail komt van MASTER VALUE en kan enkele minuten onderweg zijn.</li>
          <li>Nog steeds niets? <a href="/the-sellable-company/">Vraag het boek opnieuw aan</a> of mail <a href="mailto:deruyck@masterma.be">deruyck@masterma.be</a>.</li>
        </ul>
      </div>
      <div className="mv-acties"><a className="mv-btn" href="/scan/">Doe intussen de gratis scan</a></div>
    </section>
  );
}
