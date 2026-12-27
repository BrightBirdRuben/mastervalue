export const metadata = { title: "Bestelling ontvangen", robots: { index: false } };
export default function BestellingOntvangen() {
  return (
    <section className="mv-smal mv-sectie">
      <span className="mv-note">Bestelling ontvangen</span>
      <h1>Bedankt voor uw bestelling</h1>
      <p className="mv-lead">We hebben uw bestelling goed ontvangen en sturen u een bevestiging per e-mail.</p>
      <p>
        U ontvangt binnen één werkdag de betaalgegevens. Zodra de betaling binnen is, krijgt u uw persoonlijke toegang tot de volledige scan en het
        boek. Bij Value Scan Expert nemen we ook contact op om de toetsing in te plannen.
      </p>
      <p>Vragen? Bel <a href="tel:+32475954681">+32 475 95 46 81</a> of mail <a href="mailto:deruyck@masterma.be">deruyck@masterma.be</a>.</p>
    </section>
  );
}
