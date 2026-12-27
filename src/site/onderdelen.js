// Kleine bouwstenen die op meerdere pagina's terugkomen.
import { DOMEINEN } from "./data";

export function Balk({ label, pct }) {
  return (
    <div className="mv-balk">
      <div className="mv-balk-kop"><span>{label}</span><span>{pct}%</span></div>
      <div className="mv-balk-spoor" role="img" aria-label={`${label}: ${pct} procent`}>
        <div className={`mv-balk-vul${pct < 50 ? " laag" : ""}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function Fragment() {
  return (
    <article className="mv-card mv-fragment" aria-label="Fictief voorbeeld van een rapport">
      <span className="mv-voorbeeldlabel">Voorbeeld · fictief bedrijf</span>
      <h3 style={{ marginTop: 14 }}>Uw laagste domein: eigenaarsafhankelijkheid</h3>
      <div className="mv-signaal"><b>Signaal.</b> Er is geen tweede leidinggevende die zelfstandig beslist.</div>
      <Balk label="Klanten en omzetkwaliteit" pct={75} />
      <Balk label="Winstkwaliteit en rapportering" pct={50} />
      <Balk label="Eigenaarsafhankelijkheid" pct={25} />
      <hr style={{ margin: "18px 0" }} />
      <strong>Eerste prioriteit</strong>
      <p style={{ marginTop: 4 }}>Leg vast welke offertes en kortingen uw team zelf mag goedkeuren. Tel na vier weken hoeveel offertes nog op uw akkoord wachtten.</p>
    </article>
  );
}

export function DomeinKaarten({ metOefening = true }) {
  return (
    <div className="mv-domeinen">
      {DOMEINEN.map((d) => (
        <details key={d.nr} id={`domein-${d.nr}`}>
          <summary><span className="mv-dom-nr">{String(d.nr).padStart(2, "0")}</span><span>{d.naam}</span></summary>
          <p className="mv-dom-meta">{d.pijler} · {d.werkpunten} werkpunten</p>
          <p><b>De vraag van de koper:</b> “{d.vraag}”</p>
          {metOefening && <p><b>Doe deze week:</b> {d.oefening}</p>}
        </details>
      ))}
    </div>
  );
}

export function SlotCta({ titel = "Begin bij wat u vandaag kunt zien", tekst, knop = { href: "/scan/", tekst: "Start de gratis Value Scan" }, tweede }) {
  return (
    <section className="mv-sectie mv-donker">
      <div className="mv-smal mv-midden">
        <h2>{titel}</h2>
        <p className="mv-lead">{tekst || "In ongeveer twaalf minuten ziet u op twaalf domeinen waar uw onderneming al zelfstandig draait, en welke drie verbeteringen eerst aandacht verdienen."}</p>
        <div className="mv-acties" style={{ justifyContent: "center" }}>
          <a className="mv-btn mv-btn-goud" href={knop.href}>{knop.tekst}</a>
          {tweede && <a className="mv-btn mv-btn-licht" href={tweede.href}>{tweede.tekst}</a>}
        </div>
      </div>
    </section>
  );
}
