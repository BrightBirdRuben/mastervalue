export const metadata = { title: "Deze link is niet meer geldig", robots: { index: false } };
export default function LinkVerlopen() {
  return (
    <section className="mv-smal mv-sectie">
      <span className="mv-note">Link verlopen</span>
      <h1>Deze link is niet meer geldig</h1>
      <p className="mv-lead">Bevestigingslinks blijven zeven dagen geldig, downloadlinks dertig dagen. Misschien werd de link ook niet volledig gekopieerd.</p>
      <div className="mv-acties">
        <a className="mv-btn" href="/the-sellable-company/">Vraag het boek opnieuw aan</a>
        <a className="mv-link" href="/contact/">Of neem contact op</a>
      </div>
    </section>
  );
}
